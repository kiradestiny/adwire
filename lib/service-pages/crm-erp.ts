import {
  ClipboardList, Scale, Code2, Plug, Database, GraduationCap,
  FileSpreadsheet, Unplug, Users, BarChart3,
} from "lucide-react";
import { CRM_ERP_FAQS } from "@/lib/service-faqs/crm-erp";
import type { ServicePageData } from "./types";

/**
 * CRM／ERP 系統導入 /services/crm-erp/（2026-12-07 新增）
 *
 * 關鍵字依據（Google Ads，香港，2026-12）：erp system ~1,900／月、crm system ~880、
 * erp系統 ~590、crm系統 ~260、erp system hong kong ~170。GSC 見到大量 AI 模式式長問題
 * （「我間公司有 50 人，想盡快上線 CRM，香港邊間公司可以幫手實施？」）排第 2–5 位，
 * 但落地頁係 blog，冇一頁清楚講「我哋做導入」。呢頁補返呢個缺口。
 *
 * 範圍：Willy 2026-12-07 確認有做現成 CRM／ERP 設定及對接（Odoo、HubSpot、Zoho 都做過；
 * 有 API 嘅軟件大部分都可以接）。唔寫「認證夥伴」字眼。
 */
export const CRM_ERP_PAGE: ServicePageData = {
  key: "crm-erp",
  crumb: "CRM 及 ERP 系統",
  eyebrow: "客戶管理系統・ERP 系統・Dynamics 365・Odoo・HubSpot・Zoho",
  h1: ["香港 CRM 及 ERP 系統公司", "由揀系統到同事用得順"],
  lead:
    "ADWire 是位於香港葵芳的 CRM 及 ERP 系統公司，負責客戶管理系統的選型、設定、訂造及整合。如果你的客戶、訂單、庫存同帳目分散喺 Excel、WhatsApp 同幾套軟件入面，我們會先幫你判斷應該用現成軟件、訂造，定兩者結合，再負責設定或開發、整合、資料遷移同培訓。系統項目 HK$50,000 起。",
  promises: [
    "先講清楚現成軟件夠唔夠用，唔夠先建議訂造",
    "舊 Excel 及舊系統資料抽樣清洗，遷移後核對總數",
    "交付原始碼及文件，系統屬於你，唔會被綁死",
  ],
  whatsappMessage: "Hello ADWire，我想了解 CRM／ERP 系統導入，公司而家用緊 Excel／舊系統。",
  contactService: "系統/APP開發",
  heroImage: {
    src: "https://assets.adwire.com.hk/services/system-messy-to-system.jpg",
    alt: "散落的 Excel 表格及文件整合成一套客戶及訂單管理系統",
  },

  fit: {
    title: "30 秒自我檢查：你需要 CRM、ERP，定兩樣都要？",
    intro: "揀一個最似你公司現況的描述，我們會直接講建議。",
    options: [
      {
        label: "客人資料散晒，跟進靠同事記性",
        verdict: "fit",
        answer:
          "你需要的主要是 CRM：客戶檔案、查詢來源、跟進提醒、銷售進度。可以由 WhatsApp、網站表單同廣告查詢自動入資料，管理層一個畫面睇晒跟進情況。",
      },
      {
        label: "庫存、訂單同帳目對唔埋數",
        verdict: "fit",
        answer:
          "這是 ERP 範圍：採購、庫存、訂單、出貨同財務要連埋一齊。我們會先畫出你現時的單據流程，再決定用現成 ERP 加整合，定訂造只做你需要的模組。",
      },
      {
        label: "已經用緊現成軟件，但同其他系統唔通",
        verdict: "fit",
        answer:
          "好多公司唔需要換系統，只係需要接駁：例如網店訂單自動入會計軟件、WhatsApp 查詢自動入 CRM。Odoo、HubSpot、Zoho、Microsoft Dynamics 365 等有 API 的軟件，大部分都可以做資料對接及自動化。",
      },
      {
        label: "得幾個人，客人唔多",
        verdict: "fit",
        answer:
          "通常用現成 CRM 已經足夠，唔值得訂造。我們可以幫你揀軟件、設定欄位同跟進流程、搬舊資料，再教同事用，費用比訂造低好多。",
        href: "/blog/crm-system-selection-guide-hong-kong/",
        hrefLabel: "睇 CRM 選擇指南",
      },
      {
        label: "要大型集團級 ERP（多國、多公司、製造業 MRP）",
        verdict: "other",
        answer:
          "多國會計、製造業生產排程等大型 ERP 需要專門的 ERP 實施商。我們可以負責周邊系統，例如網店、客戶入口、WhatsApp 及 AI 工具同 ERP 的對接。",
        href: "/blog/erp-system-hong-kong-guide/",
        hrefLabel: "睇 ERP 系統指南",
      },
    ],
  },

  problems: {
    title: "公司想上 CRM／ERP，最常卡住的四件事",
    intro: "以下是客人來找我們之前最常講的情況：",
    items: [
      { icon: FileSpreadsheet, problem: "「幾個同事改同一份 Excel，成日撞數。」", answer: "資料集中喺一個資料庫，按角色設定權限，每次修改都有紀錄。" },
      { icon: Scale, problem: "「現成軟件功能太多，同事唔肯用。」", answer: "先由日常流程揀功能，只保留真正會用的畫面，上線前讓同事試用。" },
      { icon: Unplug, problem: "「網店、會計、WhatsApp 各自一套，要人手抄。」", answer: "用 API 把系統接駁，訂單、客人同付款資料自動同步。" },
      { icon: Users, problem: "「上次換系統，舊資料搬唔過去。」", answer: "遷移前抽樣清洗及試搬，正式遷移後逐項核對總數。" },
    ],
  },

  capabilities: {
    title: "我們可以設定、訂造及接駁的 CRM／ERP",
    intro: "以下平台我們都有設定或對接經驗。揀邊一套，視乎你的人數、流程及現有軟件；不肯定的話，先做免費需求整理。",
    items: [
      { icon: Users, title: "Microsoft Dynamics 365", desc: "適合已經用緊 Microsoft 365、需要較嚴格權限及審批的公司。負責欄位、流程、權限設定及與其他系統對接。", href: "/blog/hk-sme-crm-50-staff-dynamics-365-budget-guide/", tags: ["Dynamics 365 香港", "Outlook／Teams", "權限"] },
      { icon: Database, title: "Odoo", desc: "CRM、銷售、採購、庫存及會計同一平台，可以由一兩個模組開始。適合貿易、批發及零售公司。", href: "/blog/hk-trading-wholesale-erp-vendor-selection-guide/", tags: ["Odoo 香港", "ERP 系統", "進銷存"] },
      { icon: BarChart3, title: "HubSpot CRM", desc: "銷售跟進及市場推廣一齊管理，上手較快。負責銷售階段、表單、自動化及舊資料匯入。", tags: ["銷售跟進", "行銷自動化"] },
      { icon: ClipboardList, title: "Zoho CRM", desc: "功能與月費較平衡，適合人數較少、想先有基本客戶紀錄及報表的團隊。", tags: ["中小企 CRM", "報表"] },
      { icon: Code2, title: "訂造客戶管理系統", desc: "審批、佣金、租務或貸款等流程特別，現成軟件遷就不到，就按你的流程開發，不按人頭收授權費。", href: "/portfolio/loan-crm-system/", tags: ["客戶管理系統", "訂單管理系統"] },
      { icon: Plug, title: "CRM／ERP 整合", desc: "保留現有軟件，用 API 接駁會計、網店、POS、WhatsApp 及表單，資料自動同步。", href: "/services/whatsapp-api/", tags: ["WhatsApp CRM", "會計對接"] },
    ],
    footnote: "軟件授權月費以原廠公布為準，報價時會與我們的設定及開發費用分開列明。",
  },

  how: {
    title: "CRM／ERP 導入點樣進行",
    intro: "示意圖會跟住步驟變化：",
    steps: [
      { title: "梳理流程：由查詢到收錢", desc: "畫出客戶、訂單、庫存及財務的實際流程，搵出重複及出錯位。" },
      { title: "選型：現成、訂造定混合", desc: "比較現成軟件同訂造的成本及限制，寫成功能清單作報價依據。" },
      { title: "設定、開發及整合", desc: "現成軟件按流程設定；不足的部分訂造開發，並與會計、網店、WhatsApp 對接。" },
      { title: "遷移、培訓及上線", desc: "舊資料清洗遷移，同事試用驗收，上線後跟進調整。" },
    ],
  },

  deliverables: {
    title: "導入項目實際交付什麼",
    intro: "可以只做選型及整合，亦可以由零開發一套系統。",
    items: [
      { icon: ClipboardList, title: "流程圖及功能清單", desc: "按角色及使用場景寫清楚功能，作為報價及驗收依據。" },
      { icon: Scale, title: "選型建議及現成軟件設定", desc: "比較現成、訂造及混合方案；用現成軟件（例如 Odoo、HubSpot、Zoho、Dynamics 365）的話，我們負責設定欄位、流程、權限及自動化。" },
      { icon: Code2, title: "CRM／ERP 模組開發", desc: "客戶、查詢跟進、訂單、庫存、採購、報表等，按需要開發。" },
      { icon: Plug, title: "系統整合", desc: "連接會計軟件、網店、WhatsApp、支付及表單，減少人手抄寫。" },
      { icon: Database, title: "資料遷移", desc: "舊 Excel／舊系統資料清洗、去重、遷移及核對。" },
      { icon: GraduationCap, title: "培訓、文件及原始碼", desc: "同事培訓、操作手冊、部署文件及原始碼交付。" },
    ],
  },

  compare: {
    title: "現成 CRM／ERP、訂造，定兩者結合？",
    intro: "以下為一般比較，實際要按你的流程、人數及預算判斷。",
    columns: ["", "現成軟件（SaaS）", "訂造系統", "混合方案"],
    rows: [
      { item: "上線速度", values: ["快", "較慢（按功能）", "中等"] },
      { item: "貼合流程", values: ["要遷就軟件", "按你的流程設計", "核心用現成，特別流程訂造"] },
      { item: "長期費用", values: ["按用戶數月費，人多會貴", "一次開發＋維護費", "月費＋整合開發費"] },
      { item: "資料擁有權", values: ["存喺供應商", "屬於你", "視乎部分"] },
      { item: "較適合", values: ["標準流程、人數少", "流程特別、人數多", "已有軟件但要接駁"] },
    ],
    footnote: "我們會先評估現成軟件是否足夠；如果夠用，會直接建議你用現成方案。",
  },

  pricing: {
    title: "CRM／ERP 導入收費點計？",
    intro: "系統項目 HK$50,000 起，按以下因素報價，開始前會先寫清楚範圍：",
    factors: [
      { title: "模組數量", desc: "客戶、訂單、庫存、採購、報表……每個模組涉及畫面、資料及權限。" },
      { title: "整合數量", desc: "要接幾多套現有軟件，以及對方有冇開放 API。" },
      { title: "資料遷移", desc: "舊資料量及混亂程度；遷移往往佔項目兩成以上時間。" },
      { title: "用戶及權限", desc: "角色數目、審批層數及審計紀錄要求。" },
      { title: "上線方式", desc: "一次過上線，定分階段先上 CRM、後上 ERP。" },
      { title: "第三方費用", desc: "伺服器、現成軟件月費、WhatsApp 訊息費等以官方當時公布為準，報價時一併說明。" },
    ],
    note: "每個項目都會先做免費需求整理，報價逐項列明範圍及交付物。",
  },

  proof: {
    title: "真實系統項目",
    intro: "以下是已公開的項目，可以點入看做法和結果。",
    items: [
      { href: "/portfolio/loan-crm-system/", title: "貸款客戶管理系統", industry: "金融服務", stat: "-50%", statLabel: "行政工作時間", scope: "由 Excel 轉為訂造 CRM：客戶檔案、三層審批、還款提醒及報表。" },
      { href: "/portfolio/ecommerce-automation/", title: "網店客服及追單自動化", industry: "電商（童裝品牌）", stat: "-70%", statLabel: "客服工作量", scope: "WhatsApp API 整合及訂單追蹤流程，客人自助查單。" },
      { href: "/portfolio/ai-gemini-tools/", title: "AI 辦公助手", industry: "零售／企業服務", stat: "-65%", statLabel: "行政工作時間", scope: "庫存分析、客服草稿及銷售日報工具，接駁現有資料。" },
    ],
  },

  process: {
    title: "合作流程",
    intro: "以下為一般中小企項目時間，實際按範圍調整。",
    steps: [
      { title: "免費需求整理", desc: "了解現有流程、軟件及痛點。", duration: "約 1 星期" },
      { title: "流程圖及報價", desc: "功能清單、選型建議及逐項報價。", duration: "1–2 星期" },
      { title: "Prototype", desc: "先確認畫面及操作流程。", duration: "1–2 星期" },
      { title: "開發及整合", desc: "按里程碑交付，每階段可試用。", duration: "4–12 星期" },
      { title: "資料遷移及 UAT", desc: "試搬、核對、同事驗收。", duration: "1–3 星期" },
      { title: "上線及跟進", desc: "培訓、上線支援及調整。", duration: "上線後 1 個月" },
    ],
  },

  faqs: CRM_ERP_FAQS,

  related: [
    { href: "/blog/hk-sme-crm-50-staff-dynamics-365-budget-guide/", title: "50 人公司上線 CRM：Dynamics 365、HubSpot 與訂造", desc: "三條路線的實施週期及 3 年預算比較。" },
    { href: "/blog/hk-trading-wholesale-erp-vendor-selection-guide/", title: "貿易及批發公司點揀 ERP 供應商", desc: "選型清單、報價比較及合約要留意的位置。" },
    { href: "/blog/crm-system-selection-guide-hong-kong/", title: "香港 CRM 系統點揀", desc: "現成定訂造、收費同常見陷阱。" },
    { href: "/blog/erp-system-hong-kong-guide/", title: "香港 ERP 系統指南", desc: "貿易、零售及電商 ERP 要留意咩。" },
    { href: "/services/system/", title: "系統及 App 開發", desc: "訂造系統、Web App 及手機 App。" },
    { href: "/services/whatsapp-api/", title: "WhatsApp Business API", desc: "查詢自動入 CRM，多人共用號碼。" },
    { href: "/services/automation/", title: "企業流程自動化", desc: "減少人手抄寫及重複工序。" },
    { href: "/services/bud-fund/", title: "BUD 專項基金供應商", desc: "拓展市場的系統項目可考慮資助。" },
  ],

  finalCta: {
    title: "想上 CRM 或 ERP？先免費整理一次流程",
    desc: "WhatsApp 話我們知你而家用緊咩軟件、幾多同事、最頭痛邊個環節，我們會建議用現成、訂造定混合方案。",
  },
};
