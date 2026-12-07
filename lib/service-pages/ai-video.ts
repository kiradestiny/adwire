import {
  Scissors, Mic, BarChart3, Megaphone, Youtube, Languages, Clock3, Copy, ShieldCheck, Wallet,
} from "lucide-react";
import { AI_VIDEO_FAQS } from "@/lib/service-faqs";
import type { ServicePageData } from "./types";

/**
 * AI 影片製作 /services/ai-video/（2026-12-07 新增）
 *
 * 負責人確認（2026-12-07）可推出：AI 剪片、AI infographic 影片、AI 配音、AI 廣告素材、YouTube 經營。
 * 關鍵字（Google Ads 香港）：ai 影片 880、ai配音 880、ai剪片 720、ai影片製作 260、
 * ai 配音 廣東話 140、ai廣告 140。
 * 必守：不寫未授權成效數字；不寫第三方 AI 工具月費；聲線複製須書面同意。
 * 案例只放真實影片項目，註明屬傳統拍攝或 AI 項目。
 */
export const AI_VIDEO_PAGE: ServicePageData = {
  key: "ai-video",
  crumb: "AI 影片製作",
  eyebrow: "AI 剪片・AI 配音・Infographic・廣告素材",
  h1: ["AI 影片製作", "一批素材，剪出十個版本"],
  lead:
    "ADWire 是香港葵芳的營銷及 AI 公司。我們用 AI 剪片、廣東話 AI 配音、字幕及動態圖解，把你現有的片段、相片及產品資料變成 Reels、廣告素材、infographic 影片及 YouTube 內容。每條片都經人手審核，不會直接把 AI 輸出放上街。",
  promises: [
    "同一批素材出多個長度、比例及開場版本，方便廣告測試",
    "廣東話、普通話、英文及日文 AI 配音，先出試聽版確認",
    "需要拍攝時另列拍攝日數，AI 只用喺佢做得好的工序",
  ],
  whatsappMessage: "Hello ADWire，我想了解 AI 影片製作（AI 剪片／AI 配音／廣告素材）。",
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
        label: "需要真人演出、實景或高質感品牌片",
        verdict: "other",
        answer: "呢類影片仍然建議實地拍攝，AI 可以喺後期幫手剪多個版本。",
        href: "/services/video/",
        hrefLabel: "看短片拍攝服務",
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
      { icon: ShieldCheck, problem: "「驚 AI 片好假，影響品牌形象。」", answer: "每條片人手審核，唔用 AI 偽造真人說話，按平台規則標示 AI 內容。" },
    ],
  },

  how: {
    title: "AI 影片點樣一步步做",
    intro: "以廣告素材為例，示意圖會跟住步驟變化：",
    steps: [
      { title: "整理素材", desc: "收集你現有的片段、相片、產品資料及過往廣告數據。" },
      { title: "腳本及 Hook", desc: "按平台及目標寫腳本，準備數個不同的開場版本。" },
      { title: "AI 剪片及配音", desc: "AI 粗剪、字幕、配音及轉比例，剪接師調整節奏。" },
      { title: "審核、出街及測試", desc: "人手審核後出街，按廣告數據決定下一批素材方向。" },
    ],
  },

  deliverables: {
    title: "我們實際幫你做什麼",
    intro: "可以單獨委託，亦可以每月固定出片。",
    items: [
      { icon: Scissors, title: "AI 剪片", desc: "長片剪短片、精華片、自動字幕、直式及方形版本。" },
      { icon: Mic, title: "AI 配音", desc: "廣東話、普通話、英文、日文旁白，先出試聽版。" },
      { icon: BarChart3, title: "Infographic 影片", desc: "數據、流程及服務比較的動態圖解影片。" },
      { icon: Megaphone, title: "AI 廣告素材", desc: "Meta、Google、YouTube 廣告的多版本影片及圖片素材。" },
      { icon: Youtube, title: "YouTube 經營", desc: "頻道定位、長片及 Shorts、標題縮圖、上片排程及數據。" },
      { icon: Wallet, title: "配合廣告投放", desc: "可以連同廣告代操，素材及投放數據同一隊跟進。" },
    ],
  },

  compare: {
    title: "AI 影片定實地拍攝？",
    intro: "一般性對照，實際要按內容及預算判斷。好多項目會兩樣一齊用。",
    columns: ["", "AI 影片", "實地拍攝"],
    rows: [
      { item: "最適合", values: ["廣告測試、短片、教學、infographic", "品牌片、真人演出、產品質感"] },
      { item: "所需素材", values: ["現有片段、相片、文字資料", "需要拍攝日、場地及人手"] },
      { item: "多語言版本", values: ["AI 配音及字幕，較易加版本", "要另外配音或重拍"] },
      { item: "製作時間", values: ["一般較短", "視乎拍攝安排"] },
    ],
    footnote: "最常見做法：拍一次主片，再用 AI 剪出不同長度、比例及語言版本。",
  },

  pricing: {
    title: "AI 影片收費點計？",
    intro: "按影片數量及工序報價。WhatsApp 傳一條參考片，我們可以直接建議做法。",
    factors: [
      { title: "影片數量及長度", desc: "每月固定出片會比單次委託更易控制成本。" },
      { title: "素材來源", desc: "用現有素材做 AI 剪片，成本一般低於重新拍攝。" },
      { title: "配音語言", desc: "每多一種語言多一個版本，廣東話口語需要較多調整。" },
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
    { href: "/blog/ai-video-editing-voiceover-hong-kong-guide/", title: "AI 剪片及 AI 配音指南", desc: "廣東話 AI 配音要留意咩、幾時唔適合用 AI。" },
    { href: "/services/bud-fund/", title: "BUD 專項基金供應商", desc: "推廣影片可以作為拓展市場項目的一部分。" },
    { href: "/blog/video-production-hong-kong-guide/", title: "香港影片製作報價及流程", desc: "實地拍攝同 AI 製作點分工、報價點睇。" },
  ],

  finalCta: {
    title: "傳一條參考片，我們直接建議做法",
    desc: "WhatsApp 傳你想參考的影片同你現有素材，我們會建議用 AI、實地拍攝定兩樣一齊做，並說明報價方式。",
  },
};
