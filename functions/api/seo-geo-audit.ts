/**
 * Cloudflare Pages Function — POST /api/seo-geo-audit
 * 免費網站 SEO 及 GEO（AI 搜尋）即時檢測後端引擎（v4）：
 *   1. 必填聯絡資料（WhatsApp 電話或電郵至少一項）＋格式驗證。
 *   2. 同一「網址＋電話＋電郵」24 小時內直接顯示上次報告，之後可以重測；同一網址 6 小時快取。
 *   3. 防刷與預算：同源校驗 + Honeypot + Turnstile + 每 IP 每日上限（成功先計）+ 每日 OpenRouter 費用上限 US$1.00。
 *   4. 同時測試輸入網址、www／非 www 另一版本及 http；輸入嗰個開唔到而另一個正常，就自動改用正常嗰個。
 *   5. 抓唔到、被攔截、驗證頁、404 一律唔評分；訪客聯絡資料照樣儲存並電郵通知團隊。
 *   6. 完成後寄電郵至 info@adwire.com.hk，附一份可直接轉發客戶嘅 PDF 報告。
 */

import { validateSubmissionEnvelope, verifyHumanToken } from "../../lib/form-security.ts";
import { hkDateKey } from "../../lib/ai-visibility.ts";
import { buildModelChain, runModelChain, type ModelAttempt } from "../../lib/openrouter.ts";
import { buildReportPdf, loadReportFont, type ReportFont } from "../../lib/report-pdf.ts";
import {
  alternateHostUrl,
  classifyCrawl,
  crawlFailureMessage,
  findVariantIssues,
  isXmlSitemap,
  sitemapFromRobots,
  type CrawlOutcome,
  type CrawlResponse,
  type HostVariant,
} from "../../lib/site-crawl.ts";
import {
  SEOGEO_LIMITS,
  buildAiAuditPrompt,
  buildBaselineReport,
  buildDedupSignature,
  buildFailedScanEmail,
  buildNotificationEmailHtml,
  cleanInput,
  describeAiStatus,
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
  ASSETS?: { fetch(input: URL | string): Promise<Response> };
  RESEND_API_KEY?: string;
  MAIL_TO?: string;
  MAIL_FROM?: string;
}

interface PagesContext {
  request: Request;
  env: Env;
  waitUntil?(task: Promise<unknown>): void;
}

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

function bytesToBase64(bytes: Uint8Array): string {
  let bin = "";
  const chunkSize = 0x8000;
  for (let i = 0; i < bytes.length; i += chunkSize) {
    bin += String.fromCharCode(...bytes.subarray(i, i + chunkSize));
  }
  return btoa(bin);
}

async function crawl(url: string, timeoutMs: number, maxBytes: number): Promise<CrawlResponse> {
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
    return {
      status: res.status,
      finalUrl: res.url || url,
      ttfbMs,
      text: new TextDecoder("utf-8", { fatal: false }).decode(sliced),
      bytes: buf.byteLength,
      serverHeader: res.headers.get("server") || "",
      xPoweredBy: res.headers.get("x-powered-by") || "",
      contentType: res.headers.get("content-type") || "",
      challengeHeader: Boolean(res.headers.get("sg-captcha")) || res.headers.get("cf-mitigated") === "challenge",
    };
  } catch {
    return {
      status: 0,
      finalUrl: url,
      ttfbMs: Date.now() - started,
      text: "",
      bytes: 0,
      serverHeader: "",
      xPoweredBy: "",
      contentType: "",
      challengeHeader: false,
      error: ctrl.signal.aborted ? "timeout" : "network",
    };
  } finally {
    clearTimeout(timer);
  }
}

interface Probe {
  url: string;
  res: CrawlResponse;
  outcome: CrawlOutcome;
}

const toVariant = (p: Probe): HostVariant => ({ url: p.url, outcome: p.outcome, status: p.res.status, finalUrl: p.res.finalUrl });

/** 同時測試各個入口，揀第一個真正開到嘅版本。 */
async function openSite(inputUrl: string): Promise<{ chosen: Probe | null; input: Probe; others: Probe[] }> {
  const altUrl = alternateHostUrl(inputUrl);
  const urls = [inputUrl, ...(altUrl ? [altUrl] : []), inputUrl.replace(/^https:/i, "http:")];
  const probes = await Promise.all(
    urls.map(async (url): Promise<Probe> => {
      const res = await crawl(url, 11_000, SEOGEO_LIMITS.maxHtmlBytes);
      return { url, res, outcome: classifyCrawl(res) };
    })
  );
  const chosen = probes.find((p) => p.outcome === "ok") ?? null;
  return { chosen, input: probes[0], others: probes.filter((p) => p !== chosen) };
}

let fontCache: ReportFont | null = null;

async function renderPdf(env: Env, requestUrl: string, report: SeoGeoAuditReport): Promise<Uint8Array | null> {
  try {
    if (!fontCache) {
      if (!env.ASSETS) throw new Error("ASSETS binding missing");
      const res = await env.ASSETS.fetch(new URL("/fonts/report-tc.bin", requestUrl));
      if (!res.ok) throw new Error(`font HTTP ${res.status}`);
      fontCache = loadReportFont(await res.arrayBuffer());
    }
    return await buildReportPdf(report, fontCache);
  } catch (e) {
    console.error("[seo-geo-audit] PDF failed", (e as Error)?.message);
    return null;
  }
}

async function sendEmail(env: Env, mail: Record<string, unknown>): Promise<boolean> {
  if (!env.RESEND_API_KEY) return false;
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${env.RESEND_API_KEY.trim()}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: env.MAIL_FROM || "ADWire Website <website@adwire.com.hk>",
        to: [env.MAIL_TO || "info@adwire.com.hk"],
        ...mail,
      }),
    });
    if (!res.ok) console.error("[seo-geo-audit] Resend HTTP", res.status);
    return res.ok;
  } catch (e) {
    console.error("[seo-geo-audit] Resend notify failed", (e as Error)?.message);
    return false;
  }
}

async function notifyInfoEmail(
  env: Env,
  requestUrl: string,
  report: SeoGeoAuditReport,
  lead: { phoneDisplay: string; phoneKey: string; email: string; cached: boolean },
  aiAttempts: ModelAttempt[]
): Promise<void> {
  if (!env.RESEND_API_KEY) return;
  const pdf = await renderPdf(env, requestUrl, report);
  const t = report.signals.tracking;
  const text = [
    `【ADWire 免費 SEO／GEO 網站檢測新查詢】`,
    `網站：${report.finalUrl}`,
    ...(report.notice ? [`注意：${report.notice}`] : []),
    `WhatsApp／電話：${lead.phoneDisplay || "未填寫"}`,
    `電郵：${lead.email || "未填寫"}`,
    `偵測架構：${report.signals.cms}（${report.signals.cmsHints.join(", ") || "無額外特徵"}）`,
    `回應速度 TTFB：${report.signals.ttfbMs} ms`,
    `SEO 分數：${report.seoScore}/100｜GEO 分數：${report.geoScore}/100（綜合等級 ${report.grade}）`,
    describeAiStatus(report, aiAttempts),
    pdf ? `附件 PDF 不含客戶聯絡資料，可直接轉發給客戶。` : `今次未能製作 PDF 附件，請以本電郵內容為準。`,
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
  await sendEmail(env, {
    ...(lead.email ? { reply_to: lead.email } : {}),
    subject: `【即時 SEO／GEO 檢測】${report.host}（SEO ${report.seoScore} / GEO ${report.geoScore}｜${report.signals.cms}）`,
    html: buildNotificationEmailHtml(report, lead, aiAttempts, Boolean(pdf)),
    text,
    ...(pdf ? { attachments: [{ filename: `ADWire-SEO-GEO-Report-${safeFileHost}.pdf`, content: bytesToBase64(pdf) }] } : {}),
  });
}

export async function onRequestPost({ request, env, waitUntil }: PagesContext): Promise<Response> {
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
  const urlHash = await sha256Hex(target.url);
  const cacheKey = `seogeo:v4:page:${urlHash}`;
  const failKey = `seogeo:v4:fail:${urlHash}`;
  const contactHash = await sha256Hex(buildDedupSignature(target.url, phone.key, email.key));
  const ownKey = `seogeo:v4:own:${contactHash}`;
  const failLeadKey = `seogeo:v4:faillead:${contactHash}`;
  const spendKey = `seogeo:spend-usd:${day}`;
  const ipKey = `seogeo:ip:${day}:${ip}`;
  const dailyBudgetMicroUsd = getDailyBudgetMicroUsd(env.SEOGEO_DAILY_BUDGET_USD);
  const inputHost = new URL(target.url).hostname;
  const lead = { phoneDisplay: phone.display, phoneKey: phone.key, email: email.display };
  const DAY_TTL = { expirationTtl: 60 * 60 * 26 };
  const LEAD_TTL = { expirationTtl: 60 * 60 * 24 * 90 };

  /** 先回覆訪客，PDF 同電郵喺背景完成，訪客唔使等。 */
  const background = async (task: Promise<void>): Promise<void> => {
    if (waitUntil) waitUntil(task);
    else await task;
  };

  const saveLead = async (fields: Record<string, unknown>): Promise<void> => {
    await kv!.put(
      `seogeo:lead:${crypto.randomUUID()}`,
      JSON.stringify({ host: target.host, whatsapp: phone.display, email: email.display, at: new Date().toISOString(), ...fields }),
      LEAD_TTL
    );
  };

  /** 掃描失敗都要留低客人資料同通知團隊；同一位客人同一網址 24 小時只通知一次。 */
  const failScan = async (outcome: CrawlOutcome, status: number): Promise<Response> => {
    let recorded = false;
    if (kv) {
      try {
        recorded = Boolean(await kv.get(failLeadKey));
      } catch {
        // 讀唔到就當未通知過
      }
    }
    if (!recorded) {
      let saved = false;
      if (kv) {
        try {
          await saveLead({ failed: true, reason: outcome, httpStatus: status });
          saved = true;
        } catch (e) {
          console.error("[seo-geo-audit] save failed lead", (e as Error)?.message);
        }
      }
      const mail = buildFailedScanEmail({ host: inputHost, url: target.url, reason: outcome, status, ...lead });
      const sent = await sendEmail(env, { ...mail, ...(lead.email ? { reply_to: lead.email } : {}) });
      recorded = saved || sent;
      if (kv && sent) {
        try {
          await kv.put(failLeadKey, "1", { expirationTtl: SEOGEO_LIMITS.ownReportSeconds });
        } catch {
          // 最多重複通知一次
        }
      }
    }
    return json({ success: false, reason: outcome, message: crawlFailureMessage(outcome, inputHost, status, recorded) }, 422);
  };

  if (kv) {
    try {
      // 1. 同一位客人 24 小時內重複檢測：直接顯示上次報告，唔重複通知
      const own = await kv.get(ownKey);
      if (own) return json({ success: true, cached: true, report: JSON.parse(own) as SeoGeoAuditReport });

      // 2. 同一網址 6 小時快取（不同客人檢同一網址）
      const hit = await kv.get(cacheKey);
      if (hit) {
        const report = JSON.parse(hit) as SeoGeoAuditReport;
        await kv.put(ownKey, hit, { expirationTtl: report.aiEnhanced ? SEOGEO_LIMITS.ownReportSeconds : SEOGEO_LIMITS.noAiCacheSeconds });
        await saveLead({ cms: report.signals.cms, seoScore: report.seoScore, geoScore: report.geoScore, cached: true });
        await background(notifyInfoEmail(env, request.url, report, { ...lead, cached: true }, []));
        return json({ success: true, cached: true, report });
      }

      // 3. 每日 AI 費用上限
      if (Number((await kv.get(spendKey)) || 0) >= dailyBudgetMicroUsd) {
        return json(
          { success: false, budgetExceeded: true, message: "今日免費 AI 網站檢測名額已滿，請明天再試，或直接 WhatsApp 我們安排工程師免費人手檢查。" },
          429
        );
      }

      // 4. 每 IP（成功先計）、每 IP 嘗試次數、全站每日上限
      const tryKey = `seogeo:try:${day}:${ip}`;
      const dayKey = `seogeo:day:${day}`;
      const tries = Number((await kv.get(tryKey)) || 0);
      if (Number((await kv.get(ipKey)) || 0) >= SEOGEO_LIMITS.perIpPerDay || tries >= SEOGEO_LIMITS.attemptsPerIpPerDay) {
        return json(
          { success: false, message: "今日免費檢測次數已達上限，請明天再試，或直接 WhatsApp 我們安排專人免費深入檢查。" },
          429
        );
      }
      const dayCount = Number((await kv.get(dayKey)) || 0);
      if (dayCount >= getDailyCap(env.SEOGEO_DAILY_CAP)) {
        return json({ success: false, message: "今日免費檢測名額已滿，請明天再試，或直接 WhatsApp 我們安排專人分析。" }, 429);
      }
      await kv.put(tryKey, String(tries + 1), DAY_TTL);
      await kv.put(dayKey, String(dayCount + 1), DAY_TTL);

      // 5. 10 分鐘內啱啱失敗過：唔再衝擊對方網站
      const failed = await kv.get(failKey);
      if (failed) {
        const f = JSON.parse(failed) as { outcome: CrawlOutcome; status: number };
        return await failScan(f.outcome, f.status);
      }
    } catch (e) {
      // KV 異常不阻斷即時掃描
      console.error("[seo-geo-audit] KV read", (e as Error)?.message);
    }
  }

  // 6. 開網站：輸入網址、www／非 www、http 同時測試
  const site = await openSite(target.url);
  if (!site.chosen) {
    const { outcome, res } = site.input;
    console.error("[seo-geo-audit] crawl failed", JSON.stringify([site.input, ...site.others.filter((p) => p !== site.input)].map((p) => ({ url: p.url, outcome: p.outcome, status: p.res.status, bytes: p.res.bytes, server: p.res.serverHeader }))));
    if (kv) {
      try {
        await kv.put(failKey, JSON.stringify({ outcome, status: res.status }), { expirationTtl: SEOGEO_LIMITS.failCacheSeconds });
      } catch {
        // non-fatal
      }
    }
    return failScan(outcome, res.status);
  }

  const main = site.chosen.res;
  const httpOnly = new URL(main.finalUrl).protocol === "http:";
  const variantIssues = httpOnly ? [] : findVariantIssues(main.finalUrl, site.others.map(toVariant));
  const usedHost = new URL(main.finalUrl).hostname;
  const notice =
    site.chosen !== site.input && !httpOnly
      ? `你輸入的 ${inputHost} 未能正常開啟，系統已自動改用 ${usedHost} 完成檢測。`
      : undefined;

  // 7. 由真正網站位置讀取 robots.txt、sitemap、llms.txt
  const origin = new URL(main.finalUrl).origin;
  const [robots, llms, firstSitemap] = await Promise.all([
    crawl(`${origin}/robots.txt`, 5_000, 60_000),
    crawl(`${origin}/llms.txt`, 4_000, 20_000),
    crawl(`${origin}/sitemap.xml`, 6_000, 300_000),
  ]);
  let sitemap = firstSitemap;
  if (!isXmlSitemap(sitemap.status, sitemap.text)) {
    const listed = sitemapFromRobots(robots.text, main.finalUrl);
    if (listed && listed !== `${origin}/sitemap.xml`) sitemap = await crawl(listed, 6_000, 300_000);
  }

  const rawCrawl: RawCrawlData = {
    requestedUrl: target.url,
    finalUrl: main.finalUrl,
    host: target.host,
    httpStatus: main.status,
    isHttps: !httpOnly,
    ttfbMs: main.ttfbMs,
    htmlBytes: main.bytes,
    serverHeader: main.serverHeader,
    xPoweredBy: main.xPoweredBy,
    html: main.text,
    robotsStatus: robots.status,
    robotsText: robots.text,
    robotsContentType: robots.contentType,
    sitemapStatus: sitemap.status,
    sitemapText: sitemap.text,
    llmsStatus: llms.status,
    llmsText: llms.text,
    llmsContentType: llms.contentType,
    variantIssues,
  };

  const baseline: SeoGeoAuditReport = { ...buildBaselineReport(extractSiteSignals(rawCrawl), "rule-engine"), ...(notice ? { notice } : {}) };
  let report = baseline;

  // 8. AI 分析：DeepSeek 做主，兩個後備；全部失敗就用規則檢測結果，並喺電郵列明原因
  let aiAttempts: ModelAttempt[] = [];
  let spentThisRequest = 0;
  if (env.OPENROUTER_API_KEY) {
    const { system, user } = buildAiAuditPrompt(baseline);
    const ai = await runModelChain<SeoGeoAuditReport>({
      apiKey: env.OPENROUTER_API_KEY,
      models: buildModelChain(cleanInput(env.SEOGEO_MODEL, 80)),
      title: "ADWire SEO & GEO Instant Checker",
      logTag: "seo-geo-audit",
      system,
      user,
      temperature: 0.25,
      maxTokens: 3_000,
      parse: (content, model) => {
        const merged = mergeAiAnalysis(baseline, content, model);
        return merged.aiEnhanced && merged.executiveSummary !== baseline.executiveSummary ? merged : null;
      },
      estimateMicroUsd: estimateCallMicroUsd,
    });
    aiAttempts = ai.attempts;
    spentThisRequest = ai.microUsd;
    if (ai.value) report = ai.value;
  }

  if (kv) {
    try {
      if (spentThisRequest > 0) {
        await kv.put(spendKey, String(Number((await kv.get(spendKey)) || 0) + spentThisRequest), DAY_TTL);
      }
      await kv.put(ipKey, String(Number((await kv.get(ipKey)) || 0) + 1), DAY_TTL);
      const stored = JSON.stringify(report);
      await kv.put(ownKey, stored, { expirationTtl: report.aiEnhanced ? SEOGEO_LIMITS.ownReportSeconds : SEOGEO_LIMITS.noAiCacheSeconds });
      await kv.put(cacheKey, stored, { expirationTtl: report.aiEnhanced ? SEOGEO_LIMITS.domainCacheSeconds : SEOGEO_LIMITS.noAiCacheSeconds });
      await saveLead({ cms: report.signals.cms, seoScore: report.seoScore, geoScore: report.geoScore });
    } catch (e) {
      console.error("[seo-geo-audit] KV write", (e as Error)?.message);
    }
  }

  // 9. 寄出內部通知，附可轉發客戶嘅 PDF
  await background(notifyInfoEmail(env, request.url, report, { ...lead, cached: false }, aiAttempts));

  return json({ success: true, cached: false, report });
}
