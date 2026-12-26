import {
  Users, CalendarCheck, HeartHandshake, ClipboardList, Globe, ShieldCheck, FileText, Clock3, Split, Wrench,
} from "lucide-react";
import { NGO_SYSTEM_FAQS } from "@/lib/service-faqs/ngo-system";
import type { ServicePageData } from "./types";

/**
 * NGO 及社福機構系統 /services/ngo-system/（2026-12-14 新增）
 *
 * 事實來源：社署專項基金網頁及 Annex 1（2025-10 修訂）：5 億、2024 Q2 起五年、
 * IT 項目截止 2028-05-31；範圍包括顧問研究、系統規劃及升級、訂造軟件、網站提升、
 * SRAA／PIA、保養及雲端；設備及傢俬歸獎券基金。
 * 系統類型只寫負責人 2026-12-07 確認做過的（會員／NGO、預約、點名、HR 等）。
 * AVS 個案負責人 2026-12-14 確認可公開。
 */
export const NGO_SYSTEM_PAGE: ServicePageData = {
  key: "ngo-system",
  crumb: "NGO 系統開發",
  eyebrow: "社福機構・會員及義工系統・社署專項基金 IT 項目",
  h1: ["NGO 及社福機構系統開發", "由計劃書技術部分到上線評估"],
  lead:
    "為非牟利及社福機構開發會員、義工、活動報名、預約及內部管理系統，並協助社署專項基金 IT 項目的技術部分、預算及報價文件。申請由機構提交、由社署審批；上線前的保安風險評估（SRAA）及私隱影響評估（PIA）我們會配合安排。",
  promises: [
    "計劃書技術部分、預算及報價逐項列明",
    "按 SRAA 及 PIA 要求設計權限、紀錄及資料保留",
    "系統開發與設備分開列明，方便按不同基金申請",
  ],
  whatsappMessage: "Hello ADWire，我哋係 NGO，想了解系統開發同社署專項基金 IT 項目。",
  contactService: "系統/APP開發",
  heroImage: {
    src: "/services/consulting/consulting-discovery-interview.webp",
    alt: "機構同事與顧問討論服務流程及系統需要",
  },

  fit: {
    title: "30 秒自我檢查：你的機構適合點做？",
    intro: "揀一個最似你現在情況的描述：",
    options: [
      {
        label: "受資助 NGO，想用專項基金做系統",
        verdict: "fit",
        answer:
          "我們會先了解服務流程，再寫好計劃書的技術部分、預算及報價，並把 SRAA 及 PIA 放入時間表。IT 項目申請截止日期為 2028 年 5 月 31 日。",
      },
      {
        label: "會員、義工資料散落 Excel 同 WhatsApp",
        verdict: "fit",
        answer: "可以先整合成一個會員及義工系統，活動報名、出席及通知集中管理。",
      },
      {
        label: "非受資助機構，想自費或用其他基金",
        verdict: "maybe",
        answer: "可以先由最需要的模組開始，分期開發。其他可用資助可以先看資助總覽。",
        href: "/funding/",
        hrefLabel: "看機構資助總覽",
      },
      {
        label: "主要想做推廣、招募義工",
        verdict: "other",
        answer: "可以看 KOL 及社交媒體推廣。我們曾為義務工作發展局（AVS）策劃 KOL 推廣，帶來 300 名以上新義工。",
        href: "/services/kol/",
        hrefLabel: "看 KOL 推廣服務",
      },
    ],
  },

  problems: {
    title: "機構做系統項目，最常撞到的四件事",
    intro: "以下是機構同事最常講的情況：",
    items: [
      { icon: FileText, problem: "「計劃書技術部分唔知點寫。」", answer: "我們按服務流程整理功能、時間表及預算，機構同事負責服務目標及成效。" },
      { icon: ShieldCheck, problem: "「SRAA、PIA 唔知幾時做、點做。」", answer: "開發時已按要求設計權限、操作紀錄及資料保留，上線前配合評估。" },
      { icon: Split, problem: "「系統同電腦設備唔知點分開申請。」", answer: "報價把系統開發、保養及設備分開列明，方便按不同基金處理。" },
      { icon: Clock3, problem: "「批咗先發現供應商做唔切。」", answer: "按批核期限倒排里程碑，每階段有可檢查的交付物。" },
    ],
  },

  how: {
    title: "由計劃書到評估報告",
    intro: "示意圖會跟住步驟變化：",
    steps: [
      { title: "需求及計劃書技術部分", desc: "了解服務流程，整理功能、時間表及預算。" },
      { title: "機構提交，社署審批", desc: "按需要補充技術及報價資料；機構設立督導機制。" },
      { title: "開發及 SRAA／PIA", desc: "分階段開發及 UAT，上線前完成保安及私隱評估。" },
      { title: "上線及評估報告", desc: "培訓同事，提供中期及整體評估報告所需的技術資料。" },
    ],
  },

  deliverables: {
    title: "我們可以為機構做的系統",
    intro: "可以只做其中一個模組，亦可以分期擴展：",
    items: [
      { icon: Users, title: "會員及義工管理", desc: "會員資料、會籍續期、義工登記、服務時數紀錄。" },
      { icon: CalendarCheck, title: "活動報名及預約", desc: "網上報名、名額、出席點名、WhatsApp／電郵提醒。" },
      { icon: HeartHandshake, title: "捐款紀錄", desc: "捐款紀錄、收據及報表，權限按職位分開。" },
      { icon: ClipboardList, title: "內部管理", desc: "HR、考勤、物資及審批流程，每一步有操作紀錄。" },
      { icon: Globe, title: "網站提升", desc: "機構網站改版、無障礙設計及多語言內容。" },
      { icon: Wrench, title: "保養及雲端", desc: "按服務合約提供保養、備份及雲端服務。" },
    ],
  },

  compare: {
    title: "社署專項基金 IT 項目重點",
    intro: "以下為公開資料整理，實際要求以社署最新指引為準。",
    columns: ["", "內容"],
    rows: [
      { item: "基金規模及年期", values: ["5 億元，2024 年第二季起推行五年"] },
      { item: "IT 項目申請截止", values: ["2028 年 5 月 31 日"] },
      { item: "可資助範圍", values: ["顧問研究、IT 基建、系統規劃及升級、訂造軟件、網站提升、SRAA／PIA、保養及雲端"] },
      { item: "要求", values: ["配合社福界資訊科技策略；設督導機制；上線前完成 SRAA，涉及個人資料要做 PIA"] },
      { item: "不包括", values: ["工程、裝修、傢俬及設備（按《獎券基金手冊》處理）"] },
    ],
    footnote: "來源：社會福利署專項基金網頁及資助範圍（2025 年 10 月修訂）。",
  },

  pricing: {
    title: "NGO 系統收費點計？",
    intro: "AI 及系統項目 HK$50,000 起，按以下因素報價：",
    factors: [
      { title: "功能模組", desc: "會員、活動、捐款、HR……每個模組都涉及畫面、資料及權限。" },
      { title: "用戶角色", desc: "職員、義工、會員、管理層，權限越細工作量越大。" },
      { title: "資料遷移", desc: "舊 Excel 及舊系統資料的數量及整理程度。" },
      { title: "整合", desc: "WhatsApp、電郵、付款及會計系統。" },
      { title: "評估配合", desc: "SRAA 及 PIA 需要的文件及修正時間。" },
      { title: "保養期", desc: "按服務合約年期提供保養及雲端。" },
    ],
    note: "報價逐項列明，可直接放入計劃書；我們不保證資助審批結果。",
  },

  proof: {
    title: "非牟利機構及系統項目",
    intro: "部分機構項目因保密要求不作公開。",
    items: [
      { title: "義務工作發展局（AVS）義工招募", industry: "非牟利機構", stat: "300+", statLabel: "新增義工", scope: "KOL 推廣義工平台及義工獎項，合共 20 篇圖片帖及 IG Reels，總曝光約 20 至 30 萬。" },
      { href: "/portfolio/#mvp-lab", title: "自家研發與 MVP 原型", industry: "Web App / 原型", stat: "5 項", statLabel: "公開與內部原型", scope: "涵蓋 taxo 報稅導引、Makeup Match 配對 Demo、ThreadZ HK、義工工時及防騙工具原型。" },
      { href: "/portfolio/yorokobi-social-whatsapp/", title: "YOROKOBI SEO 與 WhatsApp API", industry: "美容中心 / 觀塘", stat: "+108%", statLabel: "28 日自然點擊 (GSC)", scope: "美容網站 SEO、社交內容管理及 WhatsApp API 查詢入口設定。" },
    ],
  },

  process: {
    title: "合作流程",
    intro: "實際時間視乎社署審批及項目範圍。",
    steps: [
      { title: "免費需求傾談", desc: "了解服務流程及現有工具。", duration: "約 1 小時" },
      { title: "計劃書技術部分", desc: "功能、時間表、預算及報價。", duration: "2–4 星期" },
      { title: "機構提交申請", desc: "我們協助補充技術資料。", duration: "按社署" },
      { title: "分階段開發", desc: "定期展示可試用版本。", duration: "按範圍" },
      { title: "SRAA／PIA 及上線", desc: "完成評估、UAT 及培訓。", duration: "2–4 星期" },
      { title: "保養及報告", desc: "保養及評估報告技術資料。", duration: "按合約" },
    ],
  },

  faqs: NGO_SYSTEM_FAQS,

  related: [
    { href: "/services/membership-system/", title: "會員系統", desc: "會員資料、積分、續期及活動報名。" },
    { href: "/funding/", title: "機構資助總覽", desc: "學校、NGO、商會及中小企可用的資助。" },
    { href: "/blog/ngo-tender-procurement-guide/", title: "NGO 系統採購指南", desc: "招標流程、報價文件及評分準備。" },
    { href: "/security/", title: "資訊安全及 PDPO", desc: "資料存放、權限、加密及外洩通報。" },
    { href: "/services/kol/", title: "KOL 推廣", desc: "義工招募、活動及籌款推廣。" },
    { href: "/vendor-info/", title: "供應商資料一覽", desc: "公司資料、團隊及可提供的採購文件。" },
  ],

  finalCta: {
    title: "準備專項基金 IT 項目？先整理需求",
    desc: "WhatsApp 話我們知機構的服務流程及想改善的地方，我們會建議系統範圍及報價方式。",
  },
};
