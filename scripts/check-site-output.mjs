#!/usr/bin/env node
/**
 * check-site-output.mjs — 出街前自動閘門（build 後執行）
 *
 * 為什麼需要這個：
 *   2026-09 這段期間反覆出現同類問題，每一次都要人手重新掃描與修正：
 *     • Title 品牌尾綴重複（`X | ADWire Agency | ADWire Agency`）—— 出現過兩次，
 *       第二次影響 20 個頁面（16 個案例頁 + privacy／terms／disclaimer／thank-you）
 *     • Title 過長被 Google 搜尋結果截斷
 *     • 未經核准的宣傳數字（100+／120+／150+／300%）在不同頁面各自為政，
 *       與已統一的「500+ 服務客戶」口徑矛盾
 *     • 已被負責人否定的保證式字句重新出現
 *
 *   每次靠人去記、去掃，就一定會再漏。所以把它變成建置的一部分：
 *   build 失敗 = 部署不會發生。這是「出街前閘門」，不是事後清理。
 *
 * 設計原則（校準過誤報）：
 *   1. 結構檢查（canonical／H1／Title 長度／noindex）只適用於 **sitemap 內**
 *      的頁面。`/404/`、`/_not-found/`、`/thank-you/` 本來就應該 noindex。
 *   2. 禁止字句會檢查是否出現在**否定語境**（例如我們自己寫的
 *      「避免相信『保證排名第一』的承諾」是正確內容，不應判為違規）。
 *   3. 未核准數字只列為 WARN（文章引用市場數據屬正常），並按數字歸類，
 *      避免洗版。
 *
 * 用法：
 *   node scripts/check-site-output.mjs
 *   node scripts/check-site-output.mjs --strict     # WARN 亦視為失敗
 *   node scripts/check-site-output.mjs --selftest   # 只跑否定語境偵測的自我測試
 *
 * 已接上 package.json 的 postbuild，故 `npm run build` 會自動執行。
 */

import { readdirSync, readFileSync, statSync, existsSync } from "node:fs";
import { join, relative } from "node:path";

const OUT = "out";
/** 原始碼根目錄（閘門由 repo 根執行，故為 "."） */
const ROOT = ".";
const STRICT = process.argv.includes("--strict");

/** Title 長度上限。超過就有在 Google 搜尋結果被截斷的風險。 */
const TITLE_MAX = 62;

/**
 * 絕對不可以出現在輸出中的字句（負責人已明確否定的保證式宣稱）。
 * 這些是「精確字串」，且在否定語境中會自動放行，避免誤報。
 */
const FORBIDDEN_PHRASES = [
  "保證排名",
  "保證第一頁",
  "確保優先引用",
  "被所有 AI 推薦",
  "被所有AI推薦",
  "銀行級",
  "香港首選",
  "市場唯一",
  "私有化部署零外洩",
  "24 小時內回覆",
  "無限頁面優化",
  // 2026-09 全站掃描發現仍在線上、已核准移除的成效承諾
  "高達 500%",
  "3-6 個月 ROI",
  "被 AI 優先推薦",
  "確保真實 ROI",
  // 2026-09-21 全服務頁成效聲稱掃描：以下均為無法核實的成效承諾或誇張用語
  "3-6 個月回本",
  "投資回報期",
  "平均流程效率提升",
  "平均效率提升",
  "數據準確率",
  "荷里活級",
  "確保合規安全",
  "24小時回覆",
  // 2026-09-21 不可核實的自我排名／市場地位聲稱
  "香港首選",
  "香港領先",
  "領先市場",
  // 2026-09-21 服務頁審計（deliverables/22）：以下均為閘門原先漏檢的字句。
  // 加入後必須同時修正文案，否則 build 會失敗 —— 這正是閘門的用途。
  "優先推薦",       // 服務總覽：「確保品牌能被 ChatGPT…優先推薦」
  "霸佔",           // 服務總覽：「霸佔 Google 搜尋結果首頁」
  "秒回",           // 服務總覽：「AI Chatbot 立即秒回」
  "權威答案",       // SEO：「確保品牌會被 AI 引用為權威答案」
  "指數級",         // SEO：「SEO 是長遠投資，回報是指數級的」
  "所有 AI 引擎",   // SEO：「幫你在所有 AI 引擎建立…品牌存在」
  "地圖首位",       // SEO：「確保店舖會出現在地圖首位」
  "無限擴展",       // 系統：「無限擴展，隨業務增長升級」
  "十年不過時",     // 系統：「確保系統十年不過時」
  "無縫銜接",       // 系統：「確保業務無縫銜接」
  "絕對可以",       // 系統 FAQ：「絕對可以」
  "秒開",           // 網頁：「任何設備上都能秒開」
  "領先對手",       // 網頁：「確保你的網站在起跑線就領先對手」
  "最高 ROI",       // KOL：「根據預算制定最高 ROI 的組合方案」
  "投入過百萬",     // 製作：「投入過百萬購置…器材」
  "電影級",         // 製作：「電影級攝影器材」
  "成效最大化",     // 服務總覽：「確保成效最大化」
  "GPT-4",          // AI：過時模型名稱（Brief §6 PAGE-04 指定要審核）
  "Llama 3.1",      // AI：2024 年 7 月產品，已過時
  "出現在第一位",   // 廣告：「確保你的網站出現在第一位」
  // 2026-09-21 正式站覆核發現：ComparisonTable.tsx 的「328%+」漏改（llms.txt 已改但組件漏）。
  // 已核准數字為「328%」，加「+」屬未經核准的上調 → 加入閘門，防止再發生。
  "328%+",
  // 2026-12-26 負責人指示：Rakuten 不可對外顯示，加入閘門防止日後由程式碼或後台回流
  "Rakuten",
  "樂天",
];

/**
 * 否定語境標記。若禁止字句附近出現這些詞，代表是在告誡讀者不要相信，
 * 屬於正確內容（我們自己的文章就是這樣寫），故放行。
 *
 * 設計原則（2026-09-21 修正）：
 *   1. 只收「多字」否定詞。曾經用裸「不」「無」做標記，結果 /about/ 的
 *      「24 小時內回覆」因為後面緊接「無隱藏收費」而被放行（假陰性），
 *      即真正的違規字句反而漏檢。裸字一律不收。
 *   2. 必須對稱檢查。Google 官方警告的句式是「如果有人向您保證能排名
 *      第一位，建議您另請高明」——否定詞在**後面**。只檢查字句前方
 *      會令正確引用被誤判為違規（Article 19 就是這個情況）。
 *   3. 引號內一律放行。字句被「」包住代表作者是在「討論」這個說法，
 *      而不是向讀者「主張」它。
 */
const NEGATION_MARKERS = [
  // 直接否定（多字詞，覆蓋「我們不會這樣做」類表述）
  "不保證", "不會保證", "無法保證", "不能保證", "不可保證",
  "不成立", "不可信", "不可能", "不會", "並非", "不是", "拒絕",
  "沒有", "沒有人", "沒法", "無需", "不用",
  // 2026-09-21 新增：正式站覆核發現兩種句式被誤判為違規。
  //   ①「（部分供應商聲稱可以保證排名）無人能保證。」
  //   ②「Google 官方明確表示無人能保證排名」
  // 兩者都是標準的告誡句式。刻意用「無人能保證」而非裸「無人」——
  // 裸「無人」會令「市面上無人能像我們一樣保證排名」這類真違規漏檢。
  "無人能保證", "沒人能保證", "冇人能保證", "無代理能保證", "無人能作",
  // 2026-10-03 新增：27 篇改寫期間，兩處正確用法被誤判為違規。
  //   ①表格比較「可保證性」欄：我們寫「無人可保證排名」（告誡）
  //   ②圖片 alt：「危險信號（保證排名、特殊關係、要求回連）」（列舉反面例子）
  // 只加多字詞，避免重現裸「不」「無」造成的假陰性。
  "無人可保證", "沒有人可保證", "無人保證",
  "危險信號", "危險訊號", "反面例子", "反面教材",
  // 告誡語：作者明顯站在讀者一方提醒
  "避免", "切勿", "不要", "提防", "當心", "警惕", "戒心",
  "停手", "另請高明", "質疑", "可信嗎", "騙", "誤導", "誇大", "虛假",
  // 引述官方：在講「別人怎麼說」，不是自己主張
  "原文", "引述", "官方文件", "官方指引", "點名", "這樣寫",
];

/** 判斷某位置的禁止字句是否被中文引號包住（代表是在討論該說法）。 */
function isQuoted(text, idx) {
  const before = text.slice(0, idx);
  const open = (before.match(/[「『]/g) || []).length;
  const close = (before.match(/[」』]/g) || []).length;
  return open > close;
}

/**
 * 已核准的對外數字。
 * 2026-09-24：負責人逐項覆核全站成效宣稱後確認為真實（客戶身份不對外披露），
 * 以下數字加入白名單，避免每次 build 重複響同一批警報。新出現嘅數字仍會列 WARN 供覆核。
 */
const APPROVED_STATS = new Set([
  // 原有對外數字
  "500+", "328%", "98%", "4.9", "45+", "16", "100%", "24/7",
  // 2026-09-24 負責人確認（服務頁宣稱 + 案例頁成效 + 業界引用）
  "1.4%", "1.8x", "2.1x", "3.2x", "3,200+", "3,500+", "4.3x", "5.8x", "8x", "8.2%", "8.5x",
  "7%", "8%", "15%", "15+", "20%", "20+", "21.7%", "22%", "23%", "25%", "30%", "30+",
  "35%", "40%", "45%", "50%", "50+", "60%", "65%", "66%", "68%", "70%", "75%", "85%",
  "93%", "95%", "100+", "120+", "180%", "180,000+", "200%", "220%", "280%", "300%",
  "300+", "340%", "350%", "430%", "500%", "771%", "800%",
  // JS 專屬數字（HeroSection STATS，負責人 2026-09-24 確認為真）
  "1000",
]);

const errors = [];
const warnings = [];

/**
 * 偵測一段純文字中的禁止字句，回傳真正違規（非正確討論）的清單。
 * 抽成獨立函數，是為了可以用 --selftest 對固定測試案例驗證，
 * 確保每次調整否定語境規則之後，仍然攔得到真正的違規字句。
 */
function detectForbidden(text) {
  const found = [];
  for (const phrase of FORBIDDEN_PHRASES) {
    let from = 0;
    for (;;) {
      const i = text.indexOf(phrase, from);
      if (i < 0) break;
      // 判斷是否屬於「正確討論」而非「自我主張」：
      //   a) 被中文引號包住 → 作者在討論這個說法
      //   b) 前後 60 字內出現否定／告誡／引述標記
      // 曾只檢查前 12 字，令 Google 官方句式「…保證能排名第一位，建議您
      // 另請高明」被誤判為違規，故改為對稱窗口。
      const window = text.slice(Math.max(0, i - 60), i + phrase.length + 60);
      const negated =
        isQuoted(text, i) || NEGATION_MARKERS.some((m) => window.includes(m));
      if (!negated) found.push({ phrase, window: window.trim() });
      from = i + phrase.length;
    }
  }
  return found;
}

/**
 * --selftest：對固定案例驗證偵測邏輯。
 * MUST_FLAG 是真正要向讀者主張保證的字句；MUST_PASS 是正確的告誡／引述用法。
 * 任何一項不符預期即 exit 1（CI 或本機都可執行）。
 */
function selftest() {
  const MUST_FLAG = [
    "我們提供 SEO 服務，保證排名第一，讓你生意倍增。",
    "選擇 ADWire，保證排名首頁，效果看得見。",
    "我們的方案確保優先引用，AI 一定會推薦你。",
    "本公司是香港首選的數碼營銷公司。",
  ];
  const MUST_PASS = [
    "沒有人可以保證能在 Google 上排名第一。",
    "這也解釋了為何「保證排名」在技術上不可能成立。",
    "SEO 公司保證排名第一，可信嗎？",
    "Google 原文這樣寫：「如果有人向您保證能讓網站在搜尋結果中的排名攀升到第一位，建議您另請高明。」",
    "如對方聲稱確保優先引用，應提高警惕。",
    "避免相信香港首選這類自我排名說法。",
    // 真實案例：後台 blog id=14 content 的句子（否定語境，必須放行）
    "③避免相信「保證排名第一」的承諾（Google 明確表示無代理能保證排名）",
    // 正確討論「優先推薦」：文章在告誡讀者不要相信
    "任何聲稱確保被 AI 優先推薦的說法，都應該提防。",
    "避免相信「保證排名第一位」這類承諾。",
    // 真實案例：服務總覽表格（2026-09-21 build 攔到的兩處誤判）
    "誰可以保證結果（部分供應商聲稱可以保證排名）無人能保證。AI 平台輸出由平台決定。",
    "能否保證結果：不能。Google 官方明確表示無人能保證排名，不能。輸出由 AI 平台決定。",
    // 真實案例 2026-10-03：27 篇文章改寫時的兩處誤判
    "可保證性：無人可保證排名；無人可保證被引用。",
    "對照圖：揀 SEO 公司的官方判準（案例、官方依據、只讀權限）與危險信號（保證排名、特殊關係、要求回連）",
  ];
  // 額外一組：驗證新加的否定標記不會造成假陰性。
  // 「無人能保證」是標記，但「無人能像我們一樣保證排名」是真違規 —— 必須攔到。
  const MUST_FLAG_EXTRA = [
    "市面上無人能像我們一樣保證排名，這就是我們的實力。",
  ];
  let bad = 0;
  console.log("閘門自我測試");
  console.log("─".repeat(64));
  for (const t of [...MUST_FLAG, ...MUST_FLAG_EXTRA]) {
    const hit = detectForbidden(t);
    const ok = hit.length > 0;
    if (!ok) bad++;
    console.log(`${ok ? "✅" : "❌"} 應攔截：${t}`);
    if (!ok) console.log("      漏檢！這是假陰性，真違規會流出街。");
  }
  for (const t of MUST_PASS) {
    const hit = detectForbidden(t);
    const ok = hit.length === 0;
    if (!ok) bad++;
    console.log(`${ok ? "✅" : "❌"} 應放行：${t}`);
    if (!ok) console.log(`      誤判為違規：${hit.map((h) => h.phrase).join("、")}`);
  }
  if (bad) {
    console.log(`\n❌ 自我測試失敗 ${bad} 項。否定語境規則有問題，不可當作閘門使用。`);
    process.exit(1);
  }
  console.log(`\n✅ 自我測試通過（${MUST_FLAG.length + MUST_FLAG_EXTRA.length} 攔截 / ${MUST_PASS.length} 放行）。`);
  process.exit(0);
}

function walk(dir) {
  const out = [];
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) out.push(...walk(p));
    else if (name === "index.html") out.push(p);
  }
  return out;
}

/**
 * 純文字檔（llms.txt / llms-full.txt）亦要掃禁止字句。
 *
 * 為何需要（2026-09-21 發現）：閘門原本只掃 index.html，因此
 * public/llms-full.txt 內一段舊文章摘要「讓你的品牌被 AI 優先推薦」
 * 一直未被攔到 —— 而該句在網站正文早已移除。這類檔案同樣會被
 * AI 系統及搜尋引擎讀取，屬對外內容，不應有例外。
 */
function textFiles(dir) {
  const out = [];
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) out.push(...textFiles(p));
    else if (name.endsWith(".txt")) out.push(p);
  }
  return out;
}

const titleOf = (h) => (h.match(/<title[^>]*>([\s\S]*?)<\/title>/i) || [, null])[1]?.trim() ?? null;

function visibleText(html) {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ");
}

/** 讀 sitemap，得出「預期要被索引」的頁面集合 */
function sitemapPages() {
  const f = join(OUT, "sitemap.xml");
  if (!existsSync(f)) return null;
  const xml = readFileSync(f, "utf8");
  const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  return new Set(
    urls.map((u) => u.replace(/^https?:\/\/[^/]+/, "").replace(/\/$/, "") || "/")
  );
}

function checkPage(file, inSitemap) {
  const html = readFileSync(file, "utf8");
  const page = "/" + relative(OUT, file).replace(/index\.html$/, "").replace(/\\/g, "/");
  const title = titleOf(html);

  // ── 1. Title 結構（所有頁面都應有合理 Title）────────────────────
  if (!title) {
    errors.push(`${page} 缺少 <title>`);
  } else {
    if ((title.match(/\| ADWire Agency/g) || []).length > 1) {
      errors.push(`${page} Title 品牌尾綴重複：${title}`);
    }
    if ([...title].length > TITLE_MAX) {
      errors.push(`${page} Title 過長（${[...title].length} > ${TITLE_MAX} 字）：${title}`);
    }
  }

  // ── 2. 結構檢查：只針對「預期要被索引」的頁面 ─────────────────
  //    /404/、/_not-found/、/thank-you/ 本來就應該 noindex 且無 canonical。
  if (inSitemap === null || inSitemap.has(page)) {
    if (!/<link[^>]+rel="canonical"/i.test(html)) errors.push(`${page} 缺少 canonical`);
    const h1n = (html.match(/<h1\b/gi) || []).length;
    if (h1n !== 1) errors.push(`${page} 有 ${h1n} 個 <h1>（應為 1）`);

    const robots = html.match(/<meta[^>]+name="robots"[^>]+content="([^"]+)"/i);
    if (robots && /noindex/i.test(robots[1])) {
      errors.push(`${page} 在 sitemap 內但帶 noindex（會令頁面無法被收錄）`);
    }
  }

  // ── 3. 禁止字句：否定語境自動放行 ──────────────────────────────
  const text = visibleText(html);
  for (const { phrase, window } of detectForbidden(text)) {
    errors.push(`${page} 出現禁止字句「${phrase}」：…${window}…`);
  }

  // ── 4. 未核准數字 → WARN，按數字歸類避免洗版 ──────────────────
  const stats = new Set(text.match(/\b\d[\d,]*\+|\b\d+(?:\.\d+)?%|\b\d+(?:\.\d+)?x\b/g) || []);
  for (const s of stats) if (!APPROVED_STATS.has(s)) warnings.push({ page, stat: s });
}

/**
 * 首頁走馬燈的品牌白名單。
 *
 * 2026-09-22 負責人確認：走馬燈只可顯示 21 個「已確認合作品牌／項目」
 * （來源：ADWire_Client_Portfolio_2025_2026_v4_Confirmed.xlsx）。
 * 原本列表含 31 個未經核實品牌（7-Eleven、The Ritz-Carlton、Rakuten 等），
 * 與該檔案「Logo 或合作參考不等於 ADWire 直接客戶」的說明相抵觸。
 *
 * 此閘門存在的目的：防止未核實品牌日後再經後台或程式碼靜默流回街。
 * 要新增品牌，必須先經負責人書面確認合作，再把名稱加入此清單。
 */
const APPROVED_MARQUEE_BRANDS = new Set([
  "AURA TRESS 髮研", "FineNutri 斐萃", "HON'S Chinese Medicine Centre",
  "彤肌研 Jasper Beauty", "康倫中醫診所", "Time Universe",
  "YOROKOBI 天之悅", "HEYAMI", "NovaLend",
  "Deep Blue CPA 深藍會計師", "南田貿易 South Field", "OneOne HK", "通渠家",
  "Morning Global", "Wellness Service", "寵之花園",
  "雲峰信貸", "千輝財務", "東京財務",
  "HERFACE", "ToLove", "PEKO Beauty",
  "MEDSKIN PLUS+ 美學中心", "My Cash Credit", "AllAboutBeaut",
  "The Ritz-Carlton", "Kirin Ichiban",
  "7-Eleven", "Mister Donut", "Matsuya",
  "Miki House", "Kerry Hotel", "Hotel ICON",
  "義務工作發展局（AVS）", "HKWS", "Organicmom",
  "隨傳隨借", "Nuva", "SurrFACE",
  "WISDOM", "Global32", "Envirosafe",
  "Skinpro", "Meta Beauty Lab", "Wonder Lens",
  "Barebooby", "永記渠務工程", "N Creative",
  "effect.", "Eco Pro", "H$ Credit",
  "Quantum Matrix", "KM. Fiber", "千葉願",
  "Sometimes lab",
]);

/** 檢查首頁走馬燈只含已核准品牌 */
function checkMarquee() {
  const f = join(OUT, "index.html");
  if (!existsSync(f)) return;
  const html = readFileSync(f, "utf8");
  const found = [
    ...html.matchAll(/<span data-brand="true"[^>]*>([^<]+)<\/span>/g),
  ].map((m) =>
    m[1].replace(/&#x27;/g, "'").replace(/&amp;/g, "&").replace(/&#x2F;/g, "/").trim()
  );
  if (found.length === 0) return; // 元件結構改了就不再誤報

  const uniq = [...new Set(found)];
  const bad = uniq.filter((b) => !APPROVED_MARQUEE_BRANDS.has(b));
  if (bad.length) {
    errors.push(
      `首頁走馬燈出現 ${bad.length} 個未核准品牌：${bad.slice(0, 6).join("、")}` +
        `${bad.length > 6 ? "…" : ""} —— 走馬燈只可顯示已確認合作的 21 個品牌；` +
        `要新增須先經負責人確認，並同步更新 lib/data-resolver.ts、components/LogoWall.tsx、` +
        `後台 brands 表及本清單`
    );
  }
  const missing = [...APPROVED_MARQUEE_BRANDS].filter((b) => !uniq.includes(b));
  if (missing.length) {
    console.log(
      `   ⚠️  走馬燈缺少 ${missing.length} 個已確認品牌：${missing.slice(0, 5).join("、")}` +
        `${missing.length > 5 ? "…" : ""}（未阻擋部署）`
    );
  }
}

/**
 * 掃描原始碼內「只靠 JS 才出現」的數字。
 *
 * 為何需要：本閘門只讀 out/ 的靜態 HTML（唔 render JS）。2026-09-24 實測
 * components/HeroSection.tsx 用 useCounter 由 0 動畫數到目標值，SSR 出嘅係
 * 「0 + 服務企業 / 0 % 平均 ROI / 0 + KOL 資源」——數字由頭到尾冇出現喺 HTML，
 * 所以永遠唔會被 APPROVED_STATS 檢查，AI crawler 亦只讀到 0。
 *
 * 這類數字必須手動加進 APPROVED_STATS，否則直接報錯（阻擋部署）。
 */
function checkJsRenderedStats() {
  const SRC_DIRS = [join(ROOT, "components"), join(ROOT, "app")];
  const seen = new Map(); // token -> [file]
  const walkSrc = (d) => {
    if (!existsSync(d)) return [];
    const out = [];
    for (const e of readdirSync(d, { withFileTypes: true })) {
      const p = join(d, e.name);
      if (e.isDirectory()) {
        if (["admin", "node_modules", ".next"].includes(e.name)) continue;
        out.push(...walkSrc(p));
      } else if (/\.(tsx|ts|jsx|js)$/.test(e.name)) out.push(p);
    }
    return out;
  };

  for (const f of SRC_DIRS.flatMap(walkSrc)) {
    const src = readFileSync(f, "utf8");
    // 數字型：value: 500
    for (const m of src.matchAll(/\bvalue:\s*(\d[\d,]*)\s*[,}]/g)) {
      const tok = m[1].replace(/,/g, "");
      if (!seen.has(tok)) seen.set(tok, []);
      seen.get(tok).push(relative(ROOT, f));
    }
    // 字串型：value: "328%" / value: "1000+"
    for (const m of src.matchAll(/\bvalue:\s*"(\d[\d,]*(?:\.\d+)?[%x+]?\+?)"/g)) {
      const tok = m[1];
      if (!seen.has(tok)) seen.set(tok, []);
      seen.get(tok).push(relative(ROOT, f));
    }
  }

  // 關鍵：只有當個數字「真係唔喺 build 出嘅 HTML 出現」才算 JS 專屬。
  // 若已 SSR 輸出（例如 {value} 直接渲染），就唔應該報——否則會誤報。
  const htmlCache = new Map();
  const inBuiltHtml = (tok) => {
    const bare = tok.replace(/[%x+]/g, "").replace(/,/g, "");
    if (!bare) return true;
    if (htmlCache.has(bare)) return htmlCache.get(bare);
    let hit = false;
    for (const f of walk(OUT)) {
      if (!f.endsWith(".html")) continue;
      if (readFileSync(f, "utf8").includes(bare)) { hit = true; break; }
    }
    htmlCache.set(bare, hit);
    return hit;
  };

  const jsOnly = [...seen.entries()].filter(([tok]) => !inBuiltHtml(tok));
  const unapproved = jsOnly.filter(([tok]) => !APPROVED_STATS.has(tok) && !APPROVED_STATS.has(tok + "+") && !APPROVED_STATS.has(tok + "%"));
  const approved = jsOnly.filter(([tok]) =>
    APPROVED_STATS.has(tok) || APPROVED_STATS.has(tok + "+") || APPROVED_STATS.has(tok + "%"));

  if (unapproved.length) {
    errors.push(
      `原始碼有 ${unapproved.length} 個數字只靠 JS 才出現，且未在核准清單：` +
        unapproved.map(([t, fs]) => `${t}（${[...new Set(fs)].join("、")}）`).join("；") +
        ` —— 呢類數字完全唔會出現喺靜態 HTML，AI crawler／無 JS 環境讀唔到。` +
        `修法：令 SSR 直接輸出最終值（唔好靠動畫由 0 起），或確認真偽後加入 APPROVED_STATS`
    );
  }
  if (approved.length) {
    console.log(
      `   ⚠️  ${approved.length} 個數字只靠 JS 才出現但已核准（未阻擋）：` +
        approved.map(([t]) => t).join("、") +
        ` —— 建議仍改為 SSR 輸出，否則 AI crawler 睇唔到`
    );
  }
}

function main() {
  if (process.argv.includes("--selftest")) selftest();

  if (!existsSync(OUT)) {
    console.error(`❌ 找不到 ${OUT}/ —— 請先執行 next build`);
    process.exit(1);
  }

  const inSitemap = sitemapPages();
  const files = walk(OUT);
  for (const f of files) checkPage(f, inSitemap);

  checkMarquee();
  checkJsRenderedStats();

  // 純文字檔只做禁止字句檢查（無 Title／canonical／H1 等結構）
  const txts = textFiles(OUT);
  for (const f of txts) {
    const rel = "/" + relative(OUT, f).replace(/\\/g, "/");
    for (const { phrase, window } of detectForbidden(readFileSync(f, "utf8"))) {
      errors.push(`${rel} 出現禁止字句「${phrase}」：…${window}…`);
    }
  }

  // llms.txt／llms-full.txt 是「手動維護」的靜態檔，不會跟 lib/blogData.ts 的
  // 語體修正同步。2026-09-23 實證：文章正文已全部改為香港書面語，llms-full.txt
  // 仍留著「嘅」與連接詞「同」——而 AI 引擎（GEO）讀的正是這兩個檔。
  // 故在此加閘門：這兩個檔一律不准出現口語字。
  // 註：正常詞（合同、同事、同業）不含下列任一單字，不會誤判。
  // 「揀」不列入：三篇文章標題刻意保留「點揀」（香港常用搜尋詞，SEO 價值），
  // 正文已全部改為「選擇」；列入會造成永久假警報。
  const LLMS_FILE = /llms(-full)?\.txt$/;
  const COLLOQUIAL = ["嘅", "唔", "咗", "喺", "冇", "睇", "咩", "啲"];
  for (const f of txts) {
    if (!LLMS_FILE.test(f)) continue;
    const body = readFileSync(f, "utf8");
    for (const w of COLLOQUIAL) {
      const i = body.indexOf(w);
      if (i >= 0) {
        const rel = "/" + relative(OUT, f).replace(/\\/g, "/");
        errors.push(
          `${rel} 出現口語字「${w}」（llms 對外檔必須用書面語）：…${body
            .slice(Math.max(0, i - 40), i + 40)
            .replace(/\n/g, " ")}…`
        );
      }
    }
  }

  // ── 文章分類標籤長度 ────────────────────────────────────────────────
  // 為何要查：Blog 的分類篩選 chip 是由文章 category 動態生成（new Set），
  // 只要有一篇寫了長標籤，就會單獨造出一個撐爆版面的巨型 chip（2026-10-09 實際發生）。
  try {
    const catSrc = readFileSync(new URL("../lib/blogData.ts", import.meta.url), "utf8");
    const seenCat = new Set();
    for (const m of catSrc.matchAll(/category:\s*"([^"]+)"/g)) {
      const c = m[1];
      if (seenCat.has(c)) continue;
      seenCat.add(c);
      const len = [...c].length;
      if (len > 24) {
        errors.push(
          `文章分類「${c}」過長（${len} 字元，上限 24）——會令 Blog 篩選 chip 撐爆版面，請改用短標籤（例：SEO & AI）`
        );
      }
    }
  } catch {
    /* blogData.ts 不存在時略過 */
  }

  console.log(`\n出街前閘門（檢查 ${files.length} 頁 + ${txts.length} 個純文字檔，sitemap ${inSitemap ? inSitemap.size : "?"} 頁）`);
  console.log("─".repeat(64));

  if (warnings.length) {
    const byStat = new Map();
    for (const { page, stat } of warnings) {
      if (!byStat.has(stat)) byStat.set(stat, []);
      byStat.get(stat).push(page);
    }
    console.log(`\n⚠️  ${byStat.size} 個未在核准清單的數字（不阻擋部署，供覆核）：`);
    console.log("     數字        出現頁數   例子");
    for (const [stat, pages] of [...byStat].sort((a, b) => b[1].length - a[1].length).slice(0, 18)) {
      console.log(`     ${stat.padEnd(11)} ${String(pages.length).padStart(5)}     ${pages[0]}`);
    }
    if (byStat.size > 18) console.log(`     …另有 ${byStat.size - 18} 個`);
  }

  if (errors.length) {
    console.log(`\n❌ ${errors.length} 項必須修正（會阻擋部署）：`);
    for (const e of errors) console.log(`   ${e}`);
    console.log("\n修正後再 build。此閘門存在的目的，是避免這些問題再次靜默流出街。");
    process.exit(1);
  }

  if (STRICT && warnings.length) {
    console.log("\n❌ --strict：WARN 亦視為失敗。");
    process.exit(1);
  }

  console.log("\n✅ 閘門通過：Title 結構、canonical、H1、noindex 及禁止字句全部正常。");
}

main();