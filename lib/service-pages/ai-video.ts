import {
  Scissors, Mic, BarChart3, Megaphone, Youtube, Languages, Clock3, Copy, ShieldCheck,
  Clapperboard, Package, Film, FileCheck,
} from "lucide-react";
import { AI_VIDEO_FAQS } from "@/lib/service-faqs/ai-video";
import type { ServicePageData } from "./types";

/**
 * AI 影片製作 /services/ai-video/（2026-12-07 新增）
 *
 * 負責人確認（2026-12-07）可推出：AI 剪片、AI infographic 影片、AI 配音、AI 廣告素材、YouTube 經營。
 * 關鍵字（Google Ads 香港）：ai 影片 880、ai配音 880、ai剪片 720、ai影片製作 260、
 * ai 配音 廣東話 140、ai廣告 140。
 * 必守：不寫未授權成效數字；不寫第三方 AI 工具月費；聲線複製須書面同意。
 * 案例只放真實影片項目，註明屬傳統拍攝或 AI 項目。
 * 2026-12-14 負責人要求深化：用官方工具 + AI 模型做高質感 AI 生成影片，
 * 大公司用作廣告，亦做短篇故事片（微電影）；參考作品經 WhatsApp／DM 提供（不公開）。
 * 關鍵字：ai video 1,900、ai影片生成 1,300、ai 影片 880、ai影片製作 260、ai 微電影 30。
 * 不寫工具月費。2026-12-16 負責人確認可寫：經阿里雲 Model Studio 使用 Wan、HappyWan、Qwen-Image（見 components/partners/AiModels.tsx）。
 */
export const AI_VIDEO_PAGE: ServicePageData = {
  key: "ai-video",
  crumb: "AI 影片製作",
  eyebrow: "AI 廣告片・AI 微電影・AI 剪片・AI 配音",
  h1: ["AI 影片製作", "高質感 AI 廣告片及微電影"],
  lead:
    "我們用各大 AI 影片模型的官方工具，由腳本、分鏡、風格參考圖到逐個鏡頭生成，再經剪接、配音、配樂及調色，做成品牌廣告片、產品廣告及有故事的 AI 微電影。亦可以用你現有的片段做 AI 剪片、廣東話配音及多版本廣告素材。每條片都經人手審核先交付。",
  promises: [
    "先出分鏡及風格參考圖，確認方向先開始生成",
    "唔使搵場地、演員同拍攝日，場景同鏡頭由 AI 生成",
    "同一條主片可以出多個長度、比例及語言版本做廣告測試",
  ],
  whatsappMessage: "Hello ADWire，我想了解 AI 影片製作（AI 廣告片／AI 微電影），想睇吓參考作品。",
  contactService: "短片製作",
  heroImage: {
    src: "/services/video/video-vertical-reels-editing.webp",
    alt: "剪接師用電腦同時剪輯多個直式短片版本",
  },

  fit: {
    title: "30 秒自我檢查：AI 影片啱唔啱你？",
    intro: "揀一個最似你現在情況的描述，我們會直接講建議。",
    options: [
      {
        label: "廣告素材成日唔夠用，想多啲版本測試",
        verdict: "fit",
        answer:
          "最適合用 AI。用現有素材剪出不同開場、文案及比例，在 Meta 或 Google 小額測試，再集中預算喺表現好的版本。",
      },
      {
        label: "有長片或講座，想剪成短片",
        verdict: "fit",
        answer:
          "AI 可以快速搵出精華、上字幕及轉直式，剪接師再調整節奏。一條長片通常可以剪出多條 Reels 或 Shorts。",
      },
      {
        label: "想要廣東話旁白，但唔想請配音員",
        verdict: "fit",
        answer:
          "可以用廣東話 AI 配音，我們會逐句調整口語用字及語氣，先出試聽版。品牌代言人聲線複製需要本人書面同意。",
      },
      {
        label: "服務好難解釋，想用動畫講清楚",
        verdict: "fit",
        answer:
          "適合做 infographic 影片：先整理內容結構及資料來源，再做動態圖解及配音，30 至 90 秒講清楚一個流程或比較。",
      },
      {
        label: "想經營 YouTube 頻道",
        verdict: "maybe",
        answer:
          "可以代經營，但頻道要持續數個月更新先見穩定增長。我們會先同你定好選題方向、更新頻率及預算，先試 3 個月再檢討。",
      },
      {
        label: "想要一條有質感嘅品牌廣告片，但冇預算拍外景",
        verdict: "fit",
        answer:
          "適合用 AI 生成。我們會先寫腳本同分鏡、出風格參考圖，確認之後逐個鏡頭生成，再剪接、配樂及調色。產品外形要準確嘅鏡頭，會用你提供嘅產品相做參考。",
      },
      {
        label: "想拍一條有故事嘅短片／微電影",
        verdict: "fit",
        answer:
          "AI 微電影適合節日、品牌故事及社交平台短篇劇情。重點係劇本同角色一致性，我們會先定角色設定及分鏡，再逐場生成。WhatsApp 我們可以提供參考作品。",
      },
      {
        label: "一定要拍真員工、真店舖或真客人",
        verdict: "other",
        answer: "涉及真實人物、店面或客人證言，應該實地拍攝，AI 可以喺後期幫手剪多個版本。",
        href: "/services/production/",
        hrefLabel: "看商業攝影及影片製作",
      },
    ],
  },

  problems: {
    title: "做影片最常撞到的四件事",
    intro: "以下是客人來找我們之前最常講的情況：",
    items: [
      { icon: Copy, problem: "「一條廣告片用到殘，冇新素材測試。」", answer: "用同一批素材做多個開場及文案版本，令廣告可以持續測試。" },
      { icon: Clock3, problem: "「剪一條片要等成個禮拜。」", answer: "粗剪、字幕、轉比例交俾 AI，剪接師集中處理節奏及品牌一致性。" },
      { icon: Languages, problem: "「要廣東話、英文、普通話三個版本，預算唔夠。」", answer: "主片做好之後，用 AI 配音及字幕出其他語言版本。" },
      { icon: ShieldCheck, problem: "「驚 AI 片好假，影響品牌形象。」", answer: "先定分鏡同風格，逐個鏡頭揀最好嘅版本，人手審核；唔用 AI 偽造真人說話，按平台規則標示 AI 內容。" },
    ],
  },

  how: {
    title: "AI 廣告片點樣一步步做",
    intro: "以 AI 生成廣告片為例，示意圖會跟住步驟變化：",
    steps: [
      { title: "Brief 及腳本", desc: "了解產品、受眾及投放平台，寫腳本同開場 Hook。" },
      { title: "分鏡及風格參考", desc: "出分鏡同風格參考圖，確認色調、角色及產品呈現方式。" },
      { title: "AI 生成及揀鏡頭", desc: "用官方 AI 影片工具逐個鏡頭生成，揀最好嘅版本，唔啱就再生成。" },
      { title: "剪接、配音及調色", desc: "剪接節奏、廣東話配音、配樂、字幕及調色，人手審核後交付。" },
    ],
  },

  deliverables: {
    title: "我們實際幫你做什麼",
    intro: "可以單獨委託，亦可以每月固定出片。",
    items: [
      { icon: Clapperboard, title: "AI 生成廣告片", illustration: { src: "/editorial/services/ai-video/sneaker-commercial.webp", alt: "橙色跑鞋喺水花之間定格嘅廣告畫面" }, desc: "由腳本、分鏡到逐個鏡頭生成，做品牌或產品廣告片，唔使搵場地同演員。" },
      { icon: Film, title: "AI 微電影及短篇故事片", illustration: { src: "/editorial/services/ai-video/short-film.webp", alt: "雨夜街頭撐傘等車嘅女主角，呈現微電影場景氣氛" }, desc: "節日、品牌故事及社交平台劇情短片，先定角色設定確保前後一致。" },
      { icon: Package, title: "AI 產品情境片", illustration: { src: "/editorial/services/ai-video/product-scene.webp", alt: "護膚品放喺有苔蘚嘅石台上，配合林間光線" }, desc: "用你嘅產品相做參考，生成唔同場景嘅產品鏡頭。" },
      { icon: Scissors, title: "AI 剪片", illustration: { src: "/editorial/services/ai-video/video-reframing.webp", alt: "同一段滑板影片嘅橫向同直式剪輯預覽" }, desc: "長片剪短片、精華片、自動字幕、直式及方形版本。" },
      { icon: Mic, title: "AI 配音", illustration: { src: "/editorial/services/ai-video/voiceover.webp", alt: "錄音咪高峰同旁白聲波預覽" }, desc: "廣東話、普通話、英文、日文旁白，先出試聽版。" },
      { icon: BarChart3, title: "Infographic 影片", illustration: { src: "/editorial/services/ai-video/animated-charts.webp", alt: "用立體柱形圖同環形圖呈現數據嘅動畫示意" }, desc: "數據、流程及服務比較的動態圖解影片。" },
      { icon: Megaphone, title: "AI 廣告素材", illustration: { src: "/editorial/services/ai-video/creative-variants.webp", alt: "同一款汽水嘅三個不同色調廣告版本" }, desc: "Meta、Google、YouTube 廣告的多版本影片及圖片素材。" },
      { icon: Youtube, title: "YouTube 經營", illustration: { src: "/editorial/services/ai-video/channel-production.webp", alt: "創作者喺工作室拍攝頻道內容，旁邊有影片縮圖預覽" }, desc: "頻道定位、長片及 Shorts、標題縮圖、上片排程及數據。" },
      { icon: FileCheck, title: "版權及標示檢查", illustration: { src: "/editorial/services/ai-video/rights-review.webp", alt: "場記板同授權文件清單，示意交付前核對素材使用權" }, desc: "按所用工具嘅商用條款及平台 AI 標示規則處理，交付時列明。" },
    ],
  },

  compare: {
    title: "AI 影片定實地拍攝？",
    intro: "一般性對照，實際要按內容及預算判斷。好多項目會兩樣一齊用。",
    columns: ["", "AI 影片", "實地拍攝"],
    rows: [
      { item: "最適合", values: ["廣告片、品牌故事、微電影、多版本素材", "真員工、真店舖、客人證言、產品實拍"] },
      { item: "所需素材", values: ["腳本、產品相、品牌資料", "需要拍攝日、場地、演員及人手"] },
      { item: "場景限制", values: ["外景、節日佈置、奇幻場景都可以生成", "受場地、天氣及預算限制"] },
      { item: "多語言版本", values: ["AI 配音及字幕，較易加版本", "要另外配音或重拍"] },
      { item: "製作時間", values: ["一般較短", "視乎拍攝安排"] },
    ],
    footnote: "最常見做法：拍一次主片，再用 AI 剪出不同長度、比例及語言版本。",
  },

  pricing: {
    title: "AI 影片收費點計？",
    intro: "按影片數量及工序報價。WhatsApp 傳一條參考片，我們可以直接建議做法，亦可以提供過往 AI 影片作品參考。",
    factors: [
      { title: "影片數量及長度", desc: "每月固定出片會比單次委託更易控制成本。" },
      { title: "素材來源", desc: "用現有素材做 AI 剪片，成本一般低於重新拍攝。" },
      { title: "配音語言", desc: "每多一種語言多一個版本，廣東話口語需要較多調整。" },
      { title: "鏡頭數量及難度", desc: "AI 廣告片及微電影按鏡頭數量、角色數目及畫面複雜度報價。" },
      { title: "動畫複雜度", desc: "Infographic 影片按場景數量及動畫細節報價。" },
      { title: "是否需要拍攝", desc: "需要拍攝時另列拍攝日數及場地。" },
      { title: "第三方費用", desc: "版權音樂、素材庫、AI 工具用量等如有需要，報價時分開列明。" },
    ],
    note: "我們不承諾個別影片的觀看量或廣告成效；會每月報告各版本數據，按數據調整。",
  },

  proof: {
    title: "過往影片項目",
    intro: "以下為真實客戶的影片及內容項目，包括 AI 影片及實地拍攝。",
    items: [
      { title: "Morning Global", industry: "國際物流／跨境快遞", stat: "25 條", statLabel: "拍攝及製作影片", scope: "配合網站 Revamp，拍攝及製作 25 條影片，另做 LinkedIn 及 Instagram 內容。" },
      { title: "HEYAMI", industry: "即飲乳清蛋白茶", stat: "KOL＋拍攝", statLabel: "活動及產品拍攝", scope: "活動拍攝及產品拍攝，配合 KOL 合作及 FB／IG 廣告。" },
      { href: "/portfolio/#clients", title: "PEKO Beauty", industry: "美容／醫美服務", stat: "AI 影片", statLabel: "配合 Meta 及 Google 廣告", scope: "AI 影片設計及製作、廣告圖片及文案，同時負責 Meta、Google 廣告、SEO、GEO 及網站升級。" },
    ],
  },

  process: {
    title: "合作流程",
    intro: "第一批片會花較多時間定風格，之後每批會快好多。",
    steps: [
      { title: "免費評估", desc: "睇你現有素材及目標，建議做法。", duration: "1–3 天" },
      { title: "風格及腳本", desc: "定風格、字幕格式、配音聲線及腳本。", duration: "第 1 週" },
      { title: "首批試做", desc: "出 1–2 條試做片，確認方向。", duration: "第 2 週" },
      { title: "批量製作", desc: "按確認風格製作其餘版本。", duration: "按數量" },
      { title: "出街及測試", desc: "出街或交俾廣告團隊測試。", duration: "持續" },
      { title: "每月檢討", desc: "按數據決定下一批素材方向。", duration: "每月" },
    ],
  },

  faqs: AI_VIDEO_FAQS,

  related: [
    { href: "/services/video/", title: "短片拍攝", desc: "Reels、TikTok、產品廣告及活動短片實地拍攝。" },
    { href: "/services/ads/", title: "成效廣告投放", desc: "Meta、Google 廣告代操，配合素材測試。" },
    { href: "/services/social/", title: "社交媒體管理", desc: "IG、Facebook 內容及專頁經營。" },
    { href: "/blog/wan-3-happywan-ai-video-ads-hong-kong/", title: "Wan 3.0 同 HappyWan AI 廣告片指南", desc: "模型規格、適合邊類片、商用要留意咩。" },
    { href: "/blog/ai-video-editing-voiceover-hong-kong-guide/", title: "AI 剪片及 AI 配音指南", desc: "廣東話 AI 配音要留意咩、幾時唔適合用 AI。" },
    { href: "/services/bud-fund/", title: "BUD 專項基金供應商", desc: "推廣影片可以作為拓展市場項目的一部分。" },
    { href: "/blog/video-production-hong-kong-guide/", title: "香港影片製作報價及流程", desc: "實地拍攝同 AI 製作點分工、報價點睇。" },
  ],

  finalCta: {
    title: "想睇 AI 影片作品？WhatsApp 我們",
    desc: "部分客戶作品唔方便公開，WhatsApp 我們可以提供參考作品。你亦可以傳想參考的影片，我們會建議用 AI 生成、實地拍攝定兩樣一齊做，並說明報價方式。",
  },
};
