import {
  Users, Gift, Wallet, Bell, ClipboardList, PenTool, Code2, Database, CheckCircle2, FileCode,
  HeartHandshake, BarChart3,
} from "lucide-react";
import { MEMBERSHIP_SYSTEM_FAQS } from "@/lib/service-faqs/membership-system";
import type { ServicePageData } from "./types";

/**
 * 會員系統 landing page（2026-12-08 新增）
 * 對準 會員系統（~70／月）、會員管理系統、membership system，以及 GSC 已有曝光的
 * 「ngo會員 系統開發」「會員關係 系統開發」「會員系統 香港」。
 * 兩類客：品牌（積分、儲值、優惠）及 NGO／商會（會籍、續會、活動、捐款）。
 */
export const MEMBERSHIP_SYSTEM_PAGE: ServicePageData = {
  key: "membership-system",
  crumb: "會員系統開發",
  eyebrow: "會員系統・積分儲值・NGO 及商會會籍・WhatsApp 通知",
  h1: ["香港會員系統開發", "熟客、會員、捐款人一份紀錄"],
  lead:
    "為香港品牌、NGO、商會及協會訂造會員系統：會員資料、積分、儲值、會籍續期、活動報名及捐款紀錄集中管理，門市、網店及手機都用同一個會員編號。",
  promises: [
    "積分、等級及續會規則按你的計劃設計，不用遷就現成軟件",
    "可接 POS、網店、WhatsApp 及會計，資料不用人手抄",
    "會員資料歸你所有，按《私隱條例》設定權限及操作紀錄",
  ],
  whatsappMessage: "Hello ADWire，我想了解會員系統開發。",
  contactService: "系統/APP開發",
  heroImage: {
    src: "/services/membership-system/membership-card-points.webp",
    alt: "手機電子會員卡、積分及優惠券與後台會員紀錄同步的示意圖",
  },

  fit: {
    title: "30 秒自我檢查：你需要哪一類會員系統？",
    intro: "揀一個最似你現在情況的描述，我們會直接講會點做。",
    options: [
      {
        label: "品牌或連鎖店，想做積分、儲值及電子會員卡",
        verdict: "fit",
        answer:
          "第一期通常做會員登記、電子會員卡、積分及優惠券，並接門市 POS 及網店，讓同一個會員在任何渠道都儲到分。",
        href: "/services/pos-system/",
        hrefLabel: "看 POS 系統對接",
      },
      {
        label: "NGO、社福機構或商會，要管理會籍、續會及活動報名",
        verdict: "fit",
        answer:
          "可以做會員申請及審批、會籍類別、續會提醒、活動報名及出席紀錄，捐款及收據亦可一併管理。採購程序方面，我們熟悉報價及評分文件要求。",
        href: "/blog/ngo-tender-procurement-guide/",
        hrefLabel: "看 NGO 系統採購指南",
      },
      {
        label: "美容、健身或教育中心，要管理套票及預約",
        verdict: "fit",
        answer: "會員紀錄可以連同套票餘額、預約及到店紀錄一併管理，並用 WhatsApp 提醒預約及套票到期。",
      },
      {
        label: "會員只有幾百人，只需要簡單儲印花",
        verdict: "maybe",
        answer: "規模細的話，現成會員 App 或 POS 內建會員功能通常已足夠，成本低得多。我們會先比較，再決定是否需要訂造。",
        href: "/blog/membership-system-hong-kong/",
        hrefLabel: "看會員系統成本比較",
      },
      {
        label: "其實想做銷售跟進及客戶管理（B2B）",
        verdict: "other",
        answer: "B2B 客戶跟進較適合用 CRM 系統，重點是銷售階段、報價及跟進提醒，而不是積分。",
        href: "/services/crm-erp/",
        hrefLabel: "看 CRM／ERP 系統導入",
      },
    ],
  },

  problems: {
    title: "我們最常聽到的四個會員問題",
    intro: "會員計劃做得不好，問題通常出在資料分散：",
    items: [
      { icon: Users, problem: "「同一個會員，門市、網店、Excel 各有一份。」", answer: "統一會員編號，所有渠道的消費、積分及活動都寫入同一份紀錄。" },
      { icon: Gift, problem: "「積分同優惠要人手計，成日計錯。」", answer: "積分、等級及優惠券按規則自動計算，會員自己可以查餘額。" },
      { icon: Bell, problem: "「會籍到期都冇人提，續會率越來越低。」", answer: "到期前自動發 WhatsApp／電郵提醒，附網上續會及付款連結。" },
      { icon: BarChart3, problem: "「唔知邊類會員最有價值。」", answer: "按消費金額、頻率及活動出席分群，方便針對性推廣。" },
    ],
  },

  how: {
    title: "會員系統點運作：由登記到回頭",
    intro: "大部分項目都會經過以下四步，示意圖會跟住步驟變化。",
    steps: [
      { title: "登記：網上、門市或活動現場", desc: "會員用手機登記，資料直接進系統，取得電子會員卡。" },
      { title: "累積：消費、儲值及出席", desc: "門市 POS、網店及活動報名都記錄在同一個會員。" },
      { title: "回饋：積分、等級及優惠", desc: "按規則自動計算，生日禮、到期提醒自動發送。" },
      { title: "分析：會員分群及報表", desc: "活躍度、續會率及消費報表，支援針對性推廣。" },
    ],
  },

  deliverables: {
    title: "實際交付什麼",
    intro: "報價會逐項列明以下內容，避免開發中途才發現範圍不一致。",
    items: [
      { icon: ClipboardList, title: "會員計劃及功能清單", desc: "整理會籍類別、積分及等級規則、角色及權限。" },
      { icon: PenTool, title: "介面 Prototype", desc: "會員端及後台畫面先確認，再開始寫程式。" },
      { icon: Code2, title: "會員端及後台開發", desc: "電子會員卡、積分、儲值、續會、活動報名等模組。" },
      { icon: HeartHandshake, title: "POS、網店及 WhatsApp 對接", desc: "按對方 API 設定同步，消費及通知自動處理。" },
      { icon: Database, title: "舊會員資料遷移", desc: "Excel 或舊系統資料清洗、去重後匯入，並核對總數。" },
      { icon: CheckCircle2, title: "測試、培訓及上線", desc: "同事驗收及培訓，並提供操作說明。" },
    ],
  },

  compare: {
    title: "現成會員 App，還是訂造會員系統？",
    intro: "不是所有情況都需要訂造。以下是我們幫客人判斷的方法：",
    columns: ["", "現成會員 App／POS 內建", "訂造會員系統"],
    rows: [
      { item: "適合情況", values: ["標準積分或印花計劃", "規則特殊、NGO 會籍、要接多個系統"] },
      { item: "前期成本", values: ["低，按月付費", "較高，一次性開發費"] },
      { item: "長期成本", values: ["按會員數、門市或功能每月付費", "主要是主機及維護費"] },
      { item: "規則彈性", values: ["跟供應商既定功能", "按你的計劃設計"] },
      { item: "資料擁有權", values: ["存放在供應商平台，匯出受限", "資料和原始碼歸你所有"] },
    ],
    footnote: "如果現成方案已經夠用，我們會直接建議你用現成方案，不會為做而做。",
  },

  pricing: {
    title: "會員系統收費點計？",
    intro:
      "系統項目一般 HK$50,000 起，按功能及對接範圍報價。我們會先免費整理需求，再列出每期範圍；以下是影響報價的主要因素。",
    factors: [
      { title: "會員規則複雜度", desc: "積分、等級、儲值、套票、推薦獎賞，每多一種規則都要設計及測試。" },
      { title: "對接數量", desc: "POS、網店、WhatsApp、付款及會計，以及對方有沒有 API。" },
      { title: "會員端形式", desc: "手機網頁（PWA）、iOS／Android App，或只做後台。" },
      { title: "會員資料量", desc: "舊資料越多、重複越多，清洗及遷移時間越長。" },
      { title: "NGO 及商會功能", desc: "會籍審批、續會、活動報名、捐款收據及報表。" },
      { title: "私隱及權限", desc: "不同同事可查閱的範圍、操作紀錄及資料保存期。" },
    ],
    note:
      "第三方費用（主機、短訊、WhatsApp 訊息費、App Store 年費、付款手續費）由客戶直接付給供應商，報價只包含開發及服務費用。",
  },

  proof: {
    title: "相關的真實系統項目",
    intro: "會員系統的核心是客戶紀錄及跟進；以下是已公開、做法相近的項目。",
    items: [
      { href: "/portfolio/loan-crm-system/", title: "貸款客戶管理系統", industry: "金融服務", stat: "-50%", statLabel: "行政工作時間", scope: "整合客戶資料、申請及還款管理，減輕前線同事的重複工作。" },
      { href: "/portfolio/techstart-app-mvp/", title: "TechStart App MVP", industry: "初創企業", stat: "3 個月", statLabel: "完成 MVP 開發", scope: "手機 App MVP，包括地圖定位及即時通訊功能。" },
    ],
  },

  process: {
    title: "合作流程",
    intro: "每一步都有可檢查的交付物，不會做完才給你看。",
    steps: [
      { title: "免費需求傾談", desc: "了解會員計劃、現有資料及要接的系統。", duration: "約 1 小時" },
      { title: "需求整理及報價", desc: "整理規則、模組、時間表及報價。", duration: "1–2 星期" },
      { title: "Prototype 確認", desc: "會員端及後台畫面先確認。", duration: "1–3 星期" },
      { title: "分階段開發", desc: "先做登記、會員卡及積分，再加其他模組。", duration: "按範圍" },
      { title: "資料遷移及上線", desc: "舊會員資料匯入及核對，同事培訓後上線。", duration: "1–2 星期" },
      { title: "維護（可選）", desc: "按月維護及支援，或交由你的團隊接手。", duration: "持續" },
    ],
  },

  faqs: MEMBERSHIP_SYSTEM_FAQS,

  related: [
    { href: "/services/system/", title: "系統及 App 開發", desc: "CRM、POS、物業管理、預約、進銷存等系統類型一覽。" },
    { href: "/services/pos-system/", title: "POS 系統導入及對接", desc: "門市收銀與會員積分、網店庫存同步。" },
    { href: "/services/whatsapp-api/", title: "WhatsApp Business API", desc: "續會提醒、生日優惠及預約通知。" },
    { href: "/services/crm-erp/", title: "CRM／ERP 系統導入", desc: "B2B 客戶跟進及訂單管理。" },
    { href: "/blog/membership-system-hong-kong/", title: "會員系統成本比較", desc: "SaaS 月費、買斷與訂造開發怎樣揀。" },
    { href: "/blog/ngo-tender-procurement-guide/", title: "NGO 及社福機構系統採購", desc: "招標流程、報價文件同供應商評分點準備。" },
  ],

  finalCta: {
    title: "講清楚你的會員計劃，我們話你知可以點系統化",
    desc: "免費傾 30 分鐘，我們會回覆可行做法、第一期範圍和報價方式。現成方案已經夠用的話，我們會直接講。",
  },
};
