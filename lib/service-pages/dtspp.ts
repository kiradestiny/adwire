import {
  MessageCircle, FileText, BookOpen, Workflow, Users, BarChart3, Clock3, HelpCircle, Wallet, ShieldCheck,
} from "lucide-react";
import { DTSPP_FAQS } from "@/lib/service-faqs/dtspp";
import type { ServicePageData } from "./types";

/**
 * 數碼轉型支援先導計劃 2.0 /services/dtspp/（2026-12-14 新增）
 *
 * 關鍵字（Google Ads，香港，2026-11）：dtspp ~480／月、數碼轉型支援先導計劃 ~260。
 * 2026-12-11 政府公告及 BFAC 第 7/26 號文件。ADWire 未登記為 2.0 方案供應商。
 */
export const DTSPP_PAGE: ServicePageData = {
  key: "dtspp",
  crumb: "數碼轉型支援先導計劃 2.0",
  eyebrow: "DTSPP 2.0・中小企現成 AI 方案",
  h1: ["數碼轉型支援先導計劃 2.0", "先搞清楚用 AI 做咩，再揀方案"],
  lead:
    "數碼轉型支援先導計劃 2.0 涵蓋各行業的合資格中小企，資助選購現成 AI 及網絡安全方案，每家上限 HK$25,000。首批優先處理網絡安全方案。ADWire 尚未登記為計劃供應商，可另行提供自費工序分析及 AI 試點服務。",
  promises: [
    "講清楚 2.0 已公布同未公布的部分，唔會誇大",
    "先量度最花時間的工序，再決定用咩 AI 方案",
    "可以先由一個 SOP 開始，HK$1,500 起",
  ],
  whatsappMessage: "Hello ADWire，我想了解數碼轉型支援先導計劃 2.0，同埋我間公司可以點樣先用 AI。",
  contactService: "AI 企業轉型方案",
  heroImage: {
    src: "/services/consulting/consulting-technology-roadmap-review.webp",
    alt: "企業團隊檢視 AI 導入路線圖，準備數碼轉型項目",
  },

  fit: {
    title: "30 秒自我檢查：你而家應該點做？",
    intro: "揀一個最似你現在情況的描述：",
    options: [
      {
        label: "想了解 2.0 申請時間及自付金額",
        verdict: "maybe",
        answer:
          "2027 年 1 月起，數碼港會先邀請已完成社區AI保安掃描計劃的中小企申請現成網絡安全方案。其他批次請留意公告。",
        href: "/blog/dtspp-2-25000-sme-ai-cybersecurity-funding/",
        hrefLabel: "查看申請資格及資助試算器",
      },
      {
        label: "WhatsApp 查詢太多、文件入數太慢，想即刻用 AI",
        verdict: "fit",
        answer:
          "可以先做小型試點，例如 WhatsApp AI 客服、AI 文件處理，或者把一個 SOP 轉成 AI 助手。成本可控，亦可以幫你判斷之後揀咩方案。",
      },
      {
        label: "項目同拓展內地或海外市場有關",
        verdict: "other",
        answer: "可以了解 BUD 專項基金，網站、網店、App 及數碼推廣都屬常見措施。",
        href: "/services/bud-fund/",
        hrefLabel: "看 BUD 專項基金供應商頁",
      },
      {
        label: "我哋係學校、NGO 或商會",
        verdict: "other",
        answer: "DTSPP 針對中小企。學校、NGO 及商會有其他資助計劃，可以先看資助總覽。",
        href: "/funding/",
        hrefLabel: "看機構資助總覽",
      },
    ],
  },

  problems: {
    title: "中小企準備 DTSPP 2.0，最常卡住的四件事",
    intro: "以下是客人來找我們之前最常講的情況：",
    items: [
      { icon: HelpCircle, problem: "「唔知 AI 可以幫我做咩。」", answer: "先由日常最花時間的工序入手，例如重複查詢、報價、文件入數，再看 AI 做到邊部分。" },
      { icon: Clock3, problem: "「幾時輪到我申請？」", answer: "等待期間可以先做需求盤點及小型試點，到相關批次開放時已經知道要揀咩。" },
      { icon: Wallet, problem: "「怕買咗方案用唔着。」", answer: "先量度試點的使用率及節省時間，有數據先決定買邊個方案。" },
      { icon: ShieldCheck, problem: "「怕客人資料放入 AI 會出事。」", answer: "先定好邊類資料可以用、放喺邊、點樣覆核，對應私隱條例要求。" },
    ],
  },

  how: {
    title: "由揀方案到用得着",
    intro: "示意圖會跟住步驟變化：",
    steps: [
      { title: "揀方案：由痛點出發", desc: "列出最花人手的工序，判斷適合用咩類型的 AI 方案。" },
      { title: "核對資格及價錢", desc: "按數碼港公布的資格、方案及價錢比較。" },
      { title: "導入：設定及培訓", desc: "連接現有工具（WhatsApp、Google Sheet、會計軟件），培訓同事使用。" },
      { title: "持續使用及調整", desc: "量度使用率及節省的時間，按數據調整設定。" },
    ],
  },

  deliverables: {
    title: "可先自費試行的 AI 項目",
    intro: "以下項目都可以自費先做小型試點，亦可以作為日後揀方案的參考：",
    items: [
      { icon: MessageCircle, title: "WhatsApp AI 客服", desc: "自動回覆常見查詢、分流及預約提醒，複雜問題轉真人。" },
      { icon: Workflow, title: "SOP 轉 AI 助手", desc: "把一個工作流程寫成 AI 助手，每個 SOP HK$1,500 起。" },
      { icon: FileText, title: "AI 文件處理", desc: "發票、收據、表格自動讀取及入數，減少人手輸入。" },
      { icon: BookOpen, title: "AI 知識庫", desc: "公司產品資料、政策及常見問題，同事一問就答。" },
      { icon: Users, title: "同事培訓", desc: "按崗位設計例子，學完即刻用得着。" },
      { icon: BarChart3, title: "使用數據", desc: "記錄使用率及節省時間，作為之後選方案的依據。" },
    ],
  },

  compare: {
    title: "第一期同 2.0 有咩分別？",
    intro: "2.0 每家企業最多可獲批一個項目。以下按 2026 年 12 月公布的安排比較，實際以數碼港指引為準。",
    columns: ["", "第一期（參考）", "2.0（截至 2026 年 12 月）"],
    rows: [
      { item: "對象", values: ["餐飲、零售，其後擴展至旅遊及個人服務業中小企", "所有行業的合資格中小企"] },
      { item: "資助方案", values: ["預先評審的現成數碼方案", "獲納入計劃的現成 AI 及網絡安全方案"] },
      { item: "資助比例及上限", values: ["1:1 配對，每間最多 HK$50,000", "政府與企業按 1 比 3 配對，每家最多 HK$25,000"] },
      { item: "方案供應商", values: ["預先登記，須提交客戶參考及財務報表", "預先登記，由數碼港評估資歷、能力、價錢及實施安排"] },
      { item: "身份認證", values: ["—", "數碼企業身份（CorpID）"] },
    ],
    footnote: "資料來源為 2026 年 12 月 11 日政府公告、方便營商諮詢委員會第 7/26 號文件及數碼港第一期方案供應商指南。",
  },

  pricing: {
    title: "AI 試點收費點計？",
    intro: "按範圍報價，以下是影響價錢的主要因素：",
    factors: [
      { title: "SOP 轉 AI 助手", desc: "每個 SOP HK$1,500 起，一個流程即一個單位。" },
      { title: "AI 系統及整合", desc: "AI 客服、文件處理、知識庫等 HK$50,000 起，按功能及整合報價。" },
      { title: "連接現有工具", desc: "WhatsApp、會計軟件、網店等，要接幾多個系統。" },
      { title: "資料量及質素", desc: "文件數量、格式是否統一，影響設定時間。" },
      { title: "培訓人數", desc: "按部門及人數安排工作坊。" },
      { title: "AI 用量", desc: "AI 模型用量由第三方收取，報價時列出預估範圍。" },
    ],
    note: "以上均為自費服務。方案資格以數碼港公布為準，我們不保證任何資助申請結果。",
  },

  proof: {
    title: "真實 AI 及自動化項目",
    intro: "以下是已公開的項目，可以點入看做法和結果。不代表該項目有申請資助。",
    items: [
      { href: "/portfolio/#mvp-lab", title: "自家研發與 MVP 原型", industry: "Web App / 原型", stat: "5 項", statLabel: "公開與內部原型", scope: "涵蓋 taxo 報稅導引、Makeup Match 配對 Demo、ThreadZ HK、義工工時及防騙工具原型。" },
      { href: "/portfolio/heyami-shopify-seo-cro/", title: "HEYAMI Shopify SEO／GEO", industry: "食品飲品 / 電商", stat: "+145%", statLabel: "28 日自然曝光 (GSC)", scope: "Shopify 內容架構、圖片 SEO 及雙語茶飲人格互動導購；最新 28 日點擊由 164 升至 262。" },
      { href: "/portfolio/yorokobi-social-whatsapp/", title: "YOROKOBI SEO 與 WhatsApp API", industry: "美容中心 / 觀塘", stat: "+108%", statLabel: "28 日自然點擊 (GSC)", scope: "美容網站 SEO、社交內容管理及 WhatsApp API 查詢入口設定。" },
    ],
  },

  process: {
    title: "合作流程",
    intro: "每一步都有可以檢查的交付物：",
    steps: [
      { title: "免費傾談", desc: "了解業務及最花時間的工序。", duration: "約 30 分鐘" },
      { title: "工序盤點", desc: "列出可以用 AI 處理的部分及預期效果。", duration: "約 1 星期" },
      { title: "試點報價", desc: "列明範圍、交付物及價錢。", duration: "2–3 日" },
      { title: "設定及整合", desc: "連接現有工具，測試準確度。", duration: "1–4 星期" },
      { title: "培訓及上線", desc: "同事實際操作，正式使用。", duration: "1 星期" },
      { title: "量度及調整", desc: "按使用數據調整。", duration: "持續" },
    ],
  },

  faqs: DTSPP_FAQS,

  related: [
    { href: "/funding/", title: "機構資助總覽", desc: "中小企、學校、NGO、商會及培訓資助，邊部分我們可以做。" },
    { href: "/blog/dtspp-2-25000-sme-ai-cybersecurity-funding/", title: "DTSPP 2.0 資助試算及申請資格", desc: "試算企業自付金額，參考十個行業的 AI 應用例子。" },
    { href: "/services/bud-fund/", title: "BUD 專項基金供應商", desc: "拓展內地及海外市場的營銷及技術措施。" },
    { href: "/services/whatsapp-api/", title: "WhatsApp Business API", desc: "多人共用號碼、自動回覆及分流。" },
    { href: "/services/ai/", title: "企業 AI 應用開發", desc: "AI Agent、RAG 知識庫、AI 客服。" },
    { href: "/services/ai-training/", title: "企業 AI 培訓", desc: "Copilot 及 AI 工作坊，按崗位設計。" },
  ],

  finalCta: {
    title: "準備申請 DTSPP 2.0？先了解 AI 可以幫你做咩",
    desc: "WhatsApp 話我們知你最花時間的工序，我們會建議可以先試的 AI 項目及大概成本。",
  },
};
