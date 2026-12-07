/**
 * Cloudflare Pages Function — POST /api/ai-visibility
 * 免費 AI 可見度檢查（2026-12-07 新增）。邏輯見 lib/ai-visibility.ts。
 *
 * 防濫用（由外到內，全部 fail-closed）：
 *   1. 來源網域 + 最短填表時間（validateSubmissionEnvelope）+ honeypot
 *   2. Turnstile 伺服器端驗證（同聯絡表格同一個 widget）
 *   3. 必須留聯絡方法（亦當作查詢存入 KV）
 *   4. 同一網址 7 日內只跑一次 → 返回快取報告，唔再燒 credit
 *   5. 同一 IP 每日最多 2 次
 *   6. 全站每日上限（AIVIS_DAILY_CAP，預設 30，硬上限 200）
 *   7. OpenRouter key 本身要設每日消費上限（喺 OpenRouter 後台設定）
 * KV 係最終一致，極端併發下計數可能少計幾次，所以第 7 層係最後保險。
 */

import { validateSubmissionEnvelope, verifyHumanToken } from "../../lib/form-security.ts";
import {
  AIVIS_LIMITS,
  DEFAULT_MODEL,
  SYSTEM_PROMPT,
  analyse,
  buildQuestions,
  cleanText,
  dailyCap,
  hkDateKey,
  isValidContact,
  normaliseHost,
  parseOpenRouter,
  type AnswerResult,
  type VisibilityReport,
} from "../../lib/ai-visibility.ts";

interface KVNamespace {
  get(key: string): Promise<string | null>;
  put(key: string, value: string, opts?: { expirationTtl?: number }): Promise<void>;
}

interface Env {
  OPENROUTER_API_KEY?: string;
  AIVIS_MODEL?: string;
  AIVIS_DAILY_CAP?: string;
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
const CALL_TIMEOUT_MS = 40_000;

function json(body: Record<string, unknown>, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" },
  });
}

async function ask(env: Env, model: string, question: string): Promise<AnswerResult> {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), CALL_TIMEOUT_MS);
  try {
    const res = await fetch(OPENROUTER_URL, {
      method: "POST",
      signal: ctrl.signal,
      headers: {
        Authorization: `Bearer ${env.OPENROUTER_API_KEY}`,
        "Content-Type": "application/json",
        "HTTP-Referer": "https://adwire.com.hk",
        "X-Title": "ADWire AI Visibility Check",
      },
      body: JSON.stringify({
        model,
        max_tokens: AIVIS_LIMITS.maxTokens,
        messages: [
          { role: "system", content: SYSTEM_PROMPT },
          { role: "user", content: question },
        ],
        tools: [{ type: "openrouter:web_search" }],
      }),
    });
    if (!res.ok) {
      console.error("[ai-visibility] OpenRouter HTTP", res.status);
      return { question, answer: "", citations: [], error: true };
    }
    return parseOpenRouter(question, await res.json());
  } catch (e) {
    console.error("[ai-visibility] OpenRouter error", (e as Error)?.name);
    return { question, answer: "", citations: [], error: true };
  } finally {
    clearTimeout(timer);
  }
}

async function notify(env: Env, lead: Record<string, string>, report: VisibilityReport | null): Promise<void> {
  if (!env.RESEND_API_KEY) return;
  const lines = [
    "新的免費 AI 可見度檢查：",
    `公司：${lead.company}`,
    `網站：${lead.host}`,
    `服務：${lead.service}`,
    `聯絡：${lead.contact}`,
    report ? `分數：${report.score}（${report.mentionedCount}/${report.answeredCount} 條問題有提及）` : "（返回快取報告）",
  ];
  try {
    await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${env.RESEND_API_KEY.trim()}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: env.MAIL_FROM || "ADWire Website <website@adwire.com.hk>",
        to: [env.MAIL_TO || "info@adwire.com.hk"],
        subject: `AI 可見度檢查：${lead.company}`,
        text: lines.join("\n"),
      }),
    });
  } catch {
    // 通知失敗唔影響用戶；lead 已存入 KV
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
  // honeypot：機械人先會填
  if (cleanText(body.website2, 100) !== "") return json({ success: false, message: "請稍後再試。" }, 400);

  const company = cleanText(body.company, AIVIS_LIMITS.company);
  const host = normaliseHost(cleanText(body.site, AIVIS_LIMITS.website));
  const service = cleanText(body.service, AIVIS_LIMITS.service);
  const contact = cleanText(body.contact, AIVIS_LIMITS.contact);
  if (company.length < 2) return json({ success: false, message: "請填寫公司或品牌名稱。" }, 400);
  if (!host) return json({ success: false, message: "請填寫有效網址，例如 example.com.hk。" }, 400);
  if (service.length < 2) return json({ success: false, message: "請填寫主要服務或產品。" }, 400);
  if (!isValidContact(contact)) return json({ success: false, message: "請留下有效電郵或 WhatsApp 號碼。" }, 400);

  if (!env.ENQUIRIES || !env.OPENROUTER_API_KEY) {
    return json({ success: false, code: "unavailable", message: "檢查服務暫時未開放，請 WhatsApp 我們安排人手檢查。" }, 503);
  }

  const ip = request.headers.get("cf-connecting-ip") || "";
  const human = await verifyHumanToken({
    token: cleanText(body.turnstileToken, 4096),
    secret: env.TURNSTILE_SECRET,
    ip,
    expectedHostname: new URL(request.headers.get("origin")!).hostname,
  });
  if (human.status === "unavailable") return json({ success: false, message: "人機驗證服務暫時不可用，請稍後再試。" }, 503);
  if (human.status === "failed") return json({ success: false, message: "人機驗證失敗，請重新整理頁面再試。" }, 400);

  const kv = env.ENQUIRIES;
  const day = hkDateKey();
  const lead = { company, host, service, contact, ip, at: new Date().toISOString() };

  try {
    // 4. 網址快取
    const cached = await kv.get(`aivis:domain:${host}`);
    if (cached) {
      await kv.put(`aivis:lead:${crypto.randomUUID()}`, JSON.stringify({ ...lead, cached: true }), { expirationTtl: 60 * 60 * 24 * 90 });
      await notify(env, lead, null);
      return json({ success: true, cached: true, report: JSON.parse(cached) });
    }
    // 5. 每 IP 每日
    const ipKey = `aivis:ip:${day}:${ip}`;
    const ipCount = Number((await kv.get(ipKey)) || 0);
    if (ipCount >= AIVIS_LIMITS.perIpPerDay) {
      return json({ success: false, message: "今日檢查次數已滿，請明天再試，或 WhatsApp 我們。" }, 429);
    }
    // 6. 全站每日
    const dayKey = `aivis:day:${day}`;
    const dayCount = Number((await kv.get(dayKey)) || 0);
    if (dayCount >= dailyCap(env.AIVIS_DAILY_CAP)) {
      return json({ success: false, message: "今日免費名額已滿，請明天再試，或 WhatsApp 我們安排人手檢查。" }, 429);
    }
    // 先計數再呼叫 AI：就算之後失敗都計一次，避免重試洗 credit
    await kv.put(ipKey, String(ipCount + 1), { expirationTtl: 60 * 60 * 26 });
    await kv.put(dayKey, String(dayCount + 1), { expirationTtl: 60 * 60 * 26 });
  } catch {
    return json({ success: false, message: "檢查服務暫時不可用，請稍後再試。" }, 503);
  }

  const model = cleanText(env.AIVIS_MODEL, 80) || DEFAULT_MODEL;
  const input = { company, host, service };
  const answers = await Promise.all(buildQuestions(input).map((q) => ask(env, model, q)));
  const report = analyse(input, answers, model);

  if (report.answeredCount === 0) {
    return json({ success: false, message: "AI 服務暫時未能回應，請稍後再試，或 WhatsApp 我們。" }, 502);
  }

  try {
    await kv.put(`aivis:domain:${host}`, JSON.stringify(report), { expirationTtl: AIVIS_LIMITS.domainCacheSeconds });
    await kv.put(`aivis:lead:${crypto.randomUUID()}`, JSON.stringify({ ...lead, score: report.score }), { expirationTtl: 60 * 60 * 24 * 90 });
  } catch {
    // 報告照樣回傳
  }
  await notify(env, lead, report);
  return json({ success: true, cached: false, report });
}

