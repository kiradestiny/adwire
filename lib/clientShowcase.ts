/**
 * 客戶項目展示資料（Client Showcase）
 *
 * 資料來源：ADWire_Client_Portfolio_2025_2026_v4_Confirmed.xlsx（2026-09-22 整理）
 *   - 「服務範圍」欄取自該檔案 K 欄「ADWire 實際服務／交付範圍」
 *   - 「業務簡介」取自客戶官網公開資料（2026-09-22 抓取）
 *
 * 撰寫原則（依檔案指示）：
 *   1. 只列已確認的服務項目，不推斷、不補完未提及的服務。
 *   2. 不陳述任何成效數字或 KPI —— 檔案列明量化數據全部「待確認」。
 *   3. 品牌名稱按檔案「品牌／對外名稱」欄，不自行改寫法定公司名。
 *   4. 展示已獲負責人確認；個別客戶的正式展示授權仍以合約為準。
 */

export interface ShowcaseService {
  /** 服務類別（用於篩選） */
  category: string;
  /** 具體交付項目 */
  items: string[];
}

export interface ClientShowcase {
  no: number;
  slug: string;
  /** 品牌／對外名稱 */
  name: string;
  /** 業務性質 */
  industry: string;
  /** 官網（未核實者為 null） */
  website: string | null;
  /** 網站顯示用（不含協定） */
  websiteLabel: string | null;
  /** 客戶業務簡介（取自官網公開資料；無官網者留空） */
  intro: string;
  /** ADWire 實際服務範圍 */
  service: ShowcaseService;
  /** 卡片圖（public/clients/ 內檔名，或 https://assets.adwire.com.hk/ 完整網址；null = 用品牌色卡） */
  image: string | null;
  imageAlt?: string;
  /** 卡片主色（用於無圖時的色卡） */
  accent: string;
  /** 同時涵蓋的其他服務類別（整合項目用；篩選時亦會出現） */
  extraCategories?: string[];
  /** 最新／重點項目：排在最前並顯示標記 */
  featured?: boolean;
  /** 對應的獨立深度案例頁 slug（如有） */
  caseStudySlug?: string;
}

/** 服務類別定義（與檔案「項目總覽」分類一致） */
export const SHOWCASE_CATEGORIES = [
  "全部",
  "網站／Landing Page",
  "Meta 廣告",
  "Google 廣告",
  "社交媒體管理",
  "KOL／網紅合作",
  "圖片／影片製作",
  "SEO／內容優化",
  "數據／轉換追蹤",
  "WhatsApp API",
] as const;

export const clientShowcase: ClientShowcase[] = [
  {
    no: 1, slug: "aura-tress",
    name: "AURA TRESS 髮研",
    industry: "頭皮及頭髮護理",
    website: "https://aura-tress.com/", websiteLabel: "aura-tress.com",
    intro: "提供免費高清頭皮檢測、天然有機頭皮護理、防脫髮、敏感頭皮護理及天然染髮，於荃灣、元朗、大圍及石門設有分店。",
    service: { category: "網站／Landing Page", items: [
      "Landing Page 製作",
      "Meta 廣告投放與管理",
      "社交媒體管理（帖文、短片、IG Reels）",
      "Google Search Console、GA4、GTM 設定",
    ]},
    image: "aura-tress-hair-care-hong-kong.webp", accent: "#0f4c81",
  },
  {
    no: 2, slug: "finenutri",
    name: "FineNutri 斐萃",
    industry: "營養／美容保健品牌",
    website: "https://finenutri.hk/", websiteLabel: "finenutri.hk",
    intro: "內地保健營養品牌，主打護眼等營養補充產品。",
    service: { category: "Meta 廣告", items: [
      "Meta 廣告投放",
      "廣告素材製作（圖片及短影片）",
    ]},
    image: "finenutri-hk-health-supplements.webp", accent: "#c2185b",
    caseStudySlug: "finenutri-meta-health-products",
  },
  {
    no: 3, slug: "hons",
    name: "HON'S Chinese Medicine Centre",
    industry: "中醫診所",
    website: "https://www.honscmc.com/", websiteLabel: "honscmc.com",
    intro: "中醫診所，提供中醫診療及相關調理服務。",
    service: { category: "Google 廣告", items: [
      "優化 2 個 Landing Page",
      "Google Ads 投放及持續優化",
      "轉換設定與追蹤碼植入",
    ]},
    image: "hons-chinese-medicine-centre-hong-kong.webp", accent: "#2e7d32",
  },
  {
    no: 4, slug: "jasper-beauty",
    name: "彤肌研 Jasper Beauty",
    industry: "美容中心",
    website: "https://www.facebook.com/jasperbeauty.hk/", websiteLabel: "FB 彤肌研｜Jasper Beauty",
    intro: "",
    service: { category: "Meta 廣告", items: [
      "Meta 廣告投放",
      "影片拍攝",
      "社交媒體帖文製作",
    ]},
    image: "jasper-beauty-facial-hong-kong.webp", accent: "#ad1457",
  },
  {
    no: 5, slug: "quinlan-tcm",
    name: "康倫中醫診所",
    industry: "中醫診所",
    website: "https://www.instagram.com/quinlantcmclinic/", websiteLabel: "IG @quinlantcmclinic",
    intro: "",
    service: { category: "圖片／影片製作", items: [
      "拍攝 3 條廣告影片",
      "Meta 廣告管理",
    ]},
    image: "quinlan-tcm-chinese-medicine-hong-kong.webp", accent: "#00695c",
  },
  {
    no: 6, slug: "time-universe",
    name: "Time Universe",
    industry: "名貴腕錶零售",
    website: "https://www.instagram.com/timeuniverse.hk/", websiteLabel: "IG @timeuniverse.hk",
    intro: "",
    service: { category: "Meta 廣告", items: [
      "Meta 廣告投放及管理（素材由客戶提供）",
    ]},
    image: "time-universe-luxury-watch-hong-kong.webp", accent: "#37474f",
  },
  {
    no: 7, slug: "yorokobi",
    name: "YOROKOBI 天之悅",
    industry: "美容／膚質管理",
    website: "https://yorokobi.skin/", websiteLabel: "yorokobi.skin",
    intro: "觀塘美容及膚質管理中心。",
    service: { category: "社交媒體管理", items: [
      "社交媒體管理（帖文、影片）",
      "廣告投放管理",
      "WhatsApp API 設定",
      "網站內容整理及 SEO 文章",
    ]},
    image: "yorokobi-skincare-hong-kong.webp",
    caseStudySlug: "yorokobi-social-whatsapp", accent: "#8e24aa",
  },
  {
    no: 8, slug: "heyami",
    name: "HEYAMI",
    industry: "即飲乳清蛋白茶／飲品",
    website: "https://heyamihk.com/", websiteLabel: "heyamihk.com",
    intro: "香港即飲乳清蛋白茶品牌，以 Shopify 網店直接銷售，設訂閱及組合優惠。",
    service: { category: "網站／Landing Page", items: [
      "Shopify 網店建立及網站設計",
      "Shopify 網站 SEO 優化",
      "GEO（生成式 AI 搜尋）優化",
      "Facebook／Instagram 廣告投放",
      "Facebook／Instagram 專頁經營",
      "KOL 網紅營銷",
      "活動拍攝及產品拍攝",
    ]},
    // 2026-12-07 負責人補充：另有 KOL marketing、活動拍攝及產品拍攝
    extraCategories: ["SEO／內容優化", "Meta 廣告", "社交媒體管理", "KOL／網紅合作", "圖片／影片製作"],
    featured: true,
    image: "heyami-protein-tea-shopify-website.webp",
    imageAlt: "HEYAMI Shopify 網店首頁，展示三款即飲蛋白茶", accent: "#00897b",
    caseStudySlug: "heyami-shopify-seo-cro",
  },
  {
    no: 9, slug: "novalend",
    name: "NovaLend",
    industry: "個人信貸／貸款申請網站",
    website: "https://novalend.hk/", websiteLabel: "novalend.hk",
    intro: "香港持牌放債人，提供私人貸款、結餘轉換及自僱人士貸款，設網上申請流程。",
    service: { category: "網站／Landing Page", items: [
      "開發可供用戶申請貸款的網站",
    ]},
    image: "novalend-personal-loan-hong-kong-2026.webp", accent: "#1B2A4A",
    caseStudySlug: "novalend-loan-website-seo",
  },
  {
    no: 10, slug: "morning-global",
    name: "Morning Global",
    industry: "國際物流／跨境快遞",
    website: "https://www.morninglobal.com/", websiteLabel: "morninglobal.com",
    intro: "亞洲國際快遞及物流集團，業務涵蓋跨境運輸、報關及供應鏈服務，擁有近 40 年歷史。",
    service: { category: "圖片／影片製作", items: [
      "全站 Rebranding／網站整體重新設計",
      "LinkedIn 帖文及內容管理",
      "Instagram 帖文及內容",
      "製作 30 個設計素材",
      "拍攝及製作 25 條影片",
    ]},
    image: "morning-global-logistics-hong-kong.webp", accent: "#1565c0",
    caseStudySlug: "morning-global-b2b-website",
  },
  {
    no: 11, slug: "wellness-service",
    name: "Wellness Service",
    industry: "醫學美容／針劑診所",
    website: "https://www.wellness-service.com.hk/", websiteLabel: "wellness-service.com.hk",
    intro: "以「醫學為本，精準美學」為定位的香港註冊針劑診所，提供埋線輪廓改善、肉毒桿菌素、水光保濕針、透明質酸填充、膠原蛋白誘發劑及減肥針等療程。",
    service: { category: "網站／Landing Page", items: [
      "網站設計",
      "SEO 優化",
    ]},
    image: "wellness-service-injection-clinic-hong-kong.webp", accent: "#2b7fa8",
    caseStudySlug: "wellness-medical-seo-geo",
  },
  {
    no: 12, slug: "petgarden",
    name: "寵之花園",
    industry: "寵物善終／火化服務",
    website: "https://www.petgardenltd.com/", websiteLabel: "petgardenltd.com",
    intro: "元朗寵物善終服務，提供 24 小時接送、寵物清潔美容，以及中西式及花海主題悼念禮堂。",
    service: { category: "Google 廣告", items: [
      "Google Ads 帳號及平台設定",
      "網站追蹤碼連接",
      "關鍵字研究",
    ]},
    image: "petgarden-pet-funeral-hong-kong.webp", accent: "#7b1fa2",
  },
  {
    no: 13, slug: "wang-fung",
    name: "雲峰信貸",
    industry: "私人信貸資訊／查詢支援",
    website: "https://wangfung.online/", websiteLabel: "wangfung.online",
    intro: "",
    service: { category: "WhatsApp API", items: [
      "Landing Page 製作",
      "WhatsApp API 設定",
    ]},
    image: "wang-fung-credit-hong-kong.webp", accent: "#455a64",
  },
  {
    no: 14, slug: "thousand-bright",
    name: "千輝財務",
    industry: "財務／信貸",
    website: null, websiteLabel: null,
    intro: "",
    service: { category: "WhatsApp API", items: [
      "WhatsApp API 設定",
    ]},
    image: null, accent: "#546e7a",
  },
  {
    no: 15, slug: "tokyo-finance",
    name: "東京財務",
    industry: "財務／信貸",
    website: null, websiteLabel: null,
    intro: "",
    service: { category: "WhatsApp API", items: [
      "WhatsApp API 設定",
    ]},
    image: "tokyo-finance-personal-loan-hong-kong.webp", accent: "#607d8b",
  },
  {
    no: 16, slug: "herface",
    name: "HERFACE",
    industry: "美容／皮膚管理",
    website: "https://herface.com.hk/", websiteLabel: "herface.com.hk",
    intro: "以「一人一方，因膚而調」為核心的皮膚管理中心，針對缺水、敏感、痘痘、暗沉、初老等肌膚問題提供療程。",
    service: { category: "Meta 廣告", items: [
      "Meta 廣告投放及管理",
    ]},
    image: "herface-skincare-hong-kong.webp", accent: "#d81b60",
  },
  {
    no: 17, slug: "tolove",
    name: "ToLove",
    industry: "美容護膚品／電商零售",
    website: "https://tolove.com.hk/", websiteLabel: "tolove.com.hk",
    intro: "護膚品電商，代理 SESDERMA、SOPHIESKIN、MEDIDERMA、AMEON 等專業護膚品牌。",
    service: { category: "Meta 廣告", items: [
      "Meta 廣告投放及管理",
    ]},
    image: "tolove-skincare-hong-kong.webp", accent: "#c2185b",
  },
  {
    no: 18, slug: "peko",
    name: "PEKO Beauty",
    industry: "美容／醫美服務",
    website: "https://peko.com.hk/", websiteLabel: "peko.com.hk",
    intro: "美容及醫美服務中心。",
    // 2026-12-07 負責人補充：另做 SEO、GEO、AI 影片、WordPress 升級 Astro、AI 系統建構
    service: { category: "Meta 廣告", items: [
      "Meta 廣告管理",
      "Google Ads 投放及管理",
      "廣告圖片、影片及社交媒體文案製作",
      "WordPress 網站升級至全新 Astro 架構網站",
      "SEO 優化",
      "GEO（生成式 AI 搜尋）優化",
      "AI 影片設計及製作",
      "AI 系統建構及設定",
    ]},
    extraCategories: ["Google 廣告", "網站／Landing Page", "SEO／內容優化", "圖片／影片製作"],
    featured: true,
    image: "peko-beauty-website-redesign.webp",
    imageAlt: "Peko Beauty 新版網站首頁，紅色彩虹光背景配旺角朗豪坊接待處相片", accent: "#C52B21",
    caseStudySlug: "peko-beauty-seo-google-ads",
  },
  {
    no: 19, slug: "medskin-plus",
    name: "MEDSKIN PLUS+ 美學中心",
    industry: "美容／美學中心",
    website: "https://medskinplus.com/", websiteLabel: "medskinplus.com",
    intro: "美學中心，提供 Ulthera HIFU、Thermage FLX、INMODE 煥肌緊緻等醫學美容療程。",
    service: { category: "SEO／內容優化", items: [
      "網站標題與內容優化",
      "療程頁 SEO／Landing Page 內容及設計素材製作",
    ]},
    image: "medskin-plus-aesthetic-beauty-centre-hong-kong.webp", accent: "#b8860b",
    caseStudySlug: "medskin-technical-seo",
  },
  {
    no: 20, slug: "my-cash-credit",
    name: "My Cash Credit",
    industry: "財務／信貸服務",
    website: "https://mycashcredit.com.hk/", websiteLabel: "mycashcredit.com.hk",
    intro: "24 小時網上貸款平台。",
    service: { category: "圖片／影片製作", items: [
      "廣告影片創意及生成提示詞素材",
      "網站技術支援（故障排查及主機溝通）",
    ]},
    image: "my-cash-credit-personal-loan-hong-kong.webp", accent: "#263238",
  },
  {
    no: 21, slug: "allaboutbeaut",
    name: "AllAboutBeaut",
    industry: "美容／美妝",
    website: "https://www.allabout-beaut.com/", websiteLabel: "allabout-beaut.com",
    intro: "香港醫學美容中心，醫生團隊逾 20 年醫美經驗，先分析膚質及身形，再建議適合的皮膚及輪廓療程。",
    // 2026-12-07 負責人補充：已由 Wix 升級為新網站，另做 Google 廣告、SEO、GEO 及 Meta 廣告優化
    service: { category: "網站／Landing Page", items: [
      "由 Wix 升級至全新 Astro 架構網站",
      "Google Ads 廣告優化及月度成效報告",
      "SEO 優化",
      "GEO（生成式 AI 搜尋）優化",
      "Meta 廣告優化",
      "WhatsApp 點擊及廣告電話轉換數據彙整",
    ]},
    extraCategories: ["Google 廣告", "SEO／內容優化", "Meta 廣告", "數據／轉換追蹤"],
    featured: true,
    image: "allaboutbeaut-new-website-2026-12.webp", accent: "#8d6e63",
    caseStudySlug: "allaboutbeaut-website-migration",
  },
  // ─── 2026-10-25 新增（負責人確認）──────────────────────────────
  {
    no: 22, slug: "deep-blue-cpa",
    name: "Deep Blue CPA 深藍會計師",
    industry: "會計師事務所／審計及稅務",
    website: "https://dbcpa.hk/", websiteLabel: "dbcpa.hk",
    intro: "2008 年起服務香港的執業會計師事務所，總部位於上環，提供審計、會計、稅務、公司成立及秘書服務。",
    service: { category: "SEO／內容優化", items: [
      "SEO 搜尋優化",
      "GEO（生成式 AI 搜尋）優化",
      "網站及內容架構重整",
    ]},
    image: "https://assets.adwire.com.hk/clients/deep-blue-cpa-website.jpg", accent: "#0b3d91",
    featured: true,
  },
  {
    no: 23, slug: "south-field-trading",
    name: "南田貿易 South Field Trading",
    industry: "日本食品代理／進口批發",
    website: null, websiteLabel: null,
    intro: "代理日本食品的香港貿易公司。近期項目包括健康食品（雞柳產品）推廣，以及京都祇園辻利雪條拍攝。",
    service: { category: "KOL／網紅合作", items: [
      "KOL 招募及合作安排",
      "產品推廣影片拍攝（包括京都實地拍攝）",
      "Meta（Facebook／Instagram）廣告投放",
    ]},
    extraCategories: ["圖片／影片製作", "Meta 廣告"],
    image: "https://assets.adwire.com.hk/clients/south-field-japanese-food.jpg", accent: "#b71c1c",
    featured: true,
    caseStudySlug: "prifoods-chicken-kol-reels-seeding",
  },
  {
    no: 24, slug: "oneone-hk",
    name: "OneOne HK",
    industry: "遊戲點數卡／遊戲儲值平台",
    website: "https://hk.oneone.com/", websiteLabel: "hk.oneone.com",
    intro: "新加坡 ONEVERSE 集團旗下遊戲點數儲值平台 OneOne 的香港站（Oneverse Technology Limited），提供遊戲點數及數碼禮品卡。",
    service: { category: "Google 廣告", items: [
      "Google 搜尋關鍵字廣告",
      "Google 多媒體（Banner）廣告",
    ]},
    image: "https://assets.adwire.com.hk/clients/oneone-hk-website-v2.jpg", accent: "#5b21b6",
    featured: true,
  },
  {
    no: 25, slug: "drainageprohk",
    name: "通渠家",
    industry: "通渠及渠務工程",
    website: "https://drainageprohk.com/", websiteLabel: "drainageprohk.com",
    intro: "香港上門通渠服務，處理住宅及商業渠務，包括廁所、廚房及去水渠淤塞、高壓射水及 CCTV 渠道檢查，服務全港 18 區。",
    service: { category: "網站／Landing Page", items: [
      "網站策劃、設計及建立",
      "18 區服務地區頁及 SEO 網站架構",
      "WhatsApp 一鍵查詢、問題診斷及收費指南等轉換設計",
    ]},
    extraCategories: ["SEO／內容優化"],
    image: "https://assets.adwire.com.hk/clients/drainageprohk-website.jpg", accent: "#0369a1",
    featured: true,
    caseStudySlug: "tongqujia-local-seo",
  },
  // 2026-12-14 負責人確認可公開：樂天為直接客戶，只寫服務範圍，不寫 GMV 或任何成效百分比（客戶未公開）
  {
    no: 26, slug: "rakuten",
    name: "Rakuten 樂天",
    industry: "網購平台／電子商貿（直接客戶）",
    website: null, websiteLabel: null,
    intro: "日本大型網購平台。ADWire 為直接客戶，長期負責 Google 及 Meta 廣告投放。",
    service: { category: "Google 廣告", items: [
      "Google 搜尋廣告",
      "YouTube 廣告",
      "Google 多媒體廣告（GDN）",
      "Meta 品牌認知（Awareness）廣告",
      "Meta 銷售（Sales）廣告",
    ]},
    extraCategories: ["Meta 廣告"],
    image: null, accent: "#bf0000",
    featured: true,
  },
  // 2026-12-14 負責人確認 AVS 同意公開，項目約 2025 年 11 月；數字來自項目報告
  {
    no: 27, slug: "avs",
    name: "義務工作發展局（AVS）",
    industry: "非牟利機構／義務工作推廣",
    website: null, websiteLabel: null,
    intro: "香港推動義務工作的非牟利機構。項目約於 2025 年 11 月進行，推廣義工平台及義工獎項。",
    service: { category: "KOL／網紅合作", items: [
      "KOL 物色、配對及合作安排",
      "合共 20 篇合作貼文（圖片帖及 IG Reels）",
      "總曝光約 20 至 30 萬",
      "帶來 300 名以上新義工",
    ]},
    extraCategories: ["圖片／影片製作"],
    image: null, accent: "#0f766e",
    featured: true,
  },
];

/**
 * 客戶圖網址：本地檔案放 public/clients/；官網截圖及 AI 圖由 Cloudflare Worker
 * （assets.adwire.com.hk，KV namespace adwire-assets）提供，直接用完整網址。
 */
export function clientImageSrc(image: string): string {
  return /^https?:\/\//.test(image) ? image : `/clients/${image}`;
}

/** 本地 webp 有 -600 變體；外部圖只有一個尺寸 */
export function clientImageSrcSet(image: string): string | undefined {
  if (/^https?:\/\//.test(image)) return undefined;
  return `/clients/${image.replace(/\.webp$/, "-600.webp")} 600w, /clients/${image} 1200w`;
}

/** 按服務類別篩選（「全部」回傳全部） */
/** 客戶項目所屬的全部服務類別（主類別 + 其他涵蓋類別） */
export function showcaseCategoriesOf(c: ClientShowcase): string[] {
  return [c.service.category, ...(c.extraCategories ?? [])];
}

// 重點項目排最前，其餘保持原有次序
const ordered = [...clientShowcase].sort((a, b) => Number(!!b.featured) - Number(!!a.featured));

export function filterShowcase(category: string): ClientShowcase[] {
  if (!category || category === "全部") return ordered;
  return ordered.filter((c) => showcaseCategoriesOf(c).includes(category));
}

/** 有實際服務紀錄的客戶數（用於統計，口徑與檔案「項目總覽」一致） */
export const SHOWCASE_TOTAL = clientShowcase.length;