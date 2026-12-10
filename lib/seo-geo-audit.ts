/**
 * 免費網站 SEO 及 GEO（AI 搜尋）即時檢測核心引擎（純邏輯，零網絡／KV 依賴）
 * Handler 見 functions/api/seo-geo-audit.ts。
 *
 * 原則：
 *   1. 100% 基於實時抓取嘅真實 HTML、robots.txt、sitemap.xml 與回應時間，絕不捏造事實。
 *   2. 聚焦快速且高準確度嘅站內技術 SEO 與 GEO 就緒度（速度、架構/CMS、Meta、H1、Schema、AI 爬蟲、SSR 可讀性、轉換追蹤）。
 *   3. 偵測到 WordPress／Wix／重外掛架構時，明確提出升級至 Astro／Next.js 現代高速架構嘅專業評估。
 */

export const SEOGEO_LIMITS = {
  website: 160,
  contact: 120,
  /** 同一網址快取 6 小時，平衡實時性與 API 成本 */
  domainCacheSeconds: 60 * 60 * 6,
  /** 每 IP 每日最多 8 次新掃描（快取不計） */
  perIpPerDay: 8,
  /** 全站每日預設上限（可用 env SEOGEO_DAILY_CAP 調整，硬上限 300） */
  defaultDailyCap: 80,
  hardMaxDaily: 300,
  maxHtmlBytes: 1_500_000,
} as const;

export const DEFAULT_AUDIT_MODEL = "google/gemini-2.5-flash";
export const FALLBACK_AUDIT_MODEL = "openai/gpt-4o-mini";

export function cleanInput(v: unknown, max: number): string {
  if (typeof v !== "string") return "";
  // eslint-disable-next-line no-control-regex
  return v.replace(/[\u0000-\u001f\u007f<>]/g, " ").replace(/\s+/g, " ").trim().slice(0, max);
}

/** 嚴格驗證公開網域並阻擋 SSRF（私網 IP、localhost、.local、非 http/https） */
export function normaliseAuditTarget(input: string): { host: string; url: string } | null {
  const raw = input.trim();
  if (!raw) return null;
  try {
    const withProto = /^https?:\/\//i.test(raw) ? raw : `https://${raw}`;
    const u = new URL(withProto);
    if (u.protocol !== "http:" && u.protocol !== "https:") return null;
    const host = u.hostname.toLowerCase();
    if (!/^[a-z0-9.-]+\.[a-z]{2,}$/.test(host)) return null;
    if (/^\d+\.\d+\.\d+\.\d+$/.test(host)) return null;
    if (
      host === "localhost" ||
      host.endsWith(".localhost") ||
      host.endsWith(".local") ||
      host.endsWith(".internal") ||
      host.endsWith(".arpa") ||
      host.startsWith("127.") ||
      host.startsWith("10.") ||
      host.startsWith("192.168.") ||
      host.startsWith("169.254.")
    ) {
      return null;
    }
    const cleanPath = u.pathname && u.pathname !== "/" ? u.pathname : "/";
    return {
      host: host.replace(/^www\./, ""),
      url: `https://${host}${cleanPath}`,
    };
  } catch {
    return null;
  }
}

export type BotStatus = "allowed" | "blocked" | "unspecified";

export interface BotCheckResult {
  bot: string;
  role: string;
  status: BotStatus;
}

export interface RawCrawlData {
  requestedUrl: string;
  finalUrl: string;
  host: string;
  httpStatus: number;
  isHttps: boolean;
  ttfbMs: number;
  htmlBytes: number;
  serverHeader: string;
  xPoweredBy: string;
  html: string;
  robotsStatus: number;
  robotsText: string;
  sitemapStatus: number;
  sitemapText: string;
  llmsStatus: number;
}

export interface SiteSignals {
  host: string;
  finalUrl: string;
  httpStatus: number;
  isHttps: boolean;
  ttfbMs: number;
  htmlKb: number;
  cms: string;
  cmsHints: string[];
  isLegacyOrHeavyCms: boolean;
  title: string;
  titleLen: number;
  metaDescription: string;
  metaDescLen: number;
  h1Count: number;
  firstH1: string;
  h2Count: number;
  hasCanonical: boolean;
  canonicalUrl: string;
  hasViewport: boolean;
  hasNoindex: boolean;
  lang: string;
  hasOgTags: boolean;
  scriptCount: number;
  stylesheetCount: number;
  imageCount: number;
  imagesMissingAlt: number;
  webpRatioPct: number;
  visibleTextChars: number;
  schemaTypes: string[];
  jsonLdCount: number;
  hasRobotsTxt: boolean;
  robotsBlocksNextOrAssets: boolean;
  aiBots: BotCheckResult[];
  hasSitemap: boolean;
  sitemapUrlCount: number;
  hasLlmsTxt: boolean;
  hasForm: boolean;
  hasWhatsApp: boolean;
  hasAnalyticsOrGtm: boolean;
}

export interface AuditFinding {
  title: string;
  detail: string;
  impact?: "high" | "medium" | "low";
}

export interface AuditActionItem {
  priority: "P0" | "P1" | "P2";
  title: string;
  detail: string;
  serviceHref: string;
  serviceLabel: string;
}

export interface ArchitectureUpgradeAdvice {
  recommended: boolean;
  headline: string;
  summary: string;
  reasons: string[];
  ctaHref: string;
  ctaLabel: string;
}

export interface SeoGeoAuditReport {
  host: string;
  finalUrl: string;
  scannedAt: string;
  model: string;
  aiEnhanced: boolean;
  seoScore: number;
  geoScore: number;
  overallScore: number;
  grade: "A" | "B" | "C" | "D";
  signals: SiteSignals;
  executiveSummary: string;
  doneWell: AuditFinding[];
  criticalGaps: AuditFinding[];
  architectureUpgrade: ArchitectureUpgradeAdvice;
  actionPlan: AuditActionItem[];
}

const TARGET_BOTS: { bot: string; role: string }[] = [
  { bot: "Googlebot", role: "Google 搜尋與 AI Overviews" },
  { bot: "Bingbot", role: "Bing 搜尋與 Microsoft Copilot" },
  { bot: "OAI-SearchBot", role: "ChatGPT Search 引用索引" },
  { bot: "PerplexityBot", role: "Perplexity AI 搜尋" },
  { bot: "Claude-SearchBot", role: "Claude 搜尋引用" },
  { bot: "GPTBot", role: "OpenAI 模型抓取" },
];

export function parseRobotsForBots(robotsText: string, hasRobots: boolean): {
  bots: BotCheckResult[];
  blocksAssets: boolean;
} {
  if (!hasRobots || !robotsText.trim()) {
    return {
      bots: TARGET_BOTS.map((b) => ({ ...b, status: "unspecified" })),
      blocksAssets: false,
    };
  }

  // Group rules by user-agent
  const groups: { agents: string[]; allow: string[]; disallow: string[] }[] = [];
  let cur: { agents: string[]; allow: string[]; disallow: string[] } | null = null;
  let lastWasDirective = false;

  for (const rawLine of robotsText.split(/\r?\n/)) {
    const line = rawLine.split("#")[0].trim();
    if (!line) continue;
    const m = line.match(/^([a-zA-Z-]+)\s*:\s*(.*)$/);
    if (!m) continue;
    const key = m[1].toLowerCase();
    const val = m[2].trim();
    if (key === "user-agent") {
      if (!cur || lastWasDirective) {
        cur = { agents: [], allow: [], disallow: [] };
        groups.push(cur);
      }
      cur.agents.push(val.toLowerCase());
      lastWasDirective = false;
    } else if (cur && key === "disallow") {
      cur.disallow.push(val);
      lastWasDirective = true;
    } else if (cur && key === "allow") {
      cur.allow.push(val);
      lastWasDirective = true;
    }
  }

  const evalBot = (botName: string): BotStatus => {
    const lower = botName.toLowerCase();
    const specific = groups.filter((g) => g.agents.includes(lower));
    const wildcard = groups.filter((g) => g.agents.includes("*"));
    const chosen = specific.length > 0 ? specific : wildcard;
    if (chosen.length === 0) return "unspecified";

    const disallows = chosen.flatMap((g) => g.disallow);
    const allows = chosen.flatMap((g) => g.allow);
    if (disallows.some((d) => d === "/" || d === "/*") && !allows.some((a) => a === "/" || a === "/*")) {
      return "blocked";
    }
    if (specific.length > 0) return "allowed";
    return "unspecified";
  };

  const blocksAssets = groups.some((g) =>
    (g.agents.includes("*") || g.agents.includes("googlebot")) &&
    g.disallow.some((d) => d.startsWith("/_next") || d.startsWith("/wp-includes") || d.includes(".css") || d.includes(".js"))
  );

  return {
    bots: TARGET_BOTS.map((b) => ({ ...b, status: evalBot(b.bot) })),
    blocksAssets,
  };
}

function stripTags(s: string): string {
  return s
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/&quot;/gi, '"')
    .replace(/&#39;/gi, "'")
    .replace(/\s+/g, " ")
    .trim();
}

export function detectCms(html: string, serverHeader: string, xPoweredBy: string): {
  cms: string;
  hints: string[];
  isLegacyOrHeavy: boolean;
} {
  const lower = html.toLowerCase();
  const hints: string[] = [];

  if (
    lower.includes("/wp-content/") ||
    lower.includes("/wp-includes/") ||
    lower.includes("wp-json") ||
    /name=["']generator["'][^>]*wordpress/i.test(html)
  ) {
    if (lower.includes("elementor")) hints.push("Elementor");
    if (lower.includes("woocommerce")) hints.push("WooCommerce");
    if (lower.includes("yoast")) hints.push("Yoast SEO");
    if (lower.includes("rank-math") || lower.includes("rank math")) hints.push("Rank Math");
    if (lower.includes("wp-rocket")) hints.push("WP Rocket");
    if (lower.includes("divi") || lower.includes("et-boc")) hints.push("Divi");
    return { cms: "WordPress", hints, isLegacyOrHeavy: true };
  }

  if (lower.includes("wixstatic.com") || lower.includes("wix-warmup-data") || /generator[^>]*wix/i.test(html)) {
    return { cms: "Wix", hints: ["Wix 建站平台"], isLegacyOrHeavy: true };
  }

  if (lower.includes("shoplineapp.com") || lower.includes("shoplineimg.com")) {
    return { cms: "SHOPLINE", hints: ["SHOPLINE 網店平台"], isLegacyOrHeavy: false };
  }

  if (lower.includes("cdn.shopify.com") || lower.includes("shopify.theme")) {
    return { cms: "Shopify", hints: ["Shopify 網店平台"], isLegacyOrHeavy: false };
  }

  if (lower.includes("squarespace.com") || lower.includes("static1.squarespace")) {
    return { cms: "Squarespace", hints: ["Squarespace"], isLegacyOrHeavy: true };
  }

  if (lower.includes("astro-island") || /name=["']generator["'][^>]*astro/i.test(html)) {
    return { cms: "Astro", hints: ["現代高速靜態架構"], isLegacyOrHeavy: false };
  }

  if (lower.includes("/_next/static/") || lower.includes("__next_data__") || lower.includes("__next_f")) {
    return { cms: "Next.js", hints: ["React／Next.js 現代架構"], isLegacyOrHeavy: false };
  }

  if (lower.includes("webflow.com") || lower.includes("data-wf-site")) {
    return { cms: "Webflow", hints: ["Webflow"], isLegacyOrHeavy: false };
  }

  if (lower.includes("joomla") || lower.includes("drupal") || /php/i.test(xPoweredBy)) {
    if (xPoweredBy) hints.push(xPoweredBy);
    return { cms: "傳統 PHP／舊式 CMS", hints, isLegacyOrHeavy: true };
  }

  if (serverHeader) hints.push(serverHeader);
  return { cms: "自建／其他網頁架構", hints, isLegacyOrHeavy: false };
}

export function extractSiteSignals(raw: RawCrawlData): SiteSignals {
  const html = raw.html || "";
  const headMatch = html.match(/<head\b[^>]*>([\s\S]*?)<\/head>/i);
  const head = headMatch ? headMatch[1] : html.slice(0, 30000);

  // Title inside <head> (avoids inline SVG <title>)
  const titleM = head.match(/<title\b[^>]*>([\s\S]*?)<\/title>/i);
  const title = titleM ? stripTags(titleM[1]) : "";

  const metaDescM =
    head.match(/<meta\b[^>]*name=["']description["'][^>]*content=["']([^"']*)["']/i) ||
    head.match(/<meta\b[^>]*content=["']([^"']*)["'][^>]*name=["']description["']/i);
  const metaDescription = metaDescM ? stripTags(metaDescM[1]) : "";

  const canonicalM =
    head.match(/<link\b[^>]*rel=["']canonical["'][^>]*href=["']([^"']*)["']/i) ||
    head.match(/<link\b[^>]*href=["']([^"']*)["'][^>]*rel=["']canonical["']/i);
  const canonicalUrl = canonicalM ? canonicalM[1].trim() : "";

  const hasViewport = /<meta\b[^>]*name=["']viewport["']/i.test(head);
  const robotsMetaM =
    head.match(/<meta\b[^>]*name=["']robots["'][^>]*content=["']([^"']*)["']/i) ||
    head.match(/<meta\b[^>]*content=["']([^"']*)["'][^>]*name=["']robots["']/i);
  const hasNoindex = Boolean(robotsMetaM && /noindex/i.test(robotsMetaM[1]));

  const langM = html.match(/<html\b[^>]*lang=["']([^"']+)["']/i);
  const lang = langM ? langM[1].trim() : "";
  const hasOgTags = /property=["']og:title["']/i.test(head);

  const h1Matches = [...html.matchAll(/<h1\b[^>]*>([\s\S]*?)<\/h1>/gi)];
  const firstH1 = h1Matches[0] ? stripTags(h1Matches[0][1]).slice(0, 120) : "";
  const h2Count = (html.match(/<h2\b/gi) || []).length;

  const scriptCount = (html.match(/<script\b/gi) || []).length;
  const stylesheetCount = (html.match(/<link\b[^>]*rel=["']stylesheet["']/gi) || []).length;

  const imgTags = html.match(/<img\b[^>]*>/gi) || [];
  let imagesMissingAlt = 0;
  let webpCount = 0;
  for (const tag of imgTags) {
    const altM = tag.match(/\balt=["']([^"']*)["']/i);
    if (!altM || !altM[1].trim()) imagesMissingAlt++;
    if (/\.webp|\.avif/i.test(tag)) webpCount++;
  }
  const webpRatioPct = imgTags.length > 0 ? Math.round((webpCount / imgTags.length) * 100) : 100;

  // Visible text length (SSR readability check)
  const bodyM = html.match(/<body\b[^>]*>([\s\S]*?)<\/body>/i);
  const bodyHtml = bodyM ? bodyM[1] : html;
  const visibleText = stripTags(
    bodyHtml
      .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, " ")
      .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, " ")
      .replace(/<svg\b[^>]*>[\s\S]*?<\/svg>/gi, " ")
      .replace(/<noscript\b[^>]*>[\s\S]*?<\/noscript>/gi, " ")
  );

  // Extract JSON-LD schema @type values
  const schemaSet = new Set<string>();
  const ldBlocks = [...html.matchAll(/<script\b[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)];
  const collectTypes = (node: unknown) => {
    if (!node || typeof node !== "object") return;
    if (Array.isArray(node)) {
      node.forEach(collectTypes);
      return;
    }
    const obj = node as Record<string, unknown>;
    if (typeof obj["@type"] === "string") schemaSet.add(obj["@type"]);
    else if (Array.isArray(obj["@type"])) {
      obj["@type"].forEach((t) => { if (typeof t === "string") schemaSet.add(t); });
    }
    if (Array.isArray(obj["@graph"])) obj["@graph"].forEach(collectTypes);
  };
  for (const b of ldBlocks) {
    try {
      collectTypes(JSON.parse(b[1].trim()));
    } catch {
      // ignore malformed json-ld block
    }
  }

  const { cms, hints, isLegacyOrHeavy } = detectCms(html, raw.serverHeader, raw.xPoweredBy);
  const hasRobotsTxt = raw.robotsStatus >= 200 && raw.robotsStatus < 300 && raw.robotsText.trim().length > 5;
  const { bots: aiBots, blocksAssets: robotsBlocksNextOrAssets } = parseRobotsForBots(raw.robotsText, hasRobotsTxt);

  const isXmlSitemap =
    raw.sitemapStatus >= 200 &&
    raw.sitemapStatus < 300 &&
    (/<urlset\b/i.test(raw.sitemapText) || /<sitemapindex\b/i.test(raw.sitemapText));
  const sitemapUrlCount = isXmlSitemap ? (raw.sitemapText.match(/<loc>/gi) || []).length : 0;

  const hasLlmsTxt = raw.llmsStatus >= 200 && raw.llmsStatus < 300;
  const hasForm = /<form\b/i.test(bodyHtml);
  const hasWhatsApp = /wa\.me|api\.whatsapp\.com/i.test(bodyHtml);
  const hasAnalyticsOrGtm = /googletagmanager\.com|gtag\(|G-[A-Z0-9]{6,}|GTM-[A-Z0-9]{4,}|AW-[0-9]{6,}/i.test(html);

  return {
    host: raw.host,
    finalUrl: raw.finalUrl,
    httpStatus: raw.httpStatus,
    isHttps: raw.isHttps,
    ttfbMs: raw.ttfbMs,
    htmlKb: Math.round(raw.htmlBytes / 1024),
    cms,
    cmsHints: hints,
    isLegacyOrHeavyCms: isLegacyOrHeavy,
    title,
    titleLen: title.length,
    metaDescription,
    metaDescLen: metaDescription.length,
    h1Count: h1Matches.length,
    firstH1,
    h2Count,
    hasCanonical: Boolean(canonicalUrl),
    canonicalUrl,
    hasViewport,
    hasNoindex,
    lang,
    hasOgTags,
    scriptCount,
    stylesheetCount,
    imageCount: imgTags.length,
    imagesMissingAlt,
    webpRatioPct,
    visibleTextChars: visibleText.length,
    schemaTypes: Array.from(schemaSet),
    jsonLdCount: ldBlocks.length,
    hasRobotsTxt,
    robotsBlocksNextOrAssets,
    aiBots,
    hasSitemap: isXmlSitemap,
    sitemapUrlCount,
    hasLlmsTxt,
    hasForm,
    hasWhatsApp,
    hasAnalyticsOrGtm,
  };
}

/** 客觀計分與確定性基礎診斷（同時作 AI 嘅事實錨點與 fallback） */
export function buildBaselineReport(signals: SiteSignals, model = "deterministic"): SeoGeoAuditReport {
  let seo = 100;
  let geo = 100;
  const doneWell: AuditFinding[] = [];
  const criticalGaps: AuditFinding[] = [];
  const actionPlan: AuditActionItem[] = [];

  // 1. HTTPS & Indexing
  if (signals.isHttps) {
    doneWell.push({ title: "已啟用 HTTPS 安全加密連線", detail: `最終網址為 ${signals.finalUrl}，符合搜尋引擎基本安全要求。` });
  } else {
    seo -= 15; geo -= 10;
    criticalGaps.push({ title: "未強制使用 HTTPS 加密", detail: "瀏覽器與搜尋引擎會將非 HTTPS 網站視為不安全，影響排名與訪客信任。", impact: "high" });
  }

  if (signals.hasNoindex) {
    seo -= 45; geo -= 45;
    criticalGaps.push({ title: "首頁偵測到 noindex 封鎖標籤", detail: "頁面含 meta robots noindex，搜尋引擎與 AI 系統將不會收錄該頁。", impact: "high" });
  }

  // 2. Speed & Script Bloat
  if (signals.ttfbMs <= 600) {
    doneWell.push({ title: `伺服器首字回應速度良好（${signals.ttfbMs} ms）`, detail: "伺服器回應迅速，有助保持良好 Core Web Vitals 體驗。" });
  } else if (signals.ttfbMs <= 1400) {
    seo -= 8; geo -= 5;
    criticalGaps.push({ title: `伺服器回應時間偏慢（${signals.ttfbMs} ms）`, detail: "TTFB 超過 600ms，手機用戶在流動網絡開啟首屏時容易出現等待流失。", impact: "medium" });
  } else {
    seo -= 16; geo -= 10;
    criticalGaps.push({ title: `伺服器回應嚴重偏慢（${signals.ttfbMs} ms）`, detail: "首頁回應超過 1.4 秒，直接拖低 Google 排名與廣告到達網頁品質分數。", impact: "high" });
  }

  if (signals.scriptCount > 25 || signals.stylesheetCount > 12) {
    seo -= 10; geo -= 6;
    criticalGaps.push({
      title: `前端資源負擔過重（${signals.scriptCount} 個 Script、${signals.stylesheetCount} 份 CSS）`,
      detail: "大量外掛與指令碼會拖慢手機渲染與互動反應（INP），亦容易造成版面維護技術債。",
      impact: "high",
    });
  }

  // 3. Title / Meta / H1 / Canonical
  if (signals.title && signals.titleLen >= 10 && signals.titleLen <= 65) {
    doneWell.push({ title: `已設定網頁標題 Title（${signals.titleLen} 字元）`, detail: `目前標題：「${signals.title.slice(0, 55)}」` });
  } else if (!signals.title) {
    seo -= 15; geo -= 10;
    criticalGaps.push({ title: "欠缺網頁標題 <title>", detail: "搜尋引擎與 AI 摘要無法快速判斷頁面主題，嚴重影響點擊率。", impact: "high" });
  } else {
    seo -= 6;
    criticalGaps.push({ title: `網頁標題長度未夠理想（${signals.titleLen} 字元）`, detail: "中文標題過長易於 Google 搜尋結果被截斷，過短則錯失關鍵字覆蓋。", impact: "medium" });
  }

  if (signals.metaDescription && signals.metaDescLen >= 40) {
    doneWell.push({ title: `已設定 Meta Description（${signals.metaDescLen} 字元）`, detail: "有助控制搜尋結果摘要文字，提高潛在客戶點擊意願。" });
  } else {
    seo -= 8;
    criticalGaps.push({ title: "欠缺或過短的 Meta Description", detail: "Google 會隨機截取頁內零散文字作摘要，拉低自然搜尋點擊率。", impact: "medium" });
  }

  if (signals.h1Count === 1) {
    doneWell.push({ title: "具備清晰單一 H1 主標題", detail: `目前 H1：「${signals.firstH1.slice(0, 60)}」` });
  } else if (signals.h1Count === 0) {
    seo -= 10; geo -= 8;
    criticalGaps.push({ title: "首頁欠缺 H1 主標題", detail: "爬蟲與 AI 無法一眼辨識頁面的核心業務定位與主關鍵字。", impact: "high" });
  } else {
    seo -= 5;
    criticalGaps.push({ title: `頁內出現多個 H1 標題（共 ${signals.h1Count} 個）`, detail: "建議每頁保留單一明確 H1，其餘小節統一改用 H2／H3 層級。", impact: "low" });
  }

  if (!signals.hasCanonical) {
    seo -= 6;
    criticalGaps.push({ title: "未設定 Canonical 標準網址標籤", detail: "帶參數網址或 www／非 www 版本容易產生重複收錄，攤薄頁面權重。", impact: "medium" });
  }

  // 4. Sitemap & Robots & AI Crawlers (GEO Core)
  if (signals.hasSitemap) {
    doneWell.push({ title: `已部署 XML Sitemap（約 ${signals.sitemapUrlCount} 個索引項目）`, detail: "有助 Google 與 Bing 定期發現並收錄網站核心頁面。" });
  } else {
    seo -= 10; geo -= 10;
    criticalGaps.push({ title: "未能讀取標準 /sitemap.xml", detail: "搜尋引擎與 AI 爬蟲缺乏完整頁面地圖，新服務頁與文章較難被快速收錄。", impact: "high" });
  }

  const blockedBots = signals.aiBots.filter((b) => b.status === "blocked");
  const explicitAllowedAiBots = signals.aiBots.filter((b) => b.bot !== "Googlebot" && b.bot !== "Bingbot" && b.status === "allowed");

  if (blockedBots.length > 0) {
    geo -= 25;
    if (blockedBots.some((b) => b.bot === "Googlebot" || b.bot === "Bingbot")) seo -= 25;
    criticalGaps.push({
      title: `robots.txt 封鎖了重要搜尋／AI 爬蟲（${blockedBots.map((b) => b.bot).join("、")}）`,
      detail: "被封鎖的引擎無法抓取你的頁面內容，將直接喪失在該平台被推薦或引用的機會。",
      impact: "high",
    });
  } else if (signals.hasRobotsTxt && explicitAllowedAiBots.length >= 2) {
    doneWell.push({ title: "robots.txt 已明確開放主要 AI 搜尋爬蟲", detail: `已偵測允許 ${explicitAllowedAiBots.map((b) => b.bot).join("、")} 讀取公開頁面。` });
  } else {
    geo -= 12;
    criticalGaps.push({
      title: "robots.txt 未針對 AI 搜尋爬蟲作明確設定",
      detail: "尚未見 OAI-SearchBot、PerplexityBot、Claude-SearchBot 等明示規則，建議統一盤點並開放公開頁面。",
      impact: "medium",
    });
  }

  if (signals.robotsBlocksNextOrAssets) {
    seo -= 12; geo -= 12;
    criticalGaps.push({ title: "robots.txt 疑封鎖靜態資源（JS／CSS）", detail: "封鎖渲染所需檔案會導致 Googlebot 與 AI 爬蟲無法完整解讀版面與文字。", impact: "high" });
  }

  // 5. Structured Data (JSON-LD) & SSR Visibility
  if (signals.schemaTypes.length >= 2) {
    doneWell.push({ title: `已部署 JSON-LD 結構化資料（${signals.schemaTypes.slice(0, 5).join("、")}）`, detail: "讓搜尋引擎與 AI 系統更準確識別你的公司實體與服務內容。" });
  } else if (signals.schemaTypes.length === 1) {
    geo -= 12; seo -= 5;
    criticalGaps.push({
      title: `結構化資料覆蓋偏單一（僅偵測到 ${signals.schemaTypes[0]}）`,
      detail: "欠缺完整的 Organization／LocalBusiness、Service、BreadcrumbList 或 FAQPage 標記，AI 較難完整理解業務範圍。",
      impact: "medium",
    });
  } else {
    geo -= 22; seo -= 10;
    criticalGaps.push({
      title: "首頁完全欠缺 JSON-LD 結構化資料（Schema）",
      detail: "搜尋引擎與 AI 回答引擎無法透過機器可讀格式確認你的公司名稱、服務類別、地區與聯絡方式。",
      impact: "high",
    });
  }

  if (signals.visibleTextChars < 300) {
    geo -= 22; seo -= 15;
    criticalGaps.push({
      title: `伺服器端輸出文字極少（僅約 ${signals.visibleTextChars} 字元）`,
      detail: "頁面可能高度依賴前端 JavaScript 動態載入，許多 AI 爬蟲只讀取原始 HTML，會看到近乎空白的頁面。",
      impact: "high",
    });
  } else {
    doneWell.push({ title: `靜態／SSR 可讀文字充足（約 ${signals.visibleTextChars} 字元）`, detail: "無需執行複雜瀏覽器腳本，搜尋與 AI 爬蟲已能讀取核心內容。" });
  }

  // 6. Images & Conversion Tracking
  if (signals.imageCount > 0 && signals.imagesMissingAlt > Math.max(2, Math.floor(signals.imageCount * 0.3))) {
    seo -= 6;
    criticalGaps.push({
      title: `大量圖片欠缺 Alt 文字說明（${signals.imagesMissingAlt} / ${signals.imageCount} 張）`,
      detail: "影響圖片搜尋曝光與無障礙體驗，亦浪費向搜尋引擎說明業務場景的機會。",
      impact: "low",
    });
  }

  if (signals.imageCount >= 4 && signals.webpRatioPct < 40) {
    seo -= 5;
    criticalGaps.push({
      title: `新一代高效圖片格式使用率偏低（WebP／AVIF 僅佔 ${signals.webpRatioPct}%）`,
      detail: "大量傳統 JPG／PNG 圖片會大幅拖慢香港手機用戶載入速度。",
      impact: "medium",
    });
  }

  if (!signals.hasAnalyticsOrGtm) {
    seo -= 5;
    criticalGaps.push({ title: "未偵測到 GA4／GTM 數據追蹤碼", detail: "無法準確量度自然搜尋、AI 來源或廣告點擊到底帶來幾多真實查詢。", impact: "medium" });
  } else {
    doneWell.push({ title: "已安裝網站數據分析／追蹤標籤", detail: "具備基本流量量度條件，建議定期核對表單與 WhatsApp 轉換事件是否準確回傳。" });
  }

  // 7. Architecture Upgrade Advice (WordPress -> Astro / Next.js)
  let architectureUpgrade: ArchitectureUpgradeAdvice;
  if (signals.cms === "WordPress") {
    seo -= 5; geo -= 5;
    architectureUpgrade = {
      recommended: true,
      headline: "偵測到貴站採用 WordPress：建議評估升級至 Astro 現代高速架構",
      summary: `貴站目前採用 WordPress${signals.cmsHints.length ? `（含 ${signals.cmsHints.join("、")}）` : ""}，載入共 ${signals.scriptCount} 個 Script（回應 ${signals.ttfbMs} ms）。很多香港企業的 WordPress 網站隨外掛累積變得愈來愈慢、安全補丁煩瑣且拖低 SEO 與廣告品質分數；升級至 Astro 靜態架構可一次過解決速度、安全及 AI 爬蟲可讀性問題，同時保留完整 301 轉址保護原有排名。`,
      reasons: [
        "速度大幅提升：Astro 預設輸出輕量靜態 HTML，擺脫 WordPress 資料庫查詢與外掛拖累",
        "大幅減低資安維護成本：無 PHP／外掛漏洞暴露面，省卻年年付費修補與主機升級",
        "更利於 SEO 與 GEO（AI 搜尋）：乾淨語意結構讓 Googlebot、Bingbot 及 ChatGPT 爬蟲一次讀清",
      ],
      ctaHref: "/services/web/",
      ctaLabel: "了解 WordPress 升級 Astro 方案（保留 301 SEO）",
    };
  } else if (signals.cms === "Wix" || signals.cms === "Squarespace" || signals.cms === "傳統 PHP／舊式 CMS") {
    geo -= 8;
    architectureUpgrade = {
      recommended: true,
      headline: `偵測到貴站使用 ${signals.cms}：建議升級至 Astro 或 Next.js 自主架構`,
      summary: `${signals.cms} 在進階技術 SEO、JSON-LD 結構化資料自由度、載入效能及原始碼擁有權上均存在明顯限制。升級至 Astro 或 Next.js 後，原始碼 100% 歸貴公司所有，並可自由部署完整 GEO 結構與高轉換查詢漏斗。`,
      reasons: [
        "完全掌握技術 SEO、Canonical、Sitemap 與自訂 Schema，不再受建站平台黑盒限制",
        "原始碼及網域 100% 歸客戶擁有，不再被平台逐年加價或功能鎖死",
        "支援香港主流高速雲端邊緣部署，顯著改善手機首屏體驗",
      ],
      ctaHref: "/services/web/",
      ctaLabel: "了解企業官網架構升級方案",
    };
  } else if (signals.cms === "Shopify" || signals.cms === "SHOPLINE") {
    architectureUpgrade = {
      recommended: false,
      headline: `偵測到貴站為 ${signals.cms} 電商網店：重點優化速度、Schema 與轉換追蹤`,
      summary: `${signals.cms} 本身適合電商營運，但香港網店最常因安裝過多第三方 App、商品頁欠缺 Product／FAQ Schema 及缺乏 SEO 內容頁而流失自然訂單。`,
      reasons: [
        "清理冗餘 App 並優化商品圖與結帳體驗，避免手機載入拖慢轉換",
        "補齊 Product、Offer、Breadcrumb 結構化資料與香港買家痛點選購指南",
        "核對 GA4 與 Google／Meta 電商轉換追蹤，確保每張訂單準確歸因",
      ],
      ctaHref: "/services/ecommerce/",
      ctaLabel: "了解香港網店 SEO 與電商優化方案",
    };
  } else {
    architectureUpgrade = {
      recommended: signals.ttfbMs > 1000 || signals.scriptCount > 25,
      headline: `目前偵測架構：${signals.cms}（建議聚焦技術 SEO、Schema 與 GEO 內容升級）`,
      summary: `貴站技術底座為 ${signals.cms}，接下來最能拉開與競爭對手距離的關鍵，在於補齊結構化資料、AI 搜尋爬蟲規則、高引用痛點內容及服務頁雙軌轉換漏斗。`,
      reasons: [
        "補齊 Organization／Service／FAQ 結構化資料，提升搜尋與 AI 系統理解度",
        "優化核心服務頁首屏直答摘要與比較表格，提高被 AI 引用的機會",
        "配合 Google Search Console 與 Bing Webmaster 持續追蹤排名與自然查詢",
      ],
      ctaHref: "/services/seo/",
      ctaLabel: "了解 SEO 及 GEO 專業優化方案",
    };
  }

  seo = Math.max(15, Math.min(98, seo));
  geo = Math.max(15, Math.min(98, geo));
  const overallScore = Math.round(seo * 0.55 + geo * 0.45);
  const grade: "A" | "B" | "C" | "D" =
    overallScore >= 85 ? "A" : overallScore >= 68 ? "B" : overallScore >= 48 ? "C" : "D";

  // Default prioritized action plan
  if (architectureUpgrade.recommended) {
    actionPlan.push({
      priority: "P0",
      title: `評估由 ${signals.cms} 升級至 Astro／Next.js 現代高速架構`,
      detail: "從根本解決外掛膨脹、載入緩慢及維護成本問題，同時以完整 301 轉址保住現有搜尋流量。",
      serviceHref: "/services/web/",
      serviceLabel: "了解網站升級方案",
    });
  }
  if (signals.schemaTypes.length < 2 || blockedBots.length > 0 || !signals.hasSitemap) {
    actionPlan.push({
      priority: "P0",
      title: "修復技術 SEO 與 AI 搜尋（GEO）基礎設施",
      detail: "補齊完整 JSON-LD 結構化資料、XML Sitemap 及開放 OAI-SearchBot／PerplexityBot／Claude-SearchBot，打通 Google 與 AI 引擎收錄。",
      serviceHref: "/services/geo/",
      serviceLabel: "了解 GEO 生成式搜尋優化",
    });
  }
  actionPlan.push({
    priority: "P1",
    title: "重整核心服務頁內容結構與買家痛點問答",
    detail: "在頁面首屏補齊清晰直答摘要、方案對比表與香港客戶常見問題，一般合規優化 3 個月可見初步進展、6 個月曝光與點擊明顯上升。",
    serviceHref: "/services/seo/",
    serviceLabel: "了解合規白帽 SEO 方案",
  });
  actionPlan.push({
    priority: "P1",
    title: "升級表單＋WhatsApp 雙軌轉換漏斗與追蹤核實",
    detail: "確保公司客用桌面電腦或手機瀏覽時都能輕鬆索取正式報價，並完整追蹤每個自然與廣告查詢來源。",
    serviceHref: "/contact/",
    serviceLabel: "預約 30 分鐘免費專家解讀",
  });

  const executiveSummary = `經即時掃描 ${signals.host}（架構：${signals.cms}，伺服器回應 ${signals.ttfbMs} ms），貴站 SEO 技術得分為 ${seo}/100、GEO（AI 搜尋就緒度）為 ${geo}/100。我們共偵測到 ${criticalGaps.length} 項關鍵技術或結構缺口${signals.cms === "WordPress" ? "，加上現時採用 WordPress 架構容易受外掛與效能拖累" : ""}，若單靠零散修改較難從根本拉升自然排名與 AI 引用，建議由專業技術及 SEO 團隊按優先次序系統化處理。`;

  return {
    host: signals.host,
    finalUrl: signals.finalUrl,
    scannedAt: new Date().toISOString(),
    model,
    aiEnhanced: false,
    seoScore: seo,
    geoScore: geo,
    overallScore,
    grade,
    signals,
    executiveSummary,
    doneWell: doneWell.slice(0, 6),
    criticalGaps: criticalGaps.slice(0, 7),
    architectureUpgrade,
    actionPlan: actionPlan.slice(0, 4),
  };
}

export function buildAiAuditPrompt(baseline: SeoGeoAuditReport): { system: string; user: string } {
  const s = baseline.signals;
  const facts = {
    host: s.host,
    finalUrl: s.finalUrl,
    httpStatus: s.httpStatus,
    isHttps: s.isHttps,
    ttfbMs: s.ttfbMs,
    htmlKb: s.htmlKb,
    cms: s.cms,
    cmsHints: s.cmsHints,
    title: s.title,
    titleLen: s.titleLen,
    metaDescLen: s.metaDescLen,
    h1Count: s.h1Count,
    firstH1: s.firstH1,
    h2Count: s.h2Count,
    hasCanonical: s.hasCanonical,
    hasNoindex: s.hasNoindex,
    scriptCount: s.scriptCount,
    stylesheetCount: s.stylesheetCount,
    imageCount: s.imageCount,
    imagesMissingAlt: s.imagesMissingAlt,
    webpRatioPct: s.webpRatioPct,
    visibleTextChars: s.visibleTextChars,
    schemaTypes: s.schemaTypes,
    hasRobotsTxt: s.hasRobotsTxt,
    robotsBlocksAssets: s.robotsBlocksNextOrAssets,
    aiBots: s.aiBots,
    hasSitemap: s.hasSitemap,
    sitemapUrlCount: s.sitemapUrlCount,
    hasForm: s.hasForm,
    hasWhatsApp: s.hasWhatsApp,
    hasAnalyticsOrGtm: s.hasAnalyticsOrGtm,
    baselineSeoScore: baseline.seoScore,
    baselineGeoScore: baseline.geoScore,
  };

  const system = `你是香港資深網站技術架構師與 SEO／GEO 專家（代表 ADWire Agency）。
請根據提供的【實測掃描事實 JSON】，為該網站撰寫一份專業、犀利、務實且極具說服力的香港繁體中文（書面語）診斷報告 JSON。

嚴格規則：
1. 只能引用 JSON 內實測到的真實數據與現象，絕對不可捏造未檢測的內容（例如不要編造外鏈數、Google 排名或本地商家資料）。
2. 語氣專業務實，像資深香港顧問向公司老闆／市場總監匯報，讓對方看清「網站目前還有不少技術與 AI 搜尋缺口，單靠自己摸索很難從根本處理，值得交由專業團隊系統化優化」。
3. 若 cms 為 "WordPress" 或 "Wix" 或載入偏慢／外掛繁重，必須在 architectureUpgrade 中具體說明為何建議升級至 Astro（或 Next.js）現代高速架構（速度、資安維護費、SEO／GEO 爬蟲可讀性、保留 301 轉址）。
4. 不可作「保證排名第一」「保證被所有 AI 推薦」等不實承諾；SEO 見效節奏可如實提及一般合規優化 3 個月見初步進展、6 個月曝光與點擊明顯上升。
5. 只輸出合法純 JSON（不要 markdown code fence），格式必須完全符合：
{
  "executiveSummary": "2至3句總結（含實測數據與商業影響）",
  "doneWell": [{"title": "短標題", "detail": "基於實測事實的一兩句說明"}],
  "criticalGaps": [{"title": "缺口短標題", "detail": "基於實測事實的具體影響及為何需要專業處理", "impact": "high|medium|low"}],
  "architectureUpgrade": {
    "recommended": true/false,
    "headline": "一句核心架構建議標題",
    "summary": "2至3句架構分析",
    "reasons": ["理由1", "理由2", "理由3"]
  },
  "actionPlan": [{"priority": "P0|P1|P2", "title": "行動標題", "detail": "具體執行內容與商業價值", "serviceKey": "web|ecommerce|seo|geo|contact"}]
}`;

  const user = `以下為剛才實時抓取及分析所得的網站事實 JSON，請輸出診斷報告 JSON：\n${JSON.stringify(facts)}`;
  return { system, user };
}

const SERVICE_MAP: Record<string, { href: string; label: string }> = {
  web: { href: "/services/web/", label: "了解網站升級／Astro 開發" },
  ecommerce: { href: "/services/ecommerce/", label: "了解香港網店及電商優化" },
  seo: { href: "/services/seo/", label: "了解合規白帽 SEO 方案" },
  geo: { href: "/services/geo/", label: "了解 GEO 生成式搜尋優化" },
  contact: { href: "/contact/", label: "填表預約專家解讀報告" },
};

/** 安全合併 AI 回傳 JSON，任何欄位缺失或格式異常自動回退確定性結果 */
export function mergeAiAnalysis(baseline: SeoGeoAuditReport, rawContent: string, model: string): SeoGeoAuditReport {
  try {
    const cleaned = rawContent.trim().replace(/^```(?:json)?\s*/i, "").replace(/\s*```$/i, "").trim();
    const firstBrace = cleaned.indexOf("{");
    const lastBrace = cleaned.lastIndexOf("}");
    if (firstBrace === -1 || lastBrace <= firstBrace) return baseline;
    const parsed = JSON.parse(cleaned.slice(firstBrace, lastBrace + 1)) as Record<string, unknown>;

    const execSum = typeof parsed.executiveSummary === "string" && parsed.executiveSummary.trim().length > 20
      ? parsed.executiveSummary.trim().slice(0, 500)
      : baseline.executiveSummary;

    const parseFindings = (arr: unknown, fallback: AuditFinding[]): AuditFinding[] => {
      if (!Array.isArray(arr) || arr.length === 0) return fallback;
      const out: AuditFinding[] = [];
      for (const item of arr.slice(0, 7)) {
        if (item && typeof item === "object") {
          const o = item as Record<string, unknown>;
          if (typeof o.title === "string" && typeof o.detail === "string" && o.title.trim() && o.detail.trim()) {
            const imp = o.impact === "high" || o.impact === "medium" || o.impact === "low" ? o.impact : undefined;
            out.push({ title: o.title.trim().slice(0, 120), detail: o.detail.trim().slice(0, 320), ...(imp ? { impact: imp } : {}) });
          }
        }
      }
      return out.length > 0 ? out : fallback;
    };

    let arch = baseline.architectureUpgrade;
    if (parsed.architectureUpgrade && typeof parsed.architectureUpgrade === "object") {
      const a = parsed.architectureUpgrade as Record<string, unknown>;
      const reasons = Array.isArray(a.reasons)
        ? a.reasons.filter((x): x is string => typeof x === "string" && x.trim().length > 0).slice(0, 4)
        : arch.reasons;
      if (typeof a.headline === "string" && typeof a.summary === "string" && a.headline.trim() && a.summary.trim()) {
        arch = {
          recommended: typeof a.recommended === "boolean" ? a.recommended : arch.recommended,
          headline: a.headline.trim().slice(0, 120),
          summary: a.summary.trim().slice(0, 450),
          reasons: reasons.length > 0 ? reasons : arch.reasons,
          ctaHref: arch.ctaHref,
          ctaLabel: arch.ctaLabel,
        };
      }
    }

    let plan = baseline.actionPlan;
    if (Array.isArray(parsed.actionPlan) && parsed.actionPlan.length > 0) {
      const out: AuditActionItem[] = [];
      for (const item of parsed.actionPlan.slice(0, 5)) {
        if (item && typeof item === "object") {
          const o = item as Record<string, unknown>;
          if (typeof o.title === "string" && typeof o.detail === "string" && o.title.trim() && o.detail.trim()) {
            const prio: "P0" | "P1" | "P2" = o.priority === "P0" || o.priority === "P1" || o.priority === "P2" ? o.priority : "P1";
            const sk = typeof o.serviceKey === "string" && SERVICE_MAP[o.serviceKey] ? SERVICE_MAP[o.serviceKey] : SERVICE_MAP.contact;
            out.push({
              priority: prio,
              title: o.title.trim().slice(0, 120),
              detail: o.detail.trim().slice(0, 320),
              serviceHref: sk.href,
              serviceLabel: sk.label,
            });
          }
        }
      }
      if (out.length > 0) plan = out;
    }

    return {
      ...baseline,
      model,
      aiEnhanced: true,
      executiveSummary: execSum,
      doneWell: parseFindings(parsed.doneWell, baseline.doneWell),
      criticalGaps: parseFindings(parsed.criticalGaps, baseline.criticalGaps),
      architectureUpgrade: arch,
      actionPlan: plan,
    };
  } catch {
    return baseline;
  }
}
