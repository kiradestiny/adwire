import {
  Users, MessageSquareWarning, LineChart, Sprout, Crown, PartyPopper, Search, ClipboardList,
  PenTool, BarChart3, ShieldCheck, Handshake,
} from "lucide-react";
import { KOL_FAQS } from "@/lib/service-faqs/kol";
import type { ServicePageData } from "./types";

/**
 * KOL 網紅營銷（2026-12-08 由舊手寫頁轉為統一模板）
 * KOL 層級比較表（GEO 高價值）保留為 compare；費用為香港市場參考區間，以 KOL 實際報價為準。
 * 過往合作圖片（/services/kol/*.webp）經 afterPricing 插入（見 KolServiceContent.tsx）。
 */
export const KOL_PAGE: ServicePageData = {
  key: "kol",
  crumb: "KOL 網紅營銷",
  eyebrow: "KOL 配對・微網紅種草・活動出席・小紅書",
  h1: ["香港 KOL 推廣及網紅營銷公司", "配對真受眾，而不只是睇粉絲數"],
  lead:
    "無論是新品 KOL 宣傳、開業推廣還是長期品牌合作，我們按產品及目標受眾配對香港 KOL 及微網紅，分析粉絲真實度、互動率及受眾重疊，再與 KOL 共創內容及追蹤成效。由幾十位微網紅種草，到頭部 KOL 品牌大使，都可以安排。",
  promises: [
    "配對前先分析粉絲真偽、年齡性別及過往合作表現",
    "內容團隊協助審稿，保留 KOL 個人風格又講清品牌訊息",
    "報告包括 Reach、Engagement、Clicks 及可追蹤的轉換",
  ],
  whatsappMessage: "Hello ADWire，我想了解 KOL 配對方案。",
  contactService: "KOL 網紅營銷",
  heroImage: {
    src: "/services/kol/kol-shortlisting-and-matching.webp",
    alt: "選 KOL 看受眾是否對上，而不只是看粉絲數字",
  },

  fit: {
    title: "30 秒自我檢查：你適合用 KOL 嗎？",
    intro: "揀一個最似你現在情況的描述，我們會直接講會點做。",
    options: [
      {
        label: "新產品推出，想快速建立口碑",
        verdict: "fit",
        answer: "微網紅種草（Seeding）最適合：數十位粉絲 2k–10k 的 KOL 試用分享，以真實口碑建立信任，性價比高。",
      },
      {
        label: "新店開張或 Pop-up，想現場有人氣",
        verdict: "fit",
        answer: "邀請 KOL 到場打卡及分享，配合 Reels 拍攝，製造開幕熱度。",
        href: "/portfolio/cafe-reels-viral/",
        hrefLabel: "看隱世啡客案例",
      },
      {
        label: "想打入內地市場",
        verdict: "fit",
        answer: "小紅書 KOL 種草要用平台語境及合規做法，我們有三層種草矩陣的實際案例。",
        href: "/portfolio/xiaohongshu-seeding/",
        hrefLabel: "看小紅書種草案例",
      },
      {
        label: "找過 KOL，但只有 Like 冇效果",
        verdict: "maybe",
        answer: "先檢查配對（受眾是否對上）及追蹤（有沒有專屬連結或優惠碼），再決定下一輪的層級及數量。",
      },
      {
        label: "預算好少，只想試一兩個 KOL",
        verdict: "other",
        answer: "預算有限的話，先做好自己帳號的內容，或用小額廣告測試，效果更易量度。",
        href: "/services/social/",
        hrefLabel: "看社交媒體代管",
      },
    ],
  },

  problems: {
    title: "為什麼你的 KOL 廣告無效？",
    intro: "別再浪費預算在假粉和無效曝光上：",
    items: [
      { icon: Users, problem: "「KOL 好多粉，但冇人買。」", answer: "用 AI 工具分析粉絲真偽與互動質素，確保預算花在真實受眾上。" },
      { icon: MessageSquareWarning, problem: "「內容好硬銷，粉絲一睇就知係廣告。」", answer: "內容團隊與 KOL 共創，將品牌訊息自然融入其生活風格。" },
      { icon: LineChart, problem: "「出完 Post 只知 Like 數，唔知帶咗幾多單。」", answer: "專屬連結、優惠碼及報告，追蹤 Reach、Engagement、Clicks 及轉換。" },
    ],
  },

  how: {
    title: "KOL 營銷點運作：由配對到報告",
    intro: "大部分項目都會經過以下四步，示意圖會跟住步驟變化。",
    steps: [
      { title: "目標及預算", desc: "確認產品、受眾、目標（種草、曝光或活動）及預算。" },
      { title: "配對及篩選", desc: "分析粉絲真實度、互動率、受眾重疊及過往合作表現。" },
      { title: "共創及審稿", desc: "Brief、拍攝安排及審稿，保留 KOL 個人風格。" },
      { title: "發佈及追蹤", desc: "排程發佈，追蹤數據及整理成效報告。" },
    ],
  },

  deliverables: {
    title: "實際交付什麼",
    intro: "我們不只是 Middleman，而是負責結果的一方。",
    items: [
      { icon: Search, title: "KOL 配對清單", desc: "附受眾分析、互動率及過往表現，讓你揀。" },
      { icon: ClipboardList, title: "Brief 及合作安排", desc: "內容要求、時間表、使用權及披露要求。" },
      { icon: PenTool, title: "內容監修", desc: "審稿及拍攝溝通，確保品牌訊息準確。" },
      { icon: ShieldCheck, title: "粉絲真實度檢查", desc: "避開殭屍粉及受眾錯配的帳號。" },
      { icon: Handshake, title: "活動及拍攝協調", desc: "探店、開幕、發佈會的 KOL 出席安排。" },
      { icon: BarChart3, title: "成效報告", desc: "Reach、Engagement、Clicks 及轉換數據。" },
    ],
  },

  capabilities: {
    title: "針對不同營銷目標的 KOL 組合",
    intro: "按目標揀組合，而不是只揀一個大 KOL。",
    items: [
      { icon: Sprout, title: "微網紅種草（Seeding）", desc: "數十至上百位粉絲 2k–10k 的 Micro-Influencers 試用分享，以真實口碑洗版。", tags: ["素人真實評價", "高性價比"] },
      { icon: Crown, title: "大型品牌宣傳（Branding）", desc: "與頭部 KOL 合作拍攝高質感形象片，迅速提升知名度。", tags: ["品牌大使", "形象片"] },
      { icon: PartyPopper, title: "線下活動出席（Events）", desc: "新店開張、發佈會或 Pop-up，邀請 KOL 到場打卡。", href: "/portfolio/cafe-reels-viral/", tags: ["開幕", "探店"] },
    ],
  },

  compare: {
    title: "KOL 層級比較（香港市場參考）",
    intro: "費用為香港市場一般參考區間，實際以 KOL 報價為準；互動率視乎平台及內容類型。",
    columns: ["", "平均互動率", "費用參考（每帖）", "最適用場景"],
    rows: [
      { item: "Nano（1k–10k）", values: ["8–15%", "HK$500–3,000", "大規模種草、素人真實口碑"] },
      { item: "Micro（10k–50k）", values: ["5–8%", "HK$3,000–15,000", "精準受眾觸達、產品評測"] },
      { item: "Mid-tier（50k–200k）", values: ["3–5%", "HK$15,000–50,000", "新品發佈、擴大知名度"] },
      { item: "Macro（200k–1M）", values: ["1–3%", "HK$50,000–200,000", "品牌形象塑造、直播帶貨"] },
      { item: "Mega（1M+）", values: ["0.5–1.5%", "按個別報價", "全港品牌宣傳、品牌大使"] },
    ],
    footnote: "KOL 費用由 KOL 或其經理人報價；ADWire 的策劃及管理費另行列明。",
  },

  pricing: {
    title: "KOL 推廣收費點計？",
    intro: "總費用由兩部分組成：KOL 本身的費用（按層級及內容形式），以及 ADWire 的配對、策劃、監修及報告費用。我們會按目標及預算建議組合，報價逐項列明。",
    factors: [
      { title: "KOL 層級及數量", desc: "幾十位微網紅，或一兩位頭部 KOL。" },
      { title: "內容形式", desc: "帖文、Reels、Story、直播或活動出席。" },
      { title: "使用權", desc: "內容是否授權用作廣告素材及使用期限。" },
      { title: "拍攝及產品", desc: "是否需要拍攝團隊、場地及試用產品寄送。" },
    ],
    note: "我們會在合作前講清楚哪部分是 KOL 費用、哪部分是 ADWire 服務費。",
  },

  proof: {
    title: "真實 KOL 項目（個別案例，非平均值）",
    intro: "以下是已公開的項目，部分可以點入看做法和結果。",
    items: [
      { href: "/portfolio/cafe-reels-viral/", title: "隱世啡客爆紅實錄", industry: "餐飲", stat: "30+", statLabel: "新增客源（桌／週）", scope: "3 條劇情式 Reels 配合 5 位微網紅同步探店。" },
      { href: "/portfolio/xiaohongshu-seeding/", title: "小紅書品牌種草計劃", industry: "美妝／消費品", stat: "500萬+", statLabel: "筆記總曝光量", scope: "三層種草矩陣，品牌小紅書搜尋量增長 312%。" },
      // 2026-12-14 負責人確認 AVS 同意公開（約 2025 年 11 月）；數字來自項目報告
      { title: "義務工作發展局（AVS）義工招募", industry: "非牟利機構", stat: "300+", statLabel: "新增義工", scope: "KOL 推廣義工平台及義工獎項，合共 20 篇圖片帖及 IG Reels，總曝光約 20 至 30 萬。" },
    ],
  },

  process: {
    title: "合作流程",
    intro: "每一步都會先俾你確認。",
    steps: [
      { title: "免費配對諮詢", desc: "了解產品、受眾、目標及預算。", duration: "約 30 分鐘" },
      { title: "配對建議", desc: "KOL 清單、受眾分析及組合建議。", duration: "約 1 星期" },
      { title: "確認及 Brief", desc: "確認 KOL、內容要求及時間表。", duration: "約 1 星期" },
      { title: "製作及審稿", desc: "拍攝、審稿及修改。", duration: "1–3 星期" },
      { title: "發佈及報告", desc: "排程發佈，整理成效報告。", duration: "發佈後 2 星期" },
    ],
  },

  faqs: KOL_FAQS,

  related: [
    { href: "/services/threads-seeding/", title: "Threads 打手及真人 Seeding", desc: "KOL 出 post 前後加素人討論，令話題延續。" },
    { href: "/services/social/", title: "社交媒體代管", desc: "KOL 內容與品牌帳號配合。" },
    { href: "/services/ads/", title: "成效廣告投放", desc: "把 KOL 內容授權做廣告素材放大。" },
    { href: "/services/china-market/", title: "小紅書及中國市場推廣", desc: "小紅書 KOL 種草及專業號。" },
    { href: "/services/video/", title: "短片製作", desc: "KOL 探店及活動短片拍攝。" },
    { href: "/portfolio/", title: "全部案例", desc: "KOL、短片及社交媒體真實項目。" },
  ],

  finalCta: {
    title: "講清楚你想賣俾邊個，我們幫你配對啱嘅 KOL",
    desc: "免費配對諮詢，我們會建議層級、數量及大約預算。唔適合用 KOL 的話，我們會直接講。",
  },
};
