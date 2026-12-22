/**
 * 文章 → 服務頁對應表（2026-12-23）
 *
 * 為何要有：以前文章頂部服務條、側欄同「相關服務」只按 7 個大類分配，109 篇文章
 * 全部連去同一批通用服務頁（系統／AI／SEO／網頁／廣告），真正要搶商業字嘅專頁
 * （CRM／ERP、WhatsApp API、GEO、POS、會員系統、BUD、影片製作）每頁只得 2–7 篇文章連入，
 * 而且連結文字係「服務詳情」。GSC 見到嘅結果就係文章排第 5–20 位，服務頁排 30–60 位。
 *
 * 規則：
 *   · 每篇文章只有一個「主服務頁」（第一個），其餘兩個係相關服務。
 *   · 連結文字用客人會搜尋嘅服務名，價錢必須同該服務頁公布嘅一致；冇公開價就唔寫數字。
 *   · 新文章請喺 ARTICLE_SERVICES 加一行；未加嘅（例如後台新文章）會退回按分類分配。
 */

export type ArticleServiceKey =
  | "ai" | "ai-agency" | "ai-training" | "ai-video" | "automation" | "ads" | "bud-fund"
  | "china-market" | "consulting" | "crm-erp" | "dtspp" | "ecommerce" | "education"
  | "enterprise" | "geo" | "healthcare" | "kol" | "membership-system" | "ngo-system"
  | "pos-system" | "production" | "seo" | "social" | "system" | "threads-seeding"
  | "video" | "web" | "whatsapp-api";

export interface ArticleService {
  href: string;
  /** 連結文字：客人會搜尋的服務名 */
  name: string;
  /** 服務條上的價錢標籤，須與服務頁一致 */
  price: string;
  /** 一句話講清適合邊種情況 */
  fit: string;
  toolHref?: string;
  toolLabel?: string;
}

const SYSTEM_PRICE = "系統項目 HK$50,000 起（先睇 Prototype・分期驗收）";
const QUOTE_BY_SCOPE = "按範圍逐項報價";

export const ARTICLE_SERVICE_CATALOG: Record<ArticleServiceKey, ArticleService> = {
  ai: {
    href: "/services/ai/",
    name: "企業 AI 應用開發",
    price: "HK$50,000 起（支援 2 星期 POC 試點）",
    fit: "AI 客服、RAG 知識庫、文件 OCR、私隱隔離及內部流程自動化",
  },
  "ai-agency": {
    href: "/services/ai-agency/",
    name: "AI Agency 香港：AI 開發及數碼營銷",
    price: "AI 系統項目 HK$50,000 起",
    fit: "未肯定應該做 AI、自動化、SEO 還是廣告，由業務問題出發揀方案",
  },
  "ai-training": {
    href: "/services/ai-training/",
    name: "企業 AI 培訓及 Copilot 導入",
    price: QUOTE_BY_SCOPE,
    fit: "按部門設計的 AI 工具培訓，配合實際工作流程練習",
  },
  "ai-video": {
    href: "/services/ai-video/",
    name: "AI 影片製作公司",
    price: QUOTE_BY_SCOPE,
    fit: "AI 廣告片、AI 微電影、廣東話配音及多版本廣告素材",
  },
  automation: {
    href: "/services/automation/",
    name: "企業流程自動化方案及 RPA",
    price: "HK$50,000 起・SOP 優化 HK$1,500 起",
    fit: "把 Email、表格、報價、訂單等重複工序自動化，並接駁現有系統",
  },
  ads: {
    href: "/services/ads/",
    name: "香港 Google 及 Meta 廣告公司",
    price: "HK$4,000／月起（最短 3 個月・帳戶歸客戶）",
    fit: "Google、Meta、YouTube 廣告投放，服務費與廣告費分開列明",
  },
  "bud-fund": {
    href: "/services/bud-fund/",
    name: "BUD 專項基金服務供應商",
    price: "項目範圍及報價免費整理",
    fit: "網站、SEO、廣告、小紅書、系統及 AI 項目，按 BUD 措施逐項列明報價",
  },
  "china-market": {
    href: "/services/china-market/",
    name: "小紅書推廣及中國市場推廣",
    price: "按平台數目彈性組合報價",
    fit: "小紅書專業號、抖音、微信、百度及跨境獲客策略",
  },
  consulting: {
    href: "/services/consulting/",
    name: "IT 及 AI 技術顧問服務",
    price: QUOTE_BY_SCOPE,
    fit: "系統選型、需求整理、舊系統接手評估及導入規劃",
  },
  "crm-erp": {
    href: "/services/crm-erp/",
    name: "香港 CRM 及 ERP 系統公司",
    price: SYSTEM_PRICE,
    fit: "Dynamics 365、Odoo、HubSpot、Zoho 設定，或訂造及接駁會計、網店、WhatsApp",
  },
  dtspp: {
    href: "/services/dtspp/",
    name: "數碼轉型支援先導計劃（DTSPP）準備",
    price: "項目範圍免費整理",
    fit: "等候 2.0 開放前先整理需求、範圍及自費試點",
  },
  ecommerce: {
    href: "/services/ecommerce/",
    name: "香港網店設計及電商網站開發",
    price: "電商網站 HK$30,000 起",
    fit: "Shopify 或自建網店，支援 FPS、PayMe、信用卡、順豐及 POS 同步",
  },
  education: {
    href: "/services/education/",
    name: "學校系統及網站開發",
    price: QUOTE_BY_SCOPE,
    fit: "校務系統、學校網站及 AI 教學項目，按學校採購程序報價",
  },
  enterprise: {
    href: "/services/enterprise/",
    name: "企業系統整合",
    price: SYSTEM_PRICE,
    fit: "接駁現有 ERP、SSO 及審批流程，可按企業採購程序報價",
  },
  geo: {
    href: "/services/geo/",
    name: "香港 GEO 公司：GEO 優化服務及收費",
    price: "HK$6,000／月起（最短 3 個月・不綁長約）",
    fit: "讓 ChatGPT、Perplexity、Google AI 摘要更容易理解及引用你的品牌",
    toolHref: "/seo-geo-check/",
    toolLabel: "免費 SEO／GEO 自檢",
  },
  healthcare: {
    href: "/services/healthcare/",
    name: "診所管理系統及醫療數碼方案",
    price: SYSTEM_PRICE,
    fit: "預約、病歷、會員套票及 WhatsApp 提醒，按診所流程設計",
  },
  kol: {
    href: "/services/kol/",
    name: "香港 KOL 推廣及網紅營銷公司",
    price: QUOTE_BY_SCOPE,
    fit: "KOL 配對、內容監修、發佈及成效追蹤",
  },
  "membership-system": {
    href: "/services/membership-system/",
    name: "香港會員系統開發",
    price: SYSTEM_PRICE,
    fit: "電子會員卡、積分、儲值、套票及會籍續期，可接 POS、網店及 WhatsApp",
  },
  "ngo-system": {
    href: "/services/ngo-system/",
    name: "NGO 及社福機構系統開發",
    price: SYSTEM_PRICE,
    fit: "會員、活動、義工及捐款紀錄，按機構採購程序報價",
  },
  "pos-system": {
    href: "/services/pos-system/",
    name: "香港 POS 系統導入及對接",
    price: SYSTEM_PRICE,
    fit: "按店型揀 POS／收銀系統，再接通網店庫存、會員及會計",
  },
  production: {
    href: "/services/production/",
    name: "香港影片製作公司及商業攝影",
    price: QUOTE_BY_SCOPE,
    fit: "企業宣傳片、活動拍攝、產品及店舖攝影，逐項列明版本及使用權",
  },
  seo: {
    href: "/services/seo/",
    name: "香港 SEO 公司：SEO 服務及收費",
    price: "HK$6,000／月起（最短 3 個月・不綁長約）",
    fit: "技術 SEO、關鍵字及內容優化，一般 3 個月見初步進展、6 個月明顯上升",
    toolHref: "/seo-geo-check/",
    toolLabel: "免費 SEO／GEO 自檢",
  },
  social: {
    href: "/services/social/",
    name: "香港社交媒體管理公司",
    price: "HK$8,000／月起",
    fit: "IG、Facebook、小紅書、LinkedIn 及 Threads 內容企劃、設計及日常營運",
  },
  system: {
    href: "/services/system/",
    name: "香港系統開發及 App 開發",
    price: "HK$50,000 起（先睇 Prototype・分期驗收）",
    fit: "把 Excel、WhatsApp 及紙本流程變成一套系統，原始碼 100% 歸客戶",
  },
  "threads-seeding": {
    href: "/services/threads-seeding/",
    name: "Threads 打手及真人 Seeding 服務",
    price: "HK$15,000 起",
    fit: "真人帳號、內容企劃及留言互動，先評估風險再執行",
  },
  video: {
    href: "/services/video/",
    name: "香港短片製作公司",
    price: QUOTE_BY_SCOPE,
    fit: "Reels、TikTok、Shorts 及廣告短片，由腳本、拍攝到剪輯",
  },
  web: {
    href: "/services/web/",
    name: "香港網頁設計公司",
    price: "官網 HK$8,000 起・電商 HK$30,000 起",
    fit: "企業官網、Landing Page 及電商網站，連速度、手機版及 SEO 結構一併處理",
  },
  "whatsapp-api": {
    href: "/services/whatsapp-api/",
    name: "WhatsApp Business API 香港設定服務",
    price: "先按訊息量免費估算費用",
    fit: "Meta 商業驗證、多人共用號碼、自動回覆、Chatbot 及 CRM 對接",
  },
};

type Trio = readonly [ArticleServiceKey, ArticleServiceKey, ArticleServiceKey];

/** 第一個係主服務頁，其餘兩個係相關服務 */
export const ARTICLE_SERVICES: Record<string, Trio> = {
  // WhatsApp
  "wati-pricing-hong-kong": ["whatsapp-api", "crm-erp", "automation"],
  "whatsapp-api-cost-hong-kong": ["whatsapp-api", "crm-erp", "automation"],
  "whatsapp-api-platform-comparison-hong-kong": ["whatsapp-api", "crm-erp", "automation"],
  "whatsapp-auto-reply-setup-guide": ["whatsapp-api", "ai", "crm-erp"],
  "hong-kong-ai-chatbot-customer-service-guide": ["whatsapp-api", "ai", "crm-erp"],
  // CRM／ERP／會員／POS／系統
  "crm-system-selection-guide-hong-kong": ["crm-erp", "whatsapp-api", "membership-system"],
  "hk-sme-crm-50-staff-dynamics-365-budget-guide": ["crm-erp", "enterprise", "whatsapp-api"],
  "hk-trading-wholesale-erp-vendor-selection-guide": ["crm-erp", "ecommerce", "bud-fund"],
  "erp-system-hong-kong-guide": ["crm-erp", "ecommerce", "pos-system"],
  "membership-system-hong-kong": ["membership-system", "pos-system", "ngo-system"],
  "pos-system-hong-kong-total-cost": ["pos-system", "membership-system", "ecommerce"],
  "shopify-pos-hong-kong-o2o-integration-guide": ["pos-system", "ecommerce", "membership-system"],
  "hong-kong-system-development-quote-guide": ["system", "crm-erp", "consulting"],
  "system-rescue-takeover-checklist": ["system", "consulting", "crm-erp"],
  "outsource-vs-inhouse-development-team": ["system", "consulting", "ai"],
  "custom-system-efficiency": ["system", "crm-erp", "automation"],
  "idea-to-mvp-hong-kong": ["system", "web", "consulting"],
  "app-development-hong-kong-cost-process": ["system", "web", "consulting"],
  "app-development-cost-guide-hong-kong": ["system", "web", "consulting"],
  // 診所
  "clinic-management-system-hong-kong": ["healthcare", "whatsapp-api", "membership-system"],
  "hk-clinic-medspa-digital-system-whatsapp-guide": ["healthcare", "whatsapp-api", "membership-system"],
  "google-ads-medical-aesthetics-policy-hong-kong-2027": ["ads", "healthcare", "seo"],
  "undesirable-medical-advertisements-ordinance-cap-231-guide": ["healthcare", "web", "ads"],
  "clinic-licence-small-practice-exemption-hong-kong": ["healthcare", "web", "seo"],
  "mdacs-hkmd-medical-device-listing-check-hong-kong": ["healthcare", "web", "seo"],
  // 學校／NGO／公營
  "school-ai-solution-hong-kong-guide": ["education", "ai", "ai-training"],
  "school-ai-project-hong-kong": ["education", "ai", "ai-training"],
  "steam-classroom-setup-hong-kong": ["education", "ai-training", "system"],
  "digital-education-tools-hong-kong-schools": ["education", "ai-training", "system"],
  "school-it-vendor-quotation-guide": ["education", "system", "web"],
  "school-management-system-hong-kong": ["education", "system", "membership-system"],
  "qef-application-guide-hong-kong-schools": ["education", "ai", "system"],
  "ngo-tender-procurement-guide": ["ngo-system", "membership-system", "web"],
  "swd-dedicated-fund-ngo-it-projects": ["ngo-system", "membership-system", "system"],
  "hong-kong-public-sector-system-procurement-guide": ["ngo-system", "enterprise", "system"],
  // 資助
  "bud-fund-ecommerce-easy-application-guide": ["bud-fund", "ecommerce", "china-market"],
  "emf-merged-into-bud-fund-2026": ["bud-fund", "ads", "china-market"],
  "hong-kong-government-ai-digital-funding": ["bud-fund", "dtspp", "ai"],
  "tsf-trade-industrial-organisation-support-fund-guide": ["bud-fund", "membership-system", "system"],
  "nittp-ai-training-application-guide": ["ai-training", "ai", "bud-fund"],
  "dtspp-2-ai-solutions-hong-kong-sme": ["dtspp", "ai", "bud-fund"],
  "dtspp-2-25000-sme-ai-cybersecurity-funding": ["dtspp", "ai", "bud-fund"],
  // SEO／GEO
  "how-to-choose-seo-company-hong-kong": ["seo", "geo", "web"],
  "seo-diy-vs-agency-hong-kong-cost-roi-guide": ["seo", "geo", "ads"],
  "hong-kong-seo-geo-guide": ["seo", "geo", "web"],
  "google-business-profile-hk-local-seo-guide": ["seo", "geo", "web"],
  "migrate-online-store-seo-301": ["seo", "ecommerce", "web"],
  "core-web-vitals-website-speed-guide": ["web", "seo", "ecommerce"],
  "seo-vs-geo": ["geo", "seo", "web"],
  "geo-generative-engine-optimization-guide": ["geo", "seo", "web"],
  "aeo-answer-engine-optimization-hong-kong": ["geo", "seo", "web"],
  "google-ai-mode-hong-kong-business-guide": ["geo", "seo", "web"],
  "google-ai-mode-hong-kong-seo-geo-playbook": ["geo", "seo", "web"],
  "free-seo-geo-website-checker-hong-kong": ["geo", "seo", "web"],
  // 網頁／網店
  "hong-kong-web-design-pricing-guide": ["web", "ecommerce", "seo"],
  "hong-kong-web-design-pricing-2026": ["web", "ecommerce", "seo"],
  "hk-web-design-package-rfq-checklist-guide": ["web", "ecommerce", "seo"],
  "wordpress-web-design-hong-kong-2026-guide": ["web", "seo", "ecommerce"],
  "wordpress-to-astro-website-upgrade-guide": ["web", "seo", "geo"],
  "nextjs-vs-wordpress-hong-kong": ["web", "system", "seo"],
  "website-rebuild-signals": ["web", "seo", "ecommerce"],
  "website-technical-debt-core-web-vitals": ["web", "seo", "system"],
  "high-converting-landing-page": ["web", "ads", "seo"],
  "shopline-shopify-fee-creep-when-to-self-host": ["ecommerce", "web", "pos-system"],
  "shopify-vs-shopline-vs-self-hosted": ["ecommerce", "web", "pos-system"],
  "hong-kong-ecommerce-website-guide": ["ecommerce", "web", "pos-system"],
  // 廣告／公司選擇
  "google-ads-hong-kong-cost-cpc-budget-guide": ["ads", "web", "seo"],
  "google-meta-ads-guide": ["ads", "web", "video"],
  "stop-wasting-ad-budget": ["ads", "web", "video"],
  "ai-manage-meta-google-ads": ["ads", "ai-agency", "automation"],
  "chatgpt-ads-hong-kong-guide": ["ads", "geo", "ai-agency"],
  "meta-muse-hong-kong-small-business-ads-guide": ["ads", "ai-video", "whatsapp-api"],
  "hong-kong-agency-types-how-to-choose": ["ads", "ai-agency", "production"],
  // 影片／社媒／KOL
  "video-production-hong-kong-guide": ["production", "video", "ai-video"],
  "short-video-marketing-guide": ["video", "production", "social"],
  "ai-video-editing-voiceover-hong-kong-guide": ["ai-video", "video", "production"],
  "wan-3-happywan-ai-video-ads-hong-kong": ["ai-video", "ads", "video"],
  "social-media-management-hong-kong-guide": ["social", "video", "ads"],
  "kol-marketing-hong-kong-guide": ["kol", "social", "china-market"],
  "threads-vs-instagram-vs-xiaohongshu": ["social", "threads-seeding", "china-market"],
  "ai-social-listening-hong-kong-guide": ["social", "threads-seeding", "ai-agency"],
  // Threads
  "threads-seeding-what-is-threads-dashou": ["threads-seeding", "social", "kol"],
  "threads-dashou-pricing-guide": ["threads-seeding", "social", "kol"],
  "threads-dashou-company-how-to-choose": ["threads-seeding", "social", "kol"],
  "threads-dashou-account-ban-risk": ["threads-seeding", "social", "kol"],
  "threads-negative-comments-crisis-sop": ["threads-seeding", "social", "kol"],
  "zhongcao-meaning-threads-xiaohongshu": ["threads-seeding", "china-market", "kol"],
  "buy-threads-followers-worth-it": ["threads-seeding", "social", "ads"],
  "threads-algorithm-traffic-guide": ["threads-seeding", "social", "ads"],
  "threads-new-brand-30-day-plan": ["threads-seeding", "social", "ads"],
  "threads-ads-hong-kong-guide": ["ads", "threads-seeding", "social"],
  // 內地
  "xiaohongshu-marketing-hong-kong-guide": ["china-market", "kol", "social"],
  "china-market-strategy-hong-kong": ["china-market", "bud-fund", "kol"],
  "hong-kong-brand-china-market-guide": ["china-market", "bud-fund", "kol"],
  // AI／自動化
  "rpa-hong-kong-guide": ["automation", "ai", "crm-erp"],
  "marketing-automation-roi": ["automation", "whatsapp-api", "crm-erp"],
  "ai-automation-roi-hong-kong": ["automation", "ai", "crm-erp"],
  "ai-ocr-document-automation-hong-kong-guide": ["automation", "ai", "crm-erp"],
  "what-is-sop-ai-automation-guide": ["automation", "ai-training", "ai"],
  "ai-reduce-hong-kong-business-labour-cost": ["automation", "ai", "whatsapp-api"],
  "ai-agent-hong-kong-business-guide": ["ai", "automation", "ai-agency"],
  "enterprise-ai-agent-poc-hong-kong": ["ai", "automation", "enterprise"],
  "rag-ai-knowledge-base-hong-kong-guide": ["ai", "enterprise", "whatsapp-api"],
  "ai-solution-hong-kong-enterprise-guide": ["ai", "ai-agency", "ai-training"],
  "ai-sme-productivity-hong-kong": ["ai-training", "ai", "automation"],
  "hong-kong-sme-ai-tools-list": ["ai-agency", "ai-training", "automation"],
  "hk-enterprise-ai-privacy-pdpo-governance-guide": ["ai", "enterprise", "ai-training"],
  "enterprise-ai-agent-security-data-protection-hk": ["ai", "enterprise", "consulting"],
  "jev-ai-decision-model": ["ai", "ai-agency", "automation"],
};

/** 主服務頁＋兩個相關服務；未收錄的文章回傳 null，由呼叫方退回按分類分配 */
export function getArticleServices(slug: string): ArticleService[] | null {
  const keys = ARTICLE_SERVICES[slug];
  return keys ? keys.map((k) => ARTICLE_SERVICE_CATALOG[k]) : null;
}
