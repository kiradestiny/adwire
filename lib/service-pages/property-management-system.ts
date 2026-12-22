import {
  Building2, Wallet, Wrench, Megaphone, CalendarCheck, ClipboardList, PenTool, Code2, Database,
  CheckCircle2, FileCode, Smartphone,
} from "lucide-react";
import { PROPERTY_MANAGEMENT_SYSTEM_FAQS } from "@/lib/service-faqs/property-management-system";
import type { ServicePageData } from "./types";

/**
 * 物業管理系統 landing page（2026-12-08 新增）
 * 對準 物業管理系統、property management system（HK ~2,400，但混有酒店 PMS 搜尋）。
 * Willy 確認：ADWire 做過物業管理系統，亦可做物管公司的技術供應商。
 * 頁面講清楚係「物業管理公司／業主立案法團用」，唔係酒店 PMS，避免錯配流量。
 */
export const PROPERTY_MANAGEMENT_SYSTEM_PAGE: ServicePageData = {
  key: "property-management-system",
  crumb: "物業管理系統開發",
  eyebrow: "物業管理系統・管理費・維修報告・住戶 App",
  h1: ["物業管理系統開發", "管理費、維修、通告一個後台搞掂"],
  lead:
    "為香港物業管理公司、業主立案法團及業主訂造物業管理系統：住戶及單位資料、管理費收款、維修報告、通告、訪客及設施預約集中管理，可配住戶手機 App 或手機網頁。",
  promises: [
    "按你管理的屋苑、大廈或商場流程設計，不用遷就現成軟件",
    "管理費、維修及通告紀錄可追查，方便向業主及法團交代",
    "原始碼及資料歸你所有，可作物管公司自家品牌系統",
  ],
  whatsappMessage: "Hello ADWire，我想了解物業管理系統開發。",
  contactService: "系統/APP開發",
  heroImage: {
    src: "/services/property-management-system/property-management-dashboard.webp",
    alt: "大廈、管理費收款、維修報告及住戶手機通知集中在同一個物業管理後台的示意圖",
  },

  fit: {
    title: "30 秒自我檢查：你需要的是哪一類物業管理系統？",
    intro: "揀一個最似你現在情況的描述，我們會直接講會點做。",
    options: [
      {
        label: "物管公司，管理幾個屋苑／大廈，仍然靠 Excel 及紙本",
        verdict: "fit",
        answer:
          "這是最典型的情況。第一期通常做單位及住戶資料、管理費收款及催繳、維修報告三個模組，之後再加通告、設施預約及住戶 App。",
      },
      {
        label: "想推出自家品牌的住戶 App",
        verdict: "fit",
        answer:
          "可以做 iOS／Android App，或先做手機網頁（PWA）。住戶可以收通告、報維修、預約設施及查閱繳費紀錄；後台由管理處同事處理。",
      },
      {
        label: "業主立案法團或單一大廈，想管理費及通告電子化",
        verdict: "maybe",
        answer:
          "規模較小的話，先評估現成方案是否已足夠；如果要配合法團的會議、文件及投票流程，可以做輕量版，只包含必要模組。",
      },
      {
        label: "商場或工商大廈，要管理租戶、租約及收租",
        verdict: "fit",
        answer:
          "可以加入租戶、租約到期提醒、收租及冷氣加時費等模組，並把收款對接會計系統。",
      },
      {
        label: "我做酒店或服務式住宅，要訂房系統（Hotel PMS）",
        verdict: "other",
        answer: "酒店 PMS 是訂房及房務系統，與物業管理系統不同。如需要訂房、預約或會員功能，可以看系統開發頁再傾。",
        href: "/services/system/",
        hrefLabel: "看系統及 App 開發",
      },
    ],
  },

  problems: {
    title: "管理處最常講的四個問題",
    intro: "物業管理的工作量大部分來自重複紀錄及跟進：",
    items: [
      { icon: Wallet, problem: "「邊個單位未交管理費，要逐張單對。」", answer: "收款紀錄自動配對單位，未繳款自動提醒，報表隨時匯出。" },
      { icon: Wrench, problem: "「住戶報維修，跟到一半唔知去咗邊。」", answer: "維修單有編號、負責人、相片及狀態，住戶可以查進度。" },
      { icon: Megaphone, problem: "「貼完通告，住戶都話唔知。」", answer: "通告同時發到住戶 App、電郵或 WhatsApp，並記錄已讀情況。" },
      { icon: CalendarCheck, problem: "「會所設施預約靠電話同簿仔，成日撞期。」", answer: "住戶網上預約設施，時段、按金及取消規則自動處理。" },
    ],
  },

  how: {
    title: "物業管理系統點運作：由住戶到管理處",
    intro: "大部分項目都會經過以下四步，示意圖會跟住步驟變化。",
    steps: [
      { title: "住戶：App 或手機網頁", desc: "收通告、報維修、預約設施、查閱繳費紀錄。" },
      { title: "管理處：一個後台處理", desc: "單位及住戶資料、維修單、訪客及設施預約集中管理。" },
      { title: "收款：管理費及雜費", desc: "繳費紀錄配對單位，未繳自動提醒，可接會計系統。" },
      { title: "報表：向業主及法團交代", desc: "收款、維修及支出報表自動生成，可匯出 Excel／PDF。" },
    ],
  },

  deliverables: {
    title: "實際交付什麼",
    intro: "報價會逐項列明以下內容，避免開發中途才發現範圍不一致。",
    items: [
      { icon: ClipboardList, title: "流程整理及功能清單", desc: "按屋苑或大廈的實際流程，整理模組、角色及權限。" },
      { icon: PenTool, title: "介面 Prototype", desc: "管理處後台及住戶 App 畫面先確認，再開始寫程式。" },
      { icon: Code2, title: "後台及住戶端開發", desc: "管理費、維修、通告、訪客、設施預約等模組按期交付。" },
      { icon: Smartphone, title: "住戶 App／手機網頁", desc: "iOS、Android 或 PWA，可用物管公司自家品牌。" },
      { icon: Database, title: "住戶及單位資料遷移", desc: "舊 Excel 資料清洗後匯入，並核對單位及業主數目。" },
      { icon: CheckCircle2, title: "測試、培訓及上線", desc: "管理處同事試用及驗收，提供操作說明及培訓。" },
    ],
  },

  compare: {
    title: "現成物業管理軟件，還是訂造？",
    intro: "兩者都有適用情況，以下是我們幫客人判斷的方法：",
    columns: ["", "現成物業管理軟件", "訂造物業管理系統"],
    rows: [
      { item: "適合情況", values: ["流程標準，接受軟件既定做法", "多個物業流程不同、要自家品牌 App 或接現有系統"] },
      { item: "前期成本", values: ["較低，按物業或單位數收費", "較高，一次性開發費"] },
      { item: "長期成本", values: ["按年付授權費", "主要是主機及維護費"] },
      { item: "品牌及住戶 App", values: ["通常用供應商品牌", "可用物管公司自家品牌"] },
      { item: "資料擁有權", values: ["存放在供應商平台", "資料和原始碼歸你所有"] },
    ],
    footnote: "如果現成軟件已經夠用，我們會直接建議你用現成方案。",
  },

  pricing: {
    title: "物業管理系統收費點計？",
    intro:
      "系統項目一般 HK$50,000 起，按模組及物業數量報價。我們會先免費整理需求，再列出每期範圍；以下是影響報價的主要因素。",
    factors: [
      { title: "模組數量", desc: "管理費、維修、通告、訪客、設施預約、租約……每個模組都涉及畫面、資料及權限。" },
      { title: "物業及單位數量", desc: "多個屋苑、不同收費規則，資料模型及測試工作量較大。" },
      { title: "是否需要住戶 App", desc: "只做管理處後台，還是同時要 iOS／Android App 或手機網頁。" },
      { title: "付款及會計對接", desc: "是否接繳費渠道、銀行月結單配對及會計系統。" },
      { title: "資料遷移", desc: "舊住戶、單位及欠款紀錄的數量和整齊程度。" },
      { title: "權限及審批", desc: "管理處、區經理、法團委員等不同角色的查閱及審批權限。" },
    ],
    note:
      "第三方費用（主機、短訊、電郵、App Store 年費、付款手續費）由客戶直接付給供應商，報價只包含開發及服務費用。",
  },

  proof: {
    title: "相關的真實系統項目",
    intro: "物業管理系統的核心是紀錄、跟進及報表；以下是已公開、做法相近的項目。",
    items: [
      { href: "/portfolio/loan-crm-system/", title: "貸款客戶管理系統", industry: "金融服務", stat: "-50%", statLabel: "行政工作時間", scope: "整合客戶資料、申請及還款管理，收款跟進有紀錄可追查。" },
      { href: "/portfolio/techstart-app-mvp/", title: "TechStart App MVP", industry: "初創企業", stat: "3 個月", statLabel: "完成 MVP 開發", scope: "手機 App MVP，包括地圖定位及即時通訊功能。" },
    ],
  },

  process: {
    title: "合作流程",
    intro: "每一步都有可檢查的交付物，可以先由一個物業試行。",
    steps: [
      { title: "免費需求傾談", desc: "了解管理的物業類型、現有流程及痛點。", duration: "約 1 小時" },
      { title: "需求整理及報價", desc: "整理模組、時間表及報價，列明包含和不包含的項目。", duration: "1–2 星期" },
      { title: "Prototype 確認", desc: "後台及住戶端畫面先確認。", duration: "1–3 星期" },
      { title: "分階段開發", desc: "先做最痛的模組，可在一個物業先試行。", duration: "按範圍" },
      { title: "試行、培訓及推出", desc: "管理處同事驗收及培訓，再推廣到其他物業。", duration: "2–4 星期" },
      { title: "維護（可選）", desc: "按月維護及支援，或交由你的團隊接手。", duration: "持續" },
    ],
  },

  faqs: PROPERTY_MANAGEMENT_SYSTEM_FAQS,

  related: [
    { href: "/services/system/", title: "系統及 App 開發", desc: "CRM、會員、POS、預約、進銷存等系統類型一覽。" },
    { href: "/services/whatsapp-api/", title: "WhatsApp Business API", desc: "通告、繳費提醒及維修進度用 WhatsApp 發送。" },
    { href: "/services/crm-erp/", title: "CRM／ERP 系統導入", desc: "收款及會計集中管理。" },
    { href: "/services/ai/", title: "企業 AI 應用開發", desc: "AI 處理住戶查詢及文件分類。" },
    { href: "/blog/hong-kong-system-development-quote-guide/", title: "香港系統開發報價點計？", desc: "拆解報價單及應問清楚的項目。" },
    { href: "/blog/system-rescue-takeover-checklist/", title: "舊系統接手檢查清單", desc: "原供應商停止支援時應該點做。" },
  ],

  finalCta: {
    title: "講清楚你管理的物業點運作，我們話你知可以點系統化",
    desc: "免費傾 30 分鐘，我們會回覆可行做法、第一期範圍和報價方式。現成軟件已經夠用的話，我們會直接講。",
  },
};
