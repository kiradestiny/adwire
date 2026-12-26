import {
  Headset, FolderSearch, FileText, ShieldAlert, MessageSquareCode, Database, Workflow,
  UserCheck, Lock, FileCode,
} from "lucide-react";
import { AI_FAQS } from "@/lib/service-faqs/ai";
import type { ServicePageData } from "./types";

export const AI_PAGE: ServicePageData = {
  key: "ai",
  crumb: "企業 AI 應用",
  eyebrow: "AI 應用・AI Agent・RAG 知識庫",
  h1: ["企業 AI 應用開發", "把重複工序交給 AI，人手專注判斷"],
  lead:
    "ADWire 是香港葵芳的 AI 應用及系統開發公司。客服每日答同一批問題、同事花大量時間找文件、抄資料、寫報告？我們按你的流程開發 AI 工具並接入現有系統，同時保留人工覆核，確保 AI 出錯時有人把關。AI 系統項目 HK$50,000 起，按需求報價。",
  promises: [
    "先做流程盤點，揀一個最值得做的流程試點",
    "AI 答案附引用來源，對外回覆保留人工確認",
    "清楚列明資料去向、模型費用及部署方式",
  ],
  whatsappMessage: "Hello ADWire，我想了解企業 AI 應用開發。",
  contactService: "AI 企業轉型方案",
  heroImage: {
    src: "https://assets.adwire.com.hk/services/ai-knowledge-base-review.jpg",
    alt: "公司文件匯入 AI 知識庫，AI 起草答案經人工覆核後才回覆客人的示意圖",
  },

  fit: {
    title: "30 秒自我檢查：AI 幫唔幫到你？",
    intro: "揀一個最似你現在情況的描述，我們會直接講 AI 能做什麼、不適合做什麼。",
    options: [
      {
        label: "客服每日答大量重複問題",
        verdict: "fit",
        answer:
          "可以做 AI 客服輔助：AI 根據你的 FAQ 和產品資料起草答案並附來源，同事確認後發出；運作穩定後，再決定哪類問題可以自動回覆。",
      },
      {
        label: "同事經常找不到內部文件、SOP",
        verdict: "fit",
        answer:
          "企業知識庫（RAG）：把文件整理成可以用自然語言查詢的知識庫，答案會標示出處，方便核對。",
      },
      {
        label: "要人手由單據、PDF 抄資料入系統",
        verdict: "fit",
        answer:
          "文件處理自動化：AI 擷取欄位寫入系統，辨識不到或有疑問的個案會標示出來，交由同事核對。",
      },
      {
        label: "想用 AI，但不知道由哪裡開始",
        verdict: "maybe",
        answer:
          "先做一次工序盤點：列出最耗人手、重複、出錯代價較低的流程，揀一個試點。不值得用 AI 的部分，我們會直接講。",
      },
      {
        label: "流程有固定規則，只是想自動化",
        verdict: "other",
        answer: "如果每一步都有明確規則，傳統流程自動化（RPA）通常比 AI 更穩定、成本更低。",
        href: "/services/automation/",
        hrefLabel: "看企業流程自動化",
      },
      {
        label: "想 AI 幫手寫廣告、社交媒體內容",
        verdict: "other",
        answer: "這屬於營銷內容製作，可以配合 AI 工具提升產量，但仍需要人手把關品牌語氣。",
        href: "/services/social/",
        hrefLabel: "看社交媒體管理",
      },
    ],
  },

  problems: {
    title: "AI 最常幫企業解決的四類問題",
    intro: "AI 最適合處理「重複、有資料可依、出錯可以被發現」的工作：",
    items: [
      { icon: Headset, problem: "「客服每日答幾十次同一條問題。」", answer: "AI 按你的資料起草答案，同事確認或直接發出，答案更一致，處理時間更短。" },
      { icon: FolderSearch, problem: "「新同事要問人才找到 SOP。」", answer: "企業知識庫讓同事用一句說話查詢，答案附原文出處。" },
      { icon: FileText, problem: "「每日抄單據、整理報表，很花時間。」", answer: "AI 擷取文件欄位、整理報表草稿，人手只需核對。" },
      { icon: ShieldAlert, problem: "「怕 AI 亂答、資料外洩。」", answer: "AI 只用你授權的資料，設權限、日誌及人工覆核點；敏感資料可留在你控制的環境。" },
    ],
  },

  how: {
    title: "AI 知識庫點樣運作",
    intro: "以最常見的「AI 客服輔助」為例，示意圖會跟住步驟變化：",
    steps: [
      { title: "整理資料", desc: "FAQ、產品資料、SOP 等文件匯入知識庫，設定誰可以存取。" },
      { title: "AI 找答案", desc: "客人或同事提問，AI 先由知識庫找出相關段落。" },
      { title: "起草並附來源", desc: "AI 根據段落起草答案並標示引用來源，信心低的會標示出來。" },
      { title: "人工覆核後發出", desc: "同事確認或修改後發出；所有紀錄可追查，用來持續改善。" },
    ],
  },

  deliverables: {
    title: "AI 項目實際交付什麼",
    intro: "採購 AI 時最需要問清楚的，是「你交付什麼」，而不是「你用什麼模型」。",
    items: [
      { icon: MessageSquareCode, title: "AI 應用及介面", desc: "客服輔助、內部查詢或文件處理工具，連操作介面。" },
      { icon: Database, title: "RAG 知識庫", desc: "知識庫結構、文件匯入、更新機制及引用來源顯示。" },
      { icon: Workflow, title: "AI Agent 及系統整合", desc: "以 API 接入 CRM、ERP、WhatsApp 等，按權限執行查詢、分類及通知。" },
      { icon: UserCheck, title: "人工覆核設定", desc: "低信心個案轉人手、對外回覆前確認、失敗重試及通知。" },
      { icon: Lock, title: "權限及資料治理", desc: "存取權限、操作日誌、資料保留期及刪除方式。" },
      { icon: FileCode, title: "交接、Copilot 導入及培訓", desc: "設定及測試紀錄、交接文件；亦可做 Microsoft 365 Copilot 導入及同事 AI 培訓。" },
    ],
  },

  capabilities: {
    title: "按香港企業部門劃分：邊啲真實場景最快見到省人手效果？",
    intro: "管理層唔需要買一個空泛的「AI 概念」，而係解決具體部門的瓶頸。以下係我們最常為初創、中小企以至上市公司落地的 6 大實戰場景：",
    items: [
      {
        icon: Headset,
        title: "客服與銷售部：AI 查詢分流與報價草稿",
        desc: "接入 WhatsApp Business API、官網表單及產品價目表，自動整理客戶需求、起草精準回覆並附內部條款來源，由同事確認後發出，大幅縮短回覆時間。",
        href: "/services/whatsapp-api/",
        tags: ["WhatsApp 客服", "報價草稿", "人工覆核"],
      },
      {
        icon: FileText,
        title: "財務與會計部：發票、收據與單據 AI OCR",
        desc: "自動識別中英文供應商發票、報關單、送貨單及銀行月結單欄位，核對金額異常後批次匯入會計或 ERP 系統，減少人手重複抄數出錯。",
        href: "/blog/ai-ocr-document-automation-hong-kong-guide/",
        tags: ["發票 OCR", "對帳異常提醒", "減少人手抄單"],
      },
      {
        icon: FolderSearch,
        title: "營運與人事部：企業內部 RAG 知識庫",
        desc: "將散落於 PDF、Word、Google Drive 及舊電郵的 SOP、員工手冊、合約範本與產品規格整合成受權限保護的問答庫，答案必附原文件出處頁碼。",
        href: "/blog/rag-ai-knowledge-base-hong-kong-guide/",
        tags: ["內部 SOP 搜尋", "權限分級 RBAC", "附原文出處"],
      },
      {
        icon: Database,
        title: "管理層與採購部：跨系統營運日報與異常預警",
        desc: "連接 CRM、庫存及銷售資料庫，每日定時自動匯總關鍵異常（如滯銷 SKU、超期未跟進報價、廣告異常花費），免卻同事每週人手砌 Excel 報告。",
        href: "/services/crm-erp/",
        tags: ["管理層日報", "CRM／ERP 整合", "異常預警"],
      },
      {
        icon: Workflow,
        title: "跨部門審批與文件自動化（AI ＋ RPA 混合）",
        desc: "固定規則交由穩定低成本的規則式自動化執行，非結構化文字審閱與摘要交由 AI 處理，按任務風險分配技術路線，避免過度設計。",
        href: "/services/automation/",
        tags: ["AI＋RPA 混合", "審批流程", "成本可控"],
      },
      {
        icon: ShieldAlert,
        title: "合規與企業培訓：私隱治理與團隊實戰導入",
        desc: "協助建立企業內部 AI 使用規範（符合香港 PDPO 私隱原則）、API 不訓練設定，並提供團隊工作坊，確保系統上線後同事真正用得順手。",
        href: "/blog/hk-enterprise-ai-privacy-pdpo-governance-guide/",
        tags: ["PDPO 私隱意識", "操作日誌", "同事培訓"],
      },
    ],
    footnote: "所有場景均可先從單一部門的 2 星期試點（POC）開始，用真實公司文件量度準確度，見效才擴展。",
  },

  compare: {
    title: "部署方式：資料會去哪裡？",
    intro: "不同企業適合不同做法，我們會按資料敏感度建議，不會假設所有項目都需要私有化部署。",
    columns: ["", "受控雲端", "企業內部部署", "混合模式"],
    rows: [
      { item: "資料處理", values: ["經雲端及模型供應商處理，按其條款", "留在企業控制的環境", "敏感資料留內部，其餘用雲端"] },
      { item: "導入速度", values: ["較快", "較慢，需要伺服器資源", "中等"] },
      { item: "維護成本", values: ["較低", "較高，需要技術支援", "中等"] },
      { item: "適合", values: ["一般查詢及內容處理", "對資料流向有嚴格要求的機構", "部分資料較敏感的企業"] },
    ],
    footnote: "任何部署方式都不能保證完全沒有風險；資安取決於架構、權限設定、日常操作及第三方依賴，我們會逐項列明。",
  },

  pricing: {
    title: "AI 項目收費與分階段導入參考",
    intro: "AI 項目費用分兩部分：一次性開發與導入費，以及持續的模型 API 用量（由客戶自有帳戶實報實銷）。我們建議按成熟度分階段投入，先驗證再擴展：",
    tiers: [
      {
        name: "階段一：AI 流程盤點與 POC 試點",
        price: "按範圍報價",
        unit: "（約 2 星期驗證）",
        summary: "先用低風險原型驗證單一核心工序",
        includes: [
          "盤點 1–2 條最耗人手工序與資料質素",
          "用貴公司真實樣本建立可運作試點原型",
          "量度準確度、錯誤邊界與人工覆核設計",
          "交付清晰正式開發規格與分項報價單",
        ],
        bestFor: "想先見到真實準確度先決定全面投資的企業",
      },
      {
        name: "階段二：單一部門 AI 系統上線",
        price: "HK$50,000",
        unit: " 起",
        summary: "把驗證成功的 AI 工具正式投入日常營運",
        includes: [
          "度身開發網頁操作介面／RAG 知識庫／OCR 工具",
          "企業 API 不作訓練設定與 RBAC 角色權限控管",
          "對接現有 1–2 個系統（如 WhatsApp／CRM／電郵）",
          "完整操作日誌、分期 UAT 驗收及同事培訓",
          "原始碼及知識庫 100% 歸客戶公司擁有",
        ],
        bestFor: "客服、財務單據、銷售報價或內部 SOP 升級",
        highlight: true,
      },
      {
        name: "階段三：全公司多系統 AI 平台",
        price: "專案分期報價",
        unit: "（按整合深度）",
        summary: "多部門 AI Agent 協作與深層系統串接",
        includes: [
          "多部門權限隔離與跨系統 ERP／CRM 深度整合",
          "支援混合部署或企業指定雲端資料駐留架構",
          "自動化異常預警、管理層數據摘要與稽核報表",
          "支援採購 RFP 規格文件及長期技術支援選項",
        ],
        bestFor: "中大型企業、多分支機構及上市公司數碼轉型",
      },
    ],
    factors: [
      { title: "使用場景數量", desc: "先做一個試點流程，成本最可控。" },
      { title: "資料準備", desc: "文件數量、格式及整理程度。" },
      { title: "系統整合", desc: "需要接入的系統，以及對方有沒有 API。" },
      { title: "人工覆核設計", desc: "覆核點、權限及紀錄的複雜程度。" },
      { title: "部署方式", desc: "雲端、內部或混合部署。" },
      { title: "持續費用", desc: "模型 API 用量及平台訂閱，按實際用量由客戶直接支付。" },
    ],
    note: "下面的投資估算工具可以幫你初步計算量級；它只作參考，並非成效或回本保證。",
  },

  proof: {
    title: "真實 AI 及自動化項目",
    intro: "以下是已公開的項目，可以點入看做法和結果。",
    items: [
      { href: "/portfolio/#mvp-lab", title: "自家研發與 MVP 原型", industry: "Web App / 原型", stat: "5 項", statLabel: "公開與內部原型", scope: "涵蓋 taxo 報稅導引、Makeup Match 配對 Demo、ThreadZ HK、義工工時及防騙工具原型。" },
      { href: "/portfolio/heyami-shopify-seo-cro/", title: "HEYAMI Shopify SEO／GEO", industry: "食品飲品 / 電商", stat: "+145%", statLabel: "28 日自然曝光 (GSC)", scope: "Shopify 內容架構、圖片 SEO 及雙語茶飲人格互動導購；最新 28 日點擊由 164 升至 262。" },
      { href: "/portfolio/yorokobi-social-whatsapp/", title: "YOROKOBI SEO 與 WhatsApp API", industry: "美容中心 / 觀塘", stat: "+108%", statLabel: "28 日自然點擊 (GSC)", scope: "美容網站 SEO、社交內容管理及 WhatsApp API 查詢入口設定。" },
      { href: "/portfolio/#clients", image: "/clients/peko-beauty-hong-kong.webp", title: "PEKO Beauty", industry: "美容／醫美服務", scope: "AI 系統建構及設定，同時負責網站升級、SEO、GEO、AI 影片及廣告。" },
    ],
  },

  process: {
    title: "AI 落實流程",
    intro: "先試點、再擴大；每一步都有明確交付物，用議定的指標量度。",
    steps: [
      { title: "流程盤點", desc: "找出最耗人手、最值得做的流程，評估資料是否齊備。", duration: "1–2 星期" },
      { title: "方案及報價", desc: "確定範圍、資料去向、覆核點及費用。", duration: "約 1 星期" },
      { title: "Prototype 試點", desc: "用真實資料做小範圍測試，量度準確度。", duration: "2–4 星期" },
      { title: "開發及整合", desc: "接入現有系統，設定權限及日誌。", duration: "按範圍" },
      { title: "培訓及上線", desc: "同事培訓，逐步擴大使用範圍。", duration: "1–2 星期" },
      { title: "監控及優化", desc: "追蹤準確度及用量，持續更新知識庫。", duration: "持續" },
    ],
  },

  faqs: AI_FAQS,

  guarantees: [
    { title: "原始碼與數據 100% 歸客戶", desc: "所有自建系統原始碼、知識庫資料與 API 帳戶歸客戶公司擁有，不被任何供應商綁死" },
    { title: "支援 2 星期低風險 POC 試點", desc: "毋須一開波就投入大筆預算，可先挑 1 條最耗人手工序做小範圍驗證，見效才擴展" },
    { title: "PDPO 私隱意識與權限分級", desc: "選用企業級不作模型訓練的 API 設定、角色權限控管及關鍵步驟人工覆核閘門" },
    { title: "香港本地工程團隊・分期驗收", desc: "由初創、中小企到上市公司均有實戰經驗，每個開發階段設明確 UAT 驗收準則" },
  ],

  visualSection: {
    eyebrow: "Enterprise AI Privacy & Architecture",
    title: "香港企業最關心：公司資料會唔會外洩？我們點樣設計安全邊界",
    desc: "很多老闆想導入 AI 客服或內部知識庫，但最怕報價單、合約或客戶資料被公有 AI 拿去訓練。我們在架構設計階段就將資料隔離、存取權限與人工覆核放喺第一位，令項目能順利通過管理層與合規審視。",
    src: "/services/svc-ai-pdpo-architecture.webp",
    alt: "香港企業 AI 應用數據隔離與權限治理架構視覺",
    bullets: [
      "企業 API 隔離原則：預設關閉供應商模型訓練用途，並清楚列明資料駐留與保留週期",
      "RBAC 角色權限分級：銷售、客服、財務與管理層只可檢索各自權限範圍內的內部文件",
      "Human-in-the-loop 人工覆核閘門：對外報價、退款或合約草稿必經同事一鍵確認才發送",
      "完整操作日誌（Audit Log）：記錄每次 AI 查詢來源與引用頁碼，減少幻覺並方便事後追溯",
    ],
  },

  customBundle: {
    title: "AI 應用彈性客製化組合",
    intro: "AI 工具必須結合實際業務流程或系統才見效。我們可按你公司現有基礎靈活組合：",
    combos: [
      { name: "2 星期 AI POC 試點 ＋ 流程盤點", scope: "盤點 1–2 條核心重複工序（如單據 OCR 或內部 RAG 知識庫）＋ 真實資料原型測試。", benefit: "以可控預算先驗證準確度與同事接受度，避免盲目投資。" },
      { name: "企業 AI 知識庫 ＋ CRM／ERP 系統整合", scope: "將 AI 搜尋、報價草稿或客戶摘要直接接入現有 CRM／ERP 與 WhatsApp Business API。", benefit: "同事不用切換多個軟件，在日常工作介面直接提升效率。" },
      { name: "AI 客服分流 ＋ 網站／網店轉換升級", scope: "高轉換官網或網店 ＋ 智能客服問答及線索收集，自動整理潛客需求並轉交真人跟進。", benefit: "辦公時間外仍可接住高意向查詢，減少潛在客戶流失。" },
    ],
  },

  leadMagnet: {
    eyebrow: "Low-Risk Starting Point",
    title: "想先用 2 星期試點驗證 AI 成效？",
    desc: "填表簡單講講團隊目前最耗人手的一條工序（例如處理發票、重複答客、翻查舊文件），我們會先做可行性評估與試點報價，再約會議示範做法。",
    primaryHref: "#contact",
    primaryLabel: "填表預約 AI 試點評估與會議",
    secondaryHref: "/services/automation/",
    secondaryLabel: "睇埋企業流程自動化（RPA）",
  },

  related: [
    { href: "/services/automation/", title: "企業流程自動化及 RPA", desc: "有固定規則的流程，用自動化更穩定、成本更低。" },
    { href: "/services/system/", title: "系統及 App 開發", desc: "需要訂造內部系統，再在上面加 AI 功能。" },
    { href: "/blog/jev-ai-decision-model/", title: "決策型 AI 模型（Jev）係咩", desc: "原理、成本同適合嘅企業應用。" },
    { href: "/blog/ai-agent-hong-kong-business-guide/", title: "AI Agent 香港企業應用指南", desc: "AI Agent 與聊天機械人的分別，以及導入成本和風險。" },
    { href: "/blog/enterprise-ai-agent-poc-hong-kong/", title: "企業 AI Agent PoC 點做", desc: "先用小規模試點驗證效果，再決定是否全面導入。" },
    { href: "/blog/hong-kong-government-ai-digital-funding/", title: "香港政府 AI 及數碼轉型資助", desc: "可降低試錯成本的資助計劃及申請注意事項。" },
  ],

  finalCta: {
    title: "想知哪個流程最值得用 AI？",
    desc: "講講你團隊每日最花時間的工作，我們會評估 AI 能否幫到、大約範圍和費用；不適合用 AI 的，我們會直接講。",
  },
};
