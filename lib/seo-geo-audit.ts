/**
 * 免費網站 SEO 及 GEO（AI 搜尋）即時檢測核心引擎（純邏輯，零網絡／KV 依賴）
 * Handler 見 functions/api/seo-geo-audit.ts。
 *
 * 原則：
 *   1. 100% 基於實時抓取嘅真實 HTML、robots.txt、sitemap.xml 與回應時間，絕不捏造事實。
 *   2. 聚焦快速且高準確度嘅站內技術 SEO、GEO 就緒度與 5 大行銷追蹤碼（GA4／GTM／Google Ads 轉換碼／Meta Pixel／CAPI 線索）。
 *   3. 偵測到 WordPress／Wix／重外掛架構時，明確提出升級至 Astro／Next.js 現代高速架構嘅專業評估。
 *   4. 明確拆分「SEO 改善建議」與「GEO（AI 搜尋）改善建議」，方便企業管理層與跟進團隊直接執行。
 */

import { decodeEntities, isPlainTextFile, isXmlSitemap, readTags, type VariantIssue } from "./site-crawl.ts";
import { type ModelAttempt, type ModelUsage } from "./openrouter.ts";

export const SEOGEO_LIMITS = {
  website: 160,
  phone: 40,
  email: 120,
  /** 同一網址快取 6 小時，平衡實時性與 API 成本 */
  domainCacheSeconds: 60 * 60 * 6,
  /** AI 未能運作時，報告只快取 30 分鐘，回復後可盡快重做 */
  noAiCacheSeconds: 60 * 30,
  /** 同一「網址＋電話＋電郵」24 小時內直接顯示上次報告，之後可以重測 */
  ownReportSeconds: 60 * 60 * 24,
  /** 失敗結果短暫記住，避免連續重試不停衝擊對方網站 */
  failCacheSeconds: 60 * 10,
  /** 每 IP 每日最多 5 次成功新掃描（失敗唔計） */
  perIpPerDay: 5,
  /** 每 IP 每日最多嘗試次數（包括失敗，防止濫用） */
  attemptsPerIpPerDay: 20,
  /** 全站每日次數安全兜底（配合每日 US$1 預算硬上限） */
  defaultDailyCap: 120,
  hardMaxDaily: 300,
  /** 每日 OpenRouter API 費用硬上限（微美元：1,000,000 = US$1.00） */
  defaultDailyBudgetMicroUsd: 1_000_000,
  hardMaxDailyBudgetMicroUsd: 5_000_000,
  maxHtmlBytes: 1_500_000,
} as const;

/** 模型每 100 萬 tokens 保守估算費率（美元）；OpenRouter 有回傳實際費用時以實際為準 */
const MODEL_PRICING_PER_M: Record<string, { input: number; output: number }> = {
  "deepseek/deepseek-v4.1-flash-1214": { input: 0.06, output: 0.6 },
  "z-ai/glm-5.3-flash": { input: 0.1, output: 0.4 },
  "qwen/qwen4-35b-a3b": { input: 0.05, output: 0.36 },
  default: { input: 0.5, output: 3.0 },
};

export function estimateCallMicroUsd(
  model: string,
  usage?: ModelUsage
): number {
  const directCost =
    typeof usage?.cost === "number" && Number.isFinite(usage.cost) && usage.cost > 0
      ? usage.cost
      : typeof usage?.total_cost === "number" && Number.isFinite(usage.total_cost) && usage.total_cost > 0
        ? usage.total_cost
        : null;
  if (directCost !== null) {
    // 加 10% 安全緩衝，並設每次至少 US$0.002（2,000 microUsd）保底
    return Math.max(2_000, Math.ceil(directCost * 1_100_000));
  }
  const pricing = MODEL_PRICING_PER_M[model] || MODEL_PRICING_PER_M.default;
  const promptTok =
    typeof usage?.prompt_tokens === "number" && usage.prompt_tokens > 0 ? usage.prompt_tokens : 1_800;
  const compTok =
    typeof usage?.completion_tokens === "number" && usage.completion_tokens > 0 ? usage.completion_tokens : 1_400;
  const usd = (promptTok / 1_000_000) * pricing.input + (compTok / 1_000_000) * pricing.output;
  // 每次呼叫至少計 US$0.004（4,000 microUsd），避免估算偏低
  return Math.max(4_000, Math.ceil(usd * 1_000_000));
}

export function cleanInput(v: unknown, max: number): string {
  if (typeof v !== "string") return "";
  // eslint-disable-next-line no-control-regex
  return v.replace(/[\u0000-\u001f\u007f<>]/g, " ").replace(/\s+/g, " ").trim().slice(0, max);
}

/** 驗證並正規化香港／國際 WhatsApp 電話（容許空格、-、+、括號） */
export function normalisePhone(raw: string): { valid: boolean; display: string; key: string } {
  const cleaned = cleanInput(raw, SEOGEO_LIMITS.phone);
  if (!cleaned) return { valid: false, display: "", key: "" };
  const digits = cleaned.replace(/\D/g, "");
  if (digits.length < 8 || digits.length > 15) return { valid: false, display: cleaned, key: "" };
  // 拒絕明顯假號碼（例如 00000000 / 11111111）
  const localPart = digits.startsWith("852") && digits.length === 11 ? digits.slice(3) : digits;
  if (/^(\d)\1{6,}$/.test(localPart)) return { valid: false, display: cleaned, key: "" };
  // 香港 8 位數統一加上 852 作為比對鍵，避免 95861027 與 +852 9586 1027 當作不同號碼
  const key = digits.length === 8 ? `852${digits}` : digits;
  return { valid: true, display: cleaned, key };
}

/** 驗證並正規化電郵地址 */
export function normaliseEmail(raw: string): { valid: boolean; display: string; key: string } {
  const cleaned = cleanInput(raw, SEOGEO_LIMITS.email).toLowerCase();
  if (!cleaned) return { valid: false, display: "", key: "" };
  const valid = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(cleaned);
  return { valid, display: cleaned, key: valid ? cleaned : "" };
}

/** 組合去重指紋原始字串（網址 + 正規化電話 + 正規化電郵） */
export function buildDedupSignature(host: string, phoneKey: string, emailKey: string): string {
  return `${host.toLowerCase().trim()}|${phoneKey}|${emailKey}`;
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
      url: `https://${host}${cleanPath}${u.search}`,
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

export interface TrackingSignals {
  hasGa4: boolean;
  ga4Ids: string[];
  hasGtm: boolean;
  gtmIds: string[];
  hasGoogleAdsConversion: boolean;
  googleAdsIds: string[];
  hasMetaPixel: boolean;
  metaPixelIds: string[];
  /** CAPI 屬伺服器端回傳；此欄位只記錄前端可觀測之 sGTM／Stape／eventID／外掛線索 */
  hasMetaCapiSignals: boolean;
  metaCapiHints: string[];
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
  llmsText: string;
  robotsContentType: string;
  llmsContentType: string;
  /** www／非 www／http 入口檢查結果 */
  variantIssues: VariantIssue[];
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
  tracking: TrackingSignals;
  variantIssues: VariantIssue[];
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
  /** 需要話畀訪客知嘅情況，例如自動改用 www 版本 */
  notice?: string;
  seoScore: number;
  geoScore: number;
  overallScore: number;
  grade: "A" | "B" | "C" | "D";
  signals: SiteSignals;
  executiveSummary: string;
  doneWell: AuditFinding[];
  criticalGaps: AuditFinding[];
  architectureUpgrade: ArchitectureUpgradeAdvice;
  /** 分開列出的傳統 SEO 改善建議 */
  seoRecommendations: AuditActionItem[];
  /** 分開列出的 GEO（AI 搜尋）改善建議 */
  geoRecommendations: AuditActionItem[];
  /** 向下相容整合路線圖 */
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
  return decodeEntities(s.replace(/<[^>]+>/g, " ")).replace(/\s+/g, " ").trim();
}

export function detectCms(html: string, serverHeader: string, xPoweredBy: string): {
  cms: string;
  hints: string[];
  isLegacyOrHeavy: boolean;
} {
  const lower = html.toLowerCase();
  const hints: string[] = [];
  const generator = readTags(html, "meta")
    .filter((m) => m.name?.toLowerCase() === "generator")
    .map((m) => m.content?.toLowerCase() ?? "")
    .join(" ");

  if (
    lower.includes("/wp-content/") ||
    lower.includes("/wp-includes/") ||
    lower.includes("wp-json") ||
    generator.includes("wordpress")
  ) {
    if (lower.includes("elementor")) hints.push("Elementor");
    if (lower.includes("woocommerce")) hints.push("WooCommerce");
    if (lower.includes("yoast")) hints.push("Yoast SEO");
    if (lower.includes("rank-math") || lower.includes("rank math")) hints.push("Rank Math");
    if (lower.includes("wp-rocket")) hints.push("WP Rocket");
    if (lower.includes("divi") || lower.includes("et-boc")) hints.push("Divi");
    return { cms: "WordPress", hints, isLegacyOrHeavy: true };
  }

  if (lower.includes("wixstatic.com") || lower.includes("wix-warmup-data") || generator.includes("wix")) {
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

  if (lower.includes("astro-island") || generator.includes("astro")) {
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

/** 偵測 5 大行銷與轉換追蹤碼：GA4、GTM、Google Ads 轉換碼、Meta Pixel 及 CAPI 線索 */
export function detectTrackingSignals(html: string): TrackingSignals {
  const ga4Set = new Set<string>();
  for (const m of html.matchAll(/(?:id=|['"`])(G-[A-Z0-9]{6,12})(?:['"`&\s)]|$)/g)) {
    ga4Set.add(m[1]);
  }
  const hasGa4 =
    ga4Set.size > 0 ||
    /googletagmanager\.com\/gtag\/js\?id=G-/i.test(html) ||
    /gtag\s*\(\s*['"]config['"]\s*,\s*['"]G-/i.test(html);

  const gtmSet = new Set<string>();
  for (const m of html.matchAll(/\b(GTM-[A-Z0-9]{5,10})\b/g)) {
    gtmSet.add(m[1]);
  }
  const hasGtm =
    gtmSet.size > 0 ||
    /googletagmanager\.com\/gtm\.js/i.test(html) ||
    /googletagmanager\.com\/ns\.html/i.test(html);

  const awSet = new Set<string>();
  for (const m of html.matchAll(/\b(AW-[0-9]{6,12})\b/g)) {
    awSet.add(m[1]);
  }
  const hasGoogleAdsConversion =
    awSet.size > 0 ||
    /googleadservices\.com\/pagead\/conversion/i.test(html) ||
    /gtag\s*\(\s*['"]event['"]\s*,\s*['"]conversion['"]/i.test(html);

  const fbSet = new Set<string>();
  for (const m of html.matchAll(/fbq\s*\(\s*['"]init['"]\s*,\s*['"]?(\d{10,18})['"]?/gi)) {
    fbSet.add(m[1]);
  }
  for (const m of html.matchAll(/facebook\.com\/tr\?id=(\d{10,18})/gi)) {
    fbSet.add(m[1]);
  }
  const hasMetaPixel =
    fbSet.size > 0 ||
    /connect\.facebook\.net\/[^"'\s]*fbevents\.js/i.test(html) ||
    /\bfbq\s*\(\s*['"]track['"]/i.test(html);

  // Meta Conversion API（伺服器端回傳無法單靠前端 HTML 100% 證實，但可偵測常見實作線索）
  const capiHints: string[] = [];
  if (/server_container_url|transport_url/i.test(html)) {
    capiHints.push("Server-Side GTM（transport_url）");
  }
  if (/stape\.io|load\.sst\.|sgtm\./i.test(html)) {
    capiHints.push("Server-Side 收集網域（sGTM／Stape）");
  }
  if (/pixelyoursite|pysOptions|facebook-for-wordpress|fb_capi|meta[_-]?capi|conversions[_-]?api/i.test(html)) {
    capiHints.push("CAPI 整合外掛特徵");
  }
  if (/fbq\s*\([^)]*eventID|event_id["']?\s*[:=]/i.test(html) && hasMetaPixel) {
    capiHints.push("Pixel Event ID 去重參數");
  }
  if (/capig\.|facebook-capi-gateway/i.test(html)) {
    capiHints.push("Meta CAPI Gateway");
  }

  return {
    hasGa4,
    ga4Ids: Array.from(ga4Set).slice(0, 3),
    hasGtm,
    gtmIds: Array.from(gtmSet).slice(0, 3),
    hasGoogleAdsConversion,
    googleAdsIds: Array.from(awSet).slice(0, 3),
    hasMetaPixel,
    metaPixelIds: Array.from(fbSet).slice(0, 3),
    hasMetaCapiSignals: capiHints.length > 0,
    metaCapiHints: capiHints.slice(0, 3),
  };
}

export function extractSiteSignals(raw: RawCrawlData): SiteSignals {
  const html = raw.html || "";
  const headMatch = html.match(/<head\b[^>]*>([\s\S]*?)<\/head>/i);
  const head = headMatch ? headMatch[1] : html.slice(0, 30000);

  const titleM = head.match(/<title\b[^>]*>([\s\S]*?)<\/title>/i);
  const title = titleM ? stripTags(titleM[1]) : "";

  const metas = readTags(head, "meta");
  const metaContent = (name: string) =>
    metas.find((m) => m.name?.trim().toLowerCase() === name && m.content?.trim())?.content.replace(/\s+/g, " ").trim() ?? "";
  const metaDescription = metaContent("description");
  const relOf = (l: Record<string, string>) => (l.rel ?? "").toLowerCase().split(/\s+/);
  const canonicalUrl = readTags(head, "link").find((l) => relOf(l).includes("canonical"))?.href?.trim() ?? "";

  const hasViewport = Boolean(metaContent("viewport"));
  const hasNoindex = ["robots", "googlebot"].some((n) => /\b(?:noindex|none)\b/i.test(metaContent(n)));

  const lang = readTags(html, "html")[0]?.lang?.trim() ?? "";
  const hasOgTags = metas.some((m) => m.property?.toLowerCase() === "og:title" || m.name?.toLowerCase() === "og:title");

  const h1Matches = [...html.matchAll(/<h1\b[^>]*>([\s\S]*?)<\/h1>/gi)];
  const firstH1 = h1Matches[0] ? stripTags(h1Matches[0][1]).slice(0, 120) : "";
  const h2Count = (html.match(/<h2\b/gi) || []).length;

  const scriptCount = (html.match(/<script\b/gi) || []).length;
  const stylesheetCount = readTags(html, "link").filter((l) => relOf(l).includes("stylesheet")).length;

  const imgTags = readTags(html, "img");
  let imagesMissingAlt = 0;
  let webpCount = 0;
  for (const tag of imgTags) {
    if (!tag.alt?.trim()) imagesMissingAlt++;
    if (/\.webp|\.avif/i.test(Object.values(tag).join(" "))) webpCount++;
  }
  const webpRatioPct = imgTags.length > 0 ? Math.round((webpCount / imgTags.length) * 100) : 100;

  const bodyM = html.match(/<body\b[^>]*>([\s\S]*?)<\/body>/i);
  const bodyHtml = bodyM ? bodyM[1] : html;
  const visibleText = stripTags(
    bodyHtml
      .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, " ")
      .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, " ")
      .replace(/<svg\b[^>]*>[\s\S]*?<\/svg>/gi, " ")
      .replace(/<noscript\b[^>]*>[\s\S]*?<\/noscript>/gi, " ")
  );

  const schemaSet = new Set<string>();
  const ldBlocks = [...html.matchAll(/<script\b[^>]*\btype\s*=\s*["']?application\/ld\+json["']?[^>]*>([\s\S]*?)<\/script>/gi)];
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
  const hasRobotsTxt = isPlainTextFile({ status: raw.robotsStatus, text: raw.robotsText, contentType: raw.robotsContentType, challengeHeader: false });
  const { bots: aiBots, blocksAssets: robotsBlocksNextOrAssets } = parseRobotsForBots(raw.robotsText, hasRobotsTxt);

  const hasSitemap = isXmlSitemap(raw.sitemapStatus, raw.sitemapText);
  const sitemapUrlCount = hasSitemap ? (raw.sitemapText.match(/<(?:\w+:)?loc>/gi) || []).length : 0;

  const hasLlmsTxt = isPlainTextFile({ status: raw.llmsStatus, text: raw.llmsText, contentType: raw.llmsContentType, challengeHeader: false });
  const hasForm = /<form\b/i.test(bodyHtml);
  const hasWhatsApp = /wa\.me|api\.whatsapp\.com/i.test(bodyHtml);
  const tracking = detectTrackingSignals(html);
  const hasAnalyticsOrGtm = tracking.hasGa4 || tracking.hasGtm || tracking.hasGoogleAdsConversion;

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
    hasSitemap,
    sitemapUrlCount,
    hasLlmsTxt,
    hasForm,
    hasWhatsApp,
    hasAnalyticsOrGtm,
    tracking,
    variantIssues: raw.variantIssues,
  };
}

/** 客觀計分與確定性基礎診斷（同時作 AI 嘅事實錨點與 fallback） */
export function buildBaselineReport(signals: SiteSignals, model = "deterministic"): SeoGeoAuditReport {
  let seo = 100;
  let geo = 100;
  const doneWell: AuditFinding[] = [];
  const criticalGaps: AuditFinding[] = [];
  const seoRecommendations: AuditActionItem[] = [];
  const geoRecommendations: AuditActionItem[] = [];

  // 1. HTTPS & Indexing
  if (signals.isHttps) {
    doneWell.push({ title: "已啟用 HTTPS 安全加密連線", detail: `最終網址為 ${signals.finalUrl}，符合搜尋引擎基本安全要求。` });
  } else {
    seo -= 15; geo -= 10;
    criticalGaps.push({ title: "未強制使用 HTTPS 加密", detail: "瀏覽器與搜尋引擎會將非 HTTPS 網站視為不安全，影響排名與訪客信任。", impact: "high" });
  }

  for (const v of signals.variantIssues) {
    seo -= v.impact === "high" ? 8 : 4;
    geo -= v.impact === "high" ? 6 : 3;
    criticalGaps.push({ ...v });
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
    criticalGaps.push({ title: "未能找到 XML Sitemap", detail: "已檢查 /sitemap.xml 及 robots.txt 註明的位置。搜尋引擎與 AI 爬蟲缺乏完整頁面地圖，新服務頁與文章較難被快速收錄。", impact: "high" });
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

  // 6. Images & 5 Marketing Tracking Checks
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

  const t = signals.tracking;
  if (!t.hasGa4 && !t.hasGtm) {
    seo -= 5;
    criticalGaps.push({ title: "未偵測到 GA4 或 GTM 數據追蹤碼", detail: "無法準確量度自然搜尋、AI 來源或廣告點擊到底帶來多少真實查詢。", impact: "medium" });
  } else {
    const installed = [
      t.hasGa4 ? "GA4" : "",
      t.hasGtm ? "GTM" : "",
      t.hasGoogleAdsConversion ? "Google Ads 轉換碼" : "",
      t.hasMetaPixel ? "Meta Pixel" : "",
      t.hasMetaCapiSignals ? "CAPI 線索" : "",
    ].filter(Boolean);
    doneWell.push({
      title: `已偵測行銷追蹤碼（${installed.join("、")}）`,
      detail: "具備基本流量量度條件，建議定期核對表單提交與 WhatsApp 轉換事件是否準確回傳。",
    });
  }

  if (!t.hasMetaPixel) {
    criticalGaps.push({
      title: "未偵測到 Meta（Facebook）Pixel 追蹤碼",
      detail: "投放 Facebook／Instagram 廣告時無法累積再行銷受眾，亦無法回傳瀏覽與查詢事件優化投放演算法。",
      impact: "medium",
    });
  } else if (!t.hasMetaCapiSignals) {
    criticalGaps.push({
      title: "未見 Meta Conversion API（CAPI）伺服器端線索",
      detail: "單靠瀏覽器 Pixel 易受 iOS 私隱限制與廣告攔截器影響導致漏單；建議配合伺服器端 CAPI 提升事件配對分數（實際後端回傳需於 Meta Events Manager 核實）。",
      impact: "low",
    });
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
        "核對 GA4 與 Google／Meta 電商轉換追蹤（含 CAPI），確保每張訂單準確歸因",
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

  // ── 分離式：SEO 改善建議 ─────────────────────────────────────────
  if (signals.variantIssues.length > 0) {
    seoRecommendations.push({
      priority: "P0",
      title: "統一網址入口（www／非 www／HTTPS）",
      detail: "將所有版本以 301 永久轉址統一到同一個網址，確保直接輸入網域的訪客、搜尋引擎與 AI 爬蟲都能順利到達。",
      serviceHref: "/services/web/",
      serviceLabel: "了解網站技術支援",
    });
  }
  if (architectureUpgrade.recommended) {
    seoRecommendations.push({
      priority: "P0",
      title: `解決 ${signals.cms} 效能瓶頸，評估升級至 Astro／Next.js`,
      detail: `現時回應 ${signals.ttfbMs} ms 並載入 ${signals.scriptCount} 個 Script，直接拉低 Core Web Vitals 與手機體驗；升級現代靜態架構並配合完整 301 轉址，可從根本加速並保住原有排名。`,
      serviceHref: "/services/web/",
      serviceLabel: "了解網站升級方案",
    });
  } else if (signals.ttfbMs > 600 || signals.scriptCount > 25 || signals.webpRatioPct < 60) {
    seoRecommendations.push({
      priority: "P0",
      title: "優化首屏速度（TTFB）、清理冗餘 Script 與全面轉用 WebP",
      detail: `目前 TTFB 為 ${signals.ttfbMs} ms、WebP 圖片使用率 ${signals.webpRatioPct}%，壓縮圖片與精簡前端載入可顯著提升香港手機用戶體驗及自然排名。`,
      serviceHref: "/services/web/",
      serviceLabel: "了解網站效能優化",
    });
  }

  if (!signals.hasSitemap || signals.h1Count !== 1 || !signals.hasCanonical || !signals.metaDescription) {
    const missingSeo = [
      !signals.hasSitemap ? "標準 XML Sitemap" : "",
      signals.h1Count !== 1 ? `單一 H1 層級（現為 ${signals.h1Count} 個）` : "",
      !signals.hasCanonical ? "Canonical 標準網址" : "",
      !signals.metaDescription ? "Meta Description" : "",
    ].filter(Boolean);
    seoRecommendations.push({
      priority: "P0",
      title: `補齊站內技術 SEO 基礎（${missingSeo.slice(0, 3).join("、")}）`,
      detail: "修復基本技術索引缺陷，避免頁面權重分散或新頁面遲遲未被 Google／Bing 收錄。",
      serviceHref: "/services/seo/",
      serviceLabel: "了解合規白帽 SEO 方案",
    });
  }

  if (!t.hasGa4 || !t.hasGtm || !t.hasGoogleAdsConversion || !t.hasMetaPixel || !t.hasMetaCapiSignals) {
    const missingTrack = [
      !t.hasGa4 ? "GA4" : "",
      !t.hasGtm ? "GTM" : "",
      !t.hasGoogleAdsConversion ? "Google Ads 轉換碼" : "",
      !t.hasMetaPixel ? "Meta Pixel" : "",
      !t.hasMetaCapiSignals ? "Meta CAPI（伺服器端追蹤）" : "",
    ].filter(Boolean);
    seoRecommendations.push({
      priority: "P1",
      title: `完善轉換追蹤與歸因系統（待補／核實：${missingTrack.slice(0, 3).join("、")}）`,
      detail: "將 GA4、GTM、Google Ads 轉換與 Meta Pixel／CAPI 串連表單及 WhatsApp 點擊，確保每一筆 SEO 與廣告查詢都可準確量化 ROI。",
      serviceHref: "/services/ads/",
      serviceLabel: "了解追蹤與廣告轉換優化",
    });
  }

  seoRecommendations.push({
    priority: "P1",
    title: "重整核心服務頁關鍵字佈局與買家痛點內容",
    detail: "針對香港高商業意圖搜尋詞重寫標題、方案比較表與客戶常見疑問；合規白帽 SEO 一般 3 個月可見初步排名進展，6 個月曝光與點擊明顯上升。",
    serviceHref: "/services/seo/",
    serviceLabel: "了解合規白帽 SEO 方案",
  });

  // ── 分離式：GEO（AI 搜尋）改善建議 ───────────────────────────────
  if (blockedBots.length > 0 || explicitAllowedAiBots.length < 2) {
    geoRecommendations.push({
      priority: "P0",
      title: blockedBots.length > 0
        ? `解除 robots.txt 對 AI 搜尋爬蟲的封鎖（${blockedBots.map((b) => b.bot).join("、")}）`
        : "於 robots.txt 明確開放主要 AI 搜尋爬蟲（OAI-SearchBot／PerplexityBot／Claude-SearchBot）",
      detail: "明確允許搜尋型 AI 爬蟲讀取公開服務頁與知識文章，同時可同步建立 /llms.txt 索引清單，打通 ChatGPT、Perplexity 與 Claude 引用入口。",
      serviceHref: "/services/geo/",
      serviceLabel: "了解 GEO 生成式搜尋優化",
    });
  }

  if (signals.schemaTypes.length < 3) {
    geoRecommendations.push({
      priority: "P0",
      title: "部署完整企業與服務 JSON-LD 結構化資料（Schema）",
      detail: `目前僅偵測到 ${signals.schemaTypes.length} 種 Schema（${signals.schemaTypes.join("、") || "無"}）；建議補齊 Organization／LocalBusiness、Service、FAQPage 與 BreadcrumbList，令 AI 回答引擎準確識別公司背景與香港服務範圍。`,
      serviceHref: "/services/geo/",
      serviceLabel: "了解 GEO 結構化資料部署",
    });
  }

  if (signals.visibleTextChars < 500) {
    geoRecommendations.push({
      priority: "P0",
      title: "改用靜態輸出／SSR，確保 AI 爬蟲無需執行 JS 即可讀清正文",
      detail: `目前原始 HTML 僅見約 ${signals.visibleTextChars} 字元，大量 AI 爬蟲不會執行複雜前端腳本，改用 SSR／靜態輸出可即時解決「AI 睇唔到內容」問題。`,
      serviceHref: "/services/web/",
      serviceLabel: "了解 Astro／Next.js 架構升級",
    });
  }

  geoRecommendations.push({
    priority: "P1",
    title: "在核心頁面加入 AI 友善「首屏直答塊＋比較表＋香港實測 Q&A」",
    detail: "生成式搜尋偏好結構清晰、有具體香港數據、價格區間與對比結論的段落；重整服務頁與行業指南可大幅提高品牌在 AI 答案中被主動推薦的機率。",
    serviceHref: "/services/geo/",
    serviceLabel: "了解 GEO 內容架構優化",
  });

  if (!signals.hasLlmsTxt) {
    geoRecommendations.push({
      priority: "P2",
      title: "建立標準 /llms.txt 企業知識地圖並同步優化 Bing 索引",
      detail: "ChatGPT 與 Microsoft Copilot 高度依賴 Bing 索引及清晰頁面導覽；配合 /llms.txt 與 Bing Webmaster 提交可加快 AI 引擎掌握重點服務頁。",
      serviceHref: "/services/geo/",
      serviceLabel: "預約 GEO 專家顧問評估",
    });
  }

  const finalSeoRecs = seoRecommendations.slice(0, 4);
  const finalGeoRecs = geoRecommendations.slice(0, 4);
  const actionPlan = [...finalSeoRecs.slice(0, 2), ...finalGeoRecs.slice(0, 2)];

  const executiveSummary = `經即時掃描 ${signals.host}（架構：${signals.cms}，伺服器回應 ${signals.ttfbMs} ms），貴站 SEO 技術得分為 ${seo}/100、GEO（AI 搜尋就緒度）為 ${geo}/100。我們共偵測到 ${criticalGaps.length} 項關鍵技術、追蹤或 AI 搜尋缺口${signals.cms === "WordPress" ? "，加上現時採用 WordPress 架構容易受外掛與效能拖累" : ""}，若單靠零散修改較難從根本拉升自然排名與 AI 引用，建議按下方分開列出的 SEO 與 GEO 優先次序由專業團隊系統化處理。`;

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
    criticalGaps: criticalGaps.slice(0, 8),
    architectureUpgrade,
    seoRecommendations: finalSeoRecs,
    geoRecommendations: finalGeoRecs,
    actionPlan,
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
    hasLlmsTxt: s.hasLlmsTxt,
    hasForm: s.hasForm,
    hasWhatsApp: s.hasWhatsApp,
    tracking: s.tracking,
    addressIssues: s.variantIssues,
    baselineSeoScore: baseline.seoScore,
    baselineGeoScore: baseline.geoScore,
  };

  const system = `你是香港資深網站技術架構師、廣告追蹤專家與 SEO／GEO 顧問（代表 ADWire Agency）。
請根據提供的【實測掃描事實 JSON】，為該網站撰寫一份專業、犀利、務實且極具說服力的香港繁體中文（書面語）診斷報告 JSON。

嚴格規則：
1. 只能引用 JSON 內實測到的真實數據與現象，絕對不可捏造未檢測的內容（例如不要編造外鏈數、Google 排名或本地商家資料）。
2. 關於 Meta Conversion API（CAPI）：若 tracking.hasMetaCapiSignals 為 false，必須如實說明「前端未見 sGTM／event_id 等 CAPI 線索，完整核實需檢查 Meta Events Manager」，不可斷言對方 100% 沒有伺服器端回傳。
3. 必須將優化建議清楚分開兩大陣列：「seoRecommendations」（傳統搜尋引擎排名、速度、站內結構與 GA4／GTM／轉換碼追蹤）及「geoRecommendations」（AI 搜尋引用、Schema 結構化資料、AI 爬蟲開放、SSR 可讀性與直答內容結構），每組輸出 3 至 4 條具體、清晰、按優先級排列的建議。
4. 若 addressIssues 不為空，必須在 criticalGaps 及 seoRecommendations 中提及；只可描述檢測程式實際收到的情況，不可猜測是哪間寄存商或防火牆造成。
5. 若 cms 為 "WordPress" 或 "Wix" 或載入偏慢／外掛繁重，必須在 architectureUpgrade 中具體說明為何建議升級至 Astro（或 Next.js）現代高速架構（速度、資安維護費、SEO／GEO 爬蟲可讀性、保留 301 轉址）。
6. 不可作「保證排名第一」「保證被所有 AI 推薦」等不實承諾；SEO 見效節奏可如實提及一般合規優化 3 個月見初步進展、6 個月曝光與點擊明顯上升。
7. 只輸出合法純 JSON（不要 markdown code fence），格式必須完全符合：
{
  "executiveSummary": "2至3句總結（含實測數據、SEO／GEO 得分與商業影響）",
  "doneWell": [{"title": "短標題", "detail": "基於實測事實的一兩句說明"}],
  "criticalGaps": [{"title": "缺口短標題", "detail": "基於實測事實的具體影響及為何需要專業處理", "impact": "high|medium|low"}],
  "architectureUpgrade": {
    "recommended": true/false,
    "headline": "一句核心架構建議標題",
    "summary": "2至3句架構分析",
    "reasons": ["理由1", "理由2", "理由3"]
  },
  "seoRecommendations": [{"priority": "P0|P1|P2", "title": "SEO 改善標題", "detail": "具體實測依據＋執行方向與商業價值", "serviceKey": "web|ecommerce|seo|ads|contact"}],
  "geoRecommendations": [{"priority": "P0|P1|P2", "title": "GEO（AI 搜尋）改善標題", "detail": "具體實測依據＋AI 引用優化方向與商業價值", "serviceKey": "geo|web|seo|contact"}]
}`;

  const user = `以下為剛才實時抓取及分析所得的網站事實 JSON，請輸出診斷報告 JSON：\n${JSON.stringify(facts)}`;
  return { system, user };
}

const SERVICE_MAP: Record<string, { href: string; label: string }> = {
  web: { href: "/services/web/", label: "了解網站升級／Astro 開發" },
  ecommerce: { href: "/services/ecommerce/", label: "了解香港網店及電商優化" },
  seo: { href: "/services/seo/", label: "了解合規白帽 SEO 方案" },
  geo: { href: "/services/geo/", label: "了解 GEO 生成式搜尋優化" },
  ads: { href: "/services/ads/", label: "了解追蹤與廣告轉換優化" },
  contact: { href: "/contact/", label: "填表預約專家解讀報告" },
};

function parseActionList(arr: unknown, fallback: AuditActionItem[]): AuditActionItem[] {
  if (!Array.isArray(arr) || arr.length === 0) return fallback;
  const out: AuditActionItem[] = [];
  for (const item of arr.slice(0, 4)) {
    if (item && typeof item === "object") {
      const o = item as Record<string, unknown>;
      if (typeof o.title === "string" && typeof o.detail === "string" && o.title.trim() && o.detail.trim()) {
        const prio: "P0" | "P1" | "P2" = o.priority === "P0" || o.priority === "P1" || o.priority === "P2" ? o.priority : "P1";
        const sk = typeof o.serviceKey === "string" && SERVICE_MAP[o.serviceKey] ? SERVICE_MAP[o.serviceKey] : SERVICE_MAP.contact;
        out.push({
          priority: prio,
          title: o.title.trim().slice(0, 120),
          detail: o.detail.trim().slice(0, 340),
          serviceHref: sk.href,
          serviceLabel: sk.label,
        });
      }
    }
  }
  return out.length > 0 ? out : fallback;
}

/** 安全合併 AI 回傳 JSON，任何欄位缺失或格式異常自動回退確定性結果 */
export function mergeAiAnalysis(baseline: SeoGeoAuditReport, rawContent: string, model: string): SeoGeoAuditReport {
  try {
    const cleaned = rawContent.trim().replace(/^```(?:json)?\s*/i, "").replace(/\s*```$/i, "").trim();
    const firstBrace = cleaned.indexOf("{");
    const lastBrace = cleaned.lastIndexOf("}");
    if (firstBrace === -1 || lastBrace <= firstBrace) return baseline;
    const parsed = JSON.parse(cleaned.slice(firstBrace, lastBrace + 1)) as Record<string, unknown>;

    const execSum = typeof parsed.executiveSummary === "string" && parsed.executiveSummary.trim().length > 20
      ? parsed.executiveSummary.trim().slice(0, 520)
      : baseline.executiveSummary;

    const parseFindings = (arr: unknown, fallback: AuditFinding[]): AuditFinding[] => {
      if (!Array.isArray(arr) || arr.length === 0) return fallback;
      const out: AuditFinding[] = [];
      for (const item of arr.slice(0, 8)) {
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
          summary: a.summary.trim().slice(0, 480),
          reasons: reasons.length > 0 ? reasons : arch.reasons,
          ctaHref: arch.ctaHref,
          ctaLabel: arch.ctaLabel,
        };
      }
    }

    const seoRecommendations = parseActionList(parsed.seoRecommendations, baseline.seoRecommendations);
    const geoRecommendations = parseActionList(parsed.geoRecommendations, baseline.geoRecommendations);
    const actionPlan = [...seoRecommendations.slice(0, 2), ...geoRecommendations.slice(0, 2)];
    // 入口網址問題係實測結果，一定要保留，唔可以因為 AI 冇提就消失
    const pinned = baseline.signals.variantIssues.map((v) => ({ ...v }));
    const aiGaps = parseFindings(parsed.criticalGaps, baseline.criticalGaps).filter((g) => !pinned.some((v) => v.title === g.title));

    return {
      ...baseline,
      model,
      aiEnhanced: true,
      executiveSummary: execSum,
      doneWell: parseFindings(parsed.doneWell, baseline.doneWell),
      criticalGaps: [...pinned, ...aiGaps].slice(0, 8),
      architectureUpgrade: arch,
      seoRecommendations,
      geoRecommendations,
      actionPlan,
    };
  } catch {
    return baseline;
  }
}

function escapeHtml(s: string): string {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

/** 內部用：一行講清楚 AI 分析有冇運作，失敗就列出每個模型嘅原因。 */
export function describeAiStatus(report: SeoGeoAuditReport, attempts: ModelAttempt[]): string {
  const failed = attempts.filter((a) => a.result !== "ok").map((a) => `${a.model}（${a.result}）`).join("、");
  if (report.aiEnhanced) return `AI 分析：正常，使用 ${report.model}${failed ? `；之前失敗：${failed}` : ""}`;
  return `AI 分析：未能運作，今次只有規則檢測結果。${failed ? `失敗原因：${failed}` : "今次沒有嘗試紀錄（屬快取報告，或未設定 OPENROUTER_API_KEY）。"}`;
}

/** 掃描失敗時寄畀團隊嘅跟進電郵。 */
export function buildFailedScanEmail(info: {
  host: string;
  url: string;
  reason: string;
  status: number;
  phoneDisplay: string;
  phoneKey: string;
  email: string;
}): { subject: string; html: string; text: string } {
  const rows: [string, string][] = [
    ["網站", info.url],
    ["WhatsApp／電話", info.phoneDisplay || "未填寫"],
    ["電郵", info.email || "未填寫"],
    ["失敗原因", `${info.reason}（HTTP ${info.status || "沒有回應"}）`],
  ];
  const wa = info.phoneKey ? `https://wa.me/${info.phoneKey}` : "";
  return {
    subject: `【檢測失敗，請跟進】${info.host}`,
    text: ["有訪客使用免費 SEO／GEO 檢測，但未能完成掃描，請人手跟進。", "", ...rows.map(([k, v]) => `${k}：${v}`)].join("\n"),
    html: `<!doctype html><html lang="zh-HK"><body style="font-family:-apple-system,'PingFang HK','Microsoft JhengHei',sans-serif;color:#1e293b;padding:20px;">
<h1 style="font-size:18px;color:#0f4c81;">免費檢測未能完成，請人手跟進</h1>
${rows.map(([k, v]) => `<p style="margin:6px 0;font-size:14px;"><strong>${k}：</strong>${escapeHtml(v)}</p>`).join("\n")}
${wa ? `<p style="margin-top:16px;"><a href="${wa}" style="background:#25D366;color:#fff;padding:10px 18px;border-radius:999px;text-decoration:none;font-weight:700;">WhatsApp 跟進客戶</a></p>` : ""}
</body></html>`,
  };
}

/** 產生寄給 info@adwire.com.hk 的精美完整分析報告 HTML 電郵（內嵌完整數據＋SEO/GEO 分類建議） */
export function buildNotificationEmailHtml(
  report: SeoGeoAuditReport,
  lead: { phoneDisplay: string; phoneKey: string; email: string; cached: boolean },
  aiAttempts: ModelAttempt[] = [],
  hasPdf = true
): string {
  const esc = escapeHtml;
  const s = report.signals;
  const t = s.tracking;

  const badge = (ok: boolean, yesText: string, noText: string) =>
    ok
      ? `<span style="display:inline-block;padding:2px 8px;border-radius:999px;background:#dcfce7;color:#166534;font-weight:700;font-size:12px;">✓ ${esc(yesText)}</span>`
      : `<span style="display:inline-block;padding:2px 8px;border-radius:999px;background:#fef3c7;color:#92400e;font-weight:700;font-size:12px;">! ${esc(noText)}</span>`;

  const renderRecs = (items: AuditActionItem[], color: string) =>
    items
      .map(
        (it) => `
      <div style="border-left:4px solid ${color};background:#f8fafc;padding:10px 14px;margin-bottom:8px;border-radius:0 8px 8px 0;">
        <div style="font-weight:700;color:#0f4c81;font-size:14px;">[${esc(it.priority)}] ${esc(it.title)}</div>
        <div style="color:#334155;font-size:13px;line-height:1.6;margin-top:4px;">${esc(it.detail)}</div>
      </div>`
      )
      .join("");

  const waHref = lead.phoneKey
    ? `https://wa.me/${lead.phoneKey}?text=${encodeURIComponent(
        `你好！見到你剛才在 ADWire 免費檢測工具掃描了 ${report.host}（SEO ${report.seoScore}/100、GEO ${report.geoScore}/100），我哋係 ADWire 團隊，有需要可以免費幫你解讀報告同分享改善方向。`
      )}`
    : "";

  return `<!doctype html>
<html lang="zh-HK">
<head><meta charset="utf-8"><title>SEO／GEO 檢測報告：${esc(report.host)}</title></head>
<body style="margin:0;padding:20px;background:#f1f5f9;font-family:-apple-system,BlinkMacSystemFont,'PingFang HK','Microsoft JhengHei',sans-serif;color:#1e293b;">
  <div style="max-width:720px;margin:0 auto;background:#ffffff;border-radius:14px;overflow:hidden;border:1px solid #e2e8f0;">
    <div style="background:#0f4c81;color:#ffffff;padding:22px 26px;border-bottom:4px solid #f5a623;">
      <div style="font-size:12px;letter-spacing:1.5px;text-transform:uppercase;color:#f5a623;font-weight:700;">ADWire 免費 SEO／GEO 檢測新線索通知</div>
      <h1 style="margin:6px 0 4px;font-size:22px;">${esc(report.host)}（綜合等級 ${esc(report.grade)}）</h1>
      <div style="font-size:13px;color:#dbeafe;">
        掃描網址：${esc(report.finalUrl)} ｜ 架構：${esc(s.cms)} ｜ 回應：${s.ttfbMs} ms${lead.cached ? "（命中快取）" : ""}
      </div>
    </div>

    <div style="padding:22px 26px;">
      <!-- 聯絡資料卡片 -->
      <div style="background:#fffbeb;border:1px solid #fde68a;border-radius:10px;padding:14px 16px;margin-bottom:18px;">
        <div style="font-weight:700;color:#0f4c81;font-size:15px;margin-bottom:8px;">客戶聯絡資料（立即跟進）</div>
        <div style="font-size:14px;line-height:1.8;">
          <div><strong>WhatsApp／電話：</strong>${lead.phoneDisplay ? esc(lead.phoneDisplay) : "未填寫"} ${waHref ? `<a href="${waHref}" style="display:inline-block;margin-left:8px;padding:2px 10px;background:#16a34a;color:#ffffff;text-decoration:none;border-radius:999px;font-size:12px;font-weight:700;">一鍵 WhatsApp 跟進 →</a>` : ""}</div>
          <div><strong>電郵地址：</strong>${lead.email ? `<a href="mailto:${esc(lead.email)}" style="color:#0f4c81;">${esc(lead.email)}</a>` : "未填寫"}</div>
          <div><strong>提交時間：</strong>${esc(new Date(report.scannedAt).toLocaleString("zh-HK", { timeZone: "Asia/Hong_Kong" }))}</div>
        </div>
      </div>

      <p style="font-size:13px;line-height:1.6;margin:0 0 16px;color:${report.aiEnhanced ? "#166534" : "#b91c1c"};">${esc(describeAiStatus(report, aiAttempts))}</p>
      <p style="font-size:13px;line-height:1.6;margin:0 0 16px;color:#475569;">${hasPdf ? "附件 PDF 不含客戶聯絡資料，可直接轉發給客戶。" : "今次未能製作 PDF 附件，請以本電郵內容為準。"}${report.notice ? `<br>${esc(report.notice)}` : ""}</p>

      <!-- 核心得分 -->
      <table width="100%" cellpadding="0" cellspacing="0" style="margin-bottom:18px;border-collapse:separate;border-spacing:10px 0;">
        <tr>
          <td width="33%" style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:10px;padding:14px;text-align:center;">
            <div style="font-size:12px;color:#64748b;font-weight:700;">站內 SEO 分數</div>
            <div style="font-size:28px;font-weight:800;color:#0f4c81;margin-top:4px;">${report.seoScore}<span style="font-size:13px;color:#94a3b8;">/100</span></div>
          </td>
          <td width="33%" style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:10px;padding:14px;text-align:center;">
            <div style="font-size:12px;color:#64748b;font-weight:700;">GEO（AI 搜尋）分數</div>
            <div style="font-size:28px;font-weight:800;color:#0f4c81;margin-top:4px;">${report.geoScore}<span style="font-size:13px;color:#94a3b8;">/100</span></div>
          </td>
          <td width="33%" style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:10px;padding:14px;text-align:center;">
            <div style="font-size:12px;color:#64748b;font-weight:700;">網站架構 / 缺口數</div>
            <div style="font-size:18px;font-weight:800;color:#0f4c81;margin-top:8px;">${esc(s.cms)}</div>
            <div style="font-size:12px;color:#dc2626;font-weight:700;">${report.criticalGaps.length} 項關鍵缺口</div>
          </td>
        </tr>
      </table>

      <p style="font-size:14px;line-height:1.7;background:#f8fafc;padding:12px 14px;border-radius:8px;margin:0 0 18px;">${esc(report.executiveSummary)}</p>

      <!-- 5 大追蹤碼偵測 -->
      <h2 style="font-size:16px;color:#0f4c81;margin:18px 0 10px;border-bottom:2px solid #f5a623;padding-bottom:4px;">五大行銷與轉換追蹤碼偵測</h2>
      <table width="100%" cellpadding="8" cellspacing="0" style="border-collapse:collapse;font-size:13px;margin-bottom:18px;border:1px solid #e2e8f0;">
        <tr style="background:#f8fafc;"><td style="border-bottom:1px solid #e2e8f0;"><strong>GA4</strong></td><td style="border-bottom:1px solid #e2e8f0;">${badge(t.hasGa4, t.ga4Ids.join(", ") || "已偵測", "未偵測到")}</td></tr>
        <tr><td style="border-bottom:1px solid #e2e8f0;"><strong>Google Tag Manager (GTM)</strong></td><td style="border-bottom:1px solid #e2e8f0;">${badge(t.hasGtm, t.gtmIds.join(", ") || "已偵測", "未偵測到")}</td></tr>
        <tr style="background:#f8fafc;"><td style="border-bottom:1px solid #e2e8f0;"><strong>Google Ads 轉換代碼</strong></td><td style="border-bottom:1px solid #e2e8f0;">${badge(t.hasGoogleAdsConversion, t.googleAdsIds.join(", ") || "已偵測", t.hasGtm ? "HTML 未見（可能於 GTM 內）" : "未偵測到")}</td></tr>
        <tr><td style="border-bottom:1px solid #e2e8f0;"><strong>Meta (Facebook) Pixel</strong></td><td style="border-bottom:1px solid #e2e8f0;">${badge(t.hasMetaPixel, t.metaPixelIds.length ? `Pixel ${t.metaPixelIds[0]}` : "已偵測", "未偵測到")}</td></tr>
        <tr style="background:#f8fafc;"><td><strong>Meta Conversion API (CAPI)</strong></td><td>${badge(t.hasMetaCapiSignals, t.metaCapiHints.join("、") || "偵測到伺服器端線索", "未見前端線索（需核實 Events Manager）")}</td></tr>
      </table>

      <!-- SEO 改善建議 -->
      <h2 style="font-size:16px;color:#0f4c81;margin:18px 0 10px;border-bottom:2px solid #0f4c81;padding-bottom:4px;">一、SEO（傳統搜尋排名）改善建議</h2>
      ${renderRecs(report.seoRecommendations, "#0f4c81")}

      <!-- GEO 改善建議 -->
      <h2 style="font-size:16px;color:#0f4c81;margin:18px 0 10px;border-bottom:2px solid #f5a623;padding-bottom:4px;">二、GEO（AI 搜尋與引用）改善建議</h2>
      ${renderRecs(report.geoRecommendations, "#f5a623")}

      <!-- 架構升級建議 -->
      <h2 style="font-size:16px;color:#0f4c81;margin:18px 0 10px;border-bottom:2px solid #e2e8f0;padding-bottom:4px;">三、架構升級評估</h2>
      <div style="background:#fffbeb;border:1px solid #fcd34d;border-radius:10px;padding:14px;">
        <div style="font-weight:700;color:#0f4c81;font-size:14px;">${esc(report.architectureUpgrade.headline)}</div>
        <p style="font-size:13px;line-height:1.65;color:#334155;margin:6px 0 0;">${esc(report.architectureUpgrade.summary)}</p>
      </div>

      <!-- 關鍵缺口清單 -->
      <h2 style="font-size:16px;color:#0f4c81;margin:18px 0 10px;border-bottom:2px solid #e2e8f0;padding-bottom:4px;">四、實測關鍵缺口明細（${report.criticalGaps.length} 項）</h2>
      <ul style="margin:0;padding-left:18px;font-size:13px;line-height:1.7;color:#334155;">
        ${report.criticalGaps.map((g) => `<li style="margin-bottom:6px;"><strong>${esc(g.title)}</strong>：${esc(g.detail)}</li>`).join("")}
      </ul>
    </div>
  </div>
</body>
</html>`;
}
