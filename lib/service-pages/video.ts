import {
  Zap, Smartphone, MousePointerClick, Flame, Building2, ShoppingBag, Mic, PenTool, Camera,
  Scissors, Sparkles, Film,
} from "lucide-react";
import { VIDEO_FAQS } from "@/lib/service-faqs/video";
import type { ServicePageData } from "./types";

/**
 * 短片製作（2026-12-08 由舊手寫頁轉為統一模板）
 * 客戶短片展示（PEKO、Aura Tress、Yorokobi 影片）經 afterPricing 插入（見 VideoServiceContent.tsx）。
 */
export const VIDEO_PAGE: ServicePageData = {
  key: "video",
  crumb: "短片製作",
  eyebrow: "Reels・TikTok・YouTube Shorts・廣告短片",
  h1: ["香港短片製作公司", "抓住黃金 3 秒"],
  lead:
    "由策略、劇本、拍攝到剪輯，我們製作 IG Reels、TikTok、YouTube Shorts、產品廣告及企業短片。開場 3 秒設計鉤子，豎屏原生美學，再用清楚 CTA 引導觀眾行動。",
  promises: [
    "先研究對標帳號，設計分鏡及開場鉤子",
    "按平台輸出 9:16、4:5、1:1 及 16:9 版本",
    "可配合 AI 剪片及配音，增加素材版本",
  ],
  whatsappMessage: "Hello ADWire，我想查詢短片製作。",
  contactService: "短片製作",
  heroImage: {
    src: "/services/video/video-vertical-reels-editing.webp",
    alt: "剪輯直式 Reels 短片及字幕排版",
  },

  fit: {
    title: "30 秒自我檢查：你需要哪一類短片？",
    intro: "揀一個最似你現在情況的描述，我們會直接講會點做。",
    options: [
      {
        label: "想 IG／TikTok 有流量，吸年輕客",
        verdict: "fit",
        answer: "病毒式短片節奏快、娛樂性強，開場 3 秒設計鉤子，最適合快速取得流量。",
      },
      {
        label: "要廣告素材，講清楚產品賣點",
        verdict: "fit",
        answer: "產品商業廣告用特寫、使用場景及痛點解決，直接刺激購買慾，並可輸出多個版本做 A/B 測試。",
        href: "/services/ads/",
        hrefLabel: "看成效廣告投放",
      },
      {
        label: "要大量短片版本，但預算有限",
        verdict: "fit",
        answer: "可以用 AI 剪片、AI 配音及 AI 廣告素材，由現有素材快速出多個版本。",
        href: "/services/ai-video/",
        hrefLabel: "看 AI 影片製作",
      },
      {
        label: "要企業形象片或活動紀錄",
        verdict: "maybe",
        answer: "較長的企業片及活動拍攝屬商業製作，器材及團隊安排不同。",
        href: "/services/production/",
        hrefLabel: "看商業攝影與影片製作",
      },
    ],
  },

  problems: {
    title: "為什麼你的短片總是「滑過即逝」？",
    intro: "在注意力稀缺的年代，平庸的影片等於無效營銷：",
    items: [
      { icon: Zap, problem: "「前 3 秒冇重點，觀眾未見產品就滑走。」", answer: "設計開場鉤子及懸念，先抓住眼球再講產品。" },
      { icon: Smartphone, problem: "「將橫屏電視廣告直接放上 Reels。」", answer: "專做原生感強的豎屏影片，讓廣告看起來不像廣告。" },
      { icon: MousePointerClick, problem: "「拍得靚，但冇人買單。」", answer: "把營銷思維及清楚 CTA 寫入劇本，引導觀眾行動。" },
    ],
  },

  how: {
    title: "短片點樣製作：由劇本到發佈",
    intro: "一站式影片製作流程，示意圖會跟住步驟變化。",
    steps: [
      { title: "策略與劇本", desc: "研究對標帳號，設計分鏡腳本，埋入爆點與懸念。" },
      { title: "專業拍攝", desc: "燈光、收音及攝影器材，Studio 或外景探店。" },
      { title: "後期剪輯", desc: "綜藝字卡、動態特效、BGM 及音效，提升節奏感。" },
      { title: "多平台版本", desc: "按平台輸出不同比例、片長及字幕。" },
    ],
  },

  deliverables: {
    title: "實際交付什麼",
    intro: "報價會列明短片數量、片長、版本及修改次數。",
    items: [
      { icon: PenTool, title: "劇本及分鏡", desc: "開場鉤子、重點及 CTA 先確認。" },
      { icon: Camera, title: "拍攝", desc: "燈光、收音、攝影器材及拍攝團隊。" },
      { icon: Scissors, title: "剪輯及字幕", desc: "字卡、特效、BGM、音效及清楚字幕。" },
      { icon: Smartphone, title: "多比例版本", desc: "9:16、4:5、1:1 及 16:9。" },
      { icon: Sparkles, title: "AI 版本（可選）", desc: "AI 配音、AI 剪片及廣告素材變化版。" },
      { icon: Film, title: "原始檔案", desc: "成品檔及按協議提供的素材檔。" },
    ],
  },

  capabilities: {
    title: "不只是短片製作，更是品牌資產",
    intro: "針對不同營銷目的，提供量身定制的影像方案。",
    items: [
      { icon: Flame, title: "病毒式短片（Viral Shorts）", desc: "IG Reels、TikTok、YouTube Shorts，節奏快、娛樂性強。", tags: ["Reels", "TikTok", "Shorts"] },
      { icon: Building2, title: "企業形象宣傳片", desc: "官網首頁、展會播放或投資人簡報，講述品牌願景。", href: "/services/production/", tags: ["企業片"] },
      { icon: ShoppingBag, title: "產品商業廣告", desc: "特寫、使用場景及痛點解決，刺激購買慾。", tags: ["產品廣告", "TVC"] },
      { icon: Mic, title: "活動紀錄與訪問", desc: "發布會、公司活動及客戶見證訪問，變成網上營銷素材。", tags: ["活動片", "訪問"] },
    ],
  },

  compare: {
    title: "唔同平台要唔同版本",
    intro: "同一條片，按平台調整比例、片長及用途：",
    columns: ["", "畫面比例", "建議片長", "主要用途"],
    rows: [
      { item: "IG Reels／TikTok", values: ["9:16 直式", "15–60 秒", "品牌曝光、產品示範、帶動互動"] },
      { item: "YouTube Shorts", values: ["9:16 直式", "15–60 秒", "借用 YouTube 搜尋流量，測試題材"] },
      { item: "小紅書", values: ["3:4 或 9:16", "30–90 秒", "筆記搜尋資產、產品種草"] },
      { item: "Facebook 動態", values: ["1:1 或 4:5", "按內容", "付費廣告素材、較長的產品說明"] },
      { item: "官網／展會", values: ["16:9 橫式", "60–180 秒", "無聲播放亦能理解，需清楚字幕"] },
    ],
  },

  pricing: {
    title: "短片製作收費點計？",
    intro: "短片按數量、片長、拍攝日數及後期要求報價；長期合作可以按月製作。以下是影響報價的主要因素。",
    factors: [
      { title: "短片數量及片長", desc: "單條、系列或每月固定數量。" },
      { title: "拍攝日數及地點", desc: "Studio、外景或多個地點。" },
      { title: "演員及 KOL", desc: "是否需要演員、KOL 出鏡及使用權。" },
      { title: "後期要求", desc: "字卡、特效、動畫及調色程度。" },
      { title: "版本數量", desc: "多比例、多語言或 A/B 版本。" },
      { title: "AI 製作", desc: "部分版本用 AI 剪片或配音，可降低每條成本。" },
    ],
  },

  proof: {
    title: "真實短片項目（個別案例，非平均值）",
    intro: "以下是已公開的項目，可以點入看做法和結果。",
    items: [
      { href: "/portfolio/prifoods-chicken-kol-reels-seeding/", title: "Prifoods KOL／Reels／Threads", industry: "日本食品進口", stat: "423,891", statLabel: "兩期總觀看 (29 作品)", scope: "IG 圖文、Reels 與 Threads 話題推廣，兩期合計 3,910 次分享。" },
      { href: "/portfolio/peko-beauty-seo-google-ads/", title: "PEKO Beauty 醫美 SEO 與廣告", industry: "醫學美容", stat: "+35.6%", statLabel: "28 日自然點擊 (GSC)", scope: "WordPress 升級至 Astro 並優化 Google 搜尋廣告排除字，GSC 點擊由 1,955 升至 2,650。" },
    ],
  },

  process: {
    title: "合作流程",
    intro: "劇本確認後才開拍，減少返工。",
    steps: [
      { title: "免費諮詢", desc: "了解目標、平台、預算及參考影片。", duration: "約 30 分鐘" },
      { title: "策略及劇本", desc: "對標研究、分鏡及開場鉤子。", duration: "約 1 星期" },
      { title: "拍攝", desc: "Studio 或外景拍攝。", duration: "1–2 日" },
      { title: "剪輯及修改", desc: "初剪、修改及字幕。", duration: "1–2 星期" },
      { title: "交付及發佈", desc: "多平台版本交付，可協助發佈。", duration: "約 1–3 日" },
    ],
  },

  faqs: VIDEO_FAQS,

  related: [
    { href: "/services/ai-video/", title: "AI 影片製作", desc: "AI 剪片、配音、infographic 及廣告素材。" },
    { href: "/services/production/", title: "商業攝影與影片製作", desc: "企業片、產品攝影及活動拍攝。" },
    { href: "/services/social/", title: "社交媒體代管", desc: "短片配合每月內容排程。" },
    { href: "/services/ads/", title: "成效廣告投放", desc: "短片做廣告素材，測試邊條最賺錢。" },
    { href: "/blog/video-production-hong-kong-guide/", title: "香港影片製作報價及流程", desc: "報價拆解及揀選製作公司的要點。" },
  ],

  finalCta: {
    title: "講清楚你想觀眾睇完做咩，我們幫你度條片",
    desc: "免費諮詢，我們會建議格式、片長及大約預算。",
  },
};
