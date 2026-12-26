import {
  MessageCircle, Bot, Users, Bell, Database, BarChart3, Clock3, Inbox, UserX, Link2,
} from "lucide-react";
import { WHATSAPP_API_FAQS } from "@/lib/service-faqs/whatsapp-api";
import type { ServicePageData } from "./types";

/**
 * WhatsApp Business API /services/whatsapp-api/（2026-12-07 新增）
 *
 * 關鍵字（Google Ads 香港）：whatsapp business api 720、whatsapp 自動回覆 320、
 * whatsapp chatbot 110。2026-10-31 審計已列為機會頁。
 * 必守：Meta 訊息費不寫金額（2025-07 起按訊息收費，2026 年再有調整，以官方為準）；
 * 案例只用 lib/clientShowcase.ts 及 /portfolio/ 已公開的真實項目。
 */
export const WHATSAPP_API_PAGE: ServicePageData = {
  key: "whatsapp-api",
  crumb: "WhatsApp Business API",
  eyebrow: "WhatsApp API・自動回覆・Chatbot",
  h1: ["WhatsApp Business API 香港設定", "查詢唔再漏，跟進有記錄"],
  lead:
    "ADWire 是香港葵芳的營銷及 AI 系統公司，幫企業設定 WhatsApp Business API：多人共用同一個號碼、自動回覆及分流、預約提醒、與 CRM 或網店對接，並追蹤每個查詢來自哪個廣告。適合每日查詢多、Business App 已經應付唔到的團隊。",
  promises: [
    "由 Meta 商業驗證、號碼設定到共用收件箱一手包辦",
    "自動回覆按你的流程設計，重要回覆保留人手確認",
    "查詢來源可追蹤，配合 Google／Meta 廣告優化",
  ],
  whatsappMessage: "Hello ADWire，我想了解 WhatsApp Business API／自動回覆設定。",
  contactService: "企業流程自動化及 RPA",
  heroImage: {
    src: "https://assets.adwire.com.hk/services/system-messy-to-system.jpg",
    alt: "零散的查詢及訊息被整理成有系統的客戶跟進流程",
  },

  fit: {
    title: "30 秒自我檢查：你需唔需要 WhatsApp API？",
    intro: "揀一個最似你現在情況的描述，我們會直接講建議。",
    options: [
      {
        label: "幾個同事要用同一個 WhatsApp 號碼覆客",
        verdict: "fit",
        answer: "API 加共用收件箱，每個同事用自己帳戶登入，對話可以分配及轉交，唔使再傳部手機。",
      },
      {
        label: "收工之後啲查詢冇人覆",
        verdict: "fit",
        answer: "先設定非辦公時間自動回覆及按鈕分流，常見問題即時答，其餘留資料俾同事第二朝跟進。",
      },
      {
        label: "客人成日 No-show，要逐個打電話提醒",
        verdict: "fit",
        answer: "可以自動發預約提醒，附一鍵確認或改期按鈕，結果自動記錄。",
      },
      {
        label: "想知邊個廣告帶嚟查詢",
        verdict: "fit",
        answer: "Click to WhatsApp 廣告及網站按鈕加追蹤，再把成交回傳廣告平台，幫助廣告優化。",
      },
      {
        label: "每日得幾個查詢",
        verdict: "maybe",
        answer: "WhatsApp Business App 已經夠用，可以先用 App 內建的快速回覆及標籤，查詢量多咗再轉 API。",
      },
      {
        label: "想要 AI 識自己答客人問題",
        verdict: "other",
        answer: "可以喺 WhatsApp API 上面再接 AI 客服及知識庫，詳情睇 AI 應用開發。",
        href: "/services/ai/",
        hrefLabel: "看 AI 客服及知識庫",
      },
    ],
  },

  problems: {
    title: "用 WhatsApp 做生意最常撞到的四件事",
    intro: "以下是客人來找我們之前最常講的情況：",
    items: [
      { icon: Inbox, problem: "「部手機傳嚟傳去，唔知邊個覆咗邊個。」", answer: "共用收件箱，對話可以分配、轉交及加備註，主管睇到回覆進度。" },
      { icon: Clock3, problem: "「夜晚查詢第二朝先覆，客人已經去咗第二間。」", answer: "非辦公時間自動回覆及分流，常見問題即時答。" },
      { icon: UserX, problem: "「同事離職，客人對話全部跟咗佢走。」", answer: "對話及客人資料存喺公司系統，唔再綁喺個人手機。" },
      { icon: Link2, problem: "「廣告有查詢，但唔知邊個廣告有效。」", answer: "每個查詢記錄來源，配合廣告轉換追蹤。" },
    ],
  },

  how: {
    title: "WhatsApp API 點樣運作",
    intro: "示意圖會跟住步驟變化：",
    steps: [
      { title: "入口：廣告及網站按鈕", desc: "客人由廣告、網站或 QR code 開始對話，來源自動記錄。" },
      { title: "自動處理：回覆及分流", desc: "按鈕選單、常見問題自動回覆，按需要轉交對應同事。" },
      { title: "人手接手：共用收件箱", desc: "同事用自己帳戶覆客，可以分配、轉交，並自動發預約提醒。" },
      { title: "記錄及跟進：CRM 及數據", desc: "對話及客人資料寫入 CRM 或 Google Sheets，配合廣告轉換追蹤。" },
    ],
  },

  deliverables: {
    title: "我們實際幫你做什麼",
    intro: "可以只做基本設定，亦可以加自動化及系統對接。",
    items: [
      { icon: MessageCircle, title: "API 申請及設定", desc: "Meta 商業驗證、號碼、顯示名稱及訊息範本申請。" },
      { icon: Users, title: "共用收件箱", desc: "多人同時用同一號碼，分配對話、備註及權限。" },
      { icon: Bot, title: "自動回覆及 Chatbot", desc: "按鈕分流、FAQ 自動回覆，可再接 AI 客服。" },
      { icon: Bell, title: "提醒及通知", desc: "預約提醒、訂單及付款通知、續期提醒。" },
      { icon: Database, title: "CRM 及系統對接", desc: "Google Sheets、CRM、Shopify 網店、預約系統。" },
      { icon: BarChart3, title: "轉換追蹤", desc: "Click to WhatsApp 廣告及網站按鈕追蹤，成交回傳廣告平台。" },
    ],
  },

  compare: {
    title: "Business App 定 API？",
    intro: "一般性對照；兩者可以按需要轉換。",
    columns: ["", "WhatsApp Business App", "WhatsApp Business API"],
    rows: [
      { item: "使用人數", values: ["一部手機加少量連結裝置", "多人同時登入，按帳戶分權限"] },
      { item: "自動化", values: ["簡單快速回覆、離開訊息", "按鈕分流、Chatbot、預約提醒"] },
      { item: "系統對接", values: ["基本冇", "CRM、網店、預約系統"] },
      { item: "費用", values: ["App 免費", "Meta 按訊息收費＋系統費用"] },
      { item: "較適合", values: ["查詢量少的小店", "查詢多、多人覆客、要追蹤成效"] },
    ],
    footnote: "Meta 訊息費按訊息類別及客人所在地而定，並會不時調整，以 Meta 官方最新價目為準。",
  },

  pricing: {
    title: "WhatsApp API 收費點計？",
    intro: "費用分兩部分：Meta 收的訊息費，以及我們的設定及系統費用。我們會先按你的訊息量估算。",
    factors: [
      { title: "Meta 訊息費", desc: "按送達訊息、類別（營銷、通知、驗證、客服）及客人所在地計算，由 Meta 收取，以官方價目為準。" },
      { title: "基本設定", desc: "商業驗證、號碼、共用收件箱及基本自動回覆，一次性收費。" },
      { title: "自動化流程", desc: "按流程數量及複雜度報價，例如預約提醒、分流、資料收集。" },
      { title: "系統對接", desc: "CRM、網店或預約系統對接，按系統及數據量報價。" },
      { title: "AI 客服", desc: "如需 AI 自動答問題，屬 AI 系統項目，HK$50,000 起。" },
      { title: "平台月費", desc: "如使用第三方收件箱平台，月費由平台收取，報價時分開列明。" },
    ],
    note: "我們不會用 WhatsApp API 發送未經客人同意的推廣訊息；直接促銷須符合香港個人資料（私隱）條例。",
  },

  proof: {
    title: "WhatsApp API 真實項目",
    intro: "以下為已公開的客戶項目及案例。",
    items: [
      { href: "/portfolio/whatsapp-automation-edu/", title: "WhatsApp 自動化系統", industry: "教育／補習中心", stat: "95%", statLabel: "訊息打開率", scope: "自動發送提醒及跟進查詢，減少 No-show。" },
      { href: "/portfolio/#clients", title: "YOROKOBI 天之悅", industry: "美容／膚質管理", stat: "API", statLabel: "WhatsApp API 設定", scope: "WhatsApp API 設定，配合社交媒體管理及廣告投放。" },
      { href: "/portfolio/#clients", title: "雲峰信貸、千輝財務、東京財務", industry: "財務／信貸", stat: "3 間", statLabel: "WhatsApp API 設定", scope: "為信貸查詢設定 WhatsApp API，配合 Landing Page 及查詢跟進。" },
    ],
  },

  process: {
    title: "合作流程",
    intro: "Meta 驗證時間由 Meta 決定，其餘按我們的進度。",
    steps: [
      { title: "需求了解", desc: "了解查詢量、覆客人數及想自動化的流程。", duration: "1–3 天" },
      { title: "Meta 驗證及號碼", desc: "商業驗證、號碼及顯示名稱設定。", duration: "約 1 星期" },
      { title: "收件箱及自動回覆", desc: "設定共用收件箱、按鈕分流及 FAQ。", duration: "約 1 星期" },
      { title: "自動化及對接", desc: "預約提醒、CRM、網店對接（如需要）。", duration: "2–4 星期" },
      { title: "員工培訓", desc: "教同事用收件箱、轉交及備註。", duration: "1 次" },
      { title: "上線及調整", desc: "按實際對話調整自動回覆內容。", duration: "首月" },
    ],
  },

  faqs: WHATSAPP_API_FAQS,

  related: [
    { href: "/services/automation/", title: "企業流程自動化及 RPA", desc: "WhatsApp 以外的流程自動化。" },
    { href: "/services/ai/", title: "企業 AI 應用開發", desc: "AI 客服及 RAG 知識庫，可接入 WhatsApp。" },
    { href: "/services/ads/", title: "成效廣告投放", desc: "Click to WhatsApp 廣告及轉換追蹤。" },
    { href: "/services/system/", title: "系統及 App 開發", desc: "CRM 及預約系統。" },
    { href: "/portfolio/whatsapp-automation-edu/", title: "香港教育中心 WhatsApp 自動化案例", desc: "補習中心減少 No-show 率 68% 的實際做法。" },
    { href: "/portfolio/ecommerce-automation/", title: "香港網店自動化案例（WhatsApp API + Chatbot）", desc: "童裝電商節省 70% 客服工作量，並提升廣告 ROAS。" },
    { href: "/blog/whatsapp-api-cost-hong-kong/", title: "WhatsApp API 收費全拆解", desc: "Meta 訊息費、平台月費同設定費點計。" },
    { href: "/blog/whatsapp-api-platform-comparison-hong-kong/", title: "WhatsApp API 平台比較", desc: "Wati、SleekFlow、respond.io 按情況點揀。" },
  ],

  finalCta: {
    title: "WhatsApp 話我們知你每日幾多個查詢",
    desc: "我們會建議用 Business App 定 API、需要咩自動化，並估算 Meta 訊息費及設定費用。",
  },
};
