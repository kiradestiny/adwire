import {
  Palette, Video, Gem, Camera, Building2, PartyPopper, Mic, Scissors, Plane, ClipboardList,
  PenTool, Film, Image as ImageIcon, Store, Package, SunMedium, Users,
} from "lucide-react";
import { PRODUCTION_FAQS } from "@/lib/service-faqs/production";
import type { ServicePageData } from "./types";

/**
 * 商業攝影與影片製作（2026-12-08 由舊手寫頁轉為統一模板）
 * 製作類型表（類型 → 場景 → 交付物）保留為 compare，方便 AI 抽取。
 */
export const PRODUCTION_PAGE: ServicePageData = {
  key: "production",
  crumb: "商業攝影與影片製作",
  eyebrow: "企業影片製作・宣傳片・活動拍攝・產品及店舖攝影",
  h1: ["香港影片製作及商業攝影公司", "企業影片、宣傳片、產品及活動拍攝"],
  lead:
    "ADWire 是香港影片製作公司，做企業影片、宣傳片、人物訪談及活動錄影，同一隊人亦負責產品、店舖及室內攝影。由拍攝方案、燈光佈景、專業拍攝到修圖調色一手包辦。相片按網店、官網、社交平台及印刷用途輸出，影片按需要出 16:9 及 9:16 版本。",
  promises: [
    "先了解用途、品牌風格與預算，再定拍攝方案及鏡頭清單",
    "現場用專業燈光及器材拍攝，即時檢視畫面",
    "交付物逐項列明：相片數量、修圖程度、影片版本及字幕",
  ],
  whatsappMessage: "Hello ADWire，我想查詢企業影片製作及商業攝影。",
  contactService: "商業攝影與錄影",
  heroImage: {
    src: "/services/production/production-studio-lighting-setup.webp",
    alt: "攝影棚內的燈光與背景設定",
  },

  fit: {
    title: "30 秒自我檢查：你需要哪一類製作？",
    intro: "揀一個最似你現在情況的描述，我們會直接講會點做。",
    options: [
      {
        label: "官網、展會要一條企業宣傳片",
        verdict: "fit",
        answer: "企業宣傳片包括腳本及分鏡、訪問及環境拍攝、完成影片及字幕，並輸出 16:9 及 9:16 版本。",
      },
      {
        label: "網店上架要產品相",
        verdict: "fit",
        answer: "產品攝影包括白底圖、情境圖及細節特寫，交付已修圖的成品檔案。",
        href: "/portfolio/luxe-jewelry-photography/",
        hrefLabel: "看珠寶攝影案例",
      },
      {
        label: "新店開張／裝修完，要拍店舖及室內相",
        verdict: "fit",
        answer: "店舖及室內攝影會先睇場、定好拍攝角度同時間，可以安排喺營業時間前後拍，交付闊景、細節及 Google 商家資料尺寸版本。",
      },
      {
        label: "發佈會、週年晚宴要拍相同錄影",
        verdict: "fit",
        answer: "活動攝影及錄影可以同一隊人負責，交付已揀選修圖嘅活動相、精華片段及社交媒體短片版本，亦可即日剪片（SDE）或直播。",
      },
      {
        label: "主要想要 IG／TikTok 短片",
        verdict: "other",
        answer: "社交平台短片講求開場鉤子及豎屏節奏，製作方式不同。",
        href: "/services/video/",
        hrefLabel: "看短片製作",
      },
    ],
  },

  problems: {
    title: "為什麼你的品牌形象總是「差一點」？",
    intro: "影像品質直接影響客戶對品牌的信任度：",
    items: [
      { icon: Palette, problem: "「網站、社交媒體同宣傳冊嘅相風格唔一。」", answer: "統一視覺風格，所有渠道用同一套影像素材。" },
      { icon: Video, problem: "「自己拍嘅片畫質粗、收音唔清。」", answer: "專業燈光、收音及穩定器材，剪接及調色到位。" },
      { icon: Gem, problem: "「高端客戶睇到素材，質疑我哋嘅水準。」", answer: "按品牌定位設計光影及構圖，突顯產品細節。" },
    ],
  },

  how: {
    title: "專業製作流程",
    intro: "嚴謹的流程是品質的保證，示意圖會跟住步驟變化。",
    steps: [
      { title: "前期諮詢", desc: "了解品牌目標、受眾與預算，制定拍攝方案。" },
      { title: "策劃", desc: "腳本、分鏡、勘景與選角。" },
      { title: "拍攝", desc: "導演帶領團隊執行，現場即時檢視畫面。" },
      { title: "後期", desc: "剪接、調色、特效與混音。" },
    ],
  },

  deliverables: {
    title: "實際交付什麼",
    intro: "報價會逐項列明交付物及修改次數。",
    items: [
      { icon: ClipboardList, title: "拍攝方案", desc: "目標、場景、時間表及器材安排。" },
      { icon: PenTool, title: "腳本及分鏡", desc: "拍攝前確認，減少現場改動。" },
      { icon: Camera, title: "拍攝團隊及器材", desc: "燈光、穩定器、專業收音，需要時可航拍。" },
      { icon: Scissors, title: "剪接、調色及混音", desc: "DaVinci 調色、動態字幕及音效。" },
      { icon: Film, title: "多版本輸出", desc: "16:9、9:16 及社交媒體短片版本。" },
      { icon: ImageIcon, title: "已修圖相片", desc: "去塵、去瑕疵、校色及統一光暗，按用途輸出唔同尺寸。" },
    ],
  },

  capabilities: {
    title: "影片製作及商業攝影服務",
    intro: "相片同影片可以分開委託，亦可以同一次拍攝一齊做，減少重複安排場地同人手。",
    items: [
      { icon: Building2, title: "企業影片製作及宣傳片", illustration: { src: "/editorial/services/production/corporate-interview.webp", alt: "攝製團隊喺辦公室為企業訪問架設燈光同攝影機" }, desc: "訪問管理層、拍攝工作環境及流程，講清楚公司做咩同點解揀你。", tags: ["企業影片製作", "企業形象影片", "Corporate Video"] },
      { icon: Package, title: "產品攝影", illustration: { src: "/editorial/services/production/ring-studio.webp", alt: "金色鑽戒喺石面上嘅產品細節特寫" }, desc: "白底圖、情境圖、細節特寫及組合圖，適合網店上架、產品頁及廣告素材。", href: "/portfolio/luxe-jewelry-photography/", tags: ["白底圖", "情境圖", "電商產品相"] },
      { icon: Store, title: "店舖及室內攝影", illustration: { src: "/editorial/services/production/cafe-interior.webp", alt: "從座位區望向咖啡店吧枱，呈現店內採光同空間佈局" }, desc: "餐廳、零售店、診所、美容院及辦公室的環境及細節相，可配合 Google 商家資料及官網。", tags: ["店舖攝影", "室內攝影"] },
      { icon: PartyPopper, title: "活動攝影及錄影", illustration: { src: "/editorial/services/production/event-coverage.webp", alt: "攝影師喺企業晚宴現場拍攝舞台環節" }, desc: "發佈會、週年晚宴、開幕禮、講座。拍相及錄影可同一隊負責，可即日剪片或直播。", tags: ["活動攝影", "Event Highlight", "SDE"] },
      { icon: Users, title: "人像及團隊形象照", illustration: { src: "/editorial/services/production/team-portrait.webp", alt: "三位同事喺辦公室大堂拍攝團隊形象照" }, desc: "管理層、專業人員及團隊相，適合官網、LinkedIn 及年報。", tags: ["Headshot", "團隊相"] },
      { icon: SunMedium, title: "修圖及調色", illustration: { src: "/editorial/services/production/colour-grading.webp", alt: "調色工作台顯示街景畫面同色輪" }, desc: "相片去塵、去瑕疵、校色及統一風格；影片 DaVinci 調色，令唔同場景色調一致。", tags: ["Retouch", "Colour Grading"] },
      { icon: Mic, title: "訪問與 Podcast", illustration: { src: "/editorial/services/production/podcast-studio.webp", alt: "主持同嘉賓喺錄音室用專業咪高峰錄製訪談" }, desc: "專業收音及三點打燈，適合訪談及 YouTube 知識內容。", tags: ["Podcast", "訪談"] },
      { icon: Scissors, title: "剪接及後期", illustration: { src: "/editorial/services/production/post-production.webp", alt: "剪接工作台顯示影片預覽、多段素材同音軌" }, desc: "剪接、混音、動態字幕及多比例輸出。", tags: ["Motion Graphics", "字幕"] },
      { icon: Plane, title: "航拍服務", illustration: { src: "/editorial/services/production/aerial-coast.webp", alt: "從空中俯瞰香港沿岸住宅同海灣" }, desc: "地產項目、戶外活動或廠房的高空視角。", tags: ["Drone"] },
    ],
  },

  compare: {
    title: "製作類型及一般交付物",
    intro: "按用途揀製作類型，交付物會在報價列明：",
    columns: ["", "適用場景", "一般交付物"],
    rows: [
      { item: "產品攝影", values: ["電商上架、產品頁、廣告素材", "白底圖、情境圖、細節特寫、已修圖成品"] },
      { item: "企業宣傳片", values: ["官網首頁、公司簡介、展會循環播放", "腳本與分鏡、完成影片、字幕檔、16:9／9:16 版本"] },
      { item: "活動攝錄", values: ["發佈會、週年晚宴、研討會、開幕禮", "精華片段、完整紀錄（如需要）、社交媒體短片版本"] },
      { item: "人物及訪談拍攝", values: ["團隊介紹、專業形象照、Podcast 影片", "已修圖照片、多機位影片、字幕與分段"] },
      { item: "店舖及室內攝影", values: ["餐飲、零售、診所、美容、辦公室", "闊景、細節照、Google 商家資料尺寸版本"] },
      { item: "修圖及調色", values: ["已有相片或影片想統一風格", "去塵去瑕疵、校色、DaVinci 調色、統一色調"] },
    ],
  },

  pricing: {
    title: "影片製作收費點計？",
    intro: "製作費按拍攝日數、團隊規模、器材及後期要求報價。以下是影響報價的主要因素。",
    factors: [
      { title: "拍攝日數", desc: "半日、一日或多日拍攝。" },
      { title: "團隊及器材", desc: "攝影師、燈光、收音、航拍及多機位。" },
      { title: "地點及場地", desc: "Studio、客戶辦公室或外景。" },
      { title: "演員及化妝", desc: "是否需要演員、模特兒及化妝師。" },
      { title: "後期要求", desc: "修圖張數及程度、剪接長度、調色、動畫及字幕。" },
      { title: "相片數量", desc: "產品款數、每款角度數目及情境圖數量。" },
      { title: "交付版本", desc: "比例、語言及社交媒體版本數量。" },
    ],
  },

  proof: {
    title: "真實製作項目",
    intro: "以下是已公開的項目，可以點入看做法和結果。",
    items: [
      { href: "/portfolio/luxe-jewelry-photography/", title: "高級珠寶品牌攝影", industry: "珠寶", stat: "+60%", statLabel: "IG 互動率提升", scope: "全新系列形象照，光影美學突顯產品細節。" },
      { href: "/portfolio/yummy-food-reels/", title: "食品品牌爆款短片", industry: "食品", stat: "100K+", statLabel: "平均觀看／條", scope: "15 秒美食製作短片系列。" },
      { href: "/portfolio/corporate-website-b2b/", title: "大型企業官網升級", industry: "製造業／B2B", stat: "+45%", statLabel: "詢價轉換率", scope: "品牌形象重塑，配合網站素材。" },
    ],
  },

  process: {
    title: "合作流程",
    intro: "腳本及分鏡確認後才開拍。",
    steps: [
      { title: "前期諮詢", desc: "目標、受眾、預算及參考作品。", duration: "約 30 分鐘" },
      { title: "方案及報價", desc: "拍攝方案、交付物及時間表。", duration: "約 1 星期" },
      { title: "策劃", desc: "腳本、分鏡、勘景與選角。", duration: "1–2 星期" },
      { title: "拍攝", desc: "按方案執行拍攝。", duration: "1–3 日" },
      { title: "後期及交付", desc: "剪接、調色、修改及交付。", duration: "1–3 星期" },
    ],
  },

  faqs: PRODUCTION_FAQS,

  related: [
    { href: "/services/video/", title: "短片製作", desc: "Reels、TikTok 及廣告短片。" },
    { href: "/services/ai-video/", title: "AI 影片製作", desc: "AI 剪片、配音及 infographic 影片。" },
    { href: "/services/web/", title: "網頁設計", desc: "影像素材配合新網站。" },
    { href: "/services/social/", title: "社交媒體代管", desc: "素材用於每月內容排程。" },
    { href: "/blog/video-production-hong-kong-guide/", title: "香港影片製作報價及流程", desc: "報價拆解及揀選製作公司的要點。" },
  ],

  finalCta: {
    title: "講清楚條片用喺邊度，我們話你知點拍最划算",
    desc: "免費諮詢，我們會建議製作類型、拍攝日數及大約預算。",
  },
};
