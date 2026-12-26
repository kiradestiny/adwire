import {
  CalendarCheck, Lock, Receipt, Database, ClipboardList, PenTool, Code2, ShieldCheck,
  CheckCircle2, Globe, Stethoscope, Plug, Leaf,
} from "lucide-react";
import { HEALTHCARE_FAQS } from "@/lib/service-faqs/healthcare";
import type { ServicePageData } from "./types";

/**
 * 診所管理系統（2026-12-08 由舊手寫頁轉為統一模板）
 * 合規說明：只講系統如何協助診所履行責任，不提供法律或醫療意見。
 * 細節（預約、病歷權限、收費對賬、合規、整合）已在 SERVICE_DEEP_DIVE.healthcare。
 */
export const HEALTHCARE_PAGE: ServicePageData = {
  key: "healthcare",
  crumb: "診所管理系統",
  eyebrow: "診所預約・電子病歷・收費對賬・診所網站",
  h1: ["診所管理系統", "預約、病歷、收費一次過理順"],
  lead:
    "為香港西醫、中醫、牙科、醫美及理療診所訂造診所管理系統：線上預約及到診提醒、電子病歷權限及操作日誌、收費及保險對賬，並可與 POS、會計及 WhatsApp 對接。原始碼及資料歸診所所有。",
  promises: [
    "按診所實際流程設計，不硬套通用軟件",
    "權限、操作日誌及備份還原在設計階段已納入",
    "分階段交付及驗收，上線後支援範圍寫入合約",
  ],
  whatsappMessage: "你好 ADWire，我想了解診所管理系統方案。",
  contactService: "系統/APP開發",
  heroImage: {
    src: "/services/healthcare/clinic-reception-patient-flow.webp",
    alt: "診所接待處處理預約、登記與輪候的情況",
  },

  fit: {
    title: "30 秒自我檢查：你的診所需要哪一部分？",
    intro: "揀一個最似你現在情況的描述，我們會直接講會點做。",
    options: [
      {
        label: "電話同 WhatsApp 預約分散記錄，經常漏改期",
        verdict: "fit",
        answer: "先做預約及排班模組：病人可按醫生、服務及時段自行預約，系統集中記錄並發送到診提醒，可與電話預約並行。",
      },
      {
        label: "病歷用紙本或 Excel，難以控制邊個睇得",
        verdict: "fit",
        answer: "電子病歷按角色設定查閱、修改及匯出權限，並記錄操作日誌；舊資料先抽樣核對再遷移。",
      },
      {
        label: "收費、發票同保險索償靠人手對數",
        verdict: "fit",
        answer: "收費單、發票及保險索償集中記錄，日結、月結及按醫生／項目的報表自動生成，可匯出交會計。",
      },
      {
        label: "中醫或理療診所，要管理療程及套票",
        verdict: "fit",
        answer: "可加入針灸／推拿療程記錄、套票餘額及覆診安排，並用 WhatsApp 提醒。",
        href: "/services/membership-system/",
        hrefLabel: "看會員及套票系統",
      },
      {
        label: "只想要一個診所網站吸新症",
        verdict: "other",
        answer: "只需要網站的話，範圍及費用都低得多；網站可加線上預約入口，日後再接系統。",
        href: "/services/web/",
        hrefLabel: "看網頁設計",
      },
    ],
  },

  problems: {
    title: "診所日常面對的實際困難",
    intro: "前線最花時間的，往往是重複抄寫及對數：",
    items: [
      { icon: CalendarCheck, problem: "「預約喺電話、WhatsApp、簿仔，改期成日漏。」", answer: "預約集中一處，改期、取消及候補狀態一目了然，到診前自動提醒。" },
      { icon: Lock, problem: "「病歷同化驗報告，唔知邊個睇過。」", answer: "按角色設定權限，每次查閱及修改都有時間及人員紀錄。" },
      { icon: Receipt, problem: "「月結要逐張單對保險索償。」", answer: "收費、發票及索償項目集中記錄，對賬報表自動出。" },
      { icon: Database, problem: "「舊系統資料搬唔走，供應商又搵唔到人。」", answer: "先評估舊資料完整性，清洗後遷移並核對；原始碼及帳戶交付給診所。" },
    ],
  },

  how: {
    title: "診所系統點運作：由預約到對賬",
    intro: "大部分項目都會經過以下四步，示意圖會跟住步驟變化。",
    steps: [
      { title: "預約：線上、電話及現場並行", desc: "按醫生、診症室及服務類型設定時段，自動提醒。" },
      { title: "診症：電子病歷及覆診紀錄", desc: "過敏及用藥紀錄結構化儲存，權限分級。" },
      { title: "收費：發票及保險索償", desc: "支援現金及電子支付，索償項目自動記錄。" },
      { title: "報表：日結、月結及對賬", desc: "按醫生、項目統計收入，可匯出交會計。" },
    ],
  },

  deliverables: {
    title: "實際交付什麼",
    intro: "報價會逐項列明以下內容及不包括的項目。",
    items: [
      { icon: ClipboardList, title: "需求訪談及功能清單", desc: "按服務類型、醫生數目及流程整理模組及權限。" },
      { icon: PenTool, title: "介面 Prototype", desc: "接待處、醫生及管理層畫面先確認。" },
      { icon: Code2, title: "系統開發", desc: "預約排班、電子病歷、收費對賬等模組分階段交付。" },
      { icon: ShieldCheck, title: "權限、日誌及備份", desc: "角色權限、操作日誌、資料保留設定、傳輸加密及備份還原測試。" },
      { icon: Database, title: "舊資料遷移", desc: "Excel 或舊系統資料清洗、去重後遷移，並核對紀錄。" },
      { icon: CheckCircle2, title: "培訓及上線支援", desc: "同事培訓、操作說明，上線後支援範圍寫入合約。" },
    ],
  },

  capabilities: {
    title: "診所系統服務範疇",
    intro: "可以按需要揀其中幾項，分期推行。",
    items: [
      { icon: CalendarCheck, title: "預約及排班系統", desc: "線上／電話預約、醫生排班、SMS 或 WhatsApp 到診提醒。", tags: ["診所預約系統", "到診提醒"] },
      { icon: Stethoscope, title: "電子病歷（EMR）", desc: "病歷及覆診紀錄、過敏與用藥紀錄、權限分級、操作日誌。", tags: ["EMR", "病歷系統"] },
      { icon: Receipt, title: "收費及對賬", desc: "收費單、發票、保險索償對賬、日結月結報表。", tags: ["診所收費", "保險索償"] },
      { icon: Globe, title: "診所網站及預約轉化", desc: "服務與醫生介紹、線上預約入口、SEO／GEO。", href: "/services/web/", tags: ["診所網站", "SEO"] },
      { icon: Leaf, title: "中醫及理療診所管理", desc: "針灸／推拿療程記錄、套票、覆診安排。", tags: ["中醫診所系統", "理療"] },
      { icon: Plug, title: "系統整合", desc: "與 POS、會計、化驗所系統及 WhatsApp 對接，可行性先實測確認。", href: "/services/whatsapp-api/", tags: ["API 整合", "WhatsApp"] },
    ],
    footnote: "ADWire 提供系統功能，協助診所履行其自身責任，不提供法律或醫療意見；個別情況請諮詢專業意見。",
  },

  compare: {
    title: "現成診所軟件，還是訂造？",
    intro: "兩者都有適用情況，以下是我們幫診所判斷的方法：",
    columns: ["", "現成診所軟件", "訂造診所系統"],
    rows: [
      { item: "適合情況", values: ["單一診所、標準流程", "多分店、特殊療程或要接現有系統"] },
      { item: "前期成本", values: ["低，按月付費", "較高，一次性開發費"] },
      { item: "長期成本", values: ["按醫生或分店每月付費", "主要是主機及維護費"] },
      { item: "資料擁有權", values: ["存放在供應商平台，匯出受限", "資料和原始碼歸診所所有"] },
    ],
    footnote: "如果現成軟件已經夠用，我們會直接建議你用現成方案。",
  },

  pricing: {
    title: "診所系統收費點計？",
    intro: "系統項目一般 HK$50,000 起，按模組及整合範圍報價。我們會先做需求訪談，再列出每期範圍；以下是影響報價的主要因素。",
    factors: [
      { title: "模組數量", desc: "預約、病歷、收費、網站、套票，每個模組都涉及畫面、資料及權限。" },
      { title: "醫生及分店數目", desc: "多醫生、多診症室及多分店的排班及報表較複雜。" },
      { title: "整合範圍", desc: "POS、會計、化驗所及 WhatsApp，以及對方有沒有 API。" },
      { title: "舊資料", desc: "舊系統或 Excel 資料的數量及整齊程度；紙本需先輸入。" },
      { title: "合規設計", desc: "權限分級、操作日誌、資料保留及備份還原要求。" },
      { title: "裝置", desc: "接待處電腦、平板或手機使用的介面調整及測試。" },
    ],
    note: "第三方費用（主機、短訊、WhatsApp 訊息費、付款手續費）由診所直接付給供應商，報價只包含開發及服務費用。",
  },

  proof: {
    title: "相關的真實項目",
    intro: "以下是已公開、與診所營運相關的項目。",
    items: [
      { href: "/portfolio/wellness-medical-seo-geo/", title: "Wellness Service 醫美 SEO", industry: "醫美 / 銅鑼灣診所", stat: "+70.6%", statLabel: "28 日自然點擊 (GSC)", scope: "療程內容更新、15 題跨療程 FAQ 及 GA4 查詢追蹤，平均排名進步 7.9 位。" },
      { href: "/portfolio/yorokobi-social-whatsapp/", title: "YOROKOBI SEO 與 WhatsApp API", industry: "美容中心 / 觀塘", stat: "+108%", statLabel: "28 日自然點擊 (GSC)", scope: "美容網站 SEO、社交內容管理及 WhatsApp API 查詢入口設定。" },
      { href: "/portfolio/#mvp-lab", title: "自家研發與 MVP 原型", industry: "Web App / 原型", stat: "5 項", statLabel: "公開與內部原型", scope: "涵蓋 taxo 報稅導引、Makeup Match 配對 Demo、ThreadZ HK、義工工時及防騙工具原型。" },
    ],
  },

  process: {
    title: "導入流程",
    intro: "可以先讓部分病人試用，再逐步推廣。",
    steps: [
      { title: "免費需求傾談", desc: "了解診所類型、醫生數目、現有流程及痛點。", duration: "約 1 小時" },
      { title: "需求整理及報價", desc: "功能清單、交付內容及不包括的項目。", duration: "1–2 星期" },
      { title: "Prototype 確認", desc: "接待處及醫生畫面先確認。", duration: "1–3 星期" },
      { title: "分階段開發", desc: "先做最痛的模組，定期展示進度。", duration: "按範圍" },
      { title: "試用、培訓及上線", desc: "真實裝置測試、同事培訓及資料遷移。", duration: "2–4 星期" },
      { title: "維護（可選）", desc: "按月維護及支援，或由診所團隊接手。", duration: "持續" },
    ],
  },

  faqs: HEALTHCARE_FAQS,

  related: [
    { href: "/services/system/", title: "系統及 App 開發", desc: "CRM、會員、POS、預約等系統類型一覽。" },
    { href: "/services/membership-system/", title: "會員及套票系統", desc: "療程套票、積分及續會提醒。" },
    { href: "/services/whatsapp-api/", title: "WhatsApp Business API", desc: "到診提醒及覆診通知。" },
    { href: "/services/seo/", title: "SEO 及 GEO", desc: "診所網站在 Google 及 AI 搜尋被搵到。" },
    { href: "/blog/clinic-management-system-hong-kong/", title: "診所管理系統如何選擇", desc: "預約、病歷、收費與合規指南。" },
    { href: "/blog/google-ads-medical-aesthetics-policy-hong-kong-2027/", title: "2027 醫美廣告指南", desc: "Google Ads 拒登、MDACS 表列及診所牌照新規。" },
  ],

  finalCta: {
    title: "講清楚你診所每日最花時間的三件事，我們話你知可以點改",
    desc: "免費傾 30 分鐘，我們會回覆可行做法、第一期範圍和報價方式。現成軟件已經夠用的話，我們會直接講。",
  },
};
