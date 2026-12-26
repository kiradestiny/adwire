import {
  Smartphone, MousePointerClick, Gauge, Settings, LayoutTemplate, Palette, Code2, Search,
  BarChart3, KeyRound,
} from "lucide-react";
import { WEB_FAQS } from "@/lib/service-faqs/web";
import type { ServicePageData } from "./types";

export const WEB_PAGE: ServicePageData = {
  key: "web",
  crumb: "網頁設計",
  eyebrow: "企業官網・電商網店・Landing Page",
  h1: ["香港網頁設計公司", "做一個會帶來查詢的網站"],
  lead:
    "ADWire 是香港網頁設計公司，提供網站設計、網頁製作及網店開發。漂亮只是基本。訪客要在幾秒內知道你做什麼、信得過你、知道下一步點聯絡你。我們由內容結構、手機版面、速度到 SEO 一併處理，令網站成為你的獲客工具。",
  promises: [
    "公開起步價：形象網站 HK$8,000 起，報價逐項列明",
    "手機優先設計，已包括技術 SEO、速度優化及 GA4 追蹤",
    "網域、主機及原始碼歸你所有，上線後可自己改內容",
  ],
  whatsappMessage: "Hello ADWire，我想查詢網頁設計。",
  contactService: "網頁設計及優化",
  heroImage: {
    src: "https://assets.adwire.com.hk/services/web-visitors-to-enquiries.jpg",
    alt: "手機及電腦上的企業網站，訪客按下查詢按鈕後轉化為客戶查詢的示意圖",
  },

  fit: {
    title: "30 秒自我檢查：你需要哪一種網站？",
    intro: "揀一個最似你現在情況的描述，我們會直接講建議做法和大約價錢。",
    options: [
      {
        label: "未有網站，想有一個專業網站讓客人找到",
        verdict: "fit",
        answer:
          "建議由形象網站開始（HK$8,000 起）：先做最影響查詢的幾頁，例如首頁、服務頁和聯絡頁，上線後再按數據加頁。",
      },
      {
        label: "已有網站，但很舊、手機版難用、沒有查詢",
        verdict: "fit",
        answer:
          "我們會先檢查現有網站的流量、速度和查詢路徑，再決定重做還是改版。搬遷會逐條做 301 轉址，保住原有的 Google 排名。",
      },
      {
        label: "用緊 WordPress／Wix，網站好慢、AI 搜尋搵唔到",
        verdict: "fit",
        answer:
          "可以做網站升級：保留現有內容及網址，轉用 Astro 等靜態網站技術，載入更快、結構更清楚，Google 及 ChatGPT 等 AI 搜尋更容易讀到你的內容。舊網址全部做 301 轉址，保住現有排名。",
      },
      {
        label: "想開網店，可以線上收款",
        verdict: "fit",
        answer:
          "按產品數量和流程評估 Shopify 或自建電商，接 FPS、PayMe、信用卡及物流。電商網站 HK$30,000 起。",
      },
      {
        label: "要做廣告專用的 Landing Page",
        verdict: "fit",
        answer:
          "單一目標、單一行動的頁面，並設定好 GA4／Meta Pixel 轉換追蹤，方便你衡量每一分廣告費的成效。",
      },
      {
        label: "需要會員、預約、報價等較複雜功能",
        verdict: "maybe",
        answer:
          "功能型網站約 HK$10,000 起；如果涉及審批、多角色權限或要接內部系統，可能更適合系統開發，我們會一齊評估。",
        href: "/services/system/",
        hrefLabel: "看系統開發",
      },
      {
        label: "網站已經有，主要想 Google 排名高一點",
        verdict: "other",
        answer: "你需要的可能是 SEO，而不一定要重做網站。我們會先檢查網站的技術問題，再決定內容和關鍵字策略。",
        href: "/services/seo/",
        hrefLabel: "看 SEO 及 GEO 服務",
      },
    ],
  },

  problems: {
    title: "網站有人睇但冇查詢？通常係呢幾個原因",
    intro: "我們接手的網站，大部分問題都不在「靚唔靚」，而在以下四點：",
    items: [
      { icon: Smartphone, problem: "「網站在手機上看很亂，客人一入來就走。」", answer: "由手機版開始設計，主要按鈕放在拇指範圍，文字和表單都按手機使用習慣重新編排。" },
      { icon: MousePointerClick, problem: "「有人瀏覽，但沒有人查詢。」", answer: "首屏講清楚你做什麼、服務哪類客；每一屏都有清楚的下一步：WhatsApp、電話或表單。" },
      { icon: Gauge, problem: "「網站很慢，Google 又找不到。」", answer: "壓縮圖片、減少不必要的程式，並設定網站結構、標題、sitemap 及結構化資料。" },
      { icon: Settings, problem: "「每次改一個字都要找人改。」", answer: "配置易用後台，你可以自己改文字、換相片、發文章，不需要識寫程式。" },
    ],
  },

  how: {
    title: "一個會帶來查詢的網站，由訪客角度設計",
    intro: "訪客通常只會掃視，所以每一屏都要回答一個問題。示意圖是手機版的效果：",
    steps: [
      { title: "第一眼：知道你做什麼", desc: "首屏一句講清服務和對象，配合真實相片或作品。" },
      { title: "建立信任：證明你做得到", desc: "案例、客戶名稱、評價、資歷，放在訪客開始猶豫的位置。" },
      { title: "消除疑慮：價錢、流程、FAQ", desc: "主動回答收費、時間、售後等問題，減少來回查詢。" },
      { title: "行動：一按就聯絡你", desc: "WhatsApp、電話、表單隨處可見，並追蹤每一個查詢的來源。" },
    ],
  },

  deliverables: {
    title: "每個網站項目都包括",
    intro: "以下是交付標準，不是加購項目。",
    items: [
      { icon: LayoutTemplate, title: "網站結構及內容規劃", desc: "按你的服務和客人的搜尋習慣，規劃頁面和內容次序。" },
      { icon: Palette, title: "度身版面設計", desc: "手機、平板、桌面三種版面，配合品牌風格。" },
      { icon: Code2, title: "網站開發（Astro／Next.js／WordPress）", desc: "按你的業務規模及長遠維護成本，客觀選用最合適架構並說明取捨。" },
      { icon: Search, title: "技術 SEO 與 AI 搜尋就緒", desc: "標題、描述、sitemap、JSON-LD 結構化資料、AI 爬蟲開放及舊站 301 轉址。" },
      { icon: BarChart3, title: "GA4 及轉換追蹤", desc: "追蹤表單提交與 WhatsApp 等查詢來源，方便計算廣告與 SEO 回報。" },
      { icon: KeyRound, title: "交付及培訓", desc: "原始碼、網域、帳戶權限與操作說明一併移交，100% 歸客戶擁有。" },
    ],
  },

  capabilities: {
    title: "明明已經有 WordPress，點解管理層仲會揀升級去 Astro 或 Next.js？",
    intro: "很多香港企業都有舊 WordPress 網站，但愈用愈慢、外掛年年要付費更新兼怕中招。以下是三種主流網站架構的核心定位，助管理層一分鐘睇清分別：",
    items: [
      {
        icon: Gauge,
        title: "Astro（現代極速靜態／內容型架構）",
        desc: "專為企業官網、服務頁、高轉換 Landing Page 與 SEO／GEO 內容站而設。預設輸出近乎零多餘 JavaScript 的純靜態 HTML，手機載入極快、無資料庫被入侵風險、AI 與 Google 爬蟲直接讀清全文，非常適合由舊 WordPress 或 Wix 升級（如 PEKO Beauty、AllAboutBeaut 案例）。",
        href: "/blog/wordpress-to-astro-website-upgrade-guide/",
        tags: ["WordPress 升級首選", "Core Web Vitals 極佳", "低維護成本"],
      },
      {
        icon: Code2,
        title: "Next.js（企業級互動及系統整合架構）",
        desc: "適合需要複雜互動工具、多語系、自訂會員後台、即時計算機、API 串接 CRM／ERP 或大型內容庫的企業官網（ADWire 官網本身亦以 Next.js 建構）。兼顧靜態速度、伺服器端功能與長遠系統擴充彈性。",
        href: "/blog/nextjs-vs-wordpress-hong-kong/",
        tags: ["互動工具／系統整合", "高擴充性", "前後端統一"],
      },
      {
        icon: Settings,
        title: "WordPress（傳統外掛生態 CMS）",
        desc: "適合需要大量現成第三方外掛、或內部團隊已非常熟悉 WordPress 後台操作的中小型內容站。但需預留持續的主機效能優化、外掛年費與安全更新維護預算，避免外掛膨脹拖慢網站速度與 SEO 排名。",
        href: "/blog/wordpress-web-design-hong-kong-2026-guide/",
        tags: ["外掛生態豐富", "需定期安全更新", "留意速度膨脹"],
      },
    ],
    footnote: "我們不盲目推銷單一框架：如果現有 WordPress 只需清減外掛與換主機就能解決問題，我們會如實講；若長期被速度、安全漏洞與高昂維護費困擾，升級至 Astro 或 Next.js 在 2–3 年總成本往往更抵。",
  },

  compare: {
    title: "管理層選型對比：WordPress vs Astro vs Next.js",
    intro: "決策前直接對照速度、安全維護、SEO／GEO 表現與適用場景，睇清邊個框架最切合公司未來 3 年發展：",
    columns: ["比較項目", "WordPress", "Astro（現代靜態架構）", "Next.js（全棧企業架構）"],
    rows: [
      { item: "手機載入速度與 Core Web Vitals", values: ["易受主題與外掛拖慢，需額外快取調校", "預設輸出輕量靜態 HTML，速度表現極佳", "高速靜態＋按需渲染，適合高流量與互動頁"] },
      { item: "資安風險與日常維護費", values: ["外掛及 PHP 需頻繁更新，常見被掛馬風險", "無傳統資料庫暴露面，幾乎零安全補丁負擔", "現代雲端邊緣部署，維護結構清晰安全"] },
      { item: "SEO 及 AI 搜尋（GEO）友好度", values: ["依賴 SEO 外掛，多層嵌套 HTML 較臃腫", "極簡乾淨語意 HTML，Google 與 AI 爬蟲易讀", "完整 Metadata、JSON-LD 與靜態輸出，高度可控"] },
      { item: "適合業務與網站類型", values: ["極度依賴特定現成外掛的傳統內容站", "重視廣告轉換、SEO／GEO 排名的品牌官網與 LP", "含互動檢測工具、會員、CRM／API 串接的企業站"] },
      { item: "舊站升級與轉換痛點", values: ["多年累積技術債後，改動版面常牽一髮動全身", "保留原有網址做 301 遷移，一勞永逸解決慢與重", "一次打通官網與內部系統，長遠擴充無天花板"] },
    ],
    footnote: "想即刻測試你現有網站是否仍用舊式重插件架構或速度過慢？可使用我們的免費即時網站 SEO／GEO 檢測工具。",
  },

  pricing: {
    title: "網頁設計收費：三種常見網站的起步價",
    intro: "網站報價差距可以很大，因為功能、整合與內容量都不同。以下是我們實際的起步範圍，讓你聯絡我們之前已經心中有數。",
    marketRates: {
      title: "香港網頁設計收費行情（2026 年 11 月）",
      intro:
        "同一個「網頁設計」，套版同度身訂造可以差十倍。下表先列香港市場四類常見網站嘅公開參考價同製作週期，再對照 ADWire 嘅起步價，方便你判斷邊種做法符合你嘅預算。",
      marketLabel: "香港市場參考價",
      adwireLabel: "ADWire 起步價",
      rows: [
        {
          item: "套版／模板網站",
          note: "1–3 週",
          market: "HK$3,000–20,000",
          adwire: "HK$8,000 起（形象／內容網站，5–8 頁）",
        },
        {
          item: "客製化品牌網站",
          note: "3–6 週",
          market: "HK$20,000–60,000",
          adwire: "另議（按設計深度及頁數報價）",
        },
        {
          item: "模板網上商店",
          note: "2–4 週",
          market: "HK$15,000–50,000",
          adwire: "HK$30,000 起（電商網站）",
        },
        {
          item: "客製化電商／系統網站",
          note: "6–12 週",
          market: "HK$50,000–250,000 以上",
          adwire: "另議（按功能及系統整合報價）",
        },
      ],
      disclaimer:
        "市場數字為綜合香港多間網頁設計公司公開資料嘅參考區間，並非任何一間公司嘅正式報價，亦不代表包含相同功能。同一個價位可以有完全不同的交付範圍，比較時應要求分項報價",
      source: "綜合香港網頁設計公司公開報價",
      updated: "2026 年 11 月",
    },
    tiers: [
      {
        name: "形象／內容網站",
        price: "HK$8,000",
        unit: " 起",
        summary: "以展示及查詢為主",
        includes: ["5–8 頁（首頁、服務、關於、聯絡等）", "手機／平板／桌面響應式設計", "基本 SEO 結構及提交 sitemap", "聯絡表單及 WhatsApp 入口", "後台可自行修改文字及圖片"],
        bestFor: "以展示與查詢為主，不需要會員或交易",
      },
      {
        name: "功能型網站",
        price: "約 HK$10,000",
        unit: " 起",
        summary: "需要收集資料或分流客人",
        includes: ["形象網站的內容及互動功能", "會員註冊／登入、權限分級", "預約、報名或多步驟表單", "多語系（中／英）", "與現有系統對接（CRM、Google Sheet、API）"],
        bestFor: "需要收集資料、分流客人或接內部系統",
        highlight: true,
      },
      {
        name: "電商網站",
        price: "HK$30,000",
        unit: " 以上",
        summary: "以線上交易為主",
        includes: ["購物車、結帳流程、訂單管理", "FPS、PayMe、信用卡收款（按支付商要求）", "庫存、運費、優惠碼", "會員及訂單通知（Email／WhatsApp）", "商品頁 SEO 及結構化資料"],
        bestFor: "以線上交易為主，SKU 較多或需接物流",
      },
    ],
    factors: [
      { title: "功能數量", desc: "每加一個互動功能，都涉及前後端及權限。" },
      { title: "系統整合", desc: "接金流、ERP、CRM 等，往往佔總價三至五成。" },
      { title: "內容量", desc: "頁數、語言版本、產品數量。" },
      { title: "設計定制度", desc: "以現成版型調整，或完全度身設計。" },
      { title: "舊站搬遷", desc: "301 轉址、SEO 保護、資料遷移。" },
      { title: "交付要求", desc: "文件、測試、培訓、上線協助。" },
    ],
    note: "我們不會用低價接單然後逐項加錢。報價單會列明包含與不包含的項目；網域、主機等第三方年費會分開列出。",
  },

  proof: {
    title: "我們做過的網站",
    intro: "以下是真實客戶的網站，可以直接打開看看。",
    items: [
      { href: "/portfolio/#clients", image: "https://assets.adwire.com.hk/clients/heyami-website.jpg", title: "HEYAMI", industry: "即飲乳清蛋白茶", scope: "Shopify 網店建立及網站設計，配合 SEO、GEO、FB／IG 廣告、KOL 及產品拍攝。" },
      { href: "/portfolio/#clients", image: "/clients/peko-beauty-hong-kong.webp", title: "PEKO Beauty", industry: "美容／醫美服務", scope: "WordPress 網站升級至全新 Astro 架構網站，配合 SEO、GEO、AI 影片、AI 系統及 Meta／Google 廣告。" },
      { href: "/portfolio/#clients", image: "/clients/allaboutbeaut-new-website-2026-12.webp", title: "AllAboutBeaut", industry: "美容／美妝", scope: "由 Wix 升級至全新 Astro 架構網站，配合 SEO、GEO、Google 及 Meta 廣告優化。" },
      { href: "/portfolio/#clients", image: "https://assets.adwire.com.hk/clients/drainageprohk-website.jpg", title: "通渠家", industry: "通渠及渠務工程", scope: "網站建立、18 區服務地區頁及 SEO 架構、WhatsApp 一鍵查詢設計。" },
      { href: "/portfolio/morning-global-b2b-website/", title: "Morning Global 官網與內容重塑", industry: "國際物流 / B2B", stat: "30+25", statLabel: "設計素材＋影片交付", scope: "整站品牌重塑、LinkedIn 內容經營、30 份設計素材及 25 條企業影片。" },
    ],
  },

  process: {
    title: "由傾談到上線",
    intro: "形象網站一般 4–6 星期上線；功能型及電商網站按範圍而定。",
    steps: [
      { title: "免費傾談", desc: "了解目標、現有網站及預算。", duration: "約 30 分鐘" },
      { title: "結構及報價", desc: "確認頁面清單、功能及時間表。", duration: "約 1 星期" },
      { title: "設計確認", desc: "先出首頁及主要頁面設計，確認風格。", duration: "1–2 星期" },
      { title: "開發及內容", desc: "開發、內容上載及 SEO 設定。", duration: "2–6 星期" },
      { title: "測試及上線", desc: "手機、速度、表單測試，設定 301 及追蹤。", duration: "約 1 星期" },
      { title: "上線後支援", desc: "上線後監控及支援，可另選維護計劃。", duration: "持續" },
    ],
  },

  faqs: WEB_FAQS,

  guarantees: [
    { title: "原始碼及網域 100% 歸客戶", desc: "設計檔、程式原始碼、網域與後台權限全數移交，絕不鎖死供應商" },
    { title: "分期驗收・報價透明", desc: "按設計確認、開發測試、上線驗收分期付款，分項報價無隱藏收費" },
    { title: "舊站改版 301 SEO 保護", desc: "舊網址逐條 301 對照及技術 SEO 檢查，避免改版後自然流量斷崖" },
    { title: "本地開發＋多年營銷實戰", desc: "服務初創、中小企以至上市公司，網頁結構由第一日就為轉換而設" },
  ],

  customBundle: {
    title: "可按預算客製化組合套餐（網頁＋推廣一次過對齊）",
    intro: "做完網站唔想再另外搵第二間公司接手推廣？我們可按你的業務階段彈性配搭，收費與人手調動更靈活：",
    combos: [
      { name: "企業官網 ＋ SEO／GEO 啟動組合", scope: "度身企業官網設計 ＋ 首 3 個月技術 SEO、關鍵字架構及 AI 搜尋可見度部署。", benefit: "網站架構與搜尋策略由同一團隊規劃，避免上線後又要大改結構。" },
      { name: "高轉換 Landing Page ＋ Google／Meta 廣告組合", scope: "專屬轉換落地頁 ＋ 轉換追蹤設定（表單／WhatsApp）＋ 成效廣告代操（最短 3 個月）。", benefit: "廣告文案與頁面承接完全一致，提升品質分數並降低每次查詢成本。" },
      { name: "品牌重塑官網 ＋ 社交媒體內容管理", scope: "全新響應式企業網站 ＋ 每月 IG／FB／LinkedIn 品牌內容及廣告素材支援。", benefit: "官網與社媒視覺及訊息統一，適合同時擴展品牌信任與查詢的企業。" },
    ],
  },

  leadMagnet: {
    eyebrow: "Free Live Website Audit",
    title: "免費即時檢測你的網站架構、速度與 SEO／GEO 評分",
    desc: "輸入你的網址，30 秒即時掃描載入速度、結構化資料、AI 爬蟲開放度及是否屬舊式 WordPress 架構，由 AI 即場生成專屬診斷報告。",
    primaryHref: "/seo-geo-check/",
    primaryLabel: "立即免費快速檢測網站",
    secondaryHref: "#contact",
    secondaryLabel: "填表索取正式報價單",
  },

  related: [
    { href: "/services/ecommerce/", title: "香港網店及電商網站開發", desc: "專為開網店而設：Shopify／自建電商、FPS 及 PayMe 收款、HK$30,000 起。" },
    { href: "/services/seo/", title: "SEO 及 GEO 優化", desc: "網站上線後，用內容及關鍵字策略持續提升搜尋排名。" },
    { href: "/services/ads/", title: "成效廣告投放", desc: "配合 Landing Page 做 Google、Meta 廣告，追蹤每一個查詢。" },
    { href: "/services/system/", title: "系統及 App 開發", desc: "需要會員、預約、報價或內部管理，可延伸成系統。" },
    { href: "/blog/hong-kong-web-design-pricing-guide/", title: "香港網頁設計價錢指南", desc: "影響報價的因素，以及如何比較不同公司的報價。" },
    { href: "/blog/shopline-shopify-fee-creep-when-to-self-host/", title: "SHOPLINE／Shopify 收費加價點算", desc: "幾時應該轉做自建網店，附成本框架。" },
    { href: "/blog/migrate-online-store-seo-301/", title: "網店搬平台點保 SEO", desc: "舊網址 301 轉址及上線後監察步驟。" },
  ],

  finalCta: {
    title: "想知你的網站可以點改？",
    desc: "WhatsApp 傳你現有網站或參考網站給我們，我們會講可以點做、大約幾錢、要幾耐。",
  },
};
