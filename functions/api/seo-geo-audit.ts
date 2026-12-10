/**
 * Cloudflare Pages Function — POST /api/seo-geo-audit
 * 免費網站 SEO 及 GEO（AI 搜尋）即時檢測後端引擎（v3）：
 *   1. 必填聯絡資料（WhatsApp 電話或電郵至少一項）＋格式驗證。
 *   2. 重複檢測攔截：同一「網址＋電話＋電郵」30 日內重複提交直接回覆「你之前已經檢測咗」並引導 WhatsApp。
 *   3. 嚴格防刷與預算控制：同源校驗 + Honeypot + Turnstile + KV 網域快取（6 小時）+ 每 IP 每日上限 + 每日 OpenRouter 費用硬上限 US$1.00。
 *   4. 實時抓取首頁 HTML、/robots.txt、/sitemap.xml 及 /llms.txt，偵測架構、5 大追蹤碼（GA4/GTM/Google Ads/Meta Pixel/CAPI 線索）及 AI 爬蟲。
 *   5. 檢測完成即時寄送完整 HTML＋附件分析報告電郵至 info@adwire.com.hk 方便團隊跟進。
 */

import { validateSubmissionEnvelope, verifyHumanToken } from "../../lib/form-security.ts";
import { hkDateKey } from "../../lib/ai-visibility.ts";
import {
  DEFAULT_AUDIT_MODEL,
  FALLBACK_AUDIT_MODEL,
  SEOGEO_LIMITS,
  buildAiAuditPrompt,
  buildBaselineReport,
  buildDedupSignature,
  buildNotificationEmailHtml,
  cleanInput,
  estimateCallMicroUsd,
  extractSiteSignals,
  mergeAiAnalysis,
  normaliseAuditTarget,
  normaliseEmail,
  normalisePhone,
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
  SEOGEO_DAILY_BUDGET_USD?: string;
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

function getDailyBudgetMicroUsd(raw?: string): number {
  const n = Number(raw);
  if (!Number.isFinite(n) || n <= 0) return SEOGEO_LIMITS.defaultDailyBudgetMicroUsd;
  return Math.min(Math.round(n * 1_000_000), SEOGEO_LIMITS.hardMaxDailyBudgetMicroUsd);
}

async function sha256Hex(input: string): Promise<string> {
  const bytes = new TextEncoder().encode(input);
  const hash = await crypto.subtle.digest("SHA-256", bytes);
  return Array.from(new Uint8Array(hash))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

function utf8ToBase64(text: string): string {
  const bytes = new TextEncoder().encode(text);
  let bin = "";
  const chunkSize = 0x8000;
  for (let i = 0; i < bytes.length; i += chunkSize) {
    bin += String.fromCharCode(...bytes.subarray(i, i + chunkSize));
  }
  return btoa(bin);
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

interface OpenRouterResult {
  content: string | null;
  microUsd: number;
}

async function callOpenRouter(env: Env, model: string, system: string, user: string): Promise<OpenRouterResult> {
  if (!env.OPENROUTER_API_KEY) return { content: null, microUsd: 0 };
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
        max_tokens: 2100,
        response_format: { type: "json_object" },
        messages: [
          { role: "system", content: system },
          { role: "user", content: user },
        ],
      }),
    });
    if (!res.ok) {
      console.error("[seo-geo-audit] OpenRouter HTTP", res.status, model);
      return { content: null, microUsd: 0 };
    }
    const data = (await res.json()) as {
      choices?: { message?: { content?: string } }[];
      usage?: { prompt_tokens?: number; completion_tokens?: number; cost?: number; total_cost?: number };
    };
    const content = data.choices?.[0]?.message?.content ?? null;
    const microUsd = content ? estimateCallMicroUsd(model, data.usage) : 0;
    return { content, microUsd };
  } catch (e) {
    console.error("[seo-geo-audit] OpenRouter error", (e as Error)?.name, model);
    return { content: null, microUsd: 0 };
  } finally {
    clearTimeout(timer);
  }
}

async function notifyInfoEmail(
  env: Env,
  report: SeoGeoAuditReport,
  lead: { phoneDisplay: string; phoneKey: string; email: string; cached: boolean }
): Promise<void> {
  if (!env.RESEND_API_KEY) return;
  try {
    const html = buildNotificationEmailHtml(report, lead);
    const t = report.signals.tracking;
    const text = [
      `【ADWire 免費 SEO／GEO 網站檢測新查詢】`,
      `網站：${report.finalUrl}`,
      `WhatsApp／電話：${lead.phoneDisplay || "未填寫"}`,
      `電郵：${lead.email || "未填寫"}`,
      `偵測架構：${report.signals.cms}（${report.signals.cmsHints.join(", ") || "無額外特徵"}）`,
      `回應速度 TTFB：${report.signals.ttfbMs} ms`,
      `SEO 分數：${report.seoScore}/100｜GEO 分數：${report.geoScore}/100（綜合等級 ${report.grade}）`,
      ``,
      `【五大追蹤碼偵測】`,
      `- GA4：${t.hasGa4 ? t.ga4Ids.join(", ") || "已偵測" : "未偵測到"}`,
      `- GTM：${t.hasGtm ? t.gtmIds.join(", ") || "已偵測" : "未偵測到"}`,
      `- Google Ads 轉換碼：${t.hasGoogleAdsConversion ? t.googleAdsIds.join(", ") || "已偵測" : "未偵測到"}`,
      `- Meta Pixel：${t.hasMetaPixel ? t.metaPixelIds.join(", ") || "已偵測" : "未偵測到"}`,
      `- Meta CAPI 線索：${t.hasMetaCapiSignals ? t.metaCapiHints.join("、") : "未見前端線索（需核實 Events Manager）"}`,
      ``,
      `【SEO 改善建議】`,
      ...report.seoRecommendations.map((r) => `- [${r.priority}] ${r.title}：${r.detail}`),
      ``,
      `【GEO（AI 搜尋）改善建議】`,
      ...report.geoRecommendations.map((r) => `- [${r.priority}] ${r.title}：${r.detail}`),
      ``,
      `【架構升級建議】`,
      `${report.architectureUpgrade.headline} — ${report.architectureUpgrade.summary}`,
    ].join("\n");

    const safeFileHost = report.host.replace(/[^a-z0-9.-]/gi, "_");
    await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${env.RESEND_API_KEY.trim()}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: env.MAIL_FROM || "ADWire Website <website@adwire.com.hk>",
        to: [env.MAIL_TO || "info@adwire.com.hk"],
        ...(lead.email ? { reply_to: lead.email } : {}),
        subject: `【即時 SEO／GEO 檢測】${report.host}（SEO ${report.seoScore} / GEO ${report.geoScore}｜${report.signals.cms}）`,
        html,
        text,
        attachments: [
          {
            filename: `ADWire-SEO-GEO-Report-${safeFileHost}.html`,
            content: utf8ToBase64(html),
          },
        ],
      }),
    });
  } catch (e) {
    console.error("[seo-geo-audit] Resend notify failed", (e as Error)?.message);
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

  // 必填聯絡資料驗證（WhatsApp 電話或電郵至少填一項）
  const rawWhatsapp = cleanInput(body.whatsapp, SEOGEO_LIMITS.phone);
  const rawEmail = cleanInput(body.email, SEOGEO_LIMITS.email);
  const phone = normalisePhone(rawWhatsapp);
  const email = normaliseEmail(rawEmail);

  if (!rawWhatsapp && !rawEmail) {
    return json(
      { success: false, message: "請填寫 WhatsApp 電話或公司電郵（至少填寫一項），以便開始免費檢測。" },
      400
    );
  }
  if (rawWhatsapp && !phone.valid) {
    return json(
      { success: false, message: "請輸入有效的 WhatsApp 電話號碼（例如 9586 1027 或 +852 9586 1027）。" },
      400
    );
  }
  if (rawEmail && !email.valid) {
    return json(
      { success: false, message: "請輸入有效的電郵地址（例如 name@company.com.hk）。" },
      400
    );
  }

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
  const cacheKey = `seogeo:v3:domain:${target.host}`;
  const dedupHash = await sha256Hex(buildDedupSignature(target.host, phone.key, email.key));
  const dedupKey = `seogeo:dedup:${dedupHash}`;
  const spendKey = `seogeo:spend-usd:${day}`;
  const dailyBudgetMicroUsd = getDailyBudgetMicroUsd(env.SEOGEO_DAILY_BUDGET_USD);

  // 1. 檢查重複提交（網址＋電話＋電郵相同 → 立即攔截，不扣費、不重掃）
  if (kv) {
    try {
      const seen = await kv.get(dedupKey);
      if (seen) {
        return json(
          {
            success: false,
            duplicate: true,
            host: target.host,
            message: `你之前已經檢測過 ${target.host}。如需深入解讀報告、索取優化報價或重測改善進度，請直接 WhatsApp 我們查詢！`,
          },
          409
        );
      }

      // 2. 命中 6 小時同網域快取（不同客戶檢同一網站 → 0 API 費用，即時發送電郵通知＋記錄去重）
      const cached = await kv.get(cacheKey);
      if (cached) {
        const report = JSON.parse(cached) as SeoGeoAuditReport;
        await kv.put(dedupKey, new Date().toISOString(), { expirationTtl: SEOGEO_LIMITS.dedupSeconds });
        await kv.put(
          `seogeo:lead:${crypto.randomUUID()}`,
          JSON.stringify({
            host: target.host,
            whatsapp: phone.display,
            email: email.display,
            cms: report.signals.cms,
            seoScore: report.seoScore,
            geoScore: report.geoScore,
            cached: true,
            at: new Date().toISOString(),
          }),
          { expirationTtl: 60 * 60 * 24 * 90 }
        );
        await notifyInfoEmail(env, report, {
          phoneDisplay: phone.display,
          phoneKey: phone.key,
          email: email.display,
          cached: true,
        });
        return json({ success: true, cached: true, report });
      }

      // 3. 檢查每日 US$1.00 API 費用硬上限（未命中快取才需要新呼叫 AI）
      const spentMicroUsd = Number((await kv.get(spendKey)) || 0);
      if (spentMicroUsd >= dailyBudgetMicroUsd) {
        return json(
          {
            success: false,
            budgetExceeded: true,
            message: "今日免費 AI 網站檢測名額已滿，請明天再試，或直接 WhatsApp 我們安排工程師免費人手檢查。",
          },
          429
        );
      }

      // 4. 檢查每 IP 與全站每日請求次數上限
      const ipKey = `seogeo:ip:${day}:${ip}`;
      const ipCount = Number((await kv.get(ipKey)) || 0);
      if (ipCount >= SEOGEO_LIMITS.perIpPerDay) {
        return json(
          {
            success: false,
            message: "今日免費檢測次數已達上限，請明天再試，或直接 WhatsApp 我們安排專人免費深入檢查。",
          },
          429
        );
      }
      const dayKey = `seogeo:day:${day}`;
      const dayCount = Number((await kv.get(dayKey)) || 0);
      if (dayCount >= getDailyCap(env.SEOGEO_DAILY_CAP)) {
        return json(
          {
            success: false,
            message: "今日免費檢測名額已滿，請明天再試，或直接 WhatsApp 我們安排專人分析。",
          },
          429
        );
      }
      await kv.put(ipKey, String(ipCount + 1), { expirationTtl: 60 * 60 * 26 });
      await kv.put(dayKey, String(dayCount + 1), { expirationTtl: 60 * 60 * 26 });
    } catch {
      // KV 異常不阻斷即時掃描
    }
  }

  // 5. 平行實時抓取主頁 + robots.txt + sitemap.xml + llms.txt
  const originBase = new URL(target.url).origin;
  let [mainRes, robotsRes, sitemapRes, llmsRes] = await Promise.all([
    fetchLimited(target.url, 11_000, SEOGEO_LIMITS.maxHtmlBytes),
    fetchLimited(`${originBase}/robots.txt`, 5_000, 60_000),
    fetchLimited(`${originBase}/sitemap.xml`, 6_000, 300_000),
    fetchLimited(`${originBase}/llms.txt`, 4_000, 20_000),
  ]);

  if (mainRes.status === 0) {
    const httpUrl = target.url.replace(/^https:/i, "http:");
    mainRes = await fetchLimited(httpUrl, 9_000, SEOGEO_LIMITS.maxHtmlBytes);
  }

  if (mainRes.status === 0 || mainRes.status >= 500 || !mainRes.text) {
    return json(
      {
        success: false,
        message: `暫時未能連線至 ${target.host}（可能網站設有嚴格防火牆攔截自動掃描或伺服器無回應）。歡迎直接 WhatsApp 我們，由工程師以真實瀏覽器免費幫你人手檢查。`,
      },
      422
    );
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

  // 6. 呼叫 OpenRouter AI 進行實測深度診斷並累計每日真實消耗（微美元）
  let spentThisRequest = 0;
  if (env.OPENROUTER_API_KEY) {
    const { system, user } = buildAiAuditPrompt(report);
    const primaryModel = cleanInput(env.SEOGEO_MODEL, 80) || DEFAULT_AUDIT_MODEL;
    let resPrimary = await callOpenRouter(env, primaryModel, system, user);
    spentThisRequest += resPrimary.microUsd;
    let aiText = resPrimary.content;
    let usedModel = primaryModel;
    if (!aiText && primaryModel !== FALLBACK_AUDIT_MODEL) {
      const resFallback = await callOpenRouter(env, FALLBACK_AUDIT_MODEL, system, user);
      spentThisRequest += resFallback.microUsd;
      aiText = resFallback.content;
      usedModel = FALLBACK_AUDIT_MODEL;
    }
    if (aiText) {
      report = mergeAiAnalysis(report, aiText, usedModel);
    }
  }

  if (kv) {
    try {
      if (spentThisRequest > 0) {
        const currentSpend = Number((await kv.get(spendKey)) || 0);
        await kv.put(spendKey, String(currentSpend + spentThisRequest), { expirationTtl: 60 * 60 * 26 });
      }
      await kv.put(dedupKey, report.scannedAt, { expirationTtl: SEOGEO_LIMITS.dedupSeconds });
      await kv.put(cacheKey, JSON.stringify(report), { expirationTtl: SEOGEO_LIMITS.domainCacheSeconds });
      await kv.put(
        `seogeo:lead:${crypto.randomUUID()}`,
        JSON.stringify({
          host: target.host,
          cms: report.signals.cms,
          seoScore: report.seoScore,
          geoScore: report.geoScore,
          whatsapp: phone.display,
          email: email.display,
          at: report.scannedAt,
        }),
        { expirationTtl: 60 * 60 * 24 * 90 }
      );
    } catch {
      // non-fatal
    }
  }

  // 7. 即時寄出完整分析報告電郵到 info@adwire.com.hk
  await notifyInfoEmail(env, report, {
    phoneDisplay: phone.display,
    phoneKey: phone.key,
    email: email.display,
    cached: false,
  });

  return json({ success: true, cached: false, report });
}
