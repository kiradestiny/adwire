import {
  GraduationCap, Bot, Workflow, ShieldCheck, Users, FileText, HelpCircle, Clock3, Split,
} from "lucide-react";
import { AI_TRAINING_FAQS } from "@/lib/service-faqs/ai-training";
import type { ServicePageData } from "./types";

/**
 * 企業 AI 培訓 /services/ai-training/（2026-12-14 新增）
 *
 * 負責人 2026-12-07 確認：做 Microsoft Copilot 導入及 AI 培訓；SOP 轉 AI 助手 HK$1,500 起。
 * 關鍵字：nittp ~260／月、新型工業化及科技培訓計劃 ~70。
 * NITTP 事實來源：VTC NITTP 計劃說明（1:1 配對）。必守：課程是否獲資助由 NITTP 審批，不寫「合資格課程」。
 * 培訓價錢未定，只列影響因素。
 */
export const AI_TRAINING_PAGE: ServicePageData = {
  key: "ai-training",
  crumb: "企業 AI 培訓",
  eyebrow: "Copilot・ChatGPT・Gemini・可配合 NITTP 申請",
  h1: ["企業 AI 培訓及 Copilot 導入", "學完返到座位即刻用得着"],
  lead:
    "按部門及崗位設計 AI 工作坊，例子用你公司的真實工作：回覆查詢、寫報價、整理報告及會議紀錄。培訓後再把一至兩個流程轉成 AI 助手，並訂好公司 AI 使用守則。如打算申請新型工業化及科技培訓計劃（NITTP），我們可以提供課程大綱及導師資料，是否獲資助由計劃秘書處審批。",
  promises: [
    "例子用你部門的真實工作，唔係通用示範",
    "包括公司 AI 使用守則及私隱要點",
    "培訓後可以把流程轉成 AI 助手，每個 SOP HK$1,500 起",
  ],
  whatsappMessage: "Hello ADWire，我想了解企業 AI 培訓／Copilot 導入。",
  contactService: "AI 企業轉型方案",
  heroImage: {
    src: "/services/ai/ai-enterprise-workshop-hong-kong.webp",
    alt: "企業同事參加 AI 工作坊，即場用 AI 工具處理日常工作",
  },

  fit: {
    title: "30 秒自我檢查：你需要咩培訓？",
    intro: "揀一個最似你公司現在情況的描述：",
    options: [
      {
        label: "買咗 Copilot，但同事好少用",
        verdict: "fit",
        answer: "先了解各部門的日常工作，再設計對應例子及提示範本，並跟進使用情況。",
      },
      {
        label: "同事各自用 ChatGPT，擔心資料外洩",
        verdict: "fit",
        answer: "培訓會包括公司 AI 使用守則：邊類資料可以放、邊類唔可以，以及點樣處理客戶個人資料。",
      },
      {
        label: "想申請 NITTP 資助",
        verdict: "maybe",
        answer:
          "NITTP 以 1:1 配對資助，度身訂造課程要另行申請批核，技術要屬先進並在香港未廣泛應用，學員要符合資格。我們可以提供課程大綱及導師資料，但不保證獲批。",
      },
      {
        label: "想直接做一套 AI 系統",
        verdict: "other",
        answer: "如果需要知識庫、AI 客服或文件處理系統，可以看 AI 應用開發。",
        href: "/services/ai/",
        hrefLabel: "看企業 AI 應用開發",
      },
    ],
  },

  problems: {
    title: "公司推行 AI，最常見的四個問題",
    intro: "以下是客人最常講的情況：",
    items: [
      { icon: HelpCircle, problem: "「上完堂覺得好勁，返到公司唔知點用。」", answer: "例子全部用你部門的真實工作，學完即刻用得着。" },
      { icon: ShieldCheck, problem: "「怕同事將客人資料放入 AI。」", answer: "訂好公司 AI 使用守則，培訓時逐項講清楚。" },
      { icon: Split, problem: "「每個部門需要都唔同。」", answer: "按部門及崗位分組，行政、銷售、客服、管理層各有重點。" },
      { icon: Clock3, problem: "「冇時間跟進，熱度過咗就冇人用。」", answer: "培訓後揀一至兩個流程轉成 AI 助手，並跟進使用情況。" },
    ],
  },

  how: {
    title: "由了解工作到真正用得着",
    intro: "示意圖會跟住步驟變化：",
    steps: [
      { title: "了解部門及工作流程", desc: "訪問各部門，列出最花時間的工序。" },
      { title: "設計課程及使用守則", desc: "按崗位設計例子，訂好公司 AI 使用守則。" },
      { title: "實際操作工作坊", desc: "同事用自己的工作即場練習 Copilot 或其他 AI 工具。" },
      { title: "流程落地及跟進", desc: "把一至兩個流程轉成 AI 助手，跟進使用情況。" },
    ],
  },

  deliverables: {
    title: "培訓包括什麼",
    intro: "可以按公司規模及部門調整：",
    items: [
      { icon: Users, title: "部門需要訪問", desc: "了解各部門的日常工作及常用工具。" },
      { icon: GraduationCap, title: "實際操作工作坊", desc: "按崗位分組，用真實工作練習。" },
      { icon: Bot, title: "Copilot／AI 工具設定", desc: "按公司使用的工具設定，包括 Microsoft Copilot、ChatGPT 或 Gemini。" },
      { icon: FileText, title: "提示範本及講義", desc: "各部門常用的提示範本，方便日後重用。" },
      { icon: ShieldCheck, title: "公司 AI 使用守則", desc: "資料分類、私隱要點及覆核責任。" },
      { icon: Workflow, title: "SOP 轉 AI 助手", desc: "培訓後把流程轉成 AI 助手，每個 SOP HK$1,500 起。" },
    ],
  },

  pricing: {
    title: "AI 培訓收費點計？",
    intro: "按以下因素報價，報價列明堂數、人數及交付物：",
    factors: [
      { title: "人數及分組", desc: "參加人數及按部門分組的數目。" },
      { title: "堂數及時數", desc: "一次工作坊，或分階段多堂。" },
      { title: "度身程度", desc: "需要訪問幾多個部門、設計幾多套例子。" },
      { title: "工具設定", desc: "是否包括 Copilot 或其他工具的權限設定。" },
      { title: "使用守則", desc: "是否需要撰寫公司 AI 使用守則。" },
      { title: "跟進", desc: "SOP 轉 AI 助手每個 HK$1,500 起；跟進次數按需要。" },
    ],
    note: "如申請 NITTP，課程是否獲資助由計劃秘書處審批，我們不保證結果。",
  },

  proof: {
    title: "真實 AI 項目",
    intro: "以下是已公開的項目，可以點入看做法和結果。",
    items: [
      { href: "/portfolio/ai-gemini-tools/", title: "AI 辦公助手", industry: "零售／企業服務", stat: "-65%", statLabel: "行政工作時間", scope: "以 Google Gemini API 開發庫存分析、客服草稿及銷售日報工具。" },
      { href: "/portfolio/ecommerce-automation/", title: "網店客服自動化", industry: "電商（童裝品牌）", stat: "-70%", statLabel: "客服工作量", scope: "Chatbot 自動回覆與追單系統，解決人手不足。" },
      { href: "/portfolio/loan-crm-system/", title: "客戶管理系統", industry: "金融服務", stat: "-50%", statLabel: "行政工作時間", scope: "整合客戶資料、申請及跟進流程，減輕前線同事的重複工作。" },
    ],
  },

  process: {
    title: "合作流程",
    intro: "每一步都會先俾你確認：",
    steps: [
      { title: "免費傾談", desc: "了解公司規模、工具及目標。", duration: "約 30 分鐘" },
      { title: "部門訪問", desc: "了解各部門的工作。", duration: "約 1 星期" },
      { title: "課程設計", desc: "例子、範本及使用守則。", duration: "1–2 星期" },
      { title: "工作坊", desc: "按部門分組實際操作。", duration: "按堂數" },
      { title: "流程落地", desc: "SOP 轉 AI 助手。", duration: "1–2 星期" },
      { title: "跟進", desc: "量度使用情況及調整。", duration: "按需要" },
    ],
  },

  faqs: AI_TRAINING_FAQS,

  related: [
    { href: "/services/ai/", title: "企業 AI 應用開發", desc: "AI Agent、RAG 知識庫、AI 客服。" },
    { href: "/services/consulting/", title: "AI 與系統導入顧問", desc: "AI 導入、系統選型及資助計劃。" },
    { href: "/services/automation/", title: "企業流程自動化", desc: "n8n、Make、Zapier 及 RPA。" },
    { href: "/funding/", title: "機構資助總覽", desc: "中小企、學校、NGO、商會及培訓資助。" },
    { href: "/blog/hk-enterprise-ai-privacy-pdpo-governance-guide/", title: "企業 AI 私隱及管治", desc: "用 AI 點樣符合私隱條例。" },
    { href: "/services/dtspp/", title: "數碼轉型支援先導計劃 2.0", desc: "中小企現成 AI 方案資助。" },
  ],

  finalCta: {
    title: "想同事真係用得着 AI？",
    desc: "WhatsApp 話我們知公司人數、部門及用緊的工具，我們會建議培訓安排及報價方式。",
  },
};
