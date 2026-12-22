import {
  Layers, Repeat, AlertTriangle, LineChart, Compass, ClipboardList, Map as MapIcon, FlaskConical,
  FileCheck2, Wallet, Brain, Scale, Plug, Workflow,
} from "lucide-react";
import { CONSULTING_FAQS } from "@/lib/service-faqs/consulting";
import type { ServicePageData } from "./types";

/**
 * AI 與系統導入顧問（2026-12-08 由舊手寫頁轉為統一模板）
 * 資助計劃細節及顧問範疇長文已在 SERVICE_DEEP_DIVE.consulting（摺疊）。
 * DTSPP：只寫「優化版籌備中、未有開放日期」，不聲稱 ADWire 為登記供應商。
 */
export const CONSULTING_PAGE: ServicePageData = {
  key: "consulting",
  crumb: "AI 與系統導入顧問",
  eyebrow: "AI 導入・系統選型・整合・資助計劃",
  h1: ["AI 與系統導入顧問", "先釐清方向，再投入資源"],
  lead:
    "未決定做 AI 還是系統、不知道幾份報價差在哪裡、或者上次導入失敗？我們由工序盤點、選型比較、需求文件到 PoC，協助香港企業把 AI 與系統真正落實；需要的話，同一隊人負責開發。",
  promises: [
    "首次約 30 分鐘診斷免費，先判斷值唔值得做",
    "選型按你的流程、預算及維護能力，現成方案夠用就建議用現成",
    "顧問與落實可分開，亦可一條龍，不會綁死單一選項",
  ],
  whatsappMessage: "Hello ADWire，我想查詢企業 AI 與系統導入顧問服務。",
  contactService: "AI 企業轉型方案",
  heroImage: {
    src: "/services/consulting/consulting-discovery-interview.webp",
    alt: "顧問與企業負責人訪談，梳理現有流程及痛點",
  },

  fit: {
    title: "30 秒自我檢查：你需要顧問，還是直接開發？",
    intro: "揀一個最似你現在情況的描述，我們會直接講會點做。",
    options: [
      {
        label: "知道要數碼轉型，但唔知第一步做咩",
        verdict: "fit",
        answer: "先做工序盤點：列出最耗人手、最易出錯及出錯代價最高的環節，再判斷用自動化、AI 還是系統化，排好先後次序。",
      },
      {
        label: "收咗幾份報價，睇唔出分別",
        verdict: "fit",
        answer: "我們會把需求寫成功能清單及驗收標準，令幾份報價可以逐項比較，並指出範圍不一致或低估的地方。",
        href: "/blog/hong-kong-system-development-quote-guide/",
        hrefLabel: "看系統開發報價拆解",
      },
      {
        label: "上次導入系統或 AI 失敗，今次唔想重蹈覆轍",
        verdict: "fit",
        answer: "先檢討失敗原因（範圍、資料、使用者還是供應商），再用小範圍 PoC 驗證，確認方向後才擴大投入。",
      },
      {
        label: "想申請 BUD 或其他資助做項目",
        verdict: "maybe",
        answer: "可以評估資格、可資助範圍及文件準備；批核由政府或執行機構決定，我們不保證批出。",
        href: "/services/bud-fund/",
        hrefLabel: "看 BUD 專項基金服務",
      },
      {
        label: "需求已經好清楚，只差人做",
        verdict: "other",
        answer: "需求清楚、範圍固定的話，直接進入開發更有效率。",
        href: "/services/system/",
        hrefLabel: "看系統及 App 開發",
      },
    ],
  },

  problems: {
    title: "企業來找顧問時最常講的五件事",
    intro: "問題通常不在技術本身，而在方向、次序及可驗收的範圍：",
    items: [
      { icon: Layers, problem: "「ERP、CRM、客服、POS 各自為政。」", answer: "以 API 及中介層打通系統，建立單一資料來源，各部門讀同一份即時數據。" },
      { icon: Repeat, problem: "「單據、對帳、通知全部人手做。」", answer: "盤點工序，找出最值得自動化的環節，設計 RPA 或 workflow，並設人工覆核點。" },
      { icon: AlertTriangle, problem: "「上次買咗系統冇人用。」", answer: "先小範圍 PoC 驗證，確認使用者真係用得著，先擴大投入。" },
      { icon: LineChart, problem: "「要向管理層證明回報。」", answer: "把模型用量、授權及工時一併計算，列明假設及日後量度方式，而不是空泛承諾。" },
    ],
  },

  how: {
    title: "顧問點運作：由診斷到落實",
    intro: "每一步都有可檢查的交付物，示意圖會跟住步驟變化。",
    steps: [
      { title: "診斷：值唔值得做", desc: "約 30 分鐘了解業務、痛點與目標，判斷問題是否值得以系統或 AI 處理。" },
      { title: "盤點：流程、系統及資料", desc: "梳理現有流程、系統與資料流向，找出最耗人手、最易出錯的環節。" },
      { title: "方案：選型及驗收標準", desc: "方案書逐項列明範圍、選型理由、交付物、時間表及報價方式。" },
      { title: "驗證及落實", desc: "PoC 小範圍驗證，再分階段開發及量度成效。" },
    ],
  },

  deliverables: {
    title: "實際交付什麼",
    intro: "顧問工作的價值在於把模糊構思變成可執行、可驗收的範圍。",
    items: [
      { icon: ClipboardList, title: "工序盤點報告", desc: "現有流程、痛點、人手分佈與可自動化環節，方便排優先次序。" },
      { icon: Compass, title: "需求文件", desc: "功能、角色、使用場景與範圍界線，作為報價與驗收的共同依據。" },
      { icon: MapIcon, title: "方案書及路線圖", desc: "選型建議、架構、範圍、時間表與報價方式，一頁看清取捨與成本。" },
      { icon: FlaskConical, title: "PoC 報告（如適用）", desc: "試行驗證結果、已知限制與建議，作為是否擴大投入的參考。" },
      { icon: FileCheck2, title: "驗收標準", desc: "逐項列明完成標準，避免交付時才為「當初以為包括」爭議。" },
      { icon: Wallet, title: "資助評估摘要（如適用）", desc: "可申請計劃、可資助範圍與注意事項，並標明資料查核日期。" },
    ],
  },

  capabilities: {
    title: "顧問範疇",
    intro: "可以只做其中一項，亦可以由診斷一路跟到交付。",
    items: [
      { icon: Brain, title: "AI 導入顧問", desc: "AI 準備度評估、資料可用性與敏感度檢查、場景選擇、PoC 設計及上線規劃。", href: "/services/ai/", tags: ["AI PoC", "Copilot 導入", "AI 培訓"] },
      { icon: Scale, title: "系統選型顧問", desc: "ERP、CRM、會員、POS 等系統，比較訂造與套裝的成本、維護及資料擁有權。", href: "/services/system/", tags: ["訂造 vs 套裝", "成本評估"] },
      { icon: Plug, title: "系統整合顧問", desc: "API 及中介層設計、資料對應與同步，可行性先實測確認。", href: "/services/crm-erp/", tags: ["API", "資料同步"] },
      { icon: Workflow, title: "流程自動化顧問", desc: "工序盤點、RPA／workflow 設計、異常處理及通知，亦可先做 SOP 優化。", href: "/services/automation/", tags: ["RPA", "SOP 優化"] },
      { icon: FileCheck2, title: "需求文件及採購支援", desc: "代寫需求文件、技術選型及驗收標準，令不同供應商的報價可逐項比較。", href: "/blog/hong-kong-public-sector-system-procurement-guide/", tags: ["需求文件", "報價評審"] },
      { icon: Wallet, title: "資助計劃顧問", desc: "評估 BUD 等現行計劃的資格、可資助範圍及文件準備；批核由政府決定。", href: "/services/bud-fund/", tags: ["BUD 專項基金", "資助評估"] },
    ],
  },

  compare: {
    title: "顧問、開發公司，還是兩者一齊？",
    intro: "開發公司負責交付，顧問負責判斷。以下是我們建議的分工：",
    columns: ["", "直接找開發公司", "先做顧問"],
    rows: [
      { item: "適合情況", values: ["需求清楚、範圍固定、預算明確", "未確定方案、要比較報價、或曾經導入失敗"] },
      { item: "你要準備", values: ["已想清楚的需求", "現有流程及痛點，其餘一齊整理"] },
      { item: "主要風險", values: ["需求不清令範圍不斷變動", "多一個階段，時間較長"] },
      { item: "收費方式", values: ["按功能清單報價", "按項目、按日或按月"] },
    ],
    footnote: "較大的採購建議分開判斷及交付兩個角色；較小的項目可以要求開發方書面說明選型理由及替代方案。",
  },

  pricing: {
    title: "顧問費點計？",
    intro:
      "首次約 30 分鐘診斷免費。其後的工序盤點、方案書及顧問工作按範圍報價，常見三種方式：按項目固定費、按日或按小時、按月顧問。AI／系統開發項目一般 HK$50,000 起。",
    factors: [
      { title: "問題是否已定義清楚", desc: "連問題都未清楚，按日或按月比按項目報價更實際。" },
      { title: "涉及部門及系統數量", desc: "跨部門、多系統的盤點及協調工作量較大。" },
      { title: "是否需要 PoC", desc: "PoC 涉及實際開發及測試，會另列範圍。" },
      { title: "採購文件要求", desc: "公營機構及 NGO 的報價及評分文件要求較多。" },
      { title: "資助申請", desc: "是否需要協助整理資助計劃的文件。" },
      { title: "是否一併落實", desc: "只做顧問，還是由同一隊人負責開發及整合。" },
    ],
    note: "我們不會在未講清楚範圍與收費前開始收費工作。",
  },

  proof: {
    title: "由顧問到落實的真實項目",
    intro: "以下是已公開、由我們負責落實的項目。",
    items: [
      { href: "/portfolio/ai-gemini-tools/", title: "AI 辦公助手", industry: "零售／企業服務", stat: "-65%", statLabel: "行政工作時間", scope: "由場景選擇到開發三款 AI 工具：庫存分析、客服草稿及銷售日報。" },
      { href: "/portfolio/loan-crm-system/", title: "貸款客戶管理系統", industry: "金融服務", stat: "-50%", statLabel: "行政工作時間", scope: "整合客戶資料、申請及還款管理。" },
      { href: "/portfolio/ecommerce-automation/", title: "100% 網店自動化", industry: "電商", stat: "-70%", statLabel: "客服工作量", scope: "Chatbot 整合 WhatsApp API，自動處理查單及退換貨。" },
    ],
  },

  process: {
    title: "合作流程",
    intro: "確認方向後才擴大投入，降低一次過大額投入的風險。",
    steps: [
      { title: "免費診斷會議", desc: "約 30 分鐘了解業務、痛點與目標，建議下一步。", duration: "約 30 分鐘" },
      { title: "工序盤點", desc: "梳理現有流程、系統與資料流向。", duration: "1–3 星期" },
      { title: "方案書", desc: "範圍、選型、交付物、時間表及報價方式。", duration: "1–2 星期" },
      { title: "PoC／試行", desc: "小範圍驗證技術可行性與初步成效。", duration: "2–6 星期" },
      { title: "開發及整合", desc: "按確認範圍分階段交付及預覽。", duration: "按範圍" },
      { title: "量度及優化", desc: "上線後量度成效、處理問題並安排後續優化。", duration: "持續" },
    ],
  },

  faqs: CONSULTING_FAQS,

  related: [
    { href: "/services/ai/", title: "企業 AI 應用開發", desc: "AI 知識庫、文件處理及客服輔助。" },
    { href: "/services/system/", title: "系統及 App 開發", desc: "CRM、會員、POS、物業管理等系統類型一覽。" },
    { href: "/services/bud-fund/", title: "BUD 專項基金服務", desc: "項目規劃、報價文件及執行。" },
    { href: "/blog/ai-solution-hong-kong-enterprise-guide/", title: "香港企業 AI 化完全指南", desc: "由場景選擇到落實步驟。" },
    { href: "/blog/ai-automation-roi-hong-kong/", title: "AI 自動化 ROI 評估框架", desc: "把模型用量、授權與工時一併計算。" },
    { href: "/blog/hong-kong-government-ai-digital-funding/", title: "香港政府 AI 及數碼轉型資助", desc: "現行資助選項與申請要點。" },
  ],

  finalCta: {
    title: "講清楚你而家卡喺邊，我們話你知第一步做咩",
    desc: "免費傾 30 分鐘，我們會判斷問題值唔值得用系統或 AI 處理，以及建議的下一步。唔需要顧問的話，我們會直接講。",
  },
};
