import {
  Users, Image as ImageIcon, LineChart, Target, ClipboardList, Layers, FlaskConical, BarChart3,
  Search, Megaphone, PenTool,
} from "lucide-react";
import { ADS_FAQS } from "@/lib/service-faqs";
import type { ServicePageData } from "./types";

/**
 * 成效廣告投放（2026-12-08 由舊手寫頁轉為統一模板）
 * 價錢沿用已公開方案：入門 HK$4,000、進階 HK$8,800、企業按廣告費 15%（最低 HK$8,800）。
 * 案例數字只用 /portfolio/ 已公開的個別案例，並標明非平均值。
 */
export const ADS_PAGE: ServicePageData = {
  key: "ads",
  crumb: "成效廣告投放",
  eyebrow: "Meta・Google・YouTube・LinkedIn・小紅書廣告",
  h1: ["香港 Google 及 Meta 廣告代操", "每一蚊廣告費都要追到轉換"],
  lead:
    "我們幫香港品牌投放 Meta（FB／IG）、Google、YouTube 及 LinkedIn 廣告：先裝好 Pixel 及 Conversion API 追蹤，再用分層漏斗及 A/B 測試找出最賺錢的受眾和素材。代操月費 HK$4,000 起。",
  promises: [
    "投放前先確認目標、預算與可接受成本",
    "Pixel、CAPI 及 GA4 轉換追蹤先做好，數據話事",
    "廣告費由你直接付給平台，我們只收代操費",
  ],
  whatsappMessage: "Hello ADWire，我想預約廣告帳戶諮詢。",
  contactService: "成效廣告投放",
  heroImage: {
    src: "/services/ads/ads-strategy-planning-session.webp",
    alt: "投放前先確認目標、預算與可接受成本，再決定平台與素材方向",
  },

  fit: {
    title: "30 秒自我檢查：你而家適合落廣告嗎？",
    intro: "揀一個最似你現在情況的描述，我們會直接講會點做。",
    options: [
      {
        label: "有落開廣告，但只燒錢冇生意",
        verdict: "fit",
        answer: "先檢查追蹤（Pixel、CAPI、GA4）是否正確，再看受眾及素材。大部分問題出在追蹤不準，演算法學錯對象。",
      },
      {
        label: "第一次落廣告，每月預算 HK$5,000–15,000",
        verdict: "fit",
        answer: "入門方案專注單一平台（Meta 或 Google），先建立追蹤及第一批素材測試，累積數據再擴大。",
      },
      {
        label: "B2B 生意，想搵海外採購或企業客",
        verdict: "fit",
        answer: "LinkedIn 可以按職位、公司規模及行業鎖定決策者，配合 Landing Page 及電郵跟進。",
        href: "/portfolio/global-trade-b2b-ads/",
        hrefLabel: "看 B2B LinkedIn 案例",
      },
      {
        label: "網站冇追蹤、亦冇清楚嘅落單或查詢流程",
        verdict: "maybe",
        answer: "未有追蹤就投放等於閉眼燒錢。建議先整理 Landing Page 及轉換追蹤，我們可以一併處理。",
        href: "/services/web/",
        hrefLabel: "看網頁設計",
      },
      {
        label: "想長期穩定有自然流量，唔想日日俾廣告費",
        verdict: "other",
        answer: "長期自然流量要靠 SEO 及 GEO；廣告適合需要即時效果或測試市場的階段。",
        href: "/services/seo/",
        hrefLabel: "看 SEO 及 GEO",
      },
    ],
  },

  problems: {
    title: "為什麼你的廣告總是「只燒錢，冇生意」？",
    intro: "大部分廣告帳戶的問題都出在以下幾點：",
    items: [
      { icon: Users, problem: "「受眾設得太闊，乜人都睇到。」", answer: "用現有客戶資料建立 Lookalike 受眾，配合興趣及再營銷分層鎖定。" },
      { icon: ImageIcon, problem: "「廣告圖 3 秒內冇人停低睇。」", answer: "同時測試多組素材，讓數據決定哪一組最賺錢，再集中預算。" },
      { icon: LineChart, problem: "「唔知廣告帶咗幾多單。」", answer: "安裝 Pixel、Conversion API 及 GA4，追蹤由點擊到查詢或訂單的每一步。" },
      { icon: Target, problem: "「一開始就 Hard Sell，冇人理。」", answer: "設計三層漏斗：短片吸客、優惠轉化、再營銷留客。" },
    ],
  },

  how: {
    title: "廣告點運作：三層漏斗加數據優化",
    intro: "以美妝案例的三層廣告漏斗為例，示意圖會跟住步驟變化。",
    steps: [
      { title: "診斷：追蹤及帳戶檢查", desc: "Pixel、CAPI、GA4 及帳戶結構先檢查，定好可接受獲客成本。" },
      { title: "認知：短片及 UGC 吸客", desc: "品牌故事短片、KOL UGC，擴大觸及。" },
      { title: "考慮及轉化：評價及限時優惠", desc: "功效對比、用戶評價輪播、限時優惠及棄單再營銷。" },
      { title: "優化及擴量", desc: "每週看數據，停走輸家素材，把預算推向贏家。" },
    ],
  },

  deliverables: {
    title: "實際交付什麼",
    intro: "每個方案包含的內容會在報價列明。",
    items: [
      { icon: ClipboardList, title: "帳戶診斷及投放策略", desc: "目標、預算分配、受眾及平台建議。" },
      { icon: BarChart3, title: "轉換追蹤設定", desc: "Pixel、Conversion API、GA4 及事件設定（進階方案起）。" },
      { icon: Layers, title: "分層廣告結構", desc: "認知、考慮、轉化及再營銷分開管理。" },
      { icon: FlaskConical, title: "A/B 素材測試", desc: "圖片、影片、文案並排測試，數據決定預算去向。" },
      { icon: PenTool, title: "廣告素材製作", desc: "基本素材包含在方案內；專業影片可另加。" },
      { icon: LineChart, title: "成效報告", desc: "月度（入門）或每週（進階）報告，講清楚下一步。" },
    ],
  },

  capabilities: {
    title: "全方位平台覆蓋",
    intro: "按行業及目標選擇最合適的渠道，而不是每個平台都落。",
    items: [
      { icon: Megaphone, title: "Meta（Facebook／Instagram）", desc: "主動出擊，適合需要激發購買慾的產品，例如美妝、餐飲、時尚。", tags: ["Reels 廣告", "Lead Form", "再營銷"] },
      { icon: Search, title: "Google 搜尋及購物廣告", desc: "客人主動搜尋時出現，轉化意欲最高，例如專業服務、維修、教育。", tags: ["關鍵字競價", "Google Shopping"] },
      { icon: ImageIcon, title: "YouTube 影片廣告", desc: "適合需要詳細解說或建立品牌形象的產品。", tags: ["插播廣告", "品牌知名度"] },
      { icon: Users, title: "LinkedIn 廣告", desc: "B2B 市場，按職位、公司規模及行業鎖定決策者。", href: "/portfolio/global-trade-b2b-ads/", tags: ["B2B Leads", "職位鎖定"] },
      { icon: Target, title: "小紅書廣告", desc: "內地及港澳消費者，種草式素材配合搜尋廣告。", href: "/services/china-market/", tags: ["小紅書", "內地市場"] },
    ],
  },

  pricing: {
    title: "廣告代操收費",
    intro: "代操費按月計，廣告費由你直接付給平台。以下是三個公開方案：",
    tiers: [
      { name: "入門方案", price: "HK$4,000", unit: "/ 月", summary: "剛開始投放廣告的品牌", includes: ["單一平台（Meta 或 Google）", "每月廣告預算 HK$5,000–15,000", "基本素材製作", "月度成效報告", "Email 支援"], bestFor: "第一次系統化投放" },
      { name: "進階方案", price: "HK$8,800", unit: "/ 月", summary: "有成效廣告基礎的成長企業", includes: ["雙平台（Meta + Google）", "每月廣告預算 HK$15,000–50,000", "A/B Testing 優化", "Pixel 安裝與追蹤", "Landing Page 建議", "每週數據報告", "WhatsApp 支援"], bestFor: "想擴量、要雙平台", highlight: true },
      { name: "企業方案", price: "廣告費 15%", unit: "最低 HK$8,800／月", summary: "大型品牌及多平台管理", includes: ["Meta、Google、YouTube、LinkedIn", "每月廣告預算 HK$50,000+", "進階受眾策略", "專業影片素材製作", "專屬客戶經理", "整合 CRM 與數據分析"], bestFor: "多平台、大預算" },
    ],
    factors: [
      { title: "平台數量", desc: "單一平台或多平台同時管理。" },
      { title: "每月廣告預算", desc: "預算越大，帳戶結構及優化工作越多。" },
      { title: "素材需求", desc: "基本靜態素材，或需要專業影片及 KOL 素材。" },
      { title: "追蹤狀況", desc: "網站是否已有 Pixel、CAPI 及 GA4 設定。" },
    ],
    note: "廣告費由你直接支付給 Meta、Google 等平台，不經 ADWire。廣告預算 HK$50,000 以上或金額特大者另行報價。我們不保證 ROAS 或訂單數量。",
  },

  proof: {
    title: "真實廣告成效（個別案例，非平均值）",
    intro: "以下是已公開的項目，可以點入看做法和結果。",
    items: [
      { href: "/portfolio/beauty-ads-roas/", title: "美妝新品發佈廣告（Meta，8 週）", industry: "美妝", stat: "8x", statLabel: "ROAS（由 2.1x）", scope: "50+ 組素材 A/B 測試、三層漏斗，獲客成本由 HK$380 降至 HK$95。" },
      { href: "/portfolio/xiaohongshu-paid-ads/", title: "小紅書資訊流廣告優化", industry: "健康食品", stat: "4.3x", statLabel: "ROAS（由 1.8x）", scope: "30+ 組種草式素材測試，CPL 降低 66%。" },
      { href: "/portfolio/global-trade-b2b-ads/", title: "Global Trade B2B LinkedIn 廣告", industry: "國際貿易", stat: "15+", statLabel: "合格詢盤／月", scope: "LinkedIn 廣告配合 Landing Page 及電郵培育序列。" },
    ],
  },

  process: {
    title: "廣告優化 5 步曲",
    intro: "由診斷到擴量，繁瑣細節由我們處理。",
    steps: [
      { title: "帳戶診斷", desc: "檢查追蹤、帳戶結構及過往數據。", duration: "約 1 星期" },
      { title: "策略及追蹤", desc: "定目標、受眾及預算分配，設定轉換追蹤。", duration: "1–2 星期" },
      { title: "素材及上線", desc: "製作第一批測試素材並上線。", duration: "約 1 星期" },
      { title: "學習期優化", desc: "按數據調整受眾、出價及素材。", duration: "2–4 星期" },
      { title: "擴量", desc: "把預算推向表現最好的組合，持續測試新素材。", duration: "持續" },
    ],
  },

  faqs: ADS_FAQS,

  related: [
    { href: "/services/seo/", title: "SEO 及 GEO", desc: "自然搜尋排名，長期穩定流量。" },
    { href: "/services/web/", title: "高轉換 Landing Page", desc: "廣告流量要有一個會轉換的落點。" },
    { href: "/services/ai-video/", title: "AI 影片及廣告素材", desc: "大量素材版本，加快 A/B 測試。" },
    { href: "/services/social/", title: "社交媒體代管", desc: "IG／FB 內容經營與廣告配合。" },
    { href: "/blog/google-meta-ads-guide/", title: "Google 及 Meta 廣告指南", desc: "兩大平台的分別及揀選方法。" },
    { href: "/blog/ai-manage-meta-google-ads/", title: "用 AI 管理廣告", desc: "AI 工具點樣幫手優化 Meta 及 Google 廣告。" },
  ],

  finalCta: {
    title: "俾我們睇一睇你個廣告帳戶，話你知錢燒咗去邊",
    desc: "免費帳戶諮詢，我們會指出追蹤、受眾及素材最需要改的地方。未適合落廣告的話，我們會直接講。",
  },
};
