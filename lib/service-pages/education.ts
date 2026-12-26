import {
  FileText, Clock, PhoneOff, Layers, Globe, LayoutDashboard, Smartphone, Brain, Wallet, Puzzle,
  ClipboardList, PenTool, Code2, Wrench, HeartHandshake, GraduationCap,
} from "lucide-react";
import { EDUCATION_FAQS } from "@/lib/service-faqs/education";
import type { ServicePageData } from "./types";

/**
 * 學校系統開發及資助申請支援（2026-12-08 由舊手寫頁轉為統一模板）
 * 資助計劃卡及「報價清單」下載表單保留，經 ServicePage afterPricing 插入
 * （見 app/services/education/EducationServiceContent.tsx）。
 */
export const EDUCATION_PAGE: ServicePageData = {
  key: "education",
  crumb: "學校系統開發及資助申請",
  eyebrow: "香港中小學・學校數碼夥伴",
  h1: ["學校系統開發及資助申請支援", "由計劃書到上線，同一隊人跟到底"],
  lead:
    "為香港中小學提供學校網站、校務及點名系統、家校通訊 App、電子學習及 AI 教學工具整合，並協助 QEF 等資助計劃的技術部分及報價文件。與 eClass 等現有平台共存，不強行取代。",
  promises: [
    "資助申請、開發、培訓到保養，學校只需對接一位聯絡人",
    "按教育局採購程序提供報價單及所需文件",
    "合約列明保養期、支援範圍及指定聯絡人",
  ],
  whatsappMessage: "你好 ADWire，我是學校的資訊科技統籌老師，想查詢學校項目的報價及資助申請支援。",
  contactService: "系統/APP開發",
  heroImage: {
    src: "/services/education/education-classroom-technology-setup.webp",
    alt: "課室內的教學科技設備，配合課堂實際流程使用",
  },

  fit: {
    title: "30 秒自我檢查：學校想做的是哪一類項目？",
    intro: "揀一個最似學校現在情況的描述，我們會直接講會點做。",
    options: [
      {
        label: "想申請 QEF 等資助，但計劃書技術部分無人寫",
        verdict: "fit",
        answer: "我們協助整理系統功能、技術方案、推行時間表及預算，教學設計及課程內容由學校團隊主導。",
      },
      {
        label: "點名、成績、收費同通告分散喺唔同地方",
        verdict: "fit",
        answer: "按學校實際流程訂造校務及點名系統，可與 eClass 共存，資料同步，老師不用重複輸入。",
        href: "/blog/school-management-system-hong-kong/",
        hrefLabel: "看校務及點名系統指南",
      },
      {
        label: "想在教學引入 AI 工具",
        verdict: "fit",
        answer: "可以整合校本 AI 應用及電子學習平台，配合學校發展計劃，並安排教師培訓。",
        href: "/blog/school-ai-solution-hong-kong-guide/",
        hrefLabel: "看學校 AI 方案",
      },
      {
        label: "校網太舊，老師唔識更新",
        verdict: "fit",
        answer: "重建學校網站及易用後台，發佈一則公告三次點擊內完成，並提供一頁式操作指引及錄影。",
      },
      {
        label: "已經有 eClass，唔想換",
        verdict: "maybe",
        answer: "不需要換。我們會以 API 或資料匯出與現有平台共存，只補足現有平台未覆蓋的功能。",
      },
    ],
  },

  problems: {
    title: "學校最常講的四個難處",
    intro: "問題通常不在技術，而在程序、人手及交付後的跟進：",
    items: [
      { icon: FileText, problem: "「計劃書、報價、採購文件多到應付唔嚟。」", answer: "按資助計劃及採購程序準備技術內容、預算及報價文件，範圍逐項列明。" },
      { icon: Clock, problem: "「老師教書已經好忙，無力做項目經理。」", answer: "一位聯絡人負責跟進進度、驗收及文件，學校只需要決定方向。" },
      { icon: PhoneOff, problem: "「上次供應商交貨之後就搵唔到人。」", answer: "合約列明保養期及指定聯絡人，範圍內問題跟進至解決。" },
      { icon: Layers, problem: "「網站、校務、通訊各自一套，資料唔互通。」", answer: "以 API 或資料匯出整合，與現有平台共存，減少重複輸入。" },
    ],
  },

  how: {
    title: "學校項目點運作：由資助到保養",
    intro: "大部分學校項目都會經過以下四步，示意圖會跟住步驟變化。",
    steps: [
      { title: "需求盤點：到校了解", desc: "了解現有系統、日常流程及痛點，整理成功能清單。" },
      { title: "資助及報價：文件齊備", desc: "協助計劃書技術部分，按採購程序提供報價單。" },
      { title: "開發及培訓：分階段交付", desc: "定期匯報進度及預覽，到校或線上培訓。" },
      { title: "保養及跟進：同一隊人", desc: "設保養期及指定聯絡人，不會交付後失去聯絡。" },
    ],
  },

  deliverables: {
    title: "實際交付什麼",
    intro: "報價會列明功能清單、模組、整合、測試、上線、文件及培訓安排。",
    items: [
      { icon: ClipboardList, title: "需求盤點及功能清單", desc: "按學校流程整理功能、角色及權限，作為報價及驗收依據。" },
      { icon: Wallet, title: "資助計劃技術文件", desc: "計劃書技術內容、預算、報價及結案報告支援。" },
      { icon: PenTool, title: "介面 Prototype", desc: "老師及家長畫面先確認，減少後期大改。" },
      { icon: Code2, title: "系統開發及整合", desc: "按確認範圍分階段開發，與 eClass 等平台對接。" },
      { icon: GraduationCap, title: "教師培訓及操作說明", desc: "到校或線上培訓，一頁式指引及錄影。" },
      { icon: Wrench, title: "保養及指定聯絡人", desc: "保養期內範圍以內的問題跟進至解決。" },
    ],
  },

  capabilities: {
    title: "常見學校項目類型",
    intro: "時間僅供參考，實際按範圍及學校程序而定。",
    items: [
      { icon: Globe, title: "學校網站／校網", desc: "學校網站、內容管理後台及家長常用資訊頁面，約 4–8 週。", tags: ["學校網站", "易用後台"] },
      { icon: LayoutDashboard, title: "校務及點名系統", desc: "點名、成績、收費及通告，約 8–16 週，通常涉及書面報價或招標。", href: "/blog/school-management-system-hong-kong/", tags: ["點名系統", "校務系統"] },
      { icon: Smartphone, title: "家校通訊 App", desc: "通告推送及回條、繳費、請假及即時訊息，約 8–14 週。", tags: ["家校通訊", "電子通告"] },
      { icon: Brain, title: "電子學習及 AI 教學工具", desc: "整合電子學習平台及校本 AI 應用，單一登入減少重複登入。", href: "/blog/school-ai-solution-hong-kong-guide/", tags: ["學校 AI", "SSO"] },
      { icon: Puzzle, title: "系統整合（與 eClass 共存）", desc: "與現有平台對接及資料同步，約 4–10 週。", tags: ["eClass 整合", "資料同步"] },
      { icon: HeartHandshake, title: "資助計劃支援", desc: "計劃書技術內容、預算、報價及結案文件，約 2–6 週。", href: "/blog/qef-application-guide-hong-kong-schools/", tags: ["QEF", "資助申請"] },
    ],
  },

  pricing: {
    title: "學校項目收費點計？",
    intro: "學校項目按功能清單報價，並按學校的採購程序提供報價單及所需文件。以下是影響報價的主要因素。",
    factors: [
      { title: "項目類型及模組", desc: "校網、校務、家校通訊或整合，每個模組都涉及畫面、資料及權限。" },
      { title: "與現有平台整合", desc: "是否要與 eClass 等平台同步，以及對方提供的介面。" },
      { title: "使用者及權限", desc: "老師、家長及學生帳戶，權限分級及登入方式。" },
      { title: "資料遷移", desc: "舊系統或試算表資料的清洗及核對。" },
      { title: "培訓及保養", desc: "培訓次數、保養期長短及支援範圍。" },
      { title: "資助計劃要求", desc: "計劃書、推行記錄及結案文件的工作量。" },
    ],
    note: "範圍以外的功能屬變更請求，會另行報價，不會在開發中途才追加收費。採購金額門檻請參閱教育局通告第 4/2013 號《資助學校採購程序》。",
  },

  proof: {
    title: "相關的真實項目",
    intro: "以下是已公開、與學校及教育機構相關的項目。",
    items: [
      { href: "/portfolio/yorokobi-social-whatsapp/", title: "YOROKOBI SEO 與 WhatsApp API", industry: "美容中心 / 觀塘", stat: "+108%", statLabel: "28 日自然點擊 (GSC)", scope: "美容網站 SEO、社交內容管理及 WhatsApp API 查詢入口設定。" },
      { href: "/portfolio/#mvp-lab", title: "自家研發與 MVP 原型", industry: "Web App / 原型", stat: "5 項", statLabel: "公開與內部原型", scope: "涵蓋 taxo 報稅導引、Makeup Match 配對 Demo、ThreadZ HK、義工工時及防騙工具原型。" },
      { href: "/portfolio/morning-global-b2b-website/", title: "Morning Global 官網與內容重塑", industry: "國際物流 / B2B", stat: "30+25", statLabel: "設計素材＋影片交付", scope: "整站品牌重塑、LinkedIn 內容經營、30 份設計素材及 25 條企業影片。" },
    ],
  },

  process: {
    title: "一條龍流程",
    intro: "由資助申請到保養，全程由同一隊人負責。",
    steps: [
      { title: "需求盤點", desc: "到校了解現有系統、日常流程及痛點。", duration: "1–2 星期" },
      { title: "資助／計劃書支援", desc: "整理目標、活動安排及預算的技術部分。", duration: "2–6 星期" },
      { title: "報價及採購文件", desc: "按學校採購程序提供報價單及所需文件。", duration: "按學校程序" },
      { title: "開發及交付", desc: "分階段開發，定期匯報及預覽。", duration: "按範圍" },
      { title: "培訓及上線", desc: "到校或線上培訓，提供操作說明文件。", duration: "1–2 星期" },
      { title: "保養及跟進", desc: "保養期及指定聯絡人。", duration: "持續" },
    ],
  },

  faqs: EDUCATION_FAQS,

  related: [
    { href: "/services/system/", title: "系統及 App 開發", desc: "校務、點名、會員及預約等系統類型一覽。" },
    { href: "/services/ai/", title: "企業 AI 應用開發", desc: "校本 AI 知識庫及行政工具。" },
    { href: "/services/web/", title: "網頁設計", desc: "學校網站及易用後台。" },
    { href: "/blog/school-ai-solution-hong-kong-guide/", title: "學校 AI 方案指南", desc: "學校引入 AI 的做法及注意事項。" },
    { href: "/blog/qef-application-guide-hong-kong-schools/", title: "QEF 申請指南", desc: "優質教育基金申請要點。" },
    { href: "/blog/hong-kong-public-sector-system-procurement-guide/", title: "公營機構及 NGO 系統採購指南", desc: "採購程序、報價要求及標書要點。" },
  ],

  finalCta: {
    title: "講清楚學校想做咩，我們話你知點樣配合資助同採購程序",
    desc: "免費傾 30 分鐘，可以到校或線上。我們會回覆可行做法、時間表及報價方式。",
  },
};
