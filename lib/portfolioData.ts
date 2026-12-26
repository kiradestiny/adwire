// =========================================================
// lib/portfolioData.ts
// 集中式 Portfolio 資料 — 列表頁 + 個別案例內頁共用
//
// 2026-12-26 Portfolio v2 重構：
//   - 移除 16 個舊有匿名、欠可追溯來源之案例（全部已設 301 重定向，並由
//     RETIRED_PORTFOLIO_SLUGS 阻擋後台舊快照覆蓋復活）
//   - 上線 10 個附第一手可核實數據（GSC / Google Ads / Meta / 兩期 KOL 報表）
//     或確認交付實錄之真實香港項目，每個項目均附明確統計期間、資料來源及誠實覆盤
//   - 不再代客戶創作評語（testimonial 改為可選）
// =========================================================

import {
  TrendingUp,
  Search,
  ShoppingBag,
  Globe,
  MessageCircle,
  Camera,
  Flame,
  BarChart3,
  Layers,
  MapPin,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

// ----------- 類型定義 -----------
export interface ProcessStep {
  phase: string;
  title: string;
  description: string;
}

export interface ResultMetric {
  label: string;
  value: string;
  description: string;
  highlight?: boolean;
}

export interface Testimonial {
  quote: string;
  author: string;
  role: string;
  company: string;
}

export interface GalleryItem {
  src: string;
  alt: string;
  caption: string;
  label?: string;
}

export interface PortfolioCase {
  id: number;
  slug: string;
  title: string;
  category: string;
  displayCategory: string;
  shortDescription: string;   // 列表頁用
  fullDescription: string;    // 內頁用
  challenge: string;          // 客戶挑戰
  solution: string;           // 策略方案
  outcome: string;            // 成效摘要
  stats: string;              // 列表頁主要數字
  statLabel: string;          // 列表頁主要標籤
  resultMetrics: ResultMetric[];
  processSteps: ProcessStep[];
  testimonial?: Testimonial;  // 僅在取得客戶書面原話及授權時顯示
  caseType?: "verified-results" | "delivery-showcase";
  evidenceSource?: string;    // 明確標示數據來源及統計期間
  honestReview?: string;      // 真實限制、診斷與項目覆盤
  liveUrl?: string;           // 已公開客戶網站
  gallery?: GalleryItem[];    // 可選：實景截圖／交付畫面畫廊
  icon: LucideIcon;
  color: string;              // Tailwind gradient class
  accentColor: string;        // hex color for dynamic elements
  tags: string[];
  image: string;
  alt: string;
  industry: string;
  duration: string;
  services: string[];
  seoTitle: string;
  seoDescription: string;
}

/** 已退場之 16 個舊匿名案例 slug（均已設 301 重定向，並過濾後台舊 DB 快照防止復活） */
export const RETIRED_PORTFOLIO_SLUGS = new Set<string>([
  "cafe-reels-viral",
  "ecommerce-automation",
  "seo-geo-ranking",
  "beauty-ads-roas",
  "corporate-website-b2b",
  "whatsapp-automation-edu",
  "techstart-app-mvp",
  "luxe-jewelry-photography",
  "dr-beauty-local-seo",
  "loan-crm-system",
  "yummy-food-reels",
  "global-trade-b2b-ads",
  "ai-gemini-tools",
  "xiaohongshu-seeding",
  "xiaohongshu-paid-ads",
  "china-baidu-seo",
]);

// ----------- 10 個已核實真實案例 -----------
export const portfolioCases: PortfolioCase[] = [
  // ─── 1. HEYAMI Shopify SEO & 互動導購 ───────────────────────
  {
    id: 1,
    slug: "heyami-shopify-seo-cro",
    title: "HEYAMI｜Shopify SEO／GEO 與互動導購",
    category: "SEO & Web",
    displayCategory: "SEO / 電商 CRO",
    industry: "食品飲品 / Shopify 電商",
    duration: "2026 年 9–12 月（持續優化）",
    services: ["Shopify SEO", "內容架構整理", "GEO 結構優化", "互動導購測驗", "圖片 SEO"],
    caseType: "verified-results",
    evidenceSource:
      "Google Search Console（sc-domain:heyamihk.com）：第一期 2026/09/26–10/23 對 10/24–11/20（各 28 日）；最新期 2026/10/29–11/25 對 11/26–12/23（各 28 日）",
    honestReview:
      "2026 年 10–11 月嘅 GSC 自然搜尋增幅早於 12 月 20–21 日雙語互動測驗上線，不可將前期搜尋增長歸因於後續測驗。目前尚未接駁測驗至加購或付款嘅完整漏斗統計，下一階段會補強轉換追蹤。",
    liveUrl: "https://heyamihk.com/",
    shortDescription:
      "香港即飲蛋白茶品牌 Shopify 網店 SEO 與雙語互動導購優化；最新 28 日 GSC 自然曝光由 6,095 升至 14,965（+145.5%），點擊由 164 升至 262。",
    fullDescription:
      "HEYAMI 為香港即飲乳清蛋白茶電商品牌，主要透過 Shopify 網店面向本地消費客群。ADWire 協助整理商品與系列頁搜尋結構、強化圖片 SEO 與手機導購動線，並於 2026 年 12 月推出雙語茶飲人格互動測驗，令第一次認識品牌嘅訪客可以更快搵到適合自己口味嘅產品。",
    challenge:
      "蛋白茶屬於相對新興嘅飲品品類，訪客往往喺 Google 搜尋「蛋白茶」、「即飲蛋白」或減糖飲品選項時初次接觸品牌，若缺乏清晰分類頁與商品解釋，好易喺揀口味階段流失。",
    solution:
      "重組 Shopify 商品系列入口、內容架構與圖片 alt／命名規則，優先承接本地飲品及蛋白茶相關搜尋意圖；同時設計及開發雙語茶飲人格測驗，加入真實產品與贈品圖片、角色互動提示，連接對應商品頁，縮短新客決策距離。",
    outcome:
      "兩個連續相等嘅 28 日 GSC 週期均錄得穩步增長：前期（9/26–10/23 對 10/24–11/20）自然點擊由 61 增至 163（+167.2%）、曝光由 2,425 升至 5,326（+119.6%）；最新一期（10/29–11/25 對 11/26–12/23）自然點擊進一步升至 262（+59.8%）、曝光達 14,965（+145.5%），平均排名維持喺約 7.5 位。",
    stats: "+145%",
    statLabel: "28 日自然曝光增幅 (GSC)",
    resultMetrics: [
      { label: "最新 28 日點擊", value: "262", description: "由 164 升至 262（+59.8%）", highlight: true },
      { label: "最新 28 日曝光", value: "14,965", description: "由 6,095 升至 14,965（+145.5%）", highlight: true },
      { label: "前期點擊增幅", value: "61 → 163", description: "9/26–10/23 對 10/24–11/20（+167.2%）", highlight: false },
      { label: "平均搜尋位置", value: "7.54", description: "最新 28 日全站加權平均", highlight: false },
    ],
    processSteps: [
      { phase: "Step 01", title: "Shopify 搜尋結構診斷", description: "盤點商品頁、系列頁及圖片索引現況，找出核心字詞承接缺口。" },
      { phase: "Step 02", title: "內容架構與圖片 SEO 整理", description: "優化分類頁文字、標題層級、內鏈及商品圖片描述，配合手機閱讀節奏。" },
      { phase: "Step 03", title: "雙語互動導購測驗開發", description: "建立茶飲人格互動測驗，連結產品推薦與贈品資訊，改善新客選購體驗。" },
      { phase: "Step 04", title: "GSC 雙週期追蹤與覆盤", description: "按相等 28 日區間拆解曝光、點擊與 CTR 變化，把自然增長與新功能分開評估。" },
    ],
    icon: ShoppingBag,
    color: "from-[#0f4c81] to-[#0ea5e9]",
    accentColor: "#0284c7",
    tags: ["Shopify", "SEO", "GEO", "CRO", "互動測驗"],
    image: "/clients/heyami-hk-brand.webp",
    alt: "HEYAMI 香港即飲蛋白茶 Shopify SEO 與互動導購項目",
    seoTitle: "HEYAMI Shopify SEO 案例｜GSC 點擊 61 升至 262",
    seoDescription:
      "香港即飲蛋白茶品牌 HEYAMI Shopify SEO 實戰紀錄：GSC 連續兩個 28 日週期，點擊由 61 逐步升至 163 再到 262，最新 28 日曝光 14,965（+145.5%），並附雙語互動導購開發與誠實覆盤。",
  },

  // ─── 2. PEKO Beauty 醫美網站升級、SEO & Google Ads ──────────
  {
    id: 2,
    slug: "peko-beauty-seo-google-ads",
    title: "PEKO Beauty｜醫美網站升級、SEO 與 Google 廣告",
    category: "SEO & Web",
    displayCategory: "醫美 SEO / Google Ads",
    industry: "醫美 / 醫學美容",
    duration: "2026 年 11–12 月（持續執行）",
    services: ["WordPress 升級 Astro", "醫美 SEO／GEO", "Google Ads 代操", "短片與社交素材"],
    caseType: "verified-results",
    evidenceSource:
      "Google Search Console（https://www.peko.com.hk/，2026/10/29–11/25 對 11/26–12/23，各 28 日）；Google Ads M22 XPL 報表（2026/11/24–30 [7 日] 對 12/01–09 [9 日]）",
    honestReview:
      "Google Ads M22 XPL 屬 7 日對 9 日短週期樣本，且「轉換」為廣告平台追蹤事件，並不直接等同實際到店或成交人數。自然搜尋與付費廣告數據已嚴格分開核算。",
    liveUrl: "https://www.peko.com.hk/",
    shortDescription:
      "醫美品牌由 WordPress 升級至極速 Astro 架構並優化 Google 廣告；28 日自然點擊由 1,955 升至 2,650（+35.6%），指定廣告活動 CPA 由 HK$1,750 降至約 HK$618。",
    fullDescription:
      "PEKO Beauty 需同時兼顧醫美療程教育、高競爭度搜尋字詞排名及即時廣告查詢成本。ADWire 協助將原有 WordPress 網站升級至輕量 Astro 架構，系統化整理療程頁 SEO、WebP 圖片及內鏈結構，並同步管理 Google Ads 搜尋字詞與排除關鍵字，配合社交與短片素材支援品牌曝光。",
    challenge:
      "香港醫美市場競爭激烈，舊有 WordPress 網站載入及維護成本較高；同時搜尋廣告若缺乏精細搜尋字詞清理，容易喺無關查詢上推高單次查詢成本（CPA）。",
    solution:
      "前端全面升級為 Astro 靜態輸出架構，重整療程頁內容結構、圖片 WebP 化與跨頁內鏈；付費渠道方面，針對 M22 XPL 等重點療程定期檢視 Search Terms 並加入排除字，壓低無效點擊，把預算集中喺高意向療程查詢。",
    outcome:
      "自然搜尋（GSC 2026/10/29–11/25 對 11/26–12/23）：點擊由 1,955 升至 2,650（+35.6%），曝光由 129,068 升至 182,367（+41.3%），平均排名 13.19。Google Ads M22 XPL（11/24–30 對 12/01–09）：點擊由 100 增至 299，平台轉換由 2 增至 7，CPA 由 HK$1,750 降至約 HK$618，平均 CPC 由 HK$35 降至 HK$14.46。",
    stats: "+35.6%",
    statLabel: "28 日自然點擊升幅 (GSC)",
    resultMetrics: [
      { label: "GSC 28 日點擊", value: "2,650", description: "由 1,955 升至 2,650（+35.6%）", highlight: true },
      { label: "GSC 28 日曝光", value: "182,367", description: "由 129,068 升至 182,367（+41.3%）", highlight: true },
      { label: "指定廣告活動 CPA", value: "HK$618", description: "M22 XPL：由 HK$1,750 下降（短窗樣本）", highlight: false },
      { label: "指定廣告平均 CPC", value: "HK$14.46", description: "由 HK$35 下降（12/01–09）", highlight: false },
    ],
    processSteps: [
      { phase: "Step 01", title: "WordPress 升級至 Astro", description: "重構輕量極速前端架構，改善手機瀏覽速度與技術 SEO 讀寫效率。" },
      { phase: "Step 02", title: "療程頁內容與內鏈重整", description: "優化療程頁結構、圖片 WebP 壓縮及內鏈導流，承接搜尋者問題。" },
      { phase: "Step 03", title: "Google Ads 排除字優化", description: "持續清理低相關搜尋字詞並調整出價，改善重點療程 CPC 與 CPA。" },
      { phase: "Step 04", title: "雙渠道分開量度", description: "獨立追蹤 GSC 自然點擊與廣告平台事件，避免混淆自然與付費成效。" },
    ],
    icon: TrendingUp,
    color: "from-[#7c2d12] to-[#f59e0b]",
    accentColor: "#d97706",
    tags: ["醫美", "Astro 網站", "SEO", "Google Ads"],
    image: "/clients/peko-beauty-hong-kong.webp",
    alt: "PEKO Beauty 香港醫美網站升級、SEO 及 Google Ads 案例",
    seoTitle: "PEKO Beauty 醫美 SEO 與廣告案例｜點擊 +35.6%",
    seoDescription:
      "香港醫美品牌 PEKO Beauty 由 WordPress 升級至 Astro 並優化 Google 廣告：28 日 GSC 點擊由 1,955 升至 2,650（+35.6%），M22 廣告活動 CPA 由 HK$1,750 降至約 HK$618。",
  },

  // ─── 3. AllAboutBeaut 網站遷移與 SEO 架構 ───────────────────
  {
    id: 3,
    slug: "allaboutbeaut-website-migration",
    title: "AllAboutBeaut｜Wix 遷移 Astro 與 SEO 架構重建",
    category: "SEO & Web",
    displayCategory: "網站遷移 / 技術 SEO",
    industry: "醫美 / 美容中心",
    duration: "2026 年 11–12 月",
    services: ["Wix 遷移 Astro", "技術 SEO 稽核", "Metadata 與內容重整", "手機預約體驗"],
    caseType: "verified-results",
    evidenceSource:
      "Google Search Console（https://www.allabout-beaut.com/，2026/10/29–11/25 對 11/26–12/23，各 28 日）；2026/12/04 站內技術稽核紀錄",
    honestReview:
      "新站遷移後自然曝光擴張逾 3 倍，CTR 因大量新字詞剛進入第 2–3 頁而由 3.79% 稀釋至 1.99%，屬正常擴張期現象。下一階段重心將放喺推進核心療程詞至首頁並拉升 CTR。",
    liveUrl: "https://www.allabout-beaut.com/",
    shortDescription:
      "協助醫美中心由 Wix 遷移至 Astro 極速架構，重整 19 個療程頁及 25 篇文章；28 日自然曝光由 4,802 激增至 16,000（+233.2%），點擊升 75.3%。",
    fullDescription:
      "AllAboutBeaut 原先使用 Wix 建站，受限於平台彈性、速度與部分內容以圖片海報呈現，難以完整被搜尋引擎解讀。ADWire 執行 Wix → Astro 全站架構遷移，同步完成療程頁、文章、Canonical、Sitemap 及手機預約流程稽核。",
    challenge:
      "部分重點文章內容原本只以海報圖片上載，搜尋引擎幾乎讀不到正文；網站搬遷亦必須小心處理舊網址、Canonical 及索引連續性，以免傷及原有流量。",
    solution:
      "於 2026 年 12 月 4 日完成全面稽核，涵蓋 19 個療程頁與 25 篇文章：更新 18 組搜尋標題及描述、深化 11 篇文章內容（其中 3 篇由海報圖片重寫為可索引正文），並逐項核對 Sitemap、OG 標籤、結構化資料與內鏈。",
    outcome:
      "最新 28 日 GSC（2026/10/29–11/25 對 11/26–12/23）：全站自然曝光由 4,802 大增至 16,000（+233.2%），自然點擊由 182 升至 319（+75.3%），顯示新架構已成功擴闊關鍵字收錄覆蓋面。",
    stats: "+233%",
    statLabel: "28 日自然曝光增長 (GSC)",
    resultMetrics: [
      { label: "28 日自然曝光", value: "16,000", description: "由 4,802 升至 16,000（+233.2%）", highlight: true },
      { label: "28 日自然點擊", value: "319", description: "由 182 升至 319（+75.3%）", highlight: true },
      { label: "稽核涵蓋範圍", value: "19+25", description: "19 個療程頁＋25 篇文章", highlight: false },
      { label: "深化更新文章", value: "11 篇", description: "更新 18 個 Meta，3 篇海報轉正文", highlight: false },
    ],
    processSteps: [
      { phase: "Step 01", title: "舊站架構與索引盤點", description: "梳理 Wix 舊網址、海報式文章及核心療程關鍵字映射。" },
      { phase: "Step 02", title: "Astro 前端遷移部署", description: "重建輕量靜態網站架構，優化手機瀏覽與預約動線。" },
      { phase: "Step 03", title: "Metadata 與正文深化", description: "更新 18 組 Title/Desc，並把 3 篇海報文章轉回可讀 HTML 正文。" },
      { phase: "Step 04", title: "上線後 GSC 收錄驗收", description: "核對 Canonical、Sitemap 及追蹤遷移後曝光與點擊增長。" },
    ],
    icon: Globe,
    color: "from-[#1e3a8a] to-[#6366f1]",
    accentColor: "#4f46e5",
    tags: ["Wix 遷移", "Astro", "醫美 SEO", "技術 SEO"],
    image: "/clients/allaboutbeaut-new-website-2026-12.webp",
    alt: "AllAboutBeaut 由 Wix 遷移至 Astro 網站與 SEO 案例",
    seoTitle: "AllAboutBeaut 網站遷移 SEO 案例｜曝光升 233%",
    seoDescription:
      "香港醫美中心 AllAboutBeaut 由 Wix 遷移至 Astro：重整 19 個療程頁與 25 篇文章，28 日 GSC 自然曝光由 4,802 升至 16,000（+233.2%），點擊升 75.3%。",
  },

  // ─── 4. Wellness Service 醫美 SEO & GA4 追蹤 ────────────────
  {
    id: 4,
    slug: "wellness-medical-seo-geo",
    title: "Wellness Service｜醫美網站 SEO／GEO 與追蹤優化",
    category: "SEO & Web",
    displayCategory: "醫美 SEO / GA4 追蹤",
    industry: "醫美 / 銅鑼灣診所",
    duration: "2026 年 10–12 月（持續執行）",
    services: ["WordPress SEO", "跨療程 FAQ", "結構化資料", "GA4 轉換追蹤"],
    caseType: "verified-results",
    evidenceSource:
      "Google Search Console（https://www.wellness-service.com.hk/）：10 月 vs 11 月全月；最新 28 日 2026/10/29–11/25 對 11/26–12/23。GA4：2026 年 11 月",
    honestReview:
      "GA4 轉換追蹤於 10 月底重建，因此 11 月轉換事件暫欠可比嘅前期基準；且單一訪客可能重複點擊 WhatsApp 或提交事件，故事件數不直接等同實際預約或到店成交數。",
    liveUrl: "https://www.wellness-service.com.hk/",
    shortDescription:
      "銅鑼灣醫美診所療程內容、15 題跨療程 FAQ 及 GA4 追蹤重整；最新 28 日 GSC 點擊由 143 升至 244（+70.6%），平均排名進步 7.9 位。",
    fullDescription:
      "Wellness Service 位於銅鑼灣，需要透過清晰、專業嘅療程內容解答潛在客人疑問，並將搜尋流量準確導向 WhatsApp 及表單查詢入口。ADWire 執行 WordPress 內容更新、FAQ 與結構化資料建置，並重建 GA4 追蹤架構。",
    challenge:
      "過往療程頁對搜尋者常見問題覆蓋不足，內鏈分散；同時舊有追蹤設定未能清晰記錄自然搜尋訪客嘅查詢及 WhatsApp 點擊行為。",
    solution:
      "圍繞重點療程撰寫及更新內容，建立 15 題跨療程 FAQ 與對應結構化資料，優化頁間內鏈；並於 10 月底重整 GA4 重要事件，記錄自然搜尋工作階段、WhatsApp 點擊與表單提交（generate_lead）。",
    outcome:
      "10 月對 11 月全月 GSC 曝光由 11,400 升至 21,281（+86.7%）、點擊由 95 升至 157（+65.3%）。最新 28 日（10/29–11/25 對 11/26–12/23）表現進一步加速：點擊 143 → 244（+70.6%）、曝光 18,558 → 24,704（+33.1%）、CTR 由 0.77% 升至 0.99%、平均位置由 39.46 進步至 31.54。11 月 GA4 自然搜尋錄得 233 次工作階段及 33 次重要事件。",
    stats: "+70.6%",
    statLabel: "28 日自然點擊升幅 (GSC)",
    resultMetrics: [
      { label: "最新 28 日點擊", value: "244", description: "由 143 升至 244（+70.6%）", highlight: true },
      { label: "平均排名進步", value: "-7.9 位", description: "由第 39.5 位升至第 31.5 位", highlight: true },
      { label: "10→11 月全月曝光", value: "21,281", description: "由 11,400 增長 86.7%", highlight: false },
      { label: "11 月 GA4 重要事件", value: "33 次", description: "自然搜尋 233 工作階段", highlight: false },
    ],
    processSteps: [
      { phase: "Step 01", title: "療程內容與問題盤點", description: "整理銅鑼灣醫美客群高頻查詢，規劃內容補充與內鏈層級。" },
      { phase: "Step 02", title: "15 題跨療程 FAQ 建設", description: "補齊可獨立閱讀嘅常見問題段落及結構化資料標記。" },
      { phase: "Step 03", title: "GA4 事件追蹤重建", description: "重整 WhatsApp 點擊及 generate_lead 事件，建立未來可比基準。" },
      { phase: "Step 04", title: "月度 GSC 數據檢視", description: "對比曝光、點擊、CTR 與平均位置變化，持續微調標題與內鏈。" },
    ],
    icon: Search,
    color: "from-[#065f46] to-[#10b981]",
    accentColor: "#059669",
    tags: ["醫美診所", "SEO", "GEO", "GA4 追蹤"],
    image: "/clients/wellness-service-injection-clinic-hong-kong.webp",
    alt: "Wellness Service 銅鑼灣醫美診所 SEO 及 GA4 追蹤案例",
    seoTitle: "Wellness Service 醫美 SEO 案例｜點擊增 70.6%",
    seoDescription:
      "銅鑼灣醫美診所 Wellness Service SEO 實戰紀錄：28 日 GSC 自然點擊由 143 升至 244（+70.6%），平均排名進步 7.9 位，並重建 GA4 查詢事件追蹤。",
  },

  // ─── 5. MEDSKIN PLUS+ 技術 SEO 覆盤 ─────────────────────────
  {
    id: 5,
    slug: "medskin-technical-seo",
    title: "MEDSKIN PLUS+｜美學中心技術 SEO 與流量診斷",
    category: "SEO & Web",
    displayCategory: "技術 SEO / 流量覆盤",
    industry: "醫學美容 / 尖沙咀",
    duration: "2026 年 10–12 月（持續執行）",
    services: ["技術 SEO", "FAQPage Schema 擴展", "療程內容深化", "GSC 流量診斷"],
    caseType: "verified-results",
    evidenceSource:
      "Google Search Console（sc-domain:medskinplus.com，FINAL 最終數據）：2026/10/01–10/30 對 11/01–11/30（各 30 日）；最新 28 日 10/29–11/25 對 11/26–12/23",
    honestReview:
      "刻意公開呢個「曝光大升但點擊微跌」嘅真實診斷案例：11 月全站曝光升 21.2%，但點擊微跌 4.9%（CTR 1.61% → 1.26%），主要係大量新長尾頁進入索引同時核心首頁受 SERP 競爭及 AI 摘要影響。專業 SEO 唔係只報喜，而係拆清問題再精準修正 Title 與內容。",
    liveUrl: "https://medskinplus.com/",
    shortDescription:
      "尖沙咀美學中心技術 SEO 與 FAQPage 結構化資料擴展（37 → 59 頁）；11 月最終結算曝光升 21.2% 至 124,942，並真實拆解點擊微跌原因。",
    fullDescription:
      "MEDSKIN PLUS+ 已經具備相當高嘅自然搜尋基數（單月逾十萬次曝光）。ADWire 嘅重點工作在於擴展可被理解嘅 FAQPage 結構化資料、新增深度療程文章，並按首頁、個別療程頁與查詢字詞做精細診斷。",
    challenge:
      "對高曝光成熟網站而言，單靠堆疊文章數量未必即時轉化為點擊增長；一旦重點療程詞遭遇競爭加劇或搜尋結果版面轉變（例如 AI 摘要），必須準確分辨係「排名跌」定「CTR 跌」。",
    solution:
      "於 11 月新增 5 篇深度療程文章，將全站具備 FAQPage 結構化資料標記嘅頁面由 37 頁擴展至 59 頁；同步逐頁拆解 GSC 最終數據，鎖定曝光上升但點擊滯後嘅核心療程頁（如 Thermage FLX）。",
    outcome:
      "GSC 最終數據（2026/10/01–30 對 11/01–30，各 30 日）：全站曝光由 103,079 升至 124,942（+21.2%），Thermage FLX 頁曝光由 2,326 升至 4,806；全站點擊由 1,660 微跌至 1,579（-4.9%），CTR 由 1.61% 降至 1.26%，已鎖定為下階段標題與摘要優化重心。",
    stats: "37 → 59",
    statLabel: "FAQPage Schema 覆蓋頁數",
    resultMetrics: [
      { label: "11 月最終曝光", value: "124,942", description: "由 103,079 升至 124,942（+21.2%）", highlight: true },
      { label: "FAQPage 覆蓋頁數", value: "37 → 59", description: "新增 22 頁結構化問答標記", highlight: true },
      { label: "11 月最終點擊", value: "1,579", description: "由 1,660 微調 -4.9%（已列覆盤）", highlight: false },
      { label: "Thermage FLX 曝光", value: "4,806", description: "單頁由 2,326 增長逾一倍", highlight: false },
    ],
    processSteps: [
      { phase: "Step 01", title: "成熟網站結構盤點", description: "按首頁、療程頁與長尾文章分層檢查曝光及點擊集中度。" },
      { phase: "Step 02", title: "內容與 Schema 擴展", description: "新增 5 篇療程文章，FAQPage 標記頁面由 37 頁擴至 59 頁。" },
      { phase: "Step 03", title: "GSC 最終結算拆解", description: "使用 FINAL 數據核實曝光上升但 CTR 下滑嘅具體受影響頁面。" },
      { phase: "Step 04", title: "下一輪優化排序", description: "針對高曝光低點擊療程頁優先重寫 Title、Meta 與首段答案。" },
    ],
    icon: BarChart3,
    color: "from-[#334155] to-[#0f4c81]",
    accentColor: "#0f4c81",
    tags: ["美學中心", "技術 SEO", "FAQ Schema", "流量覆盤"],
    image: "/clients/medskin-plus-aesthetic-beauty-centre-hong-kong.webp",
    alt: "MEDSKIN PLUS+ 尖沙咀美學中心技術 SEO 與流量診斷覆盤",
    seoTitle: "MEDSKIN PLUS+ 技術 SEO 覆盤｜曝光增 21.2%",
    seoDescription:
      "尖沙咀美學中心 MEDSKIN PLUS+ 真實 SEO 覆盤：FAQPage Schema 頁數由 37 增至 59，11 月最終 GSC 曝光升 21.2% 至 124,942，並客觀拆解點擊微跌原因。",
  },

  // ─── 6. 通渠家 18 區本地 SEO ────────────────────────────────
  {
    id: 6,
    slug: "tongqujia-local-seo",
    title: "通渠家｜香港 18 區本地 SEO 與服務頁架構",
    category: "SEO & Web",
    displayCategory: "本地 Local SEO",
    industry: "本地上門維修 / 渠務",
    duration: "2026 年 10–12 月（持續累積）",
    services: ["Local SEO 架構", "18 區地區服務頁", "Cloudflare 部署", "WhatsApp 查詢導流"],
    caseType: "verified-results",
    evidenceSource:
      "Google Search Console（sc-domain:drainageprohk.com，2026/10/29–11/25 對 11/26–12/23，各 28 日）",
    honestReview:
      "地區服務頁大量進入索引令 28 日曝光近乎翻倍，但全站平均位置仍在第 55 位（長尾區頁仍處於初期爬升階段）。地區頁覆蓋並不等於每區地圖排名第一，後續須靠本地評價與站外訊號推進。",
    shortDescription:
      "香港上門通渠服務 18 區結構化服務頁與即時 WhatsApp 查詢入口；最新 28 日 GSC 點擊由 67 升至 130（+94.0%），曝光由 44,818 升至 85,051。",
    fullDescription:
      "上門維修及渠務屬於極強本地意圖嘅行業，用戶多數喺突發情況下直接搜尋「地區＋通渠／收費」。ADWire 為通渠家建立覆蓋香港 18 區嘅結構化地區服務頁、常見問題診斷、收費說明及直連 WhatsApp 查詢按鈕，並部署於 Cloudflare 邊緣架構。",
    challenge:
      "單一首頁好難同時承接港九新界 18 區唔同字詞搜尋；用戶喺緊急時刻需要快速睇到「服務到邊區、點收費、點樣即刻聯絡」。",
    solution:
      "按香港 18 區規劃獨立而實用嘅服務著陸頁，結合常見渠務問題診斷、收費透明度說明與顯眼 WhatsApp CTA，確保流動裝置快速載入並讓搜尋引擎清晰理解地區覆蓋範圍。",
    outcome:
      "最新 28 日 GSC（2026/10/29–11/25 對 11/26–12/23）：自然點擊由 67 大幅升至 130（+94.0%），自然曝光由 44,818 升至 85,051（+89.8%），成功為急需本地維修服務嘅潛客建立更廣泛入口。",
    stats: "+94.0%",
    statLabel: "28 日自然點擊增長 (GSC)",
    resultMetrics: [
      { label: "28 日自然點擊", value: "130", description: "由 67 升至 130（+94.0%）", highlight: true },
      { label: "28 日自然曝光", value: "85,051", description: "由 44,818 升至 85,051（+89.8%）", highlight: true },
      { label: "地區覆蓋架構", value: "18 區", description: "香港 18 區獨立服務頁", highlight: false },
      { label: "平均排名位置", value: "55.0", description: "大量新區頁處於初期爬升階段", highlight: false },
    ],
    processSteps: [
      { phase: "Step 01", title: "本地搜尋意圖拆解", description: "整理香港 18 區通渠、高壓通渠、塞廁所等高頻急單關鍵字。" },
      { phase: "Step 02", title: "18 區服務頁建置", description: "建立具診斷資訊、收費範圍及即時 WhatsApp 入口嘅地區頁面。" },
      { phase: "Step 03", title: "Cloudflare 高速部署", description: "部署正式及預覽環境，確保緊急手機查詢秒速顯示聯絡方式。" },
      { phase: "Step 04", title: "曝光與排名追蹤", description: "持續觀察新收錄區頁排名，下一步重點補強首頁邊緣高潛力字詞。" },
    ],
    icon: MapPin,
    color: "from-[#0369a1] to-[#14b8a6]",
    accentColor: "#0d9488",
    tags: ["Local SEO", "18 區服務頁", "Cloudflare", "WhatsApp"],
    image: "/portfolio/seo-ranking.webp",
    alt: "通渠家香港 18 區本地 SEO 與服務頁架構案例",
    seoTitle: "通渠家香港 18 區本地 SEO 案例｜點擊升 94%",
    seoDescription:
      "香港上門維修品牌通渠家 18 區 Local SEO 實戰紀錄：建立地區服務頁與 WhatsApp 查詢入口，28 日 GSC 點擊由 67 升至 130（+94.0%），曝光升 89.8%。",
  },

  // ─── 7. Prifoods 日本國產若雞胸肉 KOL & Threads ────────────
  {
    id: 7,
    slug: "prifoods-chicken-kol-reels-seeding",
    title: "Prifoods 日本烤雞胸｜KOL、Reels 與 Threads 推廣",
    category: "KOL & Video",
    displayCategory: "KOL / Reels / Threads",
    industry: "日本食品進口 / FMCG",
    duration: "2026 年 10–12 月（兩期）",
    services: ["KOL 配對及審稿", "IG Reels & Story", "Threads Seeding", "社群推廣"],
    caseType: "verified-results",
    evidenceSource:
      "Prifoods 第一期 KOL 結案報告（2026/10/26–11/05）及第二期報告（2026/11/30–12/04，洞察截至 12/06–08）；獨立付費 IG 廣告 2026/11/20–12/20 報表",
    honestReview:
      "「觀看次數」為各創作者帖文累加，可能含跨平台重播，並不等同不重複觀眾（Unique Reach）；獨立付費廣告曝光（131,636）已與自然 KOL 觀看分開列明，且不將零售通路百佳誤標為零售商直接委託。",
    shortDescription:
      "為南田貿易進口之日本國產若雞胸肉策劃兩期 KOL、IG Reels 與 Threads 推廣：合計 29 個創作者作品、423,891 次觀看及 3,910 次分享。",
    fullDescription:
      "日本食品進口商南田貿易在香港推廣 Prifoods 日本國產若雞胸肉，需要以生活化嘅減脂、備餐與方便食用場景接觸本地消費者。ADWire 統籌兩期創作者合作，結合 IG 圖文、Reels、Story 與 Threads 話題討論，放大產品自然口碑。",
    challenge:
      "包裝雞胸肉產品喺香港市場選擇唔少，硬銷式產品廣告難引發轉發；必須借助真實創作者同生活場景內容（健身、上班帶飯、宵夜輕食），先可以帶動分享及超市尋購意欲。",
    solution:
      "分兩期執行：第一期以 17 個 IG KOL 作品（10 篇圖文＋7 條 Reels）建立第一波認識與視覺示範；第二期加碼 9 條 Threads 生活化討論帖＋3 條 IG Reels，並配搭獨立小額付費 IG 廣告擴大觸及。",
    outcome:
      "兩期自然 KOL 作品合計 29 個、423,891 次觀看、3,910 次分享：第一期 17 個作品（70,952 觀看、1,039 分享），第二期 12 個作品爆發達 352,939 觀看、2,871 分享（其中 9 條 Threads 貢獻 277,494 次觀看及 2,337 次分享）。另獨立付費 IG 廣告（花費 HK$1,499.90）錄得 131,636 次曝光。",
    stats: "423,891",
    statLabel: "29 個作品兩期總觀看",
    resultMetrics: [
      { label: "兩期合計總觀看", value: "423,891", description: "29 個創作者作品累加（自然）", highlight: true },
      { label: "兩期合計總分享", value: "3,910", description: "第一期 1,039＋第二期 2,871", highlight: true },
      { label: "第二期 Threads 觀看", value: "277,494", description: "9 條帖文（2,337 次分享）", highlight: false },
      { label: "獨立付費廣告曝光", value: "131,636", description: "IG 廣告 HK$1,499.90（另計）", highlight: false },
    ],
    processSteps: [
      { phase: "Step 01", title: "受眾場景與 Brief 規劃", description: "鎖定健身、輕食與上班族備餐角度，制定創作者篩選及審稿標準。" },
      { phase: "Step 02", title: "第一期 IG 圖文及 Reels", description: "執行 17 個 KOL 作品（10 圖文＋7 Reels），建立基礎認識與收藏。" },
      { phase: "Step 03", title: "第二期 Threads 話題放大", description: "加入 9 條 Threads 貼地分享及 3 條 Reels，推動自然轉發及討論。" },
      { phase: "Step 04", title: "自然與付費分軌核數", description: "分開匯報自然 KOL 觀看及獨立付費廣告曝光，確保數據口徑清晰。" },
    ],
    icon: Flame,
    color: "from-[#b91c1c] to-[#f59e0b]",
    accentColor: "#dc2626",
    tags: ["KOL 推廣", "Threads Seeding", "IG Reels", "日本食品"],
    image: "/portfolio/yummy-food-reels.webp",
    alt: "Prifoods 日本國產若雞胸肉 KOL、IG Reels 及 Threads 推廣案例",
    seoTitle: "Prifoods 食品 KOL 及 Threads 案例｜42 萬觀看",
    seoDescription:
      "香港食品品牌 Prifoods 兩期 KOL、IG Reels 及 Threads 推廣實戰報告：合計 29 個作品錄得 423,891 次觀看及 3,910 次分享，其中 9 條 Threads 貢獻逾 27.7 萬次觀看。",
  },

  // ─── 8. FineNutri 斐萃 Meta 廣告與短片素材 ──────────────────
  {
    id: 8,
    slug: "finenutri-meta-health-products",
    title: "FineNutri 斐萃｜保健品牌 Meta 廣告及短片素材",
    category: "Ads & Automation",
    displayCategory: "Meta 廣告 / 短片素材",
    industry: "營養及保健食品",
    duration: "2026 年 7 月（報表週期）",
    services: ["Meta 廣告管理", "圖片及短片素材製作", "版位與落地頁成本分析"],
    caseType: "verified-results",
    evidenceSource:
      "FineNutri 2026 年 7 月 Meta Ads 報告：全活動合計 2026/07/01–25；指定導流活動截至 2026/07/23",
    honestReview:
      "本數據屬 2026 年 7 月單月 Meta 平台報告；零售渠道為萬寧，並不代表萬寧直接委託。落地頁瀏覽並不等於最終零售門市成交，故本頁不推測或虛報 ROAS。",
    liveUrl: "https://finenutri.hk/",
    shortDescription:
      "保健營養品牌 Meta 認知與導流廣告管理及實拍素材製作：錄得 938,671 次曝光，指定導流活動 3,657 次落地頁瀏覽（平均每次 HK$3.10）。",
    fullDescription:
      "FineNutri 斐萃於香港透過 Facebook 及 Instagram 向消費者介紹保健營養產品，並導流至指定產品及零售渠道。ADWire 負責廣告圖片與短片素材製作、活動分層投放，並按產品、版位及落地頁瀏覽成本持續優化。",
    challenge:
      "保健品受眾需要清楚理解成分與使用場景，同時廣告文案須符合平台及香港相關法規；加上目標涉及線下零售導流，必須控制每次有效落地頁瀏覽成本。",
    solution:
      "採用「認知曝光＋導流瀏覽」雙線配置，結合實拍短片及焦點優惠圖文（如光子瓶優惠帖），並逐項比較不同素材同版位嘅落地頁瀏覽效率，將預算傾斜至較低成本嘅高互動貼文。",
    outcome:
      "2026 年 7 月 1–25 日 Meta 活動合計錄得 938,671 次曝光（總開支 HK$16,504.67）；指定導流活動（截至 7/23，開支 HK$11,338.82）帶來 3,657 次落地頁瀏覽，平均每次 HK$3.10，單一光子瓶優惠帖已貢獻 2,104 次落地頁瀏覽。",
    stats: "HK$3.10",
    statLabel: "平均每次落地頁瀏覽成本",
    resultMetrics: [
      { label: "Meta 活動總曝光", value: "938,671", description: "2026/07/01–25（開支 HK$16,504.67）", highlight: true },
      { label: "指定導流落地頁瀏覽", value: "3,657", description: "截至 7/23（開支 HK$11,338.82）", highlight: true },
      { label: "平均落地頁瀏覽成本", value: "HK$3.10", description: "導流活動實際平台成本", highlight: false },
      { label: "單帖最高貢獻", value: "2,104 次", description: "光子瓶優惠帖落地頁瀏覽", highlight: false },
    ],
    processSteps: [
      { phase: "Step 01", title: "產品賣點與素材製作", description: "製作符合合規原則嘅保健品短片與圖文廣告素材。" },
      { phase: "Step 02", title: "認知與導流分層投放", description: "同時運行品牌曝光及產品落地頁導流活動，清晰追蹤開支分工。" },
      { phase: "Step 03", title: "素材與版位成本比較", description: "找出表現較佳嘅光子瓶貼文及版位，優化預算配置。" },
      { phase: "Step 04", title: "誠實報表核對", description: "以 Meta 實際曝光及落地頁瀏覽成本作結算，不混淆零售銷售歸因。" },
    ],
    icon: TrendingUp,
    color: "from-[#9d174d] to-[#ec4899]",
    accentColor: "#db2777",
    tags: ["保健食品", "Meta Ads", "短片素材", "導流成本"],
    image: "/clients/finenutri-hk-health-supplements.webp",
    alt: "FineNutri 斐萃保健品牌 Meta 廣告及短片素材案例",
    seoTitle: "FineNutri 保健品牌 Meta 廣告案例｜93 萬曝光",
    seoDescription:
      "香港保健品牌 FineNutri Meta 廣告 2026 年 7 月實戰報告：全活動錄得 938,671 次曝光，導流活動取得 3,657 次落地頁瀏覽，平均每次 HK$3.10。",
  },

  // ─── 9. YOROKOBI 天之悅 SEO、社媒與 WhatsApp API ───────────
  {
    id: 9,
    slug: "yorokobi-social-whatsapp",
    title: "YOROKOBI 天之悅｜美容 SEO、社媒與 WhatsApp API",
    category: "Ads & Automation",
    displayCategory: "SEO / 社媒 / WhatsApp API",
    industry: "美容中心 / 觀塘",
    duration: "2026 年 9–12 月（持續執行）",
    services: ["美容網站 SEO", "社交媒體與廣告", "短片方向分析", "WhatsApp API 設定"],
    caseType: "verified-results",
    evidenceSource:
      "Google Search Console（https://yorokobi.skin/，2026/10/29–11/25 對 11/26–12/23，各 28 日）；IG Insights 2026/09/30–10/27 對 10/28–11/24",
    honestReview:
      "IG 觸及上升含付費推廣貢獻，同期因帖文數由 7 帖減至 4 帖令自然互動帳戶由 329 降至 214；因此報告將自然搜尋（GSC）增長與社交媒體觸及分開列明，方便客戶準確判斷下一步投資。",
    liveUrl: "https://yorokobi.skin/",
    shortDescription:
      "觀塘美容中心整合 SEO 文章、社交短片及 WhatsApp API 查詢入口；最新 28 日 GSC 自然點擊倍增（24 → 50，+108.3%），IG 觸及達 44,221。",
    fullDescription:
      "YOROKOBI 天之悅需要將品牌曝光、網站搜尋流量同即時 WhatsApp 查詢入口串連成同一條客源路徑。ADWire 協助網站內容與 SEO 文章撰寫、社交媒體與廣告管理、短片首三秒方向檢視，並完成 WhatsApp API 設定。",
    challenge:
      "中小型美容中心若只依賴單一社交平台出帖，一旦減產就會直接影響曝光同詢問；需要同時建立長線 Google 自然搜尋入口同穩定嘅查詢承接渠道。",
    solution:
      "雙軌推進：一方面持續撰寫美容網站內容與 SEO 文章強化搜尋能見度；另一方面管理社交媒體內容與廣告，並對接 WhatsApp API 方便集中管理查詢。",
    outcome:
      "最新 28 日 GSC（2026/10/29–11/25 對 11/26–12/23）：自然點擊由 24 翻倍至 50（+108.3%），曝光由 609 升至 1,225（+101.2%），CTR 由 3.94% 升至 4.08%，平均位置維持 10.5 位。IG Insights（9/30–10/27 對 10/28–11/24）：總觸及由 36,187 升至 44,221（含付費觸及）。",
    stats: "+108%",
    statLabel: "28 日自然點擊增長 (GSC)",
    resultMetrics: [
      { label: "GSC 28 日點擊", value: "50", description: "由 24 升至 50（+108.3%）", highlight: true },
      { label: "GSC 28 日曝光", value: "1,225", description: "由 609 升至 1,225（+101.2%）", highlight: true },
      { label: "IG 月度觸及", value: "44,221", description: "由 36,187 上升（含付費觸及）", highlight: false },
      { label: "GSC 平均排名", value: "10.52", description: "CTR 4.08%（首頁邊緣）", highlight: false },
    ],
    processSteps: [
      { phase: "Step 01", title: "網站內容與 SEO 佈局", description: "圍繞美容療程需要撰寫內容與 SEO 文章，建立自然流量來源。" },
      { phase: "Step 02", title: "社交短片與廣告協作", description: "規劃內容方向、首三秒吸睛點及配合廣告放大品牌觸及。" },
      { phase: "Step 03", title: "WhatsApp API 查詢接駁", description: "設定官方商業通訊接口，集中承接多渠道查詢。" },
      { phase: "Step 04", title: "跨渠道獨立覆盤", description: "分開檢視 GSC 自然點擊、IG 觸及與發帖頻率對互動嘅影響。" },
    ],
    icon: MessageCircle,
    color: "from-[#0f766e] to-[#0284c7]",
    accentColor: "#0891b2",
    tags: ["美容中心", "SEO", "社交媒體", "WhatsApp API"],
    image: "/clients/yorokobi-skincare-hong-kong.webp",
    alt: "YOROKOBI 天之悅美容 SEO、社交媒體與 WhatsApp API 案例",
    seoTitle: "YOROKOBI 美容 SEO 與社媒案例｜點擊增 108%",
    seoDescription:
      "觀塘美容中心 YOROKOBI SEO 與社媒實戰紀錄：28 日 GSC 點擊由 24 翻倍至 50（+108.3%），曝光增 101.2%，同步管理 IG 觸及與 WhatsApp API 查詢設定。",
  },

  // ─── 10. Morning Global 國際物流官網重塑與內容交付 ──────────
  {
    id: 10,
    slug: "morning-global-b2b-website",
    title: "Morning Global｜國際物流官網重塑與品牌內容製作",
    category: "Production",
    displayCategory: "B2B 官網 / 影片與設計",
    industry: "國際物流 / B2B 集團",
    duration: "截至 2026 年 9 月確認交付紀錄",
    services: ["整站品牌重塑", "企業官網設計", "LinkedIn 內容管理", "設計素材與影片製作"],
    caseType: "delivery-showcase",
    evidenceSource:
      "ADWire 截至 2026/09/22 之已確認項目交付紀錄（本項目屬交付實錄展示，未包含客戶內部詢盤轉化百分比）",
    honestReview:
      "本案例集中呈現實際已交付之 B2B 品牌及內容工程規模（網站重塑＋30 份設計素材＋25 條影片）。團隊負責嘅 LinkedIn 項目屬內容經營而非付費廣告，因此不會虛構 B2B 詢盤或 ROAS 數字。",
    liveUrl: "https://www.morninglobal.com/",
    shortDescription:
      "為國際物流集團統一企業官網品牌形象與跨國 B2B 內容系統，已確認交付整站重塑、LinkedIn 內容管理、30 份設計素材及 25 條企業影片。",
    fullDescription:
      "Morning Global 屬於國際物流 B2B 集團，需要一致且具專業信任感嘅企業網站及 LinkedIn 內容形象，向海外合作夥伴與商業客戶清晰傳達物流網絡與服務能力。ADWire 負責整站品牌視覺重塑、網站設計、LinkedIn 內容管理、設計素材及企業影片製作。",
    challenge:
      "B2B 物流客戶採購週期較長，官網、社交專頁及宣傳影片若各自為政、視覺風格不一，會削弱跨國合作夥伴對企業規模與執行力嘅初步信任。",
    solution:
      "以品牌視覺規範貫穿官網重塑與 LinkedIn 內容製作：重整企業服務架構、輸出成套品牌設計素材，並系統化製作多條業務與企業短片，確保各對外接觸點語言與形象一致。",
    outcome:
      "截至 2026 年 9 月 22 日之已確認紀錄，項目交付完整企業官網重塑、LinkedIn 內容持續經營、30 份品牌設計素材及 25 條企業／業務影片，大幅強化集團喺 B2B 線上展示與商務拓展層面嘅視覺基礎。",
    stats: "30+25",
    statLabel: "設計素材＋企業影片交付",
    resultMetrics: [
      { label: "品牌設計素材", value: "30 份", description: "截至 2026/09/22 確認交付", highlight: true },
      { label: "企業及業務影片", value: "25 條", description: "統一視覺語言與對外形象", highlight: true },
      { label: "企業官網重塑", value: "整站", description: "品牌視覺與服務架構升級", highlight: false },
      { label: "社交內容管理", value: "LinkedIn", description: "B2B 內容規劃與經營（非廣告）", highlight: false },
    ],
    processSteps: [
      { phase: "Step 01", title: "B2B 品牌定位梳理", description: "統一國際物流業務架構、對外語調與核心視覺元素。" },
      { phase: "Step 02", title: "企業官網視覺重塑", description: "重新設計網站資訊層級與服務頁，強化商務客戶閱讀體驗。" },
      { phase: "Step 03", title: "設計與影片規模化製作", description: "累計交付 30 份設計素材及 25 條影片，支援不同對外溝通場景。" },
      { phase: "Step 04", title: "LinkedIn 內容配套", description: "建立企業級 LinkedIn 內容發布節奏，維持持續專業曝光。" },
    ],
    icon: Camera,
    color: "from-[#1e293b] to-[#0f4c81]",
    accentColor: "#334155",
    tags: ["國際物流", "B2B 官網", "企業影片", "LinkedIn"],
    image: "/clients/morning-global-logistics-hong-kong.webp",
    alt: "Morning Global 國際物流集團官網重塑與品牌影片製作交付實錄",
    seoTitle: "Morning Global 物流官網改版及影片製作案例",
    seoDescription:
      "香港國際物流集團 Morning Global B2B 品牌重塑交付實錄：完成企業官網重塑、LinkedIn 內容經營、30 份設計素材及 25 條企業影片。",
  },

  // ─── 11. ZO&FRIENDS 澳門快閃 Facebook 社群與 Threads 策劃 ───
  {
    id: 11,
    slug: "zoa-pop-up-social-seeding",
    title: "ZO&FRIENDS 澳門快閃｜Facebook 社群與 Threads 策劃",
    category: "KOL & Video",
    displayCategory: "Threads / 社群策劃",
    industry: "IP 快閃活動 / 澳門零售",
    duration: "2026 年 11–12 月（活動期至 2027/02/23）",
    services: ["Facebook 社群推廣", "Threads 內容策劃", "活動話題矩陣", "多受眾切角設計"],
    caseType: "delivery-showcase",
    evidenceSource:
      "負責人確認之 Facebook 出帖與社群推廣紀錄；2026/12/18 策劃簡報（含 10 個 Threads 內容方向及 67 張現場相片素材規劃）",
    honestReview:
      "活動期（2026/11/24–2027/02/23）並非代理服務起訖日期；ZOA 為 G-DRAGON 原創 IP，不等於藝人直接委託；已策劃 10 個 Threads 內容角度屬交付規劃，不代表最終已發佈帖文量或曝光成效，故本頁不列出未核實瀏覽數。",
    shortDescription:
      "為澳門新八佰伴快閃活動（PEAK HOUR HOUSE 主辦）執行 Facebook 社群推廣，並策劃橫跨 5 大受眾切角、共 10 個 Threads 話題方向及 67 張現場素材規劃。",
    fullDescription:
      "PEAK HOUR HOUSE 於澳門新八佰伴舉辦 ZO&FRIENDS WINTER MAGIC POP-UP 快閃活動，主題圍繞 ZOA 角色公仔及節日限定商品。ADWire 負責已確認之 Facebook 出帖及社群推廣，並製作 Threads 多受眾內容策劃簡報，協助活動以自然討論角度觸及不同圈層。",
    challenge:
      "IP 快閃活動檔期集中，單靠官方海報宣傳難以同時吸引鐵粉、週末赴澳旅客與一般節日送禮消費者，需要把同一批現場素材拆解成多種口吻自然嘅話題切角。",
    solution:
      "圍繞粉絲、旅客、貓迷、打卡同送禮 5 大受眾切角，設計 10 個 Threads 話題方向與分享連結規劃，配合 67 張現場相片資料夾進行素材配對，並同步推進 Facebook 社群出帖與推廣。",
    outcome:
      "已完成確認之 Facebook 出帖及社群推廣，並於 2026 年 12 月 18 日交付完整 Threads 策劃簡報（10 個話題方向＋67 張素材分配）。本頁嚴格區分「已策劃交付量」與「已發佈成效」，未核實數字一律留白。",
    stats: "10 方向",
    statLabel: "Threads 話題矩陣策劃",
    resultMetrics: [
      { label: "Threads 話題方向", value: "10 個", description: "12/18 簡報確認交付規劃", highlight: true },
      { label: "目標受眾切角", value: "5 大類", description: "粉絲／旅客／貓迷／打卡／送禮", highlight: true },
      { label: "素材資料夾規劃", value: "67 張", description: "現場相片配對不同切角", highlight: false },
      { label: "已確認執行渠道", value: "FB 社群", description: "Facebook 出帖及社群推廣", highlight: false },
    ],
    processSteps: [
      { phase: "Step 01", title: "快閃活動與受眾盤點", description: "整理澳門新八佰伴活動亮點、節日商品與 5 大核心受眾輪廓。" },
      { phase: "Step 02", title: "Facebook 社群出帖推廣", description: "執行已確認之 Facebook 貼文發布及社群推廣工作。" },
      { phase: "Step 03", title: "10 個 Threads 方向策劃", description: "按不同人群語氣編寫 10 個自然討論方向及分享連結規劃。" },
      { phase: "Step 04", title: "素材分配與口徑審核", description: "配對 67 張現場相片資料夾，並明確標示策劃規劃與實績界線。" },
    ],
    icon: MessageCircle,
    color: "from-[#4338ca] to-[#7c3aed]",
    accentColor: "#6d28d9",
    tags: ["Threads 策劃", "Facebook 社群", "IP 快閃", "澳門活動"],
    image: "/services/kol/threads.webp",
    alt: "ZO&FRIENDS 澳門快閃活動 Facebook 社群推廣與 Threads 內容策劃案例",
    seoTitle: "ZO&FRIENDS 快閃｜Facebook 與 Threads 策劃",
    seoDescription:
      "澳門新八佰伴 ZO&FRIENDS 快閃活動推廣交付實錄：執行 Facebook 社群推廣，並策劃 5 大受眾切角、10 個 Threads 話題方向及 67 張現場素材分配。",
  },

  // ─── 12. 香港餐飲及食品品牌 Threads 真人 Seeding 匿名實錄 ────
  {
    id: 12,
    slug: "threads-seeding-fnb-confidential",
    title: "香港餐飲及食品品牌｜Threads 真人 Seeding 口碑推廣（匿名實錄）",
    category: "KOL & Video",
    displayCategory: "Threads 打手 / 真人 Seeding",
    industry: "餐飲 / 食品及飲品（NDA 保密）",
    duration: "2025–2026 年多期持續執行",
    services: ["Threads 真人 Seeding", "話題雷達監測", "KOC／素人開 Topic", "跨平台口碑（IG／小紅書）"],
    caseType: "verified-results",
    evidenceSource:
      "ADWire 過往多組香港餐飲、食品及飲品品牌 Threads 真人 Seeding 結案紀錄（因 NDA 保密協議隱去客戶名稱與原始帖文截圖，僅列歷史區間參考）",
    honestReview:
      "由於真人 Seeding（口碑討論）項目涉及高度商業保密，本頁一律不公開客戶品牌名稱、執行帳號或原始帖文截圖；所述區間（單帖觸及約 5–6 萬、部分逾 10 萬+；分享 2,000+、留言 300+、讚好約 3,000）屬過往表現較佳項目之歷史參考，並非每次投放之保證成果。歡迎預約一對一會議即場查閱脫敏帳號紀錄與月報樣本。",
    shortDescription:
      "為多間香港餐飲、食品及飲品品牌執行 100% 真人帳號 Threads Seeding（網絡打手）口碑推廣：過往表現較佳帖文曾達單帖觸及 5–10 萬+、分享 2,000+ 及留言 300+。",
    fullDescription:
      "唔少餐飲、食品及零售品牌面對「官方帳號出 post 冇人理」同「硬銷廣告冇人分享」嘅瓶頸，因此委託 ADWire 執行 Threads 真人 Seeding（俗稱 Threads 打手）口碑推廣。所有項目均只使用有日常使用記錄嘅真人帳號及 KOC，配合自家話題雷達每日掃描熱話，喺保護客戶私隱（NDA）前提下持續建立自然討論。",
    challenge:
      "香港 Threads 用家對罐頭式硬廣及新開假帳號極為敏感；若同一時間批量發布重複文案，唔單止留言顯得造作，更會觸發平台限流，甚至影響品牌商譽。",
    solution:
      "由「需求及話題雷達」起步，每日掃描發酵中話題並為客戶揀選 2–3 個自然切入角度；由自有真人帳號網絡及 KOC 分批開 topic、分散時間留言與分享，並提供每月列明帖數、留言數及附真人帳號紀錄嘅報告供客戶逐條核對。",
    outcome:
      "過往執行之餐飲及食品項目中，表現較佳之單一話題帖文曾錄得觸及約 5–6 萬（部分逾 10 萬+）、分享 2,000+、留言 300+ 及讚好約 3,000。所有客戶名稱與原始帳號按 NDA 嚴格保密，如需核對執行格式，可於預約諮詢時查閱脫敏月報樣本。",
    stats: "5–10萬+",
    statLabel: "過往單帖觸及區間參考",
    resultMetrics: [
      { label: "單帖觸及參考", value: "5–6 萬", description: "部分表現較佳帖文逾 10 萬+（歷史參考）", highlight: true },
      { label: "單帖分享參考", value: "2,000+", description: "過往較佳話題帖文紀錄（非保證）", highlight: true },
      { label: "單帖留言參考", value: "300+", description: "真人帳號及自然互動留言區間", highlight: false },
      { label: "單帖讚好參考", value: "約 3,000", description: "過往餐飲及食品類項目參考", highlight: false },
    ],
    processSteps: [
      { phase: "Step 01", title: "話題雷達與切角設計", description: "了解產品賣點及發售檔期，配合每日熱話制定自然討論 topic。" },
      { phase: "Step 02", title: "真人網絡及 KOC 配對", description: "提供具日常使用記錄之真人帳號及 KOC 資料俾客戶挑選確認。" },
      { phase: "Step 03", title: "分批開 Topic 及互動鋪排", description: "分散時間與寫法發布，由真人留言、回覆及分享推動自然討論。" },
      { phase: "Step 04", title: "對數報告與帳號紀錄", description: "每月列明帖數與留言數，交付觸及、互動數據及脫敏帳號紀錄。" },
    ],
    icon: Flame,
    color: "from-[#0f172a] to-[#0f4c81]",
    accentColor: "#0f4c81",
    tags: ["Threads 打手", "真人 Seeding", "口碑推廣", "NDA 匿名"],
    image: "/services/threads-seeding/hero.webp",
    alt: "香港餐飲及食品品牌 Threads 真人 Seeding 口碑推廣匿名實錄",
    seoTitle: "香港餐飲 Threads 真人 Seeding 匿名實戰案例",
    seoDescription:
      "香港餐飲及食品品牌 Threads 打手（真人 Seeding）匿名實錄：100% 真人帳號與每日話題雷達，過往較佳單帖曾達觸及 5–10 萬+、分享 2,000+ 及留言 300+，可於會議查閱脫敏月報樣本。",
  },

  // ─── 13. SparkleCat 寵物食品商業短片與 Shopify CRO 診斷 ─────
  {
    id: 13,
    slug: "sparklecat-cat-food-video-cro",
    title: "SparkleCat｜寵物食品商業短片、Shopify 及 CRO 診斷",
    category: "Production",
    displayCategory: "商業短片 / Shopify CRO",
    industry: "寵物食品 / DTC 電商",
    duration: "2026 年 11 月（實拍與診斷）",
    services: ["商業短片實拍", "9:16 手機分鏡腳本", "Shopify 首購流程審核", "Meta 廣告版位與追蹤診斷"],
    caseType: "delivery-showcase",
    evidenceSource:
      "2026/11/27 Shopify 與 Meta 歷史數據審核報告；商業實拍素材與 9:16 直式短片分鏡交付紀錄",
    honestReview:
      "審核報告記錄之 2025 vs 2026（1/1–11/26）站外 CTR 由 2.03% 跌至 0.79%、CPC 由 HK$3.20 升至 HK$8.68 屬於接手前歷史診斷基線，絕非 ADWire 帶來之升幅或跌幅；本案例展示商業短片製作與電商診斷方法論，未宣稱後續首購或訂閱轉化百分比。",
    liveUrl: "https://sparklecat.store/",
    shortDescription:
      "為香港貓糧 DTC 網店執行 Shopify 首購流程與 Meta 廣告歷史審核，並製作產品情境實拍素材及 9:16 直式短片分鏡（Video02）。",
    fullDescription:
      "貓糧網店 SparkleCat 希望改善產品內容質感、首購導購及後續回購體驗。ADWire 同步由「診斷」與「素材」雙線切入：一方面針對 Shopify 與 Meta 過往數據進行系統審核與追蹤檢查，另一方面製作產品使用情境實拍與手機直式短片分鏡。",
    challenge:
      "寵物食品屬高信任度消耗品，若廣告素材老化及點擊成本攀升，加上網店首購體驗未能即時解答成分與適口性疑問，流量成本便難以轉化為長期回購客戶。",
    solution:
      "於 2026 年 11 月 27 日完成 Meta 與 Shopify 同期對照審核，拆解版位與站外點擊效率問題，提出首購頁面及追蹤優化建議；同時產出產品使用情境實拍素材及專為手機觀看設計嘅 Video02（9:16）分鏡腳本。",
    outcome:
      "成功識別接手前站外 CTR 下跌（2.03% → 0.79%）與站外 CPC 上升（HK$3.20 → HK$8.68）之關鍵診斷基線，並交付商業短片實拍素材及 9:16 直式分鏡方案，作為後續素材測試及首購頁改版依據。",
    stats: "9:16 實拍",
    statLabel: "商業短片＋電商 CRO 審核",
    resultMetrics: [
      { label: "歷史站外 CTR 基線", value: "2.03%→0.79%", description: "接手前 2025 vs 2026 審核診斷", highlight: true },
      { label: "歷史站外 CPC 基線", value: "HK$3.20→$8.68", description: "接手前同期審核（非代理結果）", highlight: true },
      { label: "短片分鏡規格", value: "9:16 直式", description: "Video02 手機情境分鏡交付", highlight: false },
      { label: "審核範圍", value: "Shopify+Meta", description: "首購流程、版位及追蹤檢查", highlight: false },
    ],
    processSteps: [
      { phase: "Step 01", title: "歷史廣告與站點審核", description: "比對 2025 及 2026 同期（1/1–11/26）Meta 站外點擊率與 CPC 變化。" },
      { phase: "Step 02", title: "Shopify 首購與追蹤檢查", description: "檢視首購導購動線、產品說服資訊及轉換事件追蹤完整性。" },
      { phase: "Step 03", title: "情境實拍與素材規劃", description: "圍繞貓咪實際使用場景拍攝商業產品素材，建立真實信任感。" },
      { phase: "Step 04", title: "9:16 分鏡腳本交付", description: "交付 Video02 手機直式短片分鏡，支援後續社交廣告測試。" },
    ],
    icon: Camera,
    color: "from-[#9a3412] to-[#ea580c]",
    accentColor: "#c2410c",
    tags: ["寵物食品", "商業短片", "Shopify CRO", "Meta 診斷"],
    image: "/portfolio/ecommerce-automation.webp",
    alt: "SparkleCat 寵物食品商業短片實拍與 Shopify CRO 診斷案例",
    seoTitle: "SparkleCat 寵物食品短片與 Shopify CRO 診斷",
    seoDescription:
      "香港貓糧 DTC 網店 SparkleCat 診斷及拍攝紀錄：完成 Shopify 與 Meta 歷史審核、商業實拍素材及 9:16 直式短片分鏡，誠實標明接手前基線數據。",
  },

  // ─── 14. NovaLend 貸款申請網站開發、SEO 規劃及搜尋廣告 ──────
  {
    id: 14,
    slug: "novalend-loan-website-seo",
    title: "NovaLend｜貸款申請網站開發、SEO 規劃及搜尋廣告",
    category: "SEO & Web",
    displayCategory: "金融網站 / SEO / 搜尋廣告",
    industry: "持牌信貸 / 金融服務",
    duration: "2026 年 8–12 月",
    services: ["貸款申請網站開發", "香港金融 SEO 與 Sitemap 規格", "Google Ads 帳戶優化", "FB／IG 首 9 帖品牌規劃"],
    caseType: "delivery-showcase",
    evidenceSource:
      "2026 年 8 月香港貸款 SEO 與 Sitemap 規劃書、9 月貸款申請網站部署紀錄、12 月 Google Ads 及社交首 9 帖內容規劃",
    honestReview:
      "本案例僅涵蓋 NovaLend 單一品牌之網站開發、SEO 架構規格及廣告內容規劃，不混入任何其他信貸客戶數據，亦不宣稱已開發放款審批或貸款 CRM 系統；首 9 帖屬內容規劃交付，未附可比申請轉化數字。",
    liveUrl: "https://novalend.hk/",
    shortDescription:
      "為香港持牌信貸品牌開發貸款申請網站，同步交付香港金融 SEO 關鍵字與 Sitemap 規格、Google Ads 帳戶策略及 FB／IG 首 9 帖品牌內容規劃。",
    fullDescription:
      "香港個人信貸品牌 NovaLend 需要一個資訊清晰、易於在手機填表申請之官方網站，並配合搜尋引擎與社交媒體同步建立合規而具信任感嘅品牌入口。ADWire 負責貸款申請網站開發、SEO 規劃、搜尋廣告策略及品牌社交起盤規劃。",
    challenge:
      "金融信貸屬於高競爭度且重視合規與信任感嘅搜尋領域（YMYL）；網站架構必須清楚區分不同貸款產品、申請資格與查詢入口，同時保持手機申請步驟流暢清晰。",
    solution:
      "2026 年 8 月先行完成香港貸款 SEO 關鍵字與 Sitemap 頁面規格；9 月完成貸款申請網站開發與部署；12 月推進 Google Ads 策略優化及 FB／IG 品牌內容方向、首 9 帖計劃及影片廣告創意。",
    outcome:
      "完成 NovaLend 官方貸款申請網站上線、SEO 架構規格書、搜尋廣告帳戶規劃及社交起盤內容藍圖，為後續自然搜尋收錄及付費查詢打好基礎。本頁嚴格限定於 NovaLend 單一品牌之已確認交付範圍。",
    stats: "網站＋SEO",
    statLabel: "申請網站、Sitemap 與推廣",
    resultMetrics: [
      { label: "網站交付", value: "申請網站", description: "2026 年 9 月部署上線", highlight: true },
      { label: "SEO 架構規格", value: "8 月交付", description: "香港貸款關鍵字與 Sitemap", highlight: true },
      { label: "搜尋廣告支援", value: "Google Ads", description: "帳戶策略及優化規劃", highlight: false },
      { label: "社交起盤規劃", value: "首 9 帖", description: "FB／IG 內容規劃與影片創意", highlight: false },
    ],
    processSteps: [
      { phase: "Step 01", title: "金融 SEO 與 Sitemap 規劃", description: "2026 年 8 月完成香港個人信貸關鍵字及頁面層級規格。" },
      { phase: "Step 02", title: "貸款申請網站開發", description: "2026 年 9 月交付並部署可供用戶在網上申請貸款之網站。" },
      { phase: "Step 03", title: "Google Ads 策略及優化", description: "配合產品架構規劃搜尋廣告投放與帳戶管理方向。" },
      { phase: "Step 04", title: "品牌社交起盤內容", description: "2026 年 12 月規劃 FB／IG 首 9 帖方向及影片廣告創意。" },
    ],
    icon: Globe,
    color: "from-[#1e293b] to-[#1d4ed8]",
    accentColor: "#1B2A4A",
    tags: ["持牌信貸", "網站開發", "SEO 規劃", "Google Ads"],
    image: "/clients/novalend-personal-loan-hong-kong-2026.webp",
    alt: "NovaLend 香港貸款申請網站開發、SEO 規劃及搜尋廣告案例",
    seoTitle: "NovaLend 香港貸款網站開發與 SEO 規劃案例",
    seoDescription:
      "香港持牌信貸品牌 NovaLend 交付實錄：涵蓋貸款申請網站開發、香港金融 SEO 與 Sitemap 規劃、Google Ads 策略及 FB／IG 首 9 帖內容規劃。",
  },
];

// ----------- 輔助函數 -----------

/** 根據 slug 取得單一案例 */
export function getCaseBySlug(slug: string): PortfolioCase | undefined {
  return portfolioCases.find((c) => c.slug === slug);
}

/** 取得所有 slug（用於 generateStaticParams） */
export function getAllSlugs(): string[] {
  return portfolioCases.map((c) => c.slug);
}

/** 按 category 篩選案例 */
export function getCasesByCategory(category: string): PortfolioCase[] {
  if (category === "All") return portfolioCases;
  return portfolioCases.filter((c) => c.category === category);
}

/** 取得相關案例（同 category 優先，唔夠就由鄰近/其他類別補上） */
export function getRelatedCases(slug: string, limit = 3): PortfolioCase[] {
  const current = getCaseBySlug(slug);
  if (!current) return [];
  const same = portfolioCases.filter((c) => c.slug !== slug && c.category === current.category);
  const rest = portfolioCases.filter((c) => c.slug !== slug && c.category !== current.category);
  return [...same, ...rest].slice(0, limit);
}

/** Portfolio 分類列表 */
export const portfolioCategories = [
  { id: "All", label: "全部案例" },
  { id: "SEO & Web", label: "網站與 SEO" },
  { id: "Ads & Automation", label: "廣告與自動化" },
  { id: "KOL & Video", label: "KOL 與短片" },
  { id: "Production", label: "企業影片與品牌" },
] as const;

// 保留 unused import 檢查清潔（確保 ICON_MAP 名稱對應）
export const _PORTFOLIO_ICON_HINT = [Layers];
