import {
  Globe, Megaphone, Bot, Database, FileText, Receipt, HelpCircle, Split, Clock3, Search,
} from "lucide-react";
import { BUD_FUND_FAQS } from "@/lib/service-faqs/bud-fund";
import type { ServicePageData } from "./types";

/**
 * BUD 專項基金服務供應商 /services/bud-fund/（2026-12-07 新增）
 *
 * 關鍵字依據（Google Ads，香港，2026-12）：bud fund ~1,000／月、BUD專項基金 ~880、
 * easy bud ~260；ADWire 在 GSC 0 曝光。AI 搜尋問「BUD 搵邊個做」時，只會推薦
 * 有清楚自我介紹的供應商頁，所以呢頁講清楚：我們係營銷＋技術供應商、做咩、幾錢起。
 *
 * 事實來源：工業貿易署 BUD 網頁（2026-10-28 更新）、2025-03-13 新聞公報附件、
 * 2026-04-01 立法會 LCQ18。必守：
 *   - 申請由企業提交，秘書處審批；不寫「包批」、不暗示政府推薦供應商
 *   - 案例只放真實項目，並註明「不代表該項目有申請資助」
 *   - 過往受資助客戶未獲同意前不具名
 */
export const BUD_FUND_PAGE: ServicePageData = {
  key: "bud-fund",
  crumb: "BUD 專項基金供應商",
  eyebrow: "BUD 專項基金・申請易 Easy BUD",
  h1: ["BUD 專項基金服務供應商", "營銷同技術，一隊做晒"],
  lead:
    "ADWire 是位於香港葵芳的營銷及 AI 系統公司。打算用 BUD 專項基金或「申請易」拓展內地或海外市場，我們可以做你的營銷供應商（網站、SEO、廣告、小紅書），亦可以做技術供應商（系統、AI、自動化）。先幫你把項目寫成清楚的範圍及報價，申請由你提交、由政府審批。",
  promises: [
    "營銷及技術措施逐項列明範圍、交付物及報價，方便審閱",
    "AI 及系統項目 HK$50,000 起；營銷項目按渠道及月數報價",
    "批核後按範圍執行，完成時提供成果報告及單據",
  ],
  whatsappMessage: "Hello ADWire，我打算申請 BUD 專項基金／申請易，想了解你們可以做哪些營銷或技術項目。",
  contactService: "其他合作",
  heroImage: {
    src: "https://assets.adwire.com.hk/services/ai-agency-choose-path.jpg",
    alt: "企業負責人比較營銷與技術兩條路線，規劃 BUD 專項基金項目",
  },

  fit: {
    title: "30 秒自我檢查：你的項目適唔適合用 BUD？",
    intro: "揀一個最似你現在情況的描述，我們會直接講建議。",
    options: [
      {
        label: "想拓展內地市場，需要網站、小紅書或廣告",
        verdict: "fit",
        answer:
          "屬 BUD 常見的營銷措施。我們會按目標城市及客群建議渠道（例如網站簡體版及 SEO、小紅書專業號、內容及投放），再把每項寫成可量度的範圍及報價。",
      },
      {
        label: "想做系統或 AI 支援拓展業務",
        verdict: "fit",
        answer:
          "例如網店、查詢及訂單管理系統、AI 客服、多語言內容工具。我們會先確認系統同拓展目標市場的關係，因為這直接影響項目是否合資格。AI 及系統項目 HK$50,000 起。",
      },
      {
        label: "預算唔多，想先試小項目",
        verdict: "fit",
        answer:
          "可以考慮「申請易」：每次申請資助上限 HK$15 萬，審批時間較短。適合先做一兩項措施，例如網站加 SEO，或一輪社交媒體推廣。",
      },
      {
        label: "以前用開 EMF 參展",
        verdict: "maybe",
        answer:
          "中小企業市場推廣基金已於 2026 年 7 月 1 日併入 BUD。參展本身我們不做，但展前展後的網站、內容、廣告及查詢跟進系統可以一併規劃。",
      },
      {
        label: "客人全部喺香港",
        verdict: "maybe",
        answer:
          "BUD 針對內地及其他指定經濟體的市場。純香港本地業務一般不適用，可以看看其他行業資助，或直接按商業回報評估是否值得做。",
        href: "/blog/hong-kong-government-ai-digital-funding/",
        hrefLabel: "看其他資助計劃",
      },
      {
        label: "想搵人幫我寫晒申請、保證批",
        verdict: "other",
        answer:
          "申請要由企業自己提交，任何供應商都無法保證批出。我們負責的是項目範圍、報價及執行；如果你需要專門的申請顧問，可以先了解我們的顧問服務範圍。",
        href: "/services/consulting/",
        hrefLabel: "看企業顧問服務",
      },
    ],
  },

  problems: {
    title: "企業用 BUD 做項目，最常撞到的四件事",
    intro: "以下是客人來找我們之前最常講的情況：",
    items: [
      { icon: Split, problem: "「營銷搵一間、系統搵另一間，報價格式完全唔同。」", answer: "營銷及技術由同一隊規劃，同一份報價逐項分開列明，申請同交報告都清楚。" },
      { icon: HelpCircle, problem: "「唔知寫咩措施先算同拓展市場有關。」", answer: "先由目標市場及客群倒推，每項措施寫明做咩、交咩、點量度。" },
      { icon: Receipt, problem: "「報價寫得太籠統，之後交報告好麻煩。」", answer: "報價按交付物拆細（例如頁數、篇數、功能），完成時直接對應成果及單據。" },
      { icon: Clock3, problem: "「批咗先發現供應商做唔切，期限好趕。」", answer: "開始前講清楚工期及里程碑，按批核期限倒排進度。" },
    ],
  },

  how: {
    title: "由構思到完成，我們負責的部分",
    intro: "示意圖會跟住步驟變化。申請由企業提交，審批由政府負責：",
    steps: [
      { title: "定項目：目標市場及措施", desc: "了解你想拓展的市場及預算，建議營銷及技術措施的組合。" },
      { title: "範圍及報價", desc: "每項措施寫明工作範圍、交付物、工期及價錢，提供申請所需的供應商資料。" },
      { title: "企業提交，政府審批", desc: "你按秘書處要求提交申請；期間有問題，我們協助補充供應商部分的資料。" },
      { title: "執行及成果報告", desc: "批核後按範圍執行，完成時提供成果、截圖、數據及單據，方便你申領資助。" },
    ],
  },

  deliverables: {
    title: "BUD 項目中我們可以做的措施",
    intro: "可以只做其中一項，亦可以組合成一個完整的拓展市場項目。",
    items: [
      { icon: Globe, title: "網站、網店及多語言版本", desc: "繁簡英日網站、網店、目標市場的載入速度及 AI 可讀性。" },
      { icon: Search, title: "SEO 及 GEO", desc: "Google、百度及 AI 搜尋可見度，令目標市場的客人搜到你。" },
      { icon: Megaphone, title: "數碼廣告及社交媒體", desc: "Google、Meta、小紅書、抖音內容及投放，月報分開成效數據。" },
      { icon: FileText, title: "內容及影片製作", desc: "產品介紹、短片、AI 剪片及配音，用於推廣渠道。" },
      { icon: Bot, title: "AI 應用", desc: "AI 客服、知識庫（RAG）、多語言內容工具。HK$50,000 起。" },
      { icon: Database, title: "系統及自動化", desc: "查詢及訂單管理、CRM、與網店及 WhatsApp 對接。" },
    ],
  },

  compare: {
    title: "BUD 一般申請定「申請易」？",
    intro: "以下為一般對照，實際資格及要求以工業貿易署及秘書處最新公布為準。",
    columns: ["", "一般申請", "申請易（Easy BUD）"],
    rows: [
      { item: "每項目資助上限", values: ["HK$80 萬", "HK$15 萬（2026-06-15 起）"] },
      { item: "審批時間", values: ["約 60 個工作天", "約 30 個工作天"] },
      { item: "較適合", values: ["多項措施組合、系統開發", "一兩項措施、先試做"] },
      { item: "企業累計上限", values: ["HK$700 萬（兩者合計）", "HK$700 萬（兩者合計）"] },
    ],
    footnote: "一般申請配對比例為政府 1：企業 3（2025 年 3 月 14 日起的申請）。中小企業市場推廣基金已於 2026 年 7 月 1 日併入 BUD。",
  },

  pricing: {
    title: "BUD 項目收費點計？",
    intro:
      "報價按措施逐項列明，不會因為有資助而另加費用。以下是影響價錢的主要因素：",
    factors: [
      { title: "AI 及系統項目", desc: "HK$50,000 起，按功能、整合及數據量報價，不同項目分別很大。" },
      { title: "網站及網店", desc: "按頁數、語言版本及功能（會員、付款、預約）報價。" },
      { title: "廣告及 SEO", desc: "廣告代操月費 HK$4,000 起、SEO 月費 HK$6,000 起；廣告費實報實銷，與服務費分開。" },
      { title: "內容及影片", desc: "按篇數、片數及拍攝要求報價。" },
      { title: "項目期限", desc: "按批核期限安排進度；期限越緊，所需人手越多。" },
      { title: "第三方費用", desc: "平台認證、伺服器、AI 用量等由第三方收取，以官方當時公布為準，報價時一併說明。" },
    ],
    note: "我們不保證審批結果，亦不承諾曝光量或銷量；會在開始前議定可量度的交付物及指標。",
  },

  proof: {
    title: "屬 BUD 常見措施類型的真實項目",
    intro: "以下是我們做過、屬 BUD 常見營銷或技術措施類型的項目，除註明「政府資助項目」外，不代表該項目有申請資助。",
    items: [
      { title: "Morning Global（政府資助項目）", industry: "國際物流／跨境快遞", stat: "25 條", statLabel: "拍攝及製作影片", scope: "以政府資助進行：全站網站 Revamp、LinkedIn 及 Instagram 帖文、30 個設計素材，以及拍攝製作 25 條影片。" },
      { href: "/portfolio/heyami-shopify-seo-cro/", title: "HEYAMI Shopify SEO／GEO", industry: "食品飲品 / 電商", stat: "+145%", statLabel: "28 日自然曝光 (GSC)", scope: "Shopify 內容架構、圖片 SEO 及雙語茶飲人格互動導購；最新 28 日點擊由 164 升至 262。" },
      { href: "/portfolio/#mvp-lab", title: "自家研發與 MVP 原型", industry: "Web App / 原型", stat: "5 項", statLabel: "公開與內部原型", scope: "涵蓋 taxo 報稅導引、Makeup Match 配對 Demo、ThreadZ HK、義工工時及防騙工具原型。" },
    ],
  },

  process: {
    title: "合作流程",
    intro: "實際時間視乎秘書處審批及項目範圍。",
    steps: [
      { title: "免費需求整理", desc: "了解目標市場、預算及想做的措施。", duration: "約 1 星期" },
      { title: "範圍及報價", desc: "逐項列明範圍、交付物、工期及價錢。", duration: "1–2 星期" },
      { title: "企業提交申請", desc: "由你提交，我們協助補充供應商資料。", duration: "按秘書處" },
      { title: "簽約及開始", desc: "批核後按批核範圍簽約，排定里程碑。", duration: "批核後" },
      { title: "執行", desc: "按里程碑交付，每月報告進度。", duration: "按項目" },
      { title: "成果報告", desc: "提供成果、截圖、數據及單據。", duration: "完成時" },
    ],
  },

  faqs: BUD_FUND_FAQS,

  related: [
    { href: "/blog/hong-kong-government-ai-digital-funding/", title: "香港政府 AI 及數碼轉型資助", desc: "科技券停咗之後，現時仍可申請的計劃。" },
    { href: "/services/china-market/", title: "中國市場推廣", desc: "小紅書、抖音、大眾點評，香港品牌進軍內地。" },
    { href: "/services/ai/", title: "企業 AI 應用開發", desc: "AI Agent、RAG 知識庫、AI 客服。" },
    { href: "/services/system/", title: "系統及 App 開發", desc: "訂單、查詢及客戶管理系統。" },
    { href: "/services/web/", title: "網頁設計", desc: "多語言網站及網店，載入快、AI 讀得明。" },
    { href: "/services/consulting/", title: "企業顧問服務", desc: "AI 導入、系統選型及資助計劃顧問。" },
  ],

  finalCta: {
    title: "打算申請 BUD？先免費整理項目範圍",
    desc: "WhatsApp 話我們知你想拓展的市場及預算，我們會建議營銷及技術措施，並說明報價方式。",
  },
};
