import {
  Users, MessageCircle, Share2, BarChart3, ClipboardList, Megaphone, EyeOff,
  TrendingDown, UserX, Radar,
} from "lucide-react";
import { THREADS_SEEDING_FAQS } from "@/lib/service-faqs/threads-seeding";
import type { ServicePageData } from "./types";

/**
 * Threads 打手／真人 Seeding /services/threads-seeding/（2026-12-13 新增）
 *
 * 研究：/mnt/project-files/adwire/reports/threads-seeding-research-2026-12-12.html
 * 關鍵字（Google Ads 香港 2026-11）：網絡打手公司 50、threads打手 30、網絡打手 40、
 * threads代操 10、打手公司 10、threads推廣 10；資訊字 水軍 140、種草 170、threads流量 110。
 *
 * Willy 2026-12-13 確認（可以寫）：
 * - 幫唔同大小企業做過打手服務，餐飲、食品、飲品、零食品牌較多；客戶名稱一律保密
 * - Threads、IG、小紅書；全部真人帳號；真人網絡＋KOC 招募
 * - 流程：需求及 topic → 策略（KOL／素人資料俾客揀）→ 按時鋪排開 topic → 留言、share → 報告
 * - 成效指標：觸及、留言、share、like；報告附真人帳號記錄；每月列明 post 數及留言數
 * - 月費 HK$15,000 起；項目制／試水按 campaign 報價
 * - 自家話題雷達，每日掃發酵中話題
 * - 唔接身份不明嘅單：客戶要講清楚公司及產品
 * - 2026-12-13 補充：過往成效例子（分享 2,000+、留言 300+、讚好約 3,000、觸及 5–6 萬，部分 10 萬+）可公開，
 *   但客戶名稱及真實報告不可公開；內部最低價不可公開（只寫 HK$15,000 起）
 * 必守：唔寫客戶名、唔寫未核實數字、唔寫「保證唔會封」或「保證爆」。
 */
export const THREADS_SEEDING_PAGE: ServicePageData = {
  key: "threads-seeding",
  crumb: "Threads 打手及 Seeding",
  eyebrow: "Threads・Instagram・小紅書｜真人帳號",
  h1: ["Threads 打手及真人 Seeding 推廣", "令目標客群自己講起你個品牌"],
  lead:
    "我們用真人帳號網絡及 KOC，在 Threads、Instagram 及小紅書按計劃開 topic、留言及分享，令品牌喺目標客群之間被討論。每日用話題雷達睇住正在發酵的話題，每月列明帖數及留言數，報告附真人帳號記錄。做過唔少餐飲、食品及飲品品牌，客戶資料一律保密。",
  promises: [
    "100% 真人帳號，唔用機械人、唔買粉",
    "每月列明 post 數、留言數，報告附帳號記錄",
    "話題雷達每日掃熱話，內容貼市",
  ],
  whatsappMessage: "Hello ADWire，我想了解 Threads 打手／真人 Seeding 推廣。",
  contactService: "Threads 打手及 Seeding",
  heroImage: {
    src: "/editorial/services/threads-seeding/creator-discussion.webp",
    alt: "兩位香港創作者一齊用手機討論 Threads 帖文內容",
  },

  fit: {
    title: "30 秒自我檢查：你適唔適合做 Threads 打手？",
    intro: "揀一個最似你現在情況的描述，我們會直接講建議。",
    options: [
      {
        label: "新品或新店開張，想短時間多人討論",
        verdict: "fit",
        answer: "最典型的用法。我們會先定 2 至 3 個討論角度，由真人帳號分批開 topic，再用留言及分享推高討論度，配合開售或開幕日期鋪排。",
      },
      {
        label: "官方帳號出 post 冇人理",
        verdict: "fit",
        answer: "Threads 重視對話多過靚圖。由真人帳號以用家角度開話題，官方帳號再落場回應，通常比官方硬銷自然。",
      },
      {
        label: "已經有 KOL 計劃，想再加熱度",
        verdict: "fit",
        answer: "可以喺 KOL 出 post 前後安排素人討論及留言，令話題唔會得一篇帖就完。KOL 部分可以一齊配對。",
      },
      {
        label: "自己試過開卡或者搵 freelance，冇效仲怕被封",
        verdict: "fit",
        answer: "新開帳號集中發同類文案，最易觸發平台限流。我們用有日常使用記錄的真人帳號、分散時間及寫法，並每月交帳號記錄俾你核對。",
      },
      {
        label: "預算每月少過 HK$15,000",
        verdict: "maybe",
        answer: "可以先做一次性項目（例如新品上市一個 campaign），按範圍報價；或者先由官方帳號代管做起。",
        href: "/services/social/",
        hrefLabel: "看社交媒體代管",
      },
      {
        label: "只想買 followers 或 like",
        verdict: "other",
        answer: "買回來的粉絲唔會留言、唔會買嘢，亦拉低觸及。如果目標係多人識你，建議做真人 Seeding 或 KOL。",
        href: "/services/kol/",
        hrefLabel: "看 KOL 網紅營銷",
      },
    ],
  },

  problems: {
    title: "品牌做 Threads 推廣最常撞到的四件事",
    intro: "以下是客人來找我們之前最常講的情況：",
    items: [
      { icon: EyeOff, problem: "「官方帳號出咗十幾篇 post，觸及得幾百。」", answer: "由真人帳號以用家角度開 topic，官方帳號負責回應，令討論唔再淨係品牌自己講。" },
      { icon: TrendingDown, problem: "「搵過平價 freelance，留言好假，冇效果。」", answer: "每個角度分開寫、分批發，留言有真實語氣及細節；每月列明數量，報告附帳號記錄。" },
      { icon: UserX, problem: "「自己開幾個卡去留言，結果被限流。」", answer: "唔用新開或假帳號，只用有日常使用記錄的真人帳號，分散時間及寫法。" },
      { icon: Megaphone, problem: "「唔知而家 Threads 講緊咩，出 post 唔貼市。」", answer: "話題雷達每日掃正在發酵的話題，揀可以自然帶入品牌的時機。" },
    ],
  },

  how: {
    title: "Threads 打手點樣運作",
    intro: "示意圖會跟住步驟變化：",
    steps: [
      { title: "話題雷達：了解需求及揀 topic", desc: "先了解你想推咩、想邊類人講，再配合每日熱話揀 topic 角度。" },
      { title: "策略及人選", desc: "制定完整策略，提供 KOC 或素人資料俾你揀，定好每個帳號講咩。" },
      { title: "按時鋪排開 topic", desc: "真人帳號按排期分批出 post，避免同一時間、同一句式出現。" },
      { title: "留言、share 及報告", desc: "一連串留言、分享推高討論，最後交觸及、留言、share 及 like 報告。" },
    ],
  },

  deliverables: {
    title: "我們實際幫你做什麼",
    intro: "每月或每個項目都會列明數量，交付時逐項對數。",
    items: [
      { icon: Radar, title: "話題雷達", desc: "每日掃 Threads 正在發酵的話題，配合品牌揀時機及角度。" },
      { icon: ClipboardList, title: "Seeding 策略", desc: "討論角度、帳號分工、排期及官方帳號回應方式。" },
      { icon: Users, title: "真人帳號及 KOC", desc: "自有真人網絡及 KOC 招募，人選資料俾你揀。" },
      { icon: MessageCircle, title: "開 topic 及留言", desc: "真人出 post、留言、回覆，寫法按帳號身份分開處理。" },
      { icon: Share2, title: "分享及跨平台", desc: "Threads 為主，可延伸到 Instagram 及小紅書。" },
      { icon: BarChart3, title: "成效報告", desc: "觸及、留言、share、like 數字，附真人帳號記錄。" },
    ],
  },

  compare: {
    title: "Threads 打手、KOL、廣告點揀？",
    intro: "三者可以一齊用；以下係一般性對照。",
    columns: ["", "Threads 打手／真人 Seeding", "KOL 合作", "Threads 廣告"],
    rows: [
      { item: "做法", values: ["多個真人帳號以用家角度討論", "有名氣的創作者出 post", "Meta 廣告管理員付費投放"] },
      { item: "強項", values: ["討論度、口碑、話題持續", "權威感、一次過大量曝光", "精準受眾、可控預算"] },
      { item: "觀感", values: ["似朋友之間傾偈", "明顯係合作", "標示「贊助」"] },
      { item: "較適合", values: ["新品上市、開店、口碑建立", "品牌形象、大型 launch", "引流、轉換"] },
    ],
    footnote: "KOL 費用以 KOL 報價為準；Threads 廣告的廣告費由 Meta 收取，另計。",
  },

  pricing: {
    title: "Threads 打手收費點計？",
    intro: "收費按 campaign 範圍而定。每月或每個項目都會列明帖數及留言數，唔會得一個總數。",
    tiers: [
      {
        name: "首次試水／項目制",
        price: "按範圍報價",
        summary: "第一次做 Threads？可以先揀一個產品做一次 campaign，睇到效果再決定做唔做月費。",
        includes: ["需求了解及 topic 角度", "KOC／素人人選", "排期開 topic、留言及分享", "完結報告附帳號記錄"],
        bestFor: "第一次做、想先試效果，或者有明確 launch 日期",
      },
      {
        name: "月費 Seeding",
        price: "HK$15,000 起",
        unit: "／月",
        summary: "持續喺 Threads 維持品牌討論度。",
        includes: ["話題雷達每日掃熱話", "每月列明 post 數及留言數", "Threads 為主，可加 IG／小紅書", "月報：觸及、留言、share、like"],
        bestFor: "想長期建立口碑的餐飲、食品、零售品牌",
        highlight: true,
      },
      {
        name: "Seeding＋KOL／廣告",
        price: "另議",
        summary: "素人討論加 KOL 或 Threads 廣告放大。",
        includes: ["KOL 配對及內容監修", "Threads 廣告代投", "統一排期及報告"],
        bestFor: "大型 launch 或需要大量曝光",
      },
    ],
    factors: [
      { title: "帖數及留言數", desc: "每月開幾多個 topic、每個 topic 配幾多留言及分享。" },
      { title: "平台數量", desc: "淨係 Threads，定加埋 Instagram 及小紅書。" },
      { title: "帳號類型", desc: "一般真人帳號、KOC，定要加 KOL。" },
      { title: "行業及題材", desc: "醫療、美容、金融等題材需要額外審核產品聲稱。" },
      { title: "時間長短", desc: "一次性 campaign 定持續月費。" },
    ],
    note: "我們唔接身份不明嘅單：開始前你要講清楚公司做咩、產品及服務細節，我們先度身定方案。產品聲稱要有根據。",
  },

  leadMagnet: {
    eyebrow: "免費工具・唔使登記",
    title: "未決定？先用免費工具試吓",
    desc: "貼上草稿，即時知道第一句夠唔夠吸引、似唔似廣告、點改；或者揀目標同時間，睇要開幾多 topic、幾多個真人帳號。",
    primaryHref: "/threads-post-check/",
    primaryLabel: "免費 Threads 帖文健檢",
    secondaryHref: "/threads-budget-calculator/",
    secondaryLabel: "計推廣預算",
  },

  guarantees: [
    { title: "100% 真人帳號", desc: "唔用機械人、唔用新開假帳號、唔買粉。" },
    { title: "數量寫明", desc: "每月列明 post 數及留言數，報價時已經寫清楚。" },
    { title: "報告有記錄", desc: "報告附真人帳號記錄，你可以逐條核對。" },
    { title: "可簽訂保密協議（NDA）", desc: "未獲書面授權一律不公開客戶名稱；如需核對格式，可於會議查閱脫敏月報樣本。" },
  ],

  proof: {
    title: "可公開參考與匿名實錄",
    intro: "部分客戶可公開展示跨平台數據或策劃交付；高度保密嘅餐飲及食品口碑項目則以匿名實錄呈現（不列客戶名稱及原始帳號）。",
    items: [
      { href: "/portfolio/prifoods-chicken-kol-reels-seeding/", title: "Prifoods 日本烤雞胸 KOL & Threads", industry: "食品／FMCG", stat: "277,494", statLabel: "9 條 Threads 觀看（2,337 分享）", scope: "第二期 9 條 Threads 貼地分享貢獻逾 27.7 萬觀看；兩期合計 29 個作品 423,891 觀看。" },
      { href: "/portfolio/threads-seeding-fnb-confidential/", title: "香港餐飲及食品 Threads 真人 Seeding（匿名）", industry: "餐飲／食品／飲品（NDA）", stat: "5–10萬+", statLabel: "過往單帖觸及區間參考", scope: "100% 真人帳號配合每日話題雷達開 topic 及留言；可預約會議即場查閱脫敏月報樣本。" },
      { href: "/portfolio/zoa-pop-up-social-seeding/", title: "ZO&FRIENDS 澳門快閃社群與 Threads 策劃", industry: "IP 快閃活動／澳門", stat: "10 方向", statLabel: "Threads 話題矩陣策劃", scope: "執行 Facebook 社群推廣，並策劃 5 大受眾切角、10 個 Threads 話題方向及 67 張素材分配。" },
    ],
  },

  process: {
    title: "合作流程",
    intro: "以下是一般項目的節奏，實際按 campaign 調整。",
    steps: [
      { title: "了解需求及 topic", desc: "你想推咩產品、想邊類人講、有冇重要日期。", duration: "1–3 天" },
      { title: "制定策略", desc: "完整策略，並提供 KOL 或素人資料俾你揀。", duration: "3–5 天" },
      { title: "按時鋪排開 topic", desc: "揀好人選後按排期分批開 topic。", duration: "按排期" },
      { title: "留言及 share", desc: "一連串留言、分享及回覆，維持討論度。", duration: "持續" },
      { title: "成效報告", desc: "觸及、留言、share、like 數字，附真人帳號記錄。", duration: "每月／完結時" },
    ],
  },

  faqs: THREADS_SEEDING_FAQS,

  related: [
    { href: "/portfolio/threads-seeding-fnb-confidential/", title: "Threads 真人 Seeding 匿名實錄", desc: "了解 NDA 保密項目運作流程與脫敏參考區間。" },
    { href: "/portfolio/prifoods-chicken-kol-reels-seeding/", title: "Prifoods KOL & Threads 實戰案例", desc: "9 條 Threads 錄得 277,494 次觀看及 2,337 次分享。" },
    { href: "/services/kol/", title: "KOL 網紅營銷", desc: "Seeding 配 KOL，一齊放大討論。" },
    { href: "/services/social/", title: "社交媒體代管", desc: "官方帳號日常經營及回覆。" },
    { href: "/blog/threads-seeding-what-is-threads-dashou/", title: "Threads 打手係咩？", desc: "同 KOL、水軍、Seeding 的分別。" },
    { href: "/blog/threads-dashou-company-how-to-choose/", title: "Threads 打手公司點揀？", desc: "簽約前要問的 10 條問題。" },
  ],

  finalCta: {
    title: "WhatsApp 話我們知你想推咩",
    desc: "講清楚公司、產品及想做的 topic，我們會建議做法、帖數及留言數，並按 campaign 報價。",
  },
};
