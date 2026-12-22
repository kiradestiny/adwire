import {
  CreditCard, Boxes, Users, Store, ClipboardList, Plug, Database, CheckCircle2, FileCode,
  RefreshCcw, ReceiptText, BarChart3,
} from "lucide-react";
import { POS_SYSTEM_FAQS } from "@/lib/service-faqs/pos-system";
import type { ServicePageData } from "./types";

/**
 * POS／收銀系統 landing page（2026-12-08 新增）
 * 對準 pos system（~880／月）、pos系統（~720）、收銀系統（~70）。
 * 第一頁被 Eats365、Storeberry 等 SaaS 佔據，所以定位唔係「賣 POS」，
 * 而係「揀 POS＋接通網店、會員、庫存、會計」，有特殊流程先訂造。
 * 第三方月費及手續費一律不印，請客人以供應商報價為準。
 */
export const POS_SYSTEM_PAGE: ServicePageData = {
  key: "pos-system",
  crumb: "POS 系統導入及對接",
  eyebrow: "POS 系統・收銀系統・網店同步・會員及庫存",
  h1: ["香港 POS 系統導入及對接", "門市、網店、會員同一盤數"],
  lead:
    "POS 不只是收錢出單。我們幫香港零售及餐飲商戶揀合適的 POS／收銀系統，再把它與網店、會員、庫存及會計接通；現成 POS 做不到的流程，可以訂造收銀介面或中間層。",
  promises: [
    "先按店型、分店數及付款方式比較方案，不綁定任何 POS 品牌",
    "門市與網店庫存、會員積分、銷售報表自動同步",
    "第三方月費由你直接付給供應商，我們不在中間加價",
  ],
  whatsappMessage: "Hello ADWire，我想了解 POS 系統導入及對接。",
  contactService: "系統/APP開發",
  heroImage: {
    src: "/services/pos-system/pos-system-store-sync.webp",
    alt: "門市收銀機、網店、會員及庫存資料同步到同一個後台的示意圖",
  },

  fit: {
    title: "30 秒自我檢查：你要的是新 POS，還是把 POS 接通？",
    intro: "揀一個最似你現在情況的描述，我們會直接講會點做。",
    options: [
      {
        label: "門市和網店庫存經常對不上，要人手改數",
        verdict: "fit",
        answer:
          "這是最常見的 POS 對接問題。我們會先確認你現有 POS 及網店平台有沒有 API，再設定雙向同步：門市賣出一件，網店庫存即時扣減，反之亦然。",
      },
      {
        label: "會員在門市和網店是兩套紀錄，積分不通用",
        verdict: "fit",
        answer:
          "可以把會員資料統一到一個地方（POS 內建會員、CRM 或訂造會員系統），門市及網店都用同一個會員編號儲分及兌換。",
        href: "/services/membership-system/",
        hrefLabel: "看會員系統",
      },
      {
        label: "準備開新店，未知揀哪一個 POS",
        verdict: "fit",
        answer:
          "我們會按你的店型（零售或餐飲）、分店數、付款方式（八達通、轉數快、信用卡、電子錢包）及要接的平台，列出兩三個合適方案的取捨，你再自行向供應商取報價。",
      },
      {
        label: "流程特殊，現成 POS 做不到（例如租賃、套票、按金、維修單）",
        verdict: "maybe",
        answer:
          "可以訂造收銀介面或在現成 POS 旁邊加一個中間層。先確認特殊流程佔每日交易幾多，佔少數的話，通常用現成 POS 加小型附加系統已足夠，成本低得多。",
      },
      {
        label: "只想要一部收款機，接受卡及電子錢包",
        verdict: "other",
        answer: "你需要的是收款機及商戶收款服務，直接向銀行或收款服務商申請即可，不需要系統開發。",
        href: "/blog/pos-system-hong-kong-total-cost/",
        hrefLabel: "看 POS 月費與買斷成本比較",
      },
    ],
  },

  problems: {
    title: "我們最常聽到的四個 POS 問題",
    intro: "商戶來找我們時，問題通常不在收銀本身，而在收銀之後的資料：",
    items: [
      { icon: RefreshCcw, problem: "「網店賣出咗，門市仲以為有貨。」", answer: "門市 POS 與網店庫存雙向同步，賣出即扣，減少超賣及人手改數。" },
      { icon: Users, problem: "「熟客喺網店同門市係兩個人。」", answer: "統一會員編號，積分、優惠券及消費紀錄跨渠道通用。" },
      { icon: ReceiptText, problem: "「每晚收舖要抄數入 Excel 再交會計。」", answer: "銷售及付款資料自動匯出或同步到會計系統，日結報表自動生成。" },
      { icon: BarChart3, problem: "「幾間分店，要等月尾先知邊間賺錢。」", answer: "各分店銷售、毛利及存貨集中到同一個報表，管理層每日都看到。" },
    ],
  },

  how: {
    title: "POS 對接點運作：由收銀機到一個後台",
    intro: "大部分項目都會經過以下四步，示意圖會跟住步驟變化。",
    steps: [
      { title: "收銀：門市、平板或手機落單", desc: "沿用你揀的 POS，支援本地常用付款方式。" },
      { title: "同步：庫存與網店即時對齊", desc: "透過 API 或排程，把貨品、價錢及庫存在 POS 與網店之間同步。" },
      { title: "會員：同一個熟客，同一份紀錄", desc: "門市及網店消費寫入同一個會員紀錄，積分及優惠通用。" },
      { title: "報表：分店及會計數字自動出", desc: "日結、分店比較及會計匯出自動生成。" },
    ],
  },

  deliverables: {
    title: "實際交付什麼",
    intro: "報價會逐項列明以下內容；POS 軟件及硬件由你直接向供應商購買。",
    items: [
      { icon: ClipboardList, title: "POS 需求及選型建議", desc: "按店型、分店、付款及要接的平台，比較兩三個方案的功能及限制。" },
      { icon: Plug, title: "網店及會計對接", desc: "Shopify、SHOPLINE、自建網店及常用會計軟件，按對方 API 設定同步。" },
      { icon: Users, title: "會員及積分整合", desc: "統一會員編號及積分規則，可接 WhatsApp 通知。" },
      { icon: Database, title: "貨品及會員資料遷移", desc: "舊 POS 或 Excel 的貨品、條碼及會員資料清洗後匯入，並核對總數。" },
      { icon: CheckCircle2, title: "測試及開店支援", desc: "上線前用真實交易測試同步及報表，開店首星期跟進問題。" },
      { icon: FileCode, title: "訂造模組（如需要）", desc: "租賃、按金、套票、維修單等特殊流程，可訂造附加系統。" },
    ],
  },

  compare: {
    title: "現成雲端 POS、買斷 POS，還是訂造？",
    intro: "大部分商戶用現成 POS 已足夠；以下是我們幫客人判斷的方法：",
    columns: ["", "現成雲端 POS", "買斷／本地 POS", "訂造或中間層"],
    rows: [
      { item: "適合情況", values: ["標準零售或餐飲流程", "網絡不穩定、想資料留在店內", "流程特殊或要接多個系統"] },
      { item: "前期成本", values: ["低，按月付費", "一次性授權及硬件", "一次性開發費"] },
      { item: "長期成本", values: ["按分店／裝置每月付費", "維護及升級費", "主機及維護費"] },
      { item: "與網店、會員對接", values: ["視乎平台有沒有現成整合", "通常較封閉", "按需要設計"] },
      { item: "資料擁有權", values: ["存放在供應商平台", "存放在店內電腦", "歸你所有"] },
    ],
    footnote: "第三方 POS 月費、硬件及交易手續費以供應商報價為準；我們不收佣金，不會因此偏向任何品牌。",
  },

  pricing: {
    title: "POS 對接及訂造收費點計？",
    intro:
      "POS 軟件本身由你直接付給供應商。我們收的是選型、對接及訂造的費用：系統項目一般 HK$50,000 起，單純選型建議可以先免費傾。以下是影響報價的因素。",
    factors: [
      { title: "要接幾多個平台", desc: "只接網店，還是同時接會計、會員、外賣平台及 WhatsApp。" },
      { title: "對方有沒有 API", desc: "有公開 API 可以即時同步；沒有的話要用檔案匯入，可靠度較低。" },
      { title: "分店及倉庫數量", desc: "多分店、多倉庫的庫存調撥及報表，設計及測試工作量較大。" },
      { title: "貨品及會員資料量", desc: "SKU、條碼及會員紀錄越多越亂，資料清洗時間越長。" },
      { title: "特殊流程", desc: "租賃、按金、套票、維修單等現成 POS 未有的功能。" },
      { title: "上線安排", desc: "是否要在不停業的情況下切換，及需要幾多現場支援。" },
    ],
    note:
      "第三方費用（POS 月費、硬件、交易手續費、網店平台費）由你直接支付給供應商，報價只包含 ADWire 的服務費用。範圍以外的新功能會先報價再做。",
  },

  proof: {
    title: "相關的真實系統項目",
    intro: "POS 對接涉及庫存、客戶資料及報表；以下是已公開、做法相近的項目。",
    items: [
      { href: "/portfolio/ai-gemini-tools/", title: "AI 辦公助手", industry: "零售／企業服務", stat: "-65%", statLabel: "行政工作時間", scope: "度身開發庫存分析、客服草稿及銷售日報三款內部工具。" },
      { href: "/portfolio/loan-crm-system/", title: "貸款客戶管理系統", industry: "金融服務", stat: "-50%", statLabel: "行政工作時間", scope: "整合客戶資料、申請及還款管理，減輕前線同事的重複工作。" },
    ],
  },

  process: {
    title: "合作流程",
    intro: "盡量不影響營業：先測試、後切換。",
    steps: [
      { title: "免費需求傾談", desc: "了解店型、分店、現有 POS 及網店，判斷要換 POS 還是只需對接。", duration: "約 1 小時" },
      { title: "選型及報價", desc: "列出方案取捨、對接範圍、時間表及報價。", duration: "1–2 星期" },
      { title: "資料整理", desc: "貨品、條碼及會員資料清洗，設定同步規則。", duration: "1–3 星期" },
      { title: "對接及測試", desc: "在測試環境用真實交易測試同步、會員及報表。", duration: "按範圍" },
      { title: "切換及開店支援", desc: "安排在非繁忙時段切換，首星期密切跟進。", duration: "1 星期" },
      { title: "維護（可選）", desc: "平台更新 API 時跟進調整，或交由你的團隊接手。", duration: "持續" },
    ],
  },

  faqs: POS_SYSTEM_FAQS,

  related: [
    { href: "/services/system/", title: "系統及 App 開發", desc: "CRM、會員、物業管理、預約、進銷存等系統類型一覽。" },
    { href: "/services/membership-system/", title: "會員系統開發", desc: "積分、儲值、會籍及 WhatsApp 通知，門市網店通用。" },
    { href: "/services/crm-erp/", title: "CRM／ERP 系統導入", desc: "訂單、庫存及會計集中管理，現成軟件設定或訂造。" },
    { href: "/services/web/", title: "網頁設計及網店", desc: "網店與門市 POS 庫存同步。" },
    { href: "/blog/pos-system-hong-kong-total-cost/", title: "POS 月費 vs 買斷：3 年總成本", desc: "香港店主揀 POS 前應計清楚的成本。" },
    { href: "/blog/shopline-shopify-fee-creep-when-to-self-host/", title: "Shopline／Shopify 收費越來越貴？", desc: "幾時應考慮自建網店。" },
  ],

  finalCta: {
    title: "講清楚你現在點收銀、點對數，我們話你知可以點接通",
    desc: "免費傾 30 分鐘，我們會回覆要換 POS 還是只需對接、大約範圍和報價方式。現成方案已經夠用的話，我們會直接講。",
  },
};
