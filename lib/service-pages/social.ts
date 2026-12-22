import {
  ThumbsUp, Lightbulb, EyeOff, Clock, PenTool, Image as ImageIcon, MessageCircle, BarChart3,
  CalendarDays, Instagram, Facebook, Linkedin, Sparkles, AtSign,
} from "lucide-react";
import { SOCIAL_FAQS } from "@/lib/service-faqs/social";
import type { ServicePageData } from "./types";

/**
 * 社交媒體代管（2026-12-08 由舊手寫頁轉為統一模板）
 * 價錢沿用已公開方案：基礎 HK$8,000、進階 HK$15,000、全方位度身報價。
 * 五大平台介紹放在 capabilities。
 */
export const SOCIAL_PAGE: ServicePageData = {
  key: "social",
  crumb: "社交媒體代管",
  eyebrow: "Instagram・Facebook・小紅書・LinkedIn・Threads",
  h1: ["香港社交媒體管理公司", "將流量轉化為真實生意"],
  lead:
    "由內容企劃、文案、視覺設計、Reels 到回覆 Inbox 及每月數據報告，ADWire 是香港社交媒體公司，代品牌管理 IG、FB、小紅書、LinkedIn 及 Threads。月費 HK$8,000 起。",
  promises: [
    "每月初定好 Content Calendar，配合節日及推廣活動",
    "代覆 Inbox 及留言，將查詢轉化為訂單",
    "每月 Insight Report，講清楚邊類內容最有效",
  ],
  whatsappMessage: "Hello ADWire，我想預約社交媒體代管服務諮詢。",
  contactService: "社交媒體管理",
  heroImage: {
    src: "/services/social/social-content-calendar-planning.webp",
    alt: "團隊在月初規劃社交媒體內容排程",
  },

  fit: {
    title: "30 秒自我檢查：你需要代管，還是只需要部分協助？",
    intro: "揀一個最似你現在情況的描述，我們會直接講會點做。",
    options: [
      {
        label: "有 Like 冇單，唔知點將流量變生意",
        verdict: "fit",
        answer: "內容要有轉換設計：清楚 CTA、IG Shop 商品標籤、WhatsApp 查詢入口，並配合廣告放大表現好的帖子。",
      },
      {
        label: "每日諗 Post 諗到頭爆，又冇時間覆 Inbox",
        verdict: "fit",
        answer: "基礎方案已包括每月 8–10 個 Feed Post、文案及設計；進階方案再加 Reels 及 Story 企劃。",
      },
      {
        label: "想打入內地市場，做小紅書",
        verdict: "fit",
        answer: "小紅書要用普通話種草語境、符合平台審核規則；我們可以代管專業號及筆記。",
        href: "/services/china-market/",
        hrefLabel: "看小紅書及中國市場推廣",
      },
      {
        label: "B2B 公司，想建立行業專家形象",
        verdict: "maybe",
        answer: "LinkedIn 較適合：行業洞察、案例及 Thought Leadership 內容，配合公司頁面優化。",
      },
      {
        label: "只想快速增加查詢，唔想慢慢經營",
        verdict: "other",
        answer: "需要即時查詢的話，成效廣告比社交媒體經營更直接。",
        href: "/services/ads/",
        hrefLabel: "看成效廣告投放",
      },
    ],
  },

  problems: {
    title: "你是否面臨這些社群經營困境？",
    intro: "很多老闆都想做 Social Media，但往往力不從心：",
    items: [
      { icon: ThumbsUp, problem: "「Post 好多人 Like，但冇人買嘢。」", answer: "內容加入轉換設計及追蹤，將互動帶去查詢或網店。" },
      { icon: Lightbulb, problem: "「每日都唔知 Post 咩。」", answer: "每月 Content Calendar，結合時事熱話、節日及推廣活動。" },
      { icon: EyeOff, problem: "「辛辛苦苦整圖，得幾十個人睇到。」", answer: "以 Reels 為核心突破觸及限制，按 Insight 調整發布時間及格式。" },
      { icon: Clock, problem: "「又要覆 Inbox，又要做設計，一個人做唔晒。」", answer: "代覆 Inbox 及留言，設計及文案由團隊處理。" },
    ],
  },

  how: {
    title: "代管點運作：由企劃到報告",
    intro: "每月按以下循環運作，示意圖會跟住步驟變化。",
    steps: [
      { title: "企劃：每月 Content Calendar", desc: "配合節日及推廣活動，月初確認主題及排程。" },
      { title: "製作：文案、設計及 Reels", desc: "統一視覺風格，Reels 封面及 Story 素材。" },
      { title: "互動：Inbox 及留言", desc: "代覆客人疑問，查詢轉介給你跟進成交。" },
      { title: "分析：每月 Insight Report", desc: "最佳內容、發布時間及互動率，持續優化。" },
    ],
  },

  deliverables: {
    title: "一站式社群代管服務",
    intro: "我們不只是小編，更是你的品牌營銷顧問。",
    items: [
      { icon: CalendarDays, title: "內容企劃", desc: "每月 Content Calendar，結合時事熱話（Trend Jacking）。" },
      { icon: PenTool, title: "文案撰寫", desc: "有共鳴的文案，符合各平台語境；小紅書用普通話種草語境。" },
      { icon: ImageIcon, title: "視覺設計", desc: "統一風格的 Feed 圖、Reels 封面及 Story 素材。" },
      { icon: Sparkles, title: "Reels 短片", desc: "進階方案每月 2 條，全方位方案每月 4 條。" },
      { icon: MessageCircle, title: "社群管理", desc: "代覆 Inbox 及留言，查詢轉化為訂單。" },
      { icon: BarChart3, title: "數據分析", desc: "每月 Insight Report，分析最佳內容，持續優化策略。" },
    ],
  },

  capabilities: {
    title: "五大平台・全方位覆蓋",
    intro: "按你的受眾揀平台，而不是每個平台都做。",
    items: [
      { icon: Instagram, title: "Instagram", desc: "18–35 歲，美容、時尚、餐飲、電商；Reels 及 IG Shop 帶動銷售。", tags: ["Reels", "Stories", "IG Shop"] },
      { icon: Facebook, title: "Facebook", desc: "25–55 歲廣泛人群，專業服務、醫療、地產、B2B；Groups 建立社群。", tags: ["Groups", "Events", "直播"] },
      { icon: Sparkles, title: "小紅書", desc: "內地及港澳 18–35 歲女性，種草文化帶來主動購買意圖。", href: "/services/china-market/", tags: ["種草筆記", "專業號"] },
      { icon: Linkedin, title: "LinkedIn", desc: "企業決策者及專業人士，B2B 品牌及招聘。", tags: ["Thought Leadership", "B2B"] },
      { icon: AtSign, title: "Threads", desc: "IG 延伸用戶，文字主導，適合建立品牌聲音。", tags: ["品牌聲音", "IG 雙軌"] },
    ],
  },

  pricing: {
    title: "社交媒體代管收費",
    intro: "月費按帖文數量、平台及短片需求計算。以下是三個公開方案：",
    tiers: [
      { name: "基礎方案", price: "HK$8,000", unit: "/ 月", summary: "剛起步的品牌", includes: ["每月 8–10 個 Feed Post", "基本文案撰寫", "視覺設計（靜態圖）", "月度數據報告"], bestFor: "建立穩定發帖節奏" },
      { name: "進階方案", price: "HK$15,000", unit: "/ 月", summary: "成長期品牌（最受歡迎）", includes: ["每月 12–15 個 Feed Post", "2 條 Reels 短片", "專業文案 + 視覺設計", "Story 內容企劃", "詳細數據分析 + 策略優化"], bestFor: "要 Reels、要增長", highlight: true },
      { name: "全方位方案", price: "度身報價", unit: "", summary: "大型品牌及多平台管理", includes: ["20+ Feed Post + 4 Reels", "KOL 合作策劃", "多平台管理（IG／FB／小紅書）", "專屬客戶經理", "進階數據分析 + A/B Testing", "整合廣告投放服務"], bestFor: "多平台、多品牌" },
    ],
    factors: [
      { title: "平台數量", desc: "一個平台，或 IG、FB、小紅書同時經營。" },
      { title: "帖文及短片數量", desc: "每月 Feed Post、Reels 及 Story 數量。" },
      { title: "拍攝需求", desc: "是否需要到店或 Studio 拍攝素材。" },
      { title: "社群管理範圍", desc: "代覆 Inbox 及留言的時段及數量。" },
    ],
    note: "廣告費及 KOL 費用另計，由你直接支付或另行報價。",
  },

  proof: {
    title: "真實案例成績（個別案例，非平均值）",
    intro: "以下是已公開的項目，可以點入看做法和結果。",
    items: [
      { href: "/portfolio/cafe-reels-viral/", title: "隱世啡客：Reels 7 日 180K+ 播放", industry: "餐飲", stat: "+805%", statLabel: "IG 追蹤成長", scope: "KOL 配對加 Reels 拍攝，總預算 HK$4,200，週末每週新增 30+ 桌客人。" },
      { href: "/portfolio/yummy-food-reels/", title: "食品品牌短片", industry: "食品", stat: "100K+", statLabel: "平均觀看／條", scope: "首批 6 條短片測試，最高單片 380K 觀看，醬料銷量 +280%。" },
      { href: "/portfolio/xiaohongshu-seeding/", title: "小紅書品牌種草", industry: "美妝", stat: "500萬+", statLabel: "筆記總曝光量", scope: "40+ 位 KOL 分批發佈，品牌搜尋量 +312%。" },
    ],
  },

  process: {
    title: "合作流程",
    intro: "第一個月建立風格及節奏，之後按數據優化。",
    steps: [
      { title: "免費諮詢", desc: "了解品牌、受眾、現有帳號表現及目標。", duration: "約 30 分鐘" },
      { title: "品牌及平台策略", desc: "定視覺風格、內容支柱及平台優先次序。", duration: "約 1 星期" },
      { title: "首月 Content Calendar", desc: "確認主題、排程及素材需要。", duration: "約 1 星期" },
      { title: "製作及發佈", desc: "按排程製作、審稿及發佈，代覆 Inbox。", duration: "每月" },
      { title: "月度報告及優化", desc: "Insight Report 及下月調整建議。", duration: "每月" },
    ],
  },

  faqs: SOCIAL_FAQS,

  related: [
    { href: "/services/threads-seeding/", title: "Threads 打手及真人 Seeding", desc: "官方帳號以外，由真人帳號開 topic 及留言。" },
    { href: "/services/kol/", title: "KOL 網紅營銷", desc: "配對合適 KOL，擴大口碑。" },
    { href: "/services/ads/", title: "成效廣告投放", desc: "把表現好的帖文用廣告放大。" },
    { href: "/services/ai-video/", title: "AI 影片製作", desc: "AI 剪片、配音及廣告素材，增加 Reels 數量。" },
    { href: "/services/china-market/", title: "小紅書及中國市場推廣", desc: "小紅書專業號及種草策略。" },
    { href: "/services/video/", title: "短片製作", desc: "Reels、TikTok 及廣告短片拍攝。" },
    { href: "/portfolio/", title: "全部案例", desc: "社交媒體、KOL 及短片真實項目。" },
  ],

  finalCta: {
    title: "俾我們睇一睇你個帳號，話你知下個月應該 Post 咩",
    desc: "免費諮詢，我們會指出內容、格式及轉換最需要改的地方，再建議合適方案。",
  },
};
