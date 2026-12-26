import {
  ShoppingCart, CreditCard, Smartphone, Truck, Search, BarChart3, KeyRound, Layers, Gauge, ShieldCheck,
} from "lucide-react";
import { ECOMMERCE_FAQS } from "@/lib/service-faqs/ecommerce";
import type { ServicePageData } from "./types";

export const ECOMMERCE_PAGE: ServicePageData = {
  key: "ecommerce",
  crumb: "網店及電商網站開發",
  eyebrow: "Shopify 網店・自建電商網站・香港收款及物流對接",
  h1: ["香港網店設計及電商開發", "流暢手機落單，將流量變真訂單"],
  lead:
    "開網店唔止係擺貨上架。由商品頁結構、手機 3 步極速結帳、FPS／PayMe／信用卡收款到順豐物流及 GA4 轉換追蹤，我們為香港品牌度身建立高轉換網店，配合 Shopify 或自建電商架構，減少平台抽成與改版掣肘。電商網站 HK$30,000 起。",
  promises: [
    "公開起步價：電商網店 HK$30,000 起，報價按功能逐項列明",
    "支援 Shopify／WooCommerce／客製電商，接 FPS、PayMe、信用卡及物流",
    "內置商品頁 SEO、結構化資料及 GA4／Meta Pixel 電商轉換追蹤",
  ],
  whatsappMessage: "Hello ADWire，我想查詢網店設計及電商網站開發報價。",
  contactService: "網頁設計及優化",
  heroImage: {
    src: "https://assets.adwire.com.hk/clients/heyami-website.jpg",
    alt: "香港電商網店及 Shopify 品牌購物頁面設計實例",
  },

  fit: {
    title: "30 秒自我檢查：你需要邊種網店方案？",
    intro: "揀一個最似你現況的描述，我們直接講最合適的平台取捨與起步預算。",
    options: [
      {
        label: "準備開第一間品牌網店，想盡快上線收款",
        verdict: "fit",
        answer:
          "建議採用 Shopify 品牌網店（HK$30,000 起）：開發速度快、結帳穩定、手機體驗成熟，可直接接駁香港常用收款及物流，方便即時配合 Meta／Google 廣告賣貨。",
      },
      {
        label: "用緊 SHOPLINE 或舊平台，年費／抽成越加越貴想搬站",
        verdict: "fit",
        answer:
          "可以搬去 Shopify 或自建電商網站。我們會逐條處理商品、會員及舊網址 301 轉址，保住原有的 Google 自然排名，唔會一搬站就流失流量。",
      },
      {
        label: "商品過千款、要接門市 POS、ERP 或複雜批發價",
        verdict: "fit",
        answer:
          "建議客製化電商網站或 Shopify Plus＋API 整合方案，同步門市庫存、會員積分及批發分級價目，報價會按整合清單逐項拆開。",
      },
      {
        label: "想先做企業形象官網介紹服務，暫時未使線上收款",
        verdict: "other",
        answer:
          "如果你現階段以展示服務與收集查詢為主，形象網站（HK$8,000 起）成本更低、上線更快。",
        href: "/services/web/",
        hrefLabel: "看香港網頁設計服務",
      },
      {
        label: "已經有網店，主要想透過廣告同 SEO 增加訂單",
        verdict: "other",
        answer:
          "我們可以先檢查你現有網店的轉換追蹤及結帳漏水點，再配合 Google／Meta 成效廣告放大營業額。",
        href: "/services/ads/",
        hrefLabel: "看成效廣告投放",
      },
    ],
  },

  problems: {
    title: "網店有訪客但冇訂單？通常卡喺呢 4 個位",
    intro: "香港超過七成網店流量來自手機，大部分棄單問題都出喺以下四點：",
    items: [
      { icon: Smartphone, problem: "「手機落單要填好多格，客人去到結帳就走。」", answer: "重整商品頁及手機結帳流程，支援 Apple Pay／Google Pay／FPS 快速付款，減少輸入步驟。" },
      { icon: CreditCard, problem: "「收款方式唔齊，或者平台抽成越扣越肉痛。」", answer: "按營業額比較 Shopify、Stripe、FPS、PayMe 及自建方案的總持有成本，揀最划算組合。" },
      { icon: Search, problem: "「上咗幾百件貨，Google 一個商品都搵唔到。」", answer: "為每個分類頁及商品頁配置 SEO 標題、乾淨網址及 Product Schema，吸引免費自然買家。" },
      { icon: BarChart3, problem: "「落咗廣告但唔知邊件貨賺錢、邊度棄單。」", answer: "完整設定 GA4 Enhanced Ecommerce、Meta Pixel 及 Conversion API，由瀏覽商品到成交全鏈追蹤。" },
    ],
  },

  how: {
    title: "高轉換網店點樣幫你將流量變訂單",
    intro: "由訪客入站到完成收款與回購，每一步都以手機購物習慣設計：",
    steps: [
      { title: "商品頁清晰賣點", desc: "首屏睇清產品圖、價錢、優惠及出貨資訊，即時建立購買信心。" },
      { title: "極速手機購物車", desc: "一按加入購物車、自動計免運門檻與加購推薦，拉高客單價。" },
      { title: "本地收款及物流", desc: "對接 FPS、PayMe、信用卡及順豐／本地速遞，自動發出訂單通知。" },
      { title: "追蹤與再營銷", desc: "記錄加入購物車及棄單事件，配合廣告再營銷與會員回購。" },
    ],
  },

  deliverables: {
    title: "網店開發項目標準交付內容",
    intro: "所有核心電商功能與追蹤一次配齊，唔會上線後先逐項收費。",
    items: [
      { icon: Layers, title: "分類及商品架構規劃", desc: "按搜尋習慣與選購邏輯整理分類、篩選條件及商品頁版面。" },
      { icon: ShoppingCart, title: "高轉換購物車與結帳", desc: "手機優先設計、免運提示、優惠碼、套裝組合及會員積分。" },
      { icon: CreditCard, title: "香港主流金流對接", desc: "按商戶審批接駁 Stripe、Visa／Master、Apple Pay、FPS、PayMe 等。" },
      { icon: Truck, title: "物流及庫存管理", desc: "設定順豐、自取點、本地運費規則及訂單電郵／WhatsApp 通知。" },
      { icon: Gauge, title: "商品 SEO 及速度優化", desc: "圖片 WebP 壓縮、Product Schema 結構化資料、搬站 301 轉址。" },
      { icon: KeyRound, title: "追蹤、交接及培訓", desc: "GA4／Pixel／CAPI 轉換事件設定，連完整上架及訂單管理培訓。" },
    ],
  },

  compare: {
    title: "Shopify、SHOPLINE 定自建網店好？",
    intro: "三個方案各有優缺點，我們會按你的 SKU 數量、營業額及擴充計劃如實建議。",
    columns: ["", "Shopify 品牌網店", "客製化自建電商"],
    rows: [
      { item: "上線速度", values: ["快（一般 3–6 星期）", "中（一般 6–12 星期）"] },
      { item: "設計及功能彈性", values: ["高（支援客製主題及龐大 App 生態）", "極高（完全度身開發，無平台框架限制）"] },
      { item: "月費與交易抽成", values: ["固定月費＋第三方收款手續費", "無平台抽成，只需自付雲端主機及金流費"] },
      { item: "適合對象", values: ["DTC 品牌、跨境電商、想快速驗證賣貨", "高營業額、複雜批發／會員／ERP 深度整合"] },
    ],
    footnote: "想計清楚 3 年總成本，可以先看我們整理的 SHOPLINE／Shopify 收費對比指南。",
  },

  pricing: {
    title: "香港網店設計及電商網站收費",
    intro: "所有電商報價都會按商品數量、收款整合及客製功能逐項列明，無隱藏加費。",
    marketRates: {
      title: "香港網店及電商開發收費行情（2026 年 12 月）",
      intro: "開網店嘅價錢差距取決於用現成平台定制，定係全客製化系統整合。下表列出香港市場參考價與 ADWire 起步價供你預算對照。",
      marketLabel: "香港市場參考價",
      adwireLabel: "ADWire 起步價",
      rows: [
        {
          item: "Shopify／電商品牌網店",
          note: "3–6 週",
          market: "HK$15,000–50,000",
          adwire: "HK$30,000 起（含金流、物流、SEO 及轉換追蹤）",
        },
        {
          item: "客製化電商／POS・ERP 整合網店",
          note: "6–12 週",
          market: "HK$50,000–250,000 以上",
          adwire: "另議（按整合模組及 SKU 規模報價）",
        },
        {
          item: "企業形象官網（非交易型）",
          note: "3–6 週",
          market: "HK$8,000–40,000",
          adwire: "HK$8,000 起（見網頁設計頁）",
        },
      ],
      disclaimer: "市場數字綜合香港多間網站及電商開發公司公開資料整理，實際報價視商品數量、語言版本、收款及系統整合範圍而定。",
      source: "綜合香港網頁及電商開發公司公開報價",
      updated: "2026 年 12 月",
    },
    tiers: [
      {
        name: "品牌電商網店",
        price: "HK$30,000",
        unit: " 起",
        summary: "適合準備正式開網店或舊站升級的品牌",
        includes: [
          "度身設計首頁、分類頁及高轉換商品頁",
          "Shopify 或自建電商購物車與手機極速結帳",
          "FPS、PayMe、信用卡收款及香港物流設定",
          "商品頁 SEO 結構、Product Schema 及速度優化",
          "GA4 電商追蹤、Meta Pixel 及後台上架培訓",
        ],
        bestFor: "零售品牌、DTC 電商、由 IG Shop 升級正式網店",
        highlight: true,
      },
      {
        name: "進階整合電商",
        price: "按需求報價",
        summary: "適合多門市、高 SKU 或需接 ERP／POS 企業",
        includes: [
          "包含品牌電商網店全部項目",
          "門市 POS／庫存／會員積分雙向同步",
          "多幣別、多語系或 B2B 批發分級價目",
          "舊平台（SHOPLINE／WooCommerce）全站資料及 301 遷移",
          "專屬 UAT 驗收測試及上線後技術支援",
        ],
        bestFor: "連鎖零售、跨境電商、批發及大型品牌搬站",
      },
    ],
    factors: [
      { title: "商品數量及規格", desc: "SKU 數量、多款式選項及批次匯入複雜度。" },
      { title: "金流及物流整合", desc: "對接支付商數量、順豐 API 或自訂運費邏輯。" },
      { title: "會員及促銷規則", desc: "積分、儲值、套裝加購、VIP 分級折扣等。" },
      { title: "系統對接與搬站", desc: "接駁 POS、ERP、會計軟件或舊網店 301 遷移。" },
    ],
    note: "報價單清楚列出包含與不包含項目，網域、Shopify 月費及支付商手續費由你直接持有帳戶並透明列明。",
  },

  proof: {
    title: "我們做過的網店及網站項目",
    intro: "以下是已公開的真實品牌網店與升級項目。",
    items: [
      { href: "/portfolio/heyami-shopify-seo-cro/", title: "HEYAMI Shopify SEO／GEO", industry: "食品飲品 / 電商", stat: "+145%", statLabel: "28 日自然曝光 (GSC)", scope: "Shopify 內容架構、圖片 SEO 及雙語茶飲人格互動導購；最新 28 日點擊由 164 升至 262。" },
      { href: "/portfolio/#clients", image: "https://assets.adwire.com.hk/clients/heyami-website.jpg", title: "HEYAMI", industry: "即飲乳清蛋白茶", scope: "Shopify 網店建立及網站設計，配合 SEO、GEO、FB／IG 廣告、KOL 及產品拍攝。" },
      { href: "/portfolio/#clients", image: "/clients/peko-beauty-hong-kong.webp", title: "PEKO Beauty", industry: "美容／醫美服務", scope: "WordPress 升級至全新極速 Astro 網站，配合 SEO、GEO 及 Google／Meta 成效廣告。" },
      { href: "/portfolio/#clients", image: "/clients/allaboutbeaut-new-website-2026-12.webp", title: "AllAboutBeaut", industry: "美容／美妝", scope: "由 Wix 升級至全新 Astro 架構網站，配合 SEO、GEO、Google 及 Meta 廣告優化。" },
    ],
  },

  process: {
    title: "由開網店構思到正式收款上線",
    intro: "標準品牌網店一般 3–6 星期上線；涉系統整合項目按規格分階段交付。",
    steps: [
      { title: "免費需求評估", desc: "了解商品類別、預期 SKU、目標市場及收款物流需求。", duration: "約 30 分鐘" },
      { title: "平台選型與報價", desc: "比較 Shopify 與自建方案，列出清晰功能清單及時間表。", duration: "約 1 星期" },
      { title: "UI 設計與結帳流程", desc: "設計手機優先首頁、商品頁及購物車體驗。", duration: "1–2 星期" },
      { title: "開發、金流及上架", desc: "完成網店搭建、收款物流對接、商品匯入及 SEO 設定。", duration: "2–4 星期" },
      { title: "下單實測與上線", desc: "真卡測試收款、追蹤事件、301 轉址及後台培訓。", duration: "約 1 星期" },
      { title: "推廣與持續優化", desc: "上線後可直接配合 Google／Meta 廣告與 SEO 放大訂單。", duration: "按需要" },
    ],
  },

  faqs: ECOMMERCE_FAQS,

  guarantees: [
    { title: "多元香港收款與物流全對接", desc: "支援 FPS、PayMe、AlipayHK、WeChat Pay、信用卡／Stripe 及順豐速運與實體 POS 同步" },
    { title: "帳戶及原始碼 100% 歸客戶", desc: "Shopify 或自建網店帳戶、商品與會員數據完全屬於你的公司，無綁死條款" },
    { title: "舊網店零痛搬遷與 301 保護", desc: "保留原有商品頁 SEO 排名、遷移會員及訂單紀錄，分階段驗收上線" },
    { title: "支援 BUD「電商易」與彈性組合", desc: "分項報價單清晰合規，可按需要客製化配搭網店廣告、SEO 或社媒管理" },
  ],

  visualSection: {
    eyebrow: "Hong Kong O2O E-commerce",
    title: "專為香港商戶設計：線上收款、實體 POS 與轉換追蹤一次到位",
    desc: "很多香港網店表面上線了，卻卡在金流手續費高、App 裝太多拖慢速度、門市與網店庫存對不上。我們以本地開發及多年電商推廣實戰，幫初創品牌、中小企以至上市公司建立可持續擴展的網店基建。",
    src: "/services/svc-ecommerce-hk.webp",
    alt: "香港品牌網店及電子商務收款與出貨管理場景",
    bullets: [
      "支援香港主流電子支付（FPS、PayMe、AlipayHK、WeChat Pay、Apple Pay、Visa／Mastercard）與多幣種結帳",
      "可對接實體店 POS、ERP 庫存同步及順豐電子運單，減少人手對帳出錯",
      "內置 GA4 電商漏斗、Google Ads 及 Meta Conversions API，清楚量度每個廣告帶來的實際訂單",
      "清楚計算 3 年總擁有成本（月費＋交易抽佣 vs 自建），幫你揀最划算的平台路線",
    ],
  },

  customBundle: {
    title: "網店＋推廣彈性客製化組合套餐",
    intro: "開完網店最怕「有舖冇人流」。我們可按你的推廣預算，將網店開發與月費增長服務靈活組合（月費服務最短合約期僅 3 個月，毋須綁長約）：",
    combos: [
      { name: "網店開發 ＋ Google／Meta 成效廣告組合", scope: "Shopify 或自建網店開發 ＋ 完整電商追蹤 ＋ 廣告代操與棄單再營銷（最短 3 個月）。", benefit: "上線首月即有精準流量測試爆款商品，數據直接回饋優化商品頁。" },
      { name: "網店開發 ＋ SEO／GEO 商品曝光組合", scope: "高速度電商架構 ＋ 商品分類頁 SEO、比較文章與 AI 搜尋結構化資料。", benefit: "逐步建立免費自然訂單，減低長期對付費廣告的依賴。" },
      { name: "網店升級 ＋ 社交媒體／KOL 內容組合", scope: "網店轉換優化 ＋ IG／FB 內容管理及推廣素材規劃，按季節大促彈性調動資源。", benefit: "適合重視品牌形象與回購率的零售、美容、食品及生活品牌。" },
    ],
  },

  leadMagnet: {
    eyebrow: "E-commerce Planning",
    title: "未決定用 Shopify、SHOPLINE 定自建網店？",
    desc: "填表話我哋知你的大約產品數（SKU）、是否需要接門市 POS 或申請 BUD「電商易」，我們會準備清晰分項報價單及 3 年成本對比，再約會議逐項傾。",
    primaryHref: "#contact",
    primaryLabel: "填表索取網店報價及成本分析",
    secondaryHref: "/services/bud-fund/",
    secondaryLabel: "了解 BUD 基金資助配合",
  },

  related: [
    { href: "/services/web/", title: "香港網頁設計公司", desc: "企業官網及功能型網站設計，形象網站 HK$8,000 起。" },
    { href: "/services/ads/", title: "Google 及 Meta 廣告代操", desc: "網店上線後即配成效廣告與棄單再營銷，快速帶來訂單。" },
    { href: "/services/pos-system/", title: "POS 門市收銀與網店同步", desc: "打通實體門市與網店庫存、會員積分及訂單紀錄。" },
    { href: "/blog/shopline-shopify-fee-creep-when-to-self-host/", title: "SHOPLINE／Shopify 加價點算？", desc: "何時該留平台、何時該轉自建網店，附成本計算框架。" },
    { href: "/blog/migrate-online-store-seo-301/", title: "網店搬平台點保住 Google 排名", desc: "舊商品網址 301 轉址清單及上線後檢查步驟。" },
  ],

  finalCta: {
    title: "準備開網店或升級現有電商網站？",
    desc: "WhatsApp 話我哋知你賣乜產品、大約幾多款貨，我們會直接建議最啱你嘅平台、大約價錢同上線時間。",
  },
};
