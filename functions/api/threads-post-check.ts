/**
 * Cloudflare Pages Function — POST /api/threads-post-check（2026-12-13 新增）
 * 免費 Threads 帖文健檢「AI 深入建議」：
 *   1. 規則檢查由前端即時計（唔使留資料）；呢個 endpoint 只做 AI 部分，必須留 WhatsApp 或電郵。
 *   2. 防濫用及控制成本（照 /api/seo-geo-audit 做法）：同源 + 填表時間 + Honeypot + Turnstile
 *      + 每 IP 每日 5 次 + 全站每日上限 + 每日 OpenRouter 費用上限（預設 US$1）。
 *   3. 同一段草稿（＋行業、身份、目標）AI 結果快取 7 日，第二次唔扣費。
 *   4. 完成後電郵草稿、分數同 AI 建議到 info@adwire.com.hk 方便跟進；lead 記錄存 KV 90 日。
 */

import { validateSubmissionEnvelope, verifyHumanToken } from "../../lib/form-security.ts";
import { hkDateKey } from "../../lib/ai-visibility.ts";
import {
  DEFAULT_AUDIT_MODEL,
  FALLBACK_AUDIT_MODEL,
  cleanInput,
  estimateCallMicroUsd,
  normaliseEmail,
  normalisePhone,
} from "../../lib/seo-geo-audit.ts";
import {
  INDUSTRIES,
  POST_CHECK_LIMITS,
  analysePost,
  buildPostAiPrompt,
  buildPostCacheSignature,
  buildPostCheckEmailHtml,
  countChars,
  normaliseDraft,
  parsePostAiAdvice,
  type PostAiAdvice,
  type PostAuthor,
  type PostGoal,
} from "../../lib/threads-post-check.ts";

interface KVNamespace {
  get(key: string): Promise<string | null>;
  put(key: string, value: string, opts?: { expirationTtl?: number }): Promise<void>;
}

interface Env {
  OPENROUTER_API_KEY?: string;
  THREADS_CHECK_MODEL?: string;
  THREADS_CHECK_DAILY_CAP?: string;
  THREADS_CHECK_DAILY_BUDGET_USD?: string;
  TURNSTILE_SECRET?: string;
  ENQUIRIES?: KVNamespace;
  RESEND_API_KEY?: string;
  MAIL_TO?: string;
  MAIL_FROM?: string;
}

interface PagesContext {
  request: Request;
  env: Env;
}

const OPENROUTER_URL = "https://openrouter.ai/api/v1/chat/completions";
const AUTHORS: PostAuthor[] = ["brand", "personal", "koc"];
const GOALS: PostGoal[] = ["discussion", "awareness", "enquiry"];

function json(body: Record<string, unknown>, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" },
  });
}

function bounded(raw: string | undefined, def: number, hardMax: number, scale = 1): number {
  const n = Number(raw);
  if (!Number.isFinite(n) || n <= 0) return def;
  return Math.min(Math.round(n * scale), hardMax);
}

async function sha256Hex(input: string): Promise<string> {
  const hash = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(input));
  return Array.from(new Uint8Array(hash)).map((b) => b.toString(16).padStart(2, "0")).join("");
}

async function callOpenRouter(env: Env, model: string, system: string, user: string): Promise<{ content: string | null; microUsd: number }> {
  if (!env.OPENROUTER_API_KEY) return { content: null, microUsd: 0 };
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 25_000);
  try {
    const res = await fetch(OPENROUTER_URL, {
      method: "POST",
      signal: ctrl.signal,
      headers: {
        Authorization: `Bearer ${env.OPENROUTER_API_KEY.trim()}`,
        "Content-Type": "application/json",
        "HTTP-Referer": "https://adwire.com.hk",
        "X-Title": "ADWire Threads Post Check",
      },
      body: JSON.stringify({
        model,
        temperature: 0.5,
        max_tokens: 1400,
        response_format: { type: "json_object" },
        messages: [
          { role: "system", content: system },
          { role: "user", content: user },
        ],
      }),
    });
    if (!res.ok) {
      console.error("[threads-post-check] OpenRouter HTTP", res.status, model);
      return { content: null, microUsd: 0 };
    }
    const data = (await res.json()) as {
      choices?: { message?: { content?: string } }[];
      usage?: { prompt_tokens?: number; completion_tokens?: number; cost?: number; total_cost?: number };
    };
    const content = data.choices?.[0]?.message?.content ?? null;
    return { content, microUsd: content ? estimateCallMicroUsd(model, data.usage) : 0 };
  } catch (e) {
    console.error("[threads-post-check] OpenRouter error", (e as Error)?.name, model);
    return { content: null, microUsd: 0 };
  } finally {
    clearTimeout(timer);
  }
}

async function notify(env: Env, subject: string, html: string, replyTo: string): Promise<void> {
  if (!env.RESEND_API_KEY) return;
  try {
    await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${env.RESEND_API_KEY.trim()}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: env.MAIL_FROM || "ADWire Website <website@adwire.com.hk>",
        to: [env.MAIL_TO || "info@adwire.com.hk"],
        ...(replyTo ? { reply_to: replyTo } : {}),
        subject,
        html,
      }),
    });
  } catch (e) {
    console.error("[threads-post-check] Resend notify failed", (e as Error)?.message);
  }
}

export async function onRequestPost({ request, env }: PagesContext): Promise<Response> {
  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return json({ success: false, message: "資料格式不正確。" }, 400);
  }

  const envelope = validateSubmissionEnvelope(request, body);
  if (!envelope.ok) return json({ success: false, message: envelope.message }, envelope.status || 400);
  if (cleanInput(body.website2, 100) !== "") return json({ success: false, message: "請稍後再試。" }, 400);

  const text = normaliseDraft(body.text);
  const chars = countChars(text);
  if (chars < POST_CHECK_LIMITS.minChars) {
    return json({ success: false, message: "請貼上最少 10 個字的草稿。" }, 400);
  }
  const industry = INDUSTRIES.some((i) => i.id === body.industry) ? String(body.industry) : "other";
  const author: PostAuthor = AUTHORS.includes(body.author as PostAuthor) ? (body.author as PostAuthor) : "brand";
  const goal: PostGoal = GOALS.includes(body.goal as PostGoal) ? (body.goal as PostGoal) : "discussion";

  const name = cleanInput(body.name, POST_CHECK_LIMITS.name);
  const rawPhone = cleanInput(body.whatsapp, POST_CHECK_LIMITS.phone);
  const rawEmail = cleanInput(body.email, POST_CHECK_LIMITS.email);
  const phone = normalisePhone(rawPhone);
  const email = normaliseEmail(rawEmail);
  if (!rawPhone && !rawEmail) {
    return json({ success: false, message: "請填寫 WhatsApp 電話或電郵（最少一項），我們先可以發送 AI 建議。" }, 400);
  }
  if (rawPhone && !phone.valid) return json({ success: false, message: "請輸入有效的 WhatsApp 電話號碼（例如 9123 4567）。" }, 400);
  if (rawEmail && !email.valid) return json({ success: false, message: "請輸入有效的電郵地址。" }, 400);

  const ip = request.headers.get("cf-connecting-ip") || "";
  if (env.TURNSTILE_SECRET) {
    const human = await verifyHumanToken({
      token: cleanInput(body.turnstileToken, 4096),
      secret: env.TURNSTILE_SECRET,
      ip,
      expectedHostname: new URL(request.headers.get("origin")!).hostname,
    });
    if (human.status === "failed") return json({ success: false, message: "人機驗證失敗，請重新整理頁面再試。" }, 400);
  }

  const report = analysePost(text, { industry, author, goal });
  const kv = env.ENQUIRIES;
  const day = hkDateKey();
  const cacheKey = `tpc:v1:text:${await sha256Hex(buildPostCacheSignature(text, industry, author, goal))}`;
  const spendKey = `tpc:spend-usd:${day}`;
  const budget = bounded(env.THREADS_CHECK_DAILY_BUDGET_USD, POST_CHECK_LIMITS.defaultDailyBudgetMicroUsd, POST_CHECK_LIMITS.hardMaxDailyBudgetMicroUsd, 1_000_000);

  let advice: PostAiAdvice | null = null;
  let cached = false;

  if (kv) {
    try {
      const hit = await kv.get(cacheKey);
      if (hit) {
        advice = JSON.parse(hit) as PostAiAdvice;
        cached = true;
      } else {
        if (Number((await kv.get(spendKey)) || 0) >= budget) {
          return json({ success: false, limited: true, message: "今日免費 AI 建議名額已滿。上面的規則檢查結果照樣有效；想即日有人睇，可以直接 WhatsApp 我們。" }, 429);
        }
        const ipKey = `tpc:ip:${day}:${ip}`;
        const ipCount = Number((await kv.get(ipKey)) || 0);
        if (ipCount >= POST_CHECK_LIMITS.perIpPerDay) {
          return json({ success: false, limited: true, message: "今日 AI 建議次數已達上限，聽日再試，或者直接 WhatsApp 我們幫你睇。" }, 429);
        }
        const dayKey = `tpc:day:${day}`;
        const dayCount = Number((await kv.get(dayKey)) || 0);
        if (dayCount >= bounded(env.THREADS_CHECK_DAILY_CAP, POST_CHECK_LIMITS.defaultDailyCap, POST_CHECK_LIMITS.hardMaxDaily)) {
          return json({ success: false, limited: true, message: "今日免費 AI 建議名額已滿，聽日再試，或者直接 WhatsApp 我們幫你睇。" }, 429);
        }
        await kv.put(ipKey, String(ipCount + 1), { expirationTtl: 60 * 60 * 26 });
        await kv.put(dayKey, String(dayCount + 1), { expirationTtl: 60 * 60 * 26 });
      }
    } catch {
      // KV 異常唔阻斷
    }
  }

  if (!advice && env.OPENROUTER_API_KEY) {
    const { system, user } = buildPostAiPrompt(text, report, { industry, author, goal });
    const primary = cleanInput(env.THREADS_CHECK_MODEL, 80) || DEFAULT_AUDIT_MODEL;
    let spent = 0;
    let res = await callOpenRouter(env, primary, system, user);
    spent += res.microUsd;
    advice = res.content ? parsePostAiAdvice(res.content, primary) : null;
    if (!advice && primary !== FALLBACK_AUDIT_MODEL) {
      res = await callOpenRouter(env, FALLBACK_AUDIT_MODEL, system, user);
      spent += res.microUsd;
      advice = res.content ? parsePostAiAdvice(res.content, FALLBACK_AUDIT_MODEL) : null;
    }
    if (kv) {
      try {
        if (spent > 0) {
          const cur = Number((await kv.get(spendKey)) || 0);
          await kv.put(spendKey, String(cur + spent), { expirationTtl: 60 * 60 * 26 });
        }
        if (advice) await kv.put(cacheKey, JSON.stringify(advice), { expirationTtl: POST_CHECK_LIMITS.textCacheSeconds });
      } catch {
        // non-fatal
      }
    }
  }

  if (kv) {
    try {
      await kv.put(
        `tpc:lead:${crypto.randomUUID()}`,
        JSON.stringify({ name, whatsapp: phone.display, email: email.display, industry, author, goal, score: report.total, ai: Boolean(advice), at: new Date().toISOString() }),
        { expirationTtl: 60 * 60 * 24 * 90 }
      );
    } catch {
      // non-fatal
    }
  }

  await notify(
    env,
    `【Threads 帖文健檢】${report.total} 分｜${INDUSTRIES.find((i) => i.id === industry)?.label ?? "其他"}｜${phone.display || email.display}`,
    buildPostCheckEmailHtml(text, report, advice, { name, phone: phone.display, email: email.display, industry, author, goal, cached }),
    email.valid ? email.display : ""
  );

  if (!advice) {
    return json({ success: false, message: "AI 建議暫時未能生成，上面的規則檢查結果照樣有效。我們已收到你的草稿，可以直接 WhatsApp 我們跟進。" }, 502);
  }
  return json({ success: true, cached, advice });
}
