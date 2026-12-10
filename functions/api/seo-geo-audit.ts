/**
 * Cloudflare Pages Function — POST /api/seo-geo-audit
 * 免費網站 SEO 及 GEO（AI 搜尋）即時檢測後端引擎：
 *   1. 實時連線抓取目標網站首頁 HTML、/robots.txt、/sitemap.xml 及 /llms.txt，量度真實 TTFB 與技術信號。
 *   2. 呼叫 OpenRouter AI 模型，根據實測事實生成專屬香港繁體中文診斷報告（零捏造，支援優雅降級）。
 *   3. 防濫用：同源校驗 + Honeypot + Turnstile + KV 快取（6 小時）+ 每 IP／全站每日上限。
 */

import { validateSubmissionEnvelope, verifyHumanToken } from "../../lib/form-security.ts";
import { hkDateKey } from "../../lib/ai-visibility.ts";
import {
  DEFAULT_AUDIT_MODEL,
  FALLBACK_AUDIT_MODEL,
  SEOGEO_LIMITS,
  buildAiAuditPrompt,
  buildBaselineReport,
  cleanInput,
  extractSiteSignals,
  mergeAiAnalysis,
  normaliseAuditTarget,
  type RawCrawlData,
  type SeoGeoAuditReport,
} from "../../lib/seo-geo-audit.ts";

interface KVNamespace {
  get(key: string): Promise<string | null>;
  put(key: string, value: string, opts?: { expirationTtl?: number }): Promise<void>;
}

interface Env {
  OPENROUTER_API_KEY?: string;
  SEOGEO_MODEL?: string;
  SEOGEO_DAILY_CAP?: string;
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
const CRAWL_UA = "Mozilla/5.0 (compatible; ADWireSEOChecker/1.0; +https://adwire.com.hk/seo-geo-check/)";

function json(body: Record<string, unknown>, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" },
  });
}

function getDailyCap(raw?: string): number {
  const n = Number(raw);
  if (!Number.isFinite(n) || n <= 0) return SEOGEO_LIMITS.defaultDailyCap;
  return Math.min(Math.floor(n), SEOGEO_LIMITS.hardMaxDaily);
}

async function fetchLimited(url: string, timeoutMs: number, maxBytes: number): Promise<{
  status: number;
  finalUrl: string;
  ttfbMs: number;
  text: string;
  bytes: number;
  serverHeader: string;
  xPoweredBy: string;
}> {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), timeoutMs);
  const started = Date.now();
  try {
    const res = await fetch(url, {
      method: "GET",
      redirect: "follow",
      signal: ctrl.signal,
      headers: {
        "User-Agent": CRAWL_UA,
        Accept: "text/html,application/xhtml+xml,application/xml;q=0.9,text/plain;q=0.8,*/*;q=0.5",
        "Accept-Language": "zh-HK,zh-TW;q=0.9,en;q=0.8",
      },
    });
    const ttfbMs = Math.max(1, Date.now() - started);
    const buf = await res.arrayBuffer();
    const sliced = buf.byteLength > maxBytes ? buf.slice(0, maxBytes) : buf;
    const text = new TextDecoder("utf-8", { fatal: false }).decode(sliced);
    return {
      status: res.status,
      finalUrl: res.url || url,
      ttfbMs,
      text,
      bytes: buf.byteLength,
      serverHeader: res.headers.get("server") || "",
      xPoweredBy: res.headers.get("x-powered-by") || "",
    };
  } catch {
    return { status: 0, finalUrl: url, ttfbMs: Date.now() - started, text: "", bytes: 0, serverHeader: "", xPoweredBy: "" };
  } finally {
    clearTimeout(timer);
  }
}

async function callOpenRouter(env: Env, model: string, system: string, user: string): Promise<string | null> {
  if (!env.OPENROUTER_API_KEY) return null;
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 28_000);
  try {
    const res = await fetch(OPENROUTER_URL, {
      method: "POST",
      signal: ctrl.signal,
      headers: {
        Authorization: `Bearer ${env.OPENROUTER_API_KEY.trim()}`,
        "Content-Type": "application/json",
        "HTTP-Referer": "https://adwire.com.hk",
        "X-Title": "ADWire SEO & GEO Instant Checker",
      },
      body: JSON.stringify({
        model,
        temperature: 0.25,
        max_tokens: 1800,
        response_format: { type: "json_object" },
        messages: [
          { role: "system", content: system },
          { role: "user", content: user },
        ],
      }),
    });
    if (!res.ok) {
      console.error("[seo-geo-audit] OpenRouter HTTP", res.status, model);
      return null;
    }
    const data = (await res.json()) as { choices?: { message?: { content?: string } }[] };
    return data.choices?.[0]?.message?.content ?? null;
  } catch (e) {
    console.error("[seo-geo-audit] OpenRouter error", (e as Error)?.name, model);
    return null;
  } finally {
    clearTimeout(timer);
  }
}

async function notifyIfContact(env: Env, report: SeoGeoAuditReport, contact: string): Promise<void> {
  if (!env.RESEND_API_KEY || !contact) return;
  try {
    await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${env.RESEND_API_KEY.trim()}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: env.MAIL_FROM || "ADWire Website <website@adwire.com.hk>",
        to: [env.MAIL_TO || "info@adwire.com.hk"],
        subject: `即時 SEO／GEO 網站檢測：${report.host}（SEO ${report.seoScore} / GEO ${report.geoScore}）`,
        text: [
          `網站：${report.finalUrl}`,
          `聯絡資料：${contact}`,
          `偵測架構：${report.signals.cms}（${report.signals.cmsHints.join(", ") || "無額外特徵"}）`,
          `回應速度 TTFB：${report.signals.ttfbMs} ms`,
          `SEO 分數：${report.seoScore}/100｜GEO 技術分數：${report.geoScore}/100（等級 ${report.grade}）`,
          `關鍵缺口數：${report.criticalGaps.length} 項`,
        ].join("\n"),
      }),
    });
  } catch {
    // non-fatal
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

  const target = normaliseAuditTarget(cleanInput(body.url, SEOGEO_LIMITS.website));
  if (!target) {
    return json({ success: false, message: "請輸入有效公開網址，例如 example.com.hk。" }, 400);
  }
  const contact = cleanInput(body.contact, SEOGEO_LIMITS.contact);
  const ip = request.headers.get("cf-connecting-ip") || "";

  // 非互動 Turnstile 驗證（如環境有配置 secret）
  if (env.TURNSTILE_SECRET) {
    const human = await verifyHumanToken({
      token: cleanInput(body.turnstileToken, 4096),
      secret: env.TURNSTILE_SECRET,
      ip,
      expectedHostname: new URL(request.headers.get("origin")!).hostname,
    });
    if (human.status === "failed") {
      return json({ success: false, message: "人機驗證失敗，請重新整理頁面再試。" }, 400);
    }
  }

  const kv = env.ENQUIRIES;
  const day = hkDateKey();
  const cacheKey = `seogeo:domain:${target.host}`;

  if (kv) {
    try {
      const cached = await kv.get(cacheKey);
      if (cached) {
        const report = JSON.parse(cached) as SeoGeoAuditReport;
        if (contact) {
          await kv.put(`seogeo:lead:${crypto.randomUUID()}`, JSON.stringify({ host: target.host, contact, cached: true, at: new Date().toISOString() }), { expirationTtl: 60 * 60 * 24 * 90 });
          await notifyIfContact(env, report, contact);
        }
        return json({ success: true, cached: true, report });
      }
      const ipKey = `seogeo:ip:${day}:${ip}`;
      const ipCount = Number((await kv.get(ipKey)) || 0);
      if (ipCount >= SEOGEO_LIMITS.perIpPerDay) {
        return json({ success: false, message: "今日免費檢測次數已達上限，請明天再試，或直接填表安排人工深入檢查。" }, 429);
      }
      const dayKey = `seogeo:day:${day}`;
      const dayCount = Number((await kv.get(dayKey)) || 0);
      if (dayCount >= getDailyCap(env.SEOGEO_DAILY_CAP)) {
        return json({ success: false, message: "今日免費檢測名額已滿，請明天再試，或直接填表預約專人分析。" }, 429);
      }
      await kv.put(ipKey, String(ipCount + 1), { expirationTtl: 60 * 60 * 26 });
      await kv.put(dayKey, String(dayCount + 1), { expirationTtl: 60 * 60 * 26 });
    } catch {
      // KV 異常不阻斷即時掃描
    }
  }

  // 1. 平行實時抓取主頁 + robots.txt + sitemap.xml + llms.txt
  const originBase = new URL(target.url).origin;
  let [mainRes, robotsRes, sitemapRes, llmsRes] = await Promise.all([
    fetchLimited(target.url, 11_000, SEOGEO_LIMITS.maxHtmlBytes),
    fetchLimited(`${originBase}/robots.txt`, 5_000, 60_000),
    fetchLimited(`${originBase}/sitemap.xml`, 6_000, 300_000),
    fetchLimited(`${originBase}/llms.txt`, 4_000, 20_000),
  ]);

  // 若 https 失敗嘗試 http 備援（檢查未裝 SSL 嘅舊站）
  if (mainRes.status === 0) {
    const httpUrl = target.url.replace(/^https:/i, "http:");
    mainRes = await fetchLimited(httpUrl, 9_000, SEOGEO_LIMITS.maxHtmlBytes);
  }

  if (mainRes.status === 0 || mainRes.status >= 500 || !mainRes.text) {
    return json({
      success: false,
      message: `暫時未能連線至 ${target.host}（可能網站設有嚴格防火牆攔截自動掃描或伺服器無回應）。歡迎直接填表留低網址，由我們的工程師以真實瀏覽器免費幫你人手檢查。`,
    }, 422);
  }

  const rawCrawl: RawCrawlData = {
    requestedUrl: target.url,
    finalUrl: mainRes.finalUrl,
    host: target.host,
    httpStatus: mainRes.status,
    isHttps: mainRes.finalUrl.startsWith("https://"),
    ttfbMs: mainRes.ttfbMs,
    htmlBytes: mainRes.bytes,
    serverHeader: mainRes.serverHeader,
    xPoweredBy: mainRes.xPoweredBy,
    html: mainRes.text,
    robotsStatus: robotsRes.status,
    robotsText: robotsRes.text,
    sitemapStatus: sitemapRes.status,
    sitemapText: sitemapRes.text,
    llmsStatus: llmsRes.status,
  };

  const signals = extractSiteSignals(rawCrawl);
  let report = buildBaselineReport(signals, "rule-engine");

  // 2. 呼叫 OpenRouter AI 進行實測深度診斷（帶備援模型，失敗自動沿用確定性報告）
  if (env.OPENROUTER_API_KEY) {
    const { system, user } = buildAiAuditPrompt(report);
    const primaryModel = cleanInput(env.SEOGEO_MODEL, 80) || DEFAULT_AUDIT_MODEL;
    let aiText = await callOpenRouter(env, primaryModel, system, user);
    let usedModel = primaryModel;
    if (!aiText && primaryModel !== FALLBACK_AUDIT_MODEL) {
      aiText = await callOpenRouter(env, FALLBACK_AUDIT_MODEL, system, user);
      usedModel = FALLBACK_AUDIT_MODEL;
    }
    if (aiText) {
      report = mergeAiAnalysis(report, aiText, usedModel);
    }
  }

  if (kv) {
    try {
      await kv.put(cacheKey, JSON.stringify(report), { expirationTtl: SEOGEO_LIMITS.domainCacheSeconds });
      await kv.put(
        `seogeo:lead:${crypto.randomUUID()}`,
        JSON.stringify({
          host: target.host,
          cms: report.signals.cms,
          seoScore: report.seoScore,
          geoScore: report.geoScore,
          contact: contact || "",
          at: report.scannedAt,
        }),
        { expirationTtl: 60 * 60 * 24 * 90 }
      );
    } catch {
      // non-fatal
    }
  }
  if (contact) await notifyIfContact(env, report, contact);

  return json({ success: true, cached: false, report });
}
