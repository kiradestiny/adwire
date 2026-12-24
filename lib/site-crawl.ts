/**
 * 網站抓取結果分類、HTML 標籤讀取同 www／非 www 處理（純邏輯，零網絡依賴）。
 */

export type CrawlOutcome =
  | "ok"
  | "challenge"
  | "blocked"
  | "not_found"
  | "server_error"
  | "timeout"
  | "network"
  | "empty"
  | "not_html";

export interface CrawlResponse {
  status: number;
  finalUrl: string;
  ttfbMs: number;
  text: string;
  bytes: number;
  serverHeader: string;
  xPoweredBy: string;
  contentType: string;
  /** 防火牆明示「呢個係驗證頁」嘅 header（SiteGround sg-captcha、Cloudflare cf-mitigated） */
  challengeHeader: boolean;
  /** 冇收到回應時嘅原因 */
  error?: "timeout" | "network";
}

/** 防機械人驗證頁。一般網站都可能載入 Cloudflare script，所以只認驗證頁獨有嘅特徵。 */
export function isChallengePage(r: Pick<CrawlResponse, "status" | "text" | "challengeHeader">): boolean {
  if (r.challengeHeader) return true;
  const head = r.text.slice(0, 20_000);
  if (/\/\.well-known\/(?:sg)?captcha\//i.test(head) && r.text.length < 20_000) return true;
  if (/<title>\s*(?:just a moment|attention required|請稍候|请稍候)/i.test(head) && /cf[-_]chl|challenge-platform|cloudflare/i.test(head)) return true;
  if (/_Incapsula_Resource/i.test(head) && r.text.length < 5_000) return true;
  return r.status === 202 && r.text.length < 2_000 && /http-equiv=["']?refresh/i.test(head);
}

export function classifyCrawl(r: CrawlResponse): CrawlOutcome {
  if (r.status === 0) return r.error === "timeout" ? "timeout" : "network";
  if (isChallengePage(r)) return "challenge";
  if (r.status === 401 || r.status === 403 || r.status === 429) return "blocked";
  // Cloudflare 連唔到對方時會代回呢啲狀態碼：530 = 搵唔到網域，525／526 = 證書問題
  if (r.status === 525 || r.status === 526 || r.status === 530) return "network";
  if (r.status >= 500) return "server_error";
  if (r.status >= 400) return "not_found";
  if (!r.text.trim()) return "empty";
  const looksHtml = /<(?:!doctype\s+html|html|head|body|title|meta)\b/i.test(r.text.slice(0, 5_000));
  if (!looksHtml && !/html/i.test(r.contentType)) return "not_html";
  return "ok";
}

/** 畀訪客睇嘅失敗原因：只講實際量度到嘅嘢。 */
export function crawlFailureMessage(outcome: CrawlOutcome, host: string, status: number, recorded: boolean): string {
  const follow = recorded
    ? "我們已收到你的聯絡資料，會安排人手檢查；亦可直接 WhatsApp 我們。"
    : "請直接 WhatsApp 我們，由工程師免費幫你人手檢查。";
  switch (outcome) {
    case "challenge":
      return `${host} 向我們的檢測程式顯示了「防機械人驗證頁」，未能讀到真正內容。這通常由寄存商或防火牆自動開啟，搜尋及 AI 爬蟲亦可能遇到同樣情況。${follow}`;
    case "blocked":
      return `${host} 拒絕了檢測程式的連線（HTTP ${status}），可能設有防火牆或存取限制。${follow}`;
    case "not_found":
      return `${host} 這個網址未能開啟（HTTP ${status}），請檢查網址是否正確。${follow}`;
    case "server_error":
      return `${host} 的伺服器出現錯誤（HTTP ${status}），請稍後再試。${follow}`;
    case "timeout":
      return `${host} 回應時間過長，檢測已逾時，請稍後再試。${follow}`;
    case "empty":
      return `${host} 有回應，但沒有傳回任何內容（HTTP ${status}）。${follow}`;
    case "not_html":
      return `${host} 這個網址不是一般網頁，請輸入網站首頁或頁面網址。${follow}`;
    default:
      return `未能連線至 ${host}，請檢查網址拼寫，或網站的網域（DNS）及安全證書設定。${follow}`;
  }
}

const SECOND_LEVEL = new Set(["com", "net", "org", "edu", "gov", "idv", "co", "ac", "or", "ne"]);

/**
 * www ↔ 非 www 嘅另一個版本。只處理主網域；shop.example.com 呢類子網域冇對應版本，回 null。
 */
export function alternateHostUrl(url: string): string | null {
  const u = new URL(url);
  if (u.hostname.startsWith("www.")) {
    u.hostname = u.hostname.slice(4);
    return u.toString();
  }
  const parts = u.hostname.split(".");
  const isRoot =
    parts.length === 2 ||
    (parts.length === 3 && parts[2].length === 2 && SECOND_LEVEL.has(parts[1]));
  if (!isRoot) return null;
  u.hostname = `www.${u.hostname}`;
  return u.toString();
}

export interface HostVariant {
  url: string;
  outcome: CrawlOutcome;
  status: number;
  finalUrl: string;
}

export interface VariantIssue {
  title: string;
  detail: string;
  impact: "high" | "medium" | "low";
}

/** 比較實際檢測網址同另外嘅入口（www／非 www、http），搵出訪客或爬蟲會撞板嘅位。 */
export function findVariantIssues(mainFinalUrl: string, variants: HostVariant[]): VariantIssue[] {
  const main = new URL(mainFinalUrl);
  const issues: VariantIssue[] = [];
  for (const v of variants) {
    const asked = new URL(v.url);
    if (asked.protocol === "http:") {
      if (v.outcome === "ok" && new URL(v.finalUrl).protocol === "http:") {
        issues.push({
          title: "HTTP 版本沒有自動轉去 HTTPS",
          detail: `${v.url} 可以直接開啟而沒有轉址，瀏覽器會顯示「不安全」。建議以 301 統一轉去 HTTPS。`,
          impact: "high",
        });
      }
      continue;
    }
    if (v.outcome !== "ok") {
      const what: Partial<Record<CrawlOutcome, string>> = {
        challenge: "只顯示防機械人驗證頁",
        timeout: "回應逾時",
        network: "未能連線",
        empty: "沒有傳回內容",
      };
      issues.push({
        title: `${asked.hostname} 未能正常開啟，${main.hostname} 則正常`,
        detail: `檢測程式由 ${asked.hostname} 進入時${what[v.outcome] ?? `收到 HTTP ${v.status}`}。直接輸入這個網址的訪客或爬蟲可能看不到你的網站，建議以 301 永久轉址統一去 ${main.hostname}。`,
        impact: v.outcome === "network" ? "medium" : "high",
      });
    } else if (new URL(v.finalUrl).hostname !== main.hostname) {
      issues.push({
        title: "www 與非 www 兩個版本同時存在",
        detail: `${asked.hostname} 與 ${main.hostname} 各自可以開啟，沒有統一轉址，容易分散頁面權重。建議以 301 統一成一個網址。`,
        impact: "medium",
      });
    }
  }
  return issues;
}

// ── HTML 標籤讀取 ──────────────────────────────────────────────

const MAX_TAG_CHARS = 8_000;
/** 壞標籤容忍次數；正常網頁唔會有咁多未完結嘅標籤 */
const MAX_BROKEN_TAGS = 50;

/** 解碼常見 HTML entity。 */
export function decodeEntities(s: string): string {
  const point = (n: number, raw: string) => (n > 0 && n <= 0x10ffff ? String.fromCodePoint(n) : raw);
  return s
    .replace(/&#x([0-9a-f]{1,6});/gi, (m, h: string) => point(parseInt(h, 16), m))
    .replace(/&#(\d{1,7});/g, (m, d: string) => point(Number(d), m))
    .replace(/&nbsp;/gi, " ")
    .replace(/&quot;/gi, '"')
    .replace(/&apos;/gi, "'")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">")
    .replace(/&amp;/gi, "&");
}

function parseAttrs(src: string): Record<string, string> {
  const out: Record<string, string> = {};
  for (const m of src.matchAll(/([^\s"'<>/=]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'>]+)))?/g)) {
    const key = m[1].toLowerCase();
    if (!(key in out)) out[key] = decodeEntities(m[2] ?? m[3] ?? m[4] ?? "");
  }
  return out;
}

/**
 * 讀出某種標籤嘅全部屬性。逐字掃描而唔用一條 regex，因為屬性值可以有另一種引號、
 * 「>」或者完全冇引號（壓縮過嘅 HTML）；單一標籤長度有上限，避免惡意頁面拖慢。
 */
export function readTags(html: string, name: string): Record<string, string>[] {
  const out: Record<string, string>[] = [];
  const open = new RegExp(`<${name}(?=[\\s/>])`, "gi");
  let broken = 0;
  while (broken < MAX_BROKEN_TAGS && open.exec(html)) {
    const start = open.lastIndex;
    const limit = Math.min(html.length, start + MAX_TAG_CHARS);
    let quote = "";
    let i = start;
    for (; i < limit; i++) {
      const c = html[i];
      if (quote) {
        if (c === quote) quote = "";
      } else if (c === ">") {
        break;
      } else if ((c === '"' || c === "'") && /=\s*$/.test(html.slice(Math.max(start, i - 4), i))) {
        quote = c;
      }
    }
    if (i >= limit) {
      broken++;
      continue;
    }
    out.push(parseAttrs(html.slice(start, i)));
    open.lastIndex = i;
  }
  return out;
}

/** /llms.txt、/robots.txt 係咪真係文字檔；好多網站對唔存在嘅檔案都會回 200 加首頁 HTML。 */
export function isPlainTextFile(r: Pick<CrawlResponse, "status" | "text" | "contentType" | "challengeHeader">): boolean {
  if (r.status !== 200 || r.challengeHeader) return false;
  const body = r.text.trim();
  return body.length > 5 && !/^<|<html\b/i.test(body.slice(0, 500)) && !/text\/html/i.test(r.contentType);
}

export function isXmlSitemap(status: number, text: string): boolean {
  return status >= 200 && status < 300 && /<(?:\w+:)?(?:urlset|sitemapindex)\b/i.test(text);
}

/** robots.txt 內註明、而且同一網站嘅 sitemap 位置。 */
export function sitemapFromRobots(robotsText: string, siteUrl: string): string | null {
  const bare = (h: string) => h.toLowerCase().replace(/^www\./, "");
  const site = new URL(siteUrl);
  for (const m of robotsText.matchAll(/^\s*sitemap\s*:\s*(\S+)/gim)) {
    try {
      const u = new URL(m[1], site);
      if (/^https?:$/.test(u.protocol) && bare(u.hostname) === bare(site.hostname)) return u.toString();
    } catch {
      // 壞網址，睇下一條
    }
  }
  return null;
}
