import {
  Copy, FileText, Receipt, RefreshCcw, ClipboardList, Workflow, Plug, Bell, ShieldCheck,
  BookOpen,
} from "lucide-react";
import { AUTOMATION_FAQS } from "@/lib/service-faqs/automation";
import type { ServicePageData } from "./types";

/**
 * 企業流程自動化及 RPA（2026-12-08 由舊手寫頁轉為統一模板）
 * 舊頁內容保留：流程例子、常見重複工序、解決方案類型、RPA 適用／不適用、平台、SOP 服務、
 * 例外處理、收費模式。RPA vs AI Agent 比較及平台說明移入 SERVICE_DEEP_DIVE（摺疊）。
 */
export const AUTOMATION_PAGE: ServicePageData = {
  key: "automation",
  crumb: "企業流程自動化及 RPA",
  eyebrow: "流程自動化・RPA・n8n／Zapier／Make・SOP 優化",
  h1: ["企業流程自動化及 RPA", "減少重複工序，連接現有系統"],
  lead:
    "Email、Excel、報價、訂單及客戶跟進這些重複工序，我們用規則式自動化、RPA 及 AI 協助流程處理，並接通你現有的 CRM、ERP、會計及 WhatsApp。每條流程都有重試、錯誤通知及日誌，出錯不會等客人先發現。",
  promises: [
    "先畫流程圖，揀最值得自動化的一兩步開始",
    "失敗重試、錯誤通知、人工交接及日誌一併設計",
    "按現有環境揀平台：n8n、Zapier、Make、Power Automate、UiPath 或直接 API",
  ],
  whatsappMessage: "Hello ADWire，我想了解企業流程自動化。",
  contactService: "企業流程自動化及 RPA",
  heroImage: {
    src: "/services/automation/automation-process-mapping-workshop.webp",
    alt: "團隊在白板上畫出工作流程，找出最值得自動化的步驟",
  },

  fit: {
    title: "30 秒自我檢查：你的流程適合自動化嗎？",
    intro: "揀一個最似你現在情況的描述，我們會直接講會點做。",
    options: [
      {
        label: "同一批資料要喺 Email、Excel 同系統之間重複輸入",
        verdict: "fit",
        answer: "這是最容易見效的自動化。資料只輸入一次，其餘由流程寫入 CRM、Sheets 或會計系統，並記錄每一步。",
      },
      {
        label: "查詢分散喺 WhatsApp、電郵及表格，經常漏跟進",
        verdict: "fit",
        answer: "查詢進入後自動建檔、分流及通知負責同事，按設定時間提醒跟進，例如報價後 24 小時。",
        href: "/services/whatsapp-api/",
        hrefLabel: "看 WhatsApp Business API",
      },
      {
        label: "要由大量 PDF、單據或 Email 抽資料",
        verdict: "fit",
        answer: "用 AI 協助擷取欄位，再加人工覆核環節；格式固定的單據可以直接用規則處理，成本更低。",
      },
      {
        label: "流程未寫清楚，每個同事做法都唔同",
        verdict: "maybe",
        answer: "先做 SOP 優化：把一兩條流程整理成 SOP，標記可交給 AI 或自動化的步驟，再決定是否開發。每份 HK$1,500 起。",
        href: "/blog/what-is-sop-ai-automation-guide/",
        hrefLabel: "看 SOP 及 AI 自動化指南",
      },
      {
        label: "要做一套新系統管理客戶及訂單",
        verdict: "other",
        answer: "如果現有工具已經不夠用，問題不在自動化，而是需要一套系統。",
        href: "/services/system/",
        hrefLabel: "看系統及 App 開發",
      },
    ],
  },

  problems: {
    title: "日常營運中最常見的重複工序",
    intro: "以下工序每日都在發生，而且最容易出錯：",
    items: [
      { icon: Copy, problem: "「同一批資料要喺 Email、Excel 同系統之間抄幾次。」", answer: "資料只輸入一次，流程自動寫入其他系統，出錯有日誌可追查。" },
      { icon: FileText, problem: "「每次報價都要重新整理項目、單價同條款。」", answer: "報價範本自動帶入客戶及項目資料，版本一致，發出後自動提醒跟進。" },
      { icon: Receipt, problem: "「訂單同 Invoice 人手輸入，月結要對好耐數。」", answer: "訂單、發票自動同步到會計系統，月結報表自動生成。" },
      { icon: RefreshCcw, problem: "「網店、CRM 同會計各有一份資料，數唔對。」", answer: "系統之間用 API 同步，狀態一致；同步失敗會通知負責同事。" },
    ],
  },

  how: {
    title: "自動化點運作：以 Facebook Lead Form 為例",
    intro: "一個簡單的例子：客人填寫 FB／IG Lead Form 之後發生的事。",
    steps: [
      { title: "取得名單：客人填寫 Lead Form", desc: "表格、WhatsApp、電郵查詢都可以作為觸發點。" },
      { title: "自動入庫：寫入 CRM，只輸入一次", desc: "資料自動建立紀錄，重複資料會合併或標示。" },
      { title: "即時聯絡：WhatsApp 發送歡迎訊息", desc: "非辦公時間都可以先接收及分類。" },
      { title: "同事接手：個案有紀錄可追", desc: "按規則分派，未跟進自動提醒。" },
    ],
  },

  deliverables: {
    title: "實際交付什麼",
    intro: "報價會逐項列明以下內容；平台訂閱費由你直接付給供應商。",
    items: [
      { icon: ClipboardList, title: "流程圖及自動化範圍", desc: "Discovery 後畫出現有流程，標示哪幾步自動化、哪幾步保留人手。" },
      { icon: Workflow, title: "規則式及 AI 協助流程", desc: "條件明確的步驟用規則處理；需要理解內容的步驟用 AI，並加人工覆核。" },
      { icon: Plug, title: "系統整合", desc: "連接 CRM、ERP、會計、預約、網店、Google Sheets 及 WhatsApp Business API。" },
      { icon: Bell, title: "通知及報告", desc: "按日／週／月自動產生摘要，顯示處理量、待跟進個案及異常紀錄。" },
      { icon: ShieldCheck, title: "例外處理", desc: "失敗重試、錯誤通知、最小權限、人工交接、監控日誌及變更管理。" },
      { icon: BookOpen, title: "SOP 及 AI Skill（可選）", desc: "把流程整理成 SOP，再轉成同事即用的 AI Skill，每份 HK$1,500 起。" },
    ],
  },

  compare: {
    title: "規則式自動化、RPA 定 AI 協助？",
    intro: "按流程的確定程度選擇，不同類型可以混合使用。",
    columns: ["", "規則式自動化", "RPA 機械人", "AI 協助流程"],
    rows: [
      { item: "適合情況", values: ["條件明確，例如表格 → 建檔 → 通知", "要操作沒有 API 的舊系統或桌面軟件", "要理解內容，例如抽取文件欄位、分類查詢"] },
      { item: "資料類型", values: ["結構化", "結構化、固定介面", "結構化及非結構化"] },
      { item: "遇到變化", values: ["按規則處理，例外轉人手", "介面一改就要更新腳本", "可在容許範圍內調整，需要覆核"] },
      { item: "成本模式", values: ["平台月費或自架", "授權費固定", "按用量計（模型推論費）"] },
    ],
    footnote: "目標系統本身已有完善 API 的話，直接整合通常比 RPA 更穩定。",
  },

  pricing: {
    title: "自動化收費點計？",
    intro:
      "自動化項目按流程數量及整合複雜度報價，沒有一個適用於所有企業的固定價格。先做 Discovery 釐清流程及系統限制，再提供範圍、報價及時間表。SOP 優化及 AI Skill 每份 HK$1,500 起（一份 SOP 文件或一條 workflow 計一份）。",
    factors: [
      { title: "流程數量", desc: "一條流程，還是一整個部門的多條流程。" },
      { title: "要接的系統", desc: "連接幾多個系統，以及對方有沒有 API 及權限。" },
      { title: "AI 步驟", desc: "是否需要 AI 擷取或分類，及人工覆核的設計。" },
      { title: "例外情況", desc: "例外越多，規則、測試及人工交接的設計越複雜。" },
      { title: "平台選擇", desc: "雲端平台按月付費；n8n 可自行架設，資料留在自己伺服器。" },
      { title: "維護方式", desc: "一次性開發，或加按月維護處理平台更新及調整。" },
    ],
    note:
      "平台訂閱費（Zapier、Make、Power Automate、UiPath、WhatsApp 訊息費、AI API）由你直接支付給該平台，報價只包含 ADWire 的開發及服務費用。",
  },

  proof: {
    title: "真實自動化項目",
    intro: "以下是已公開的項目，可以點入看做法和結果。",
    items: [
      { href: "/portfolio/heyami-shopify-seo-cro/", title: "HEYAMI Shopify SEO／GEO", industry: "食品飲品 / 電商", stat: "+145%", statLabel: "28 日自然曝光 (GSC)", scope: "Shopify 內容架構、圖片 SEO 及雙語茶飲人格互動導購；最新 28 日點擊由 164 升至 262。" },
      { href: "/portfolio/yorokobi-social-whatsapp/", title: "YOROKOBI SEO 與 WhatsApp API", industry: "美容中心 / 觀塘", stat: "+108%", statLabel: "28 日自然點擊 (GSC)", scope: "美容網站 SEO、社交內容管理及 WhatsApp API 查詢入口設定。" },
      { href: "/portfolio/#mvp-lab", title: "自家研發與 MVP 原型", industry: "Web App / 原型", stat: "5 項", statLabel: "公開與內部原型", scope: "涵蓋 taxo 報稅導引、Makeup Match 配對 Demo、ThreadZ HK、義工工時及防騙工具原型。" },
    ],
  },

  process: {
    title: "合作流程",
    intro: "先做一條流程驗證，再逐步擴大。",
    steps: [
      { title: "Discovery", desc: "了解現有流程、系統、權限及人手安排，確立可自動化的範圍。", duration: "1–2 星期" },
      { title: "方案及報價", desc: "流程圖、交付清單、時間表及報價方式（一次性開發及／或按月維護）。", duration: "約 1 星期" },
      { title: "第一條流程", desc: "揀最痛的一條流程開發，提供測試環境。", duration: "2–4 星期" },
      { title: "驗收及上線", desc: "按清單驗收，安排交接及文件。", duration: "約 1 星期" },
      { title: "持續調整", desc: "上線後按實際情況調整規則，再擴展其他流程。", duration: "持續" },
    ],
  },

  faqs: AUTOMATION_FAQS,

  related: [
    { href: "/services/whatsapp-api/", title: "WhatsApp Business API", desc: "自動回覆、共用收件箱及 CRM 對接。" },
    { href: "/services/ai/", title: "企業 AI 應用開發", desc: "AI 知識庫、文件處理及客服輔助。" },
    { href: "/services/crm-erp/", title: "CRM／ERP 系統導入", desc: "自動化之前，資料要先有一個家。" },
    { href: "/services/system/", title: "系統及 App 開發", desc: "現有工具不夠用時，訂造一套系統。" },
    { href: "/blog/what-is-sop-ai-automation-guide/", title: "SOP 是什麼及點樣用 AI 自動化", desc: "先寫清流程，再決定交給 AI 定自動化。" },
    { href: "/blog/rpa-hong-kong-guide/", title: "RPA 香港企業導入指南", desc: "成本結構、工具比較與六個失敗原因。" },
  ],

  finalCta: {
    title: "講一條你最煩的重複工序，我們話你知可以點自動化",
    desc: "免費傾 30 分鐘，我們會回覆可行做法、要用的平台和報價方式。唔值得自動化的話，我們會直接講。",
  },
};
