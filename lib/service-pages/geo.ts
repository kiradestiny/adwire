import {
  Bot, Search, FileText, Code2, BarChart3, Sparkles, CheckCircle2, Globe, TrendingUp,
} from "lucide-react";
import { GEO_FAQS } from "@/lib/service-faqs/geo";
import type { ServicePageData } from "./types";

export const GEO_PAGE: ServicePageData = {
  key: "geo",
  crumb: "香港 GEO 公司",
  eyebrow: "GEO 優化服務・AI 搜尋優化・ChatGPT／Perplexity／Google AI Overview",
  h1: ["香港 GEO 公司", "讓 ChatGPT 及 AI 搜尋更容易提到你品牌"],
  lead:
    "ADWire 係香港 GEO 公司，提供 GEO（生成式引擎優化）及 AI 搜尋優化服務。越來越多香港客戶唔再逐條撳藍色連結，而係直接問 ChatGPT、Perplexity 同 Google AI Overview「香港邊間好？點收費？」。我們為你重整品牌實體訊號、結構化資料（Schema）及可引用內容，令 AI 搜尋讀得懂、信得過、優先引用你的品牌。SEO + GEO 方案 HK$6,000／月起。",
  promises: [
    "先做免費 AI 品牌可見度檢查，睇清 ChatGPT 及 Google AI 有冇提你",
    "覆蓋 ChatGPT、Perplexity、Google AI Overview 及傳統搜尋排名",
    "月費 HK$6,000 起（Growth HK$9,800 起含每月 GEO 可見度追蹤報告）",
  ],
  whatsappMessage: "Hello ADWire，我想預約免費 GEO / AI 搜尋品牌可見度檢查。",
  contactService: "SEO/GEO 搜尋引擎優化",
  heroImage: {
    src: "https://assets.adwire.com.hk/services/seo-google-and-ai-search.jpg",
    alt: "品牌在 Google 搜尋排名上升，並被 ChatGPT 及 Google AI Overview 引用推薦的示意圖",
  },

  fit: {
    title: "30 秒自我檢查：你的品牌需唔需要做 GEO？",
    intro: "揀一個最似你現況的描述，我們會講清楚 GEO 應該由邊一步開始。",
    options: [
      {
        label: "問 ChatGPT 推介香港服務商，只見到對手、唔見自己",
        verdict: "fit",
        answer:
          "這正是最典型的 GEO 缺口。AI 需要清晰的事實段落、公開收費範圍、真實案例及統一的品牌實體資料才會引用你。我們會先抽樣診斷你現時在各 AI 平台的提及率，再逐頁補齊引用訊號。",
      },
      {
        label: "Google 搜尋排名前幾位，但點擊率跌咗（被 AI 摘要截流）",
        verdict: "fit",
        answer:
          "Google AI Overview 會直接撮寫答案，排首頁但內容結構散亂仍可能唔被引用。透過重寫問題導向段落、真實數據表及 FAQ／Service Schema，可以爭取成為 AI 摘要的引用來源。",
      },
      {
        label: "想先免費測試自己網站嘅 SEO 同 AI 搜尋就緒程度",
        verdict: "fit",
        answer:
          "你可以直接用我們建立的免費 SEO／GEO 網站即時檢測工具，或 WhatsApp 傳網址給我們做人工深度抽測。",
        href: "/seo-geo-check/",
        hrefLabel: "免費 SEO／GEO 網站自檢",
      },
      {
        label: "網站連傳統 Google 搜尋都未收錄好",
        verdict: "maybe",
        answer:
          "GEO 建基於良好的技術 SEO。如果 Google 同 Bing 根本未收錄你的服務頁，AI 搜尋亦難以抓取；我們會將 Technical SEO 與 GEO 一併規劃，唔使分開做兩套。",
        href: "/services/seo/",
        hrefLabel: "看 SEO + GEO 整合方案",
      },
      {
        label: "想今個星期就有即時查詢",
        verdict: "other",
        answer:
          "GEO 與 SEO 同屬中長期資產（一般 3–6 個月見明顯提升）。如需即時獲客，建議同時配合 Google 搜尋廣告。",
        href: "/services/ads/",
        hrefLabel: "看 Google 及 Meta 廣告代操",
      },
    ],
  },

  problems: {
    title: "點解 AI 搜尋從來唔提你嘅品牌？",
    intro: "我們幫香港企業做 AI 可見度診斷時，最常見以下 4 個盲點：",
    items: [
      { icon: Bot, problem: "「網站寫滿宣傳口號，AI 抽唔到具體事實。」", answer: "重寫成 AI 偏好的「結論先行＋明確收費範圍＋流程＋適用條件」可引用段落與 HTML 數據表格。" },
      { icon: Code2, problem: "「缺乏結構化資料，AI 分唔清你賣乜同服務邊區。」", answer: "補齊 Organization、Service、FAQPage、Breadcrumb 等 JSON-LD Schema 及 llms.txt，建立清晰品牌實體。" },
      { icon: Globe, problem: "「官網、Google 商家、媒體資料唔一致。」", answer: "統一品牌中英文名稱、地址、服務範圍及第三方引用來源，提升 AI 交叉核實時的可信度。" },
      { icon: Search, problem: "「只做傳統堆字 SEO，冇覆蓋用戶問 AI 的長句問題。」", answer: "整理香港客人向 AI 提問的真實比較題與決策題（例如點揀、收費行情、優缺點），逐一建立對應內容。" },
    ],
  },

  how: {
    title: "ADWire GEO 優化四步工作法",
    intro: "用同一套技術與內容基礎，同時拉升 Google 自然排名及 AI 回答引用率：",
    steps: [
      { title: "AI 可見度基準抽測", desc: "針對行業核心問題，實測 ChatGPT、Perplexity、Google AI Overview 現時點講你同對手。" },
      { title: "實體與技術架構修正", desc: "確保 Googlebot、Bingbot 及 AI 爬蟲暢通抓取，部署完整 Schema 結構化資料。" },
      { title: "可引用內容與數據表", desc: "打造高信息密度服務頁、香港行情對照表、實戰案例及微數據 FAQ。" },
      { title: "每月追蹤與迭代", desc: "按月匯報 AI 提及變化、搜尋曝光與查詢轉換，持續搶佔高價值問題位。" },
    ],
  },

  deliverables: {
    title: "GEO 優化服務實際交付什麼",
    intro: "每項優化都可在網站原始碼及月報逐項驗收，唔係空講概念。",
    items: [
      { icon: Sparkles, title: "AI 品牌可見度診斷報告", desc: "抽樣實測多個香港核心商業問題，對比品牌與主要競爭對手的 AI 引用情況。" },
      { icon: Code2, title: "Schema 結構化資料部署", desc: "完整建立 Organization、LocalBusiness、Service、FAQPage 及 Article JSON-LD。" },
      { icon: FileText, title: "AI 友善內容及行情表", desc: "撰寫高信息密度、具香港本地語境與真實比較框架的服務頁及深度指南。" },
      { icon: Search, title: "Technical SEO 與收錄修正", desc: "修正 Bing／Google 索引、Sitemap、速度與內部連結，確保 AI 搜尋引擎順利抓取。" },
      { icon: Bot, title: "llms.txt 與實體訊號對齊", desc: "整理網站給 AI 閱讀的索引摘要，並對齊各平台品牌實體描述。" },
      { icon: BarChart3, title: "每月 AI 可見度與流量月報", desc: "追蹤 Search Console、GA4 及每月 AI 抽樣提及變化，清晰交代每一步進度。" },
    ],
  },

  compare: {
    title: "傳統 SEO vs GEO 生成式引擎優化",
    intro: "兩者唔係二選一：SEO 決定搜尋引擎搵唔搵到你，GEO 決定 AI 整理答案時引唔引用你。",
    columns: ["", "傳統 SEO", "GEO（AI 搜尋優化）"],
    rows: [
      { item: "主要流量入口", values: ["Google、Bing 自然搜尋結果", "ChatGPT、Perplexity、Google AI Overview、Gemini"] },
      { item: "內容重點", values: ["關鍵字覆蓋、頁面權重、內外連結", "清晰事實陳述、數據表格、問答結構、來源可信度"] },
      { item: "技術要求", values: ["收錄、速度、手機體驗、Meta 標籤", "JSON-LD 實體 Schema、微數據 FAQ、AI 爬蟲存取"] },
      { item: "建議做法", values: ["打穩搜尋收錄基礎", "與 SEO 同步整合，一套內容同時吃兩邊流量"] },
    ],
    footnote: "所有 ADWire 的 Growth 及 Premium 方案均將 SEO 與 GEO 整合執行，無須分開支付兩份顧問費。",
  },

  pricing: {
    title: "GEO 及 SEO 整合方案收費",
    intro: "與 ADWire 公開 SEO／GEO 方案完全一致，3 個月起，按月預繳，工作量清晰透明。",
    marketRates: {
      title: "香港 GEO 及 SEO 月費參考（2026 年 12 月）",
      intro: "香港市場上 GEO 往往與 SEO 整合報價。下表對照市場區間與 ADWire 三個公開方案：",
      marketLabel: "香港市場參考價",
      adwireLabel: "ADWire 方案",
      rows: [
        {
          item: "入門 SEO＋基礎 GEO 架構",
          note: "單一網站、聚焦核心服務",
          market: "HK$5,000–9,000／月",
          adwire: "HK$6,000／月（Starter，15 個關鍵字＋技術與 Schema 修正）",
        },
        {
          item: "標準 SEO＋每月 GEO 可見度追蹤",
          note: "最受香港中小企歡迎",
          market: "HK$9,000–18,000／月",
          adwire: "HK$9,800／月（Growth，30 個關鍵字＋每月 GEO 追蹤）",
        },
        {
          item: "高競爭行業全面 SEO＋GEO 部署",
          note: "多服務線／高單價 B2B",
          market: "HK$18,000–40,000／月",
          adwire: "HK$16,800／月（Premium，50 個關鍵字＋全面 GEO 部署）",
        },
      ],
      disclaimer: "市場區間綜合香港公開資料整理；AI 回答輸出由各 AI 平台決定，任何公司均無法保證百分百出現，但我們會以每月抽樣實測及 Search Console 數據透明匯報進度。",
      source: "綜合香港 SEO／GEO 服務商公開報價",
      updated: "2026 年 12 月",
    },
    tiers: [
      {
        name: "Starter",
        price: "HK$6,000",
        unit: "／月",
        summary: "打好搜尋與 AI 可讀技術基礎",
        includes: ["15 個重點關鍵字及問題佈局", "每月 2 篇高信息密度內容", "每月 2 頁服務頁及 Schema 優化", "每月成效報告"],
        bestFor: "剛開始佈局自然搜尋及 AI 可見度的中小企",
      },
      {
        name: "Growth（GEO 主力推介）",
        price: "HK$9,800",
        unit: "／月",
        summary: "SEO 排名＋AI 搜尋引用雙軌推進",
        includes: ["30 個重點關鍵字及 AI 問題佈局", "每月 4 篇可引用深度內容", "每月 4 頁服務頁與結構化資料優化", "每月 ChatGPT／AI Overview 可見度追蹤", "月度策略檢視"],
        bestFor: "想搶先對手佔領 ChatGPT 及 Google AI 摘要的品牌",
        highlight: true,
      },
      {
        name: "Premium",
        price: "HK$16,800",
        unit: "／月",
        summary: "高競爭行業全面搶佔搜尋與 AI 入口",
        includes: ["50 個重點關鍵字及多場景問答佈局", "每月 6 篇深度指南及比較頁", "每月 6 頁優化及進階技術支援", "全面 SEO + GEO 跨平台品牌訊號部署", "每月深度數據及對手追蹤報告"],
        bestFor: "B2B 企業、專業服務、醫美、金融及多業務線公司",
      },
    ],
    factors: [
      { title: "網站技術底子", desc: "Google 及 Bing 收錄、速度與現有結構化資料完整度。" },
      { title: "行業競爭程度", desc: "對手現時在搜尋及第三方權威媒體的曝光密度。" },
      { title: "目標問題與頁數", desc: "需要覆蓋的產品線、地區及語言版本數量。" },
      { title: "品牌既有聲量", desc: "第三方引用、案例與公開專業資料的豐富程度。" },
    ],
    note: "AI 平台輸出由演算法動態生成，無人能保證固定排名或必出引用；我們著重建立紮實的技術結構、可驗證事實與每月實測追蹤，讓品牌自然曝光穩步累積。",
  },

  proof: {
    title: "真實 SEO 及 GEO 優化項目",
    intro: "以下是已公開的香港客戶 SEO／GEO 優化實例。",
    items: [
      { href: "/portfolio/wellness-medical-seo-geo/", title: "Wellness Service 醫美 SEO", industry: "醫美 / 銅鑼灣診所", stat: "+70.6%", statLabel: "28 日自然點擊 (GSC)", scope: "療程內容更新、15 題跨療程 FAQ 及 GA4 查詢追蹤，平均排名進步 7.9 位。" },
      { href: "/portfolio/heyami-shopify-seo-cro/", title: "HEYAMI Shopify SEO／GEO", industry: "食品飲品 / 電商", stat: "+145%", statLabel: "28 日自然曝光 (GSC)", scope: "Shopify 內容架構、圖片 SEO 及雙語茶飲人格互動導購；最新 28 日點擊由 164 升至 262。" },
      { href: "/portfolio/#clients", image: "https://assets.adwire.com.hk/clients/deep-blue-cpa-website.jpg", title: "Deep Blue CPA 深藍會計師", industry: "會計師事務所", scope: "SEO、GEO 優化及專業服務內容架構重整。" },
      { href: "/portfolio/#clients", image: "/clients/peko-beauty-hong-kong.webp", title: "PEKO Beauty", industry: "美容／醫美服務", scope: "升級至極速 Astro 架構並全面部署 SEO、GEO 及結構化資料。" },
    ],
  },

  process: {
    title: "GEO 優化合作流程",
    intro: "由免費抽樣檢查起步，睇清楚現況先決定點做。",
    steps: [
      { title: "免費 AI 可見度檢查", desc: "實測 ChatGPT 及 Google AI 現時有冇提你品牌，找出最大缺口。", duration: "約 3–5 日" },
      { title: "問題詞庫與實體規劃", desc: "整理香港目標客戶會問 AI 的商業問題與對應頁面清單。", duration: "第 1 個月" },
      { title: "技術及 Schema 升級", desc: "修復收錄、速度，部署完整 JSON-LD 及微數據 FAQ。", duration: "第 1–2 個月" },
      { title: "可引用內容發佈", desc: "每月發佈高信息密度服務頁、比較表格及實戰指南。", duration: "每月" },
      { title: "AI 提及率月度抽測", desc: "追蹤核心問題的 AI 引用變化，對比主要競爭對手。", duration: "每月" },
      { title: "月報檢視與加碼", desc: "按 Search Console 與查詢數據持續調整重點題目。", duration: "每月／每季" },
    ],
  },

  faqs: GEO_FAQS,

  guarantees: [
    { title: "緊貼 2026–2027 AI 搜尋機制", desc: "依據 Google 官方 AI 搜尋指引、Bing／Copilot 索引與實體權威邏輯執行，不做無效噱頭" },
    { title: "3 個月見初步進展・6 個月明顯上升", desc: "首 3 個月建立技術結構與高引用答案塊，6 個月推動自然曝光、點擊與 AI 提及率穩步攀升" },
    { title: "不綁長約・最短合約期僅 3 個月", desc: "報價透明無隱藏收費，每月提供實測問題抽查報告，讓高管看得見實際進度" },
    { title: "本地開發＋營銷團隊・客製化組合", desc: "服務初創、中小企以至上市公司，可與 SEO、社媒管理或網站改版彈性組合" },
  ],

  visualSection: {
    eyebrow: "2027 Enterprise GEO Playbook",
    title: "唔止寫文章：由技術架構、Bing／Copilot 到真實買家痛點 Q&A",
    desc: "AI 引擎不會因為單一設定檔就推薦你的品牌。我們結合香港真實搜尋數據（GSC 長句提問、Google PAA 相關問題與行業實測），把客戶決策前最常問 AI 的問題拆解成結構化答案、對比表格與可驗證數據，同時兼顧 Google AI Mode、ChatGPT 與 Microsoft Copilot。",
    src: "/services/svc-geo-ai.webp",
    alt: "香港企業 GEO 生成式搜尋引擎優化與 AI 引用架構視覺",
    bullets: [
      "在服務頁與深度指南頭 30% 部署 40–60 字獨立直答塊，方便 AI 系統準確摘錄品牌與收費範圍",
      "同步優化 Googlebot、Bingbot（Copilot 來源）、OAI-SearchBot、PerplexityBot 及 Claude-SearchBot 爬蟲可讀性",
      "建立品牌實體一致訊號（Schema、行業案例、公開收費邏輯），消除 AI 對品牌資料矛盾的疑慮",
      "每月追蹤核心商業問題的 AI 回答變化，對比主要競爭對手並動態調整內容重點",
    ],
  },

  customBundle: {
    title: "2027 GEO 客製化組合套餐",
    intro: "GEO 與傳統 SEO、網站結構及品牌內容密不可分。我們提供彈性組合，按你的企業規模與 2027 預算靈活配置：",
    combos: [
      { name: "GEO ＋ SEO 完整雙軌方案", scope: "技術 SEO 基礎 ＋ 每月痛點指南文 ＋ AI 搜尋可見度月度抽測（最短 3 個月）。", benefit: "一次建立 Google 首頁排名與 AI 回答引用雙重資產。" },
      { name: "GEO ＋ 企業網站結構升級", scope: "重構舊站速度與 Schema ＋ 補齊核心服務對比表與 FAQ ＋ 啟動 GEO 內容部署。", benefit: "解決舊站無法被 AI 爬蟲完整解讀的根本技術樽頸。" },
      { name: "GEO ＋ 社交媒體及專業內容管理", scope: "官網深度專業文章 ＋ LinkedIn／FB／IG 專業見解分發，放大品牌全網討論度。", benefit: "強化站外品牌提及訊號，進一步提升 AI 引擎對品牌的信任度。" },
    ],
  },

  leadMagnet: {
    eyebrow: "Free 2027 Resource & Tool",
    title: "免費下載《2027 香港企業 GEO 導入預算與 KPI 範本》PDF",
    desc: "準備向管理層或團隊規劃 2027 年 AI 搜尋預算？直接下載這份專為香港企業整理的實務 PDF（含季度里程碑、預算分配表與 KPI 指標），亦可即場試用我們的免費自檢工具。",
    primaryHref: "/downloads/2027-hk-enterprise-geo-kpi-template.pdf",
    primaryLabel: "免費下載 2027 GEO KPI 範本 PDF",
    primaryDownload: true,
    secondaryHref: "/seo-geo-check/",
    secondaryLabel: "試用免費 SEO／GEO 自檢工具",
  },

  related: [
    { href: "/seo-geo-check/", title: "免費網站 SEO／GEO 即時自檢工具", desc: "即場輸入網址，實時檢查網站 SEO 架構、追蹤碼及 AI 搜尋就緒程度。" },
    { href: "/services/seo/", title: "香港 SEO 及 GEO 整合服務", desc: "了解傳統搜尋引擎優化如何與 GEO 協同運作。" },
    { href: "/blog/seo-vs-geo/", title: "SEO 與 GEO 有乜分別？", desc: "深入拆解兩者分工、衡量指標及香港中小企優先次序。" },
    { href: "/blog/aeo-answer-engine-optimization-hong-kong/", title: "AEO 解答引擎優化指南", desc: "了解 AEO／GEO 如何影響 Google AI Overview 與語音／AI 回答。" },
    { href: "/blog/google-ai-mode-hong-kong-business-guide/", title: "Google AI Mode 香港商業應對指南", desc: "搜尋介面進入 AI 模式後，香港企業網站應該點改。" },
  ],

  finalCta: {
    title: "想知道 ChatGPT 係點評價你嘅品牌？",
    desc: "WhatsApp 傳你的公司名同網址給我們，免費幫你抽測行業核心問題嘅 AI 曝光情況，講清楚可以點搶位。",
  },
};
