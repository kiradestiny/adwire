import type { ServiceFaq } from "./types";

// ── GEO 生成式引擎優化 `/services/geo/` ───────────────────────────────────
export const GEO_FAQS: ServiceFaq[] = [
  {
    question: "香港有咩 GEO 公司？應該點比較？",
    answer:
      "香港的 GEO 公司大致分三類：傳統 SEO 公司加做 GEO、專做 AI 搜尋可見度的團隊，以及主要做內容代寫的公司。比較時看四點：一，有沒有用固定問題清單，實際記錄 ChatGPT、Perplexity 及 Google AI 摘要有否提及你，而不是只交排名報告；二，收費與工作範圍是否公開；三，有沒有處理技術收錄及結構化資料，因為 AI 讀不到的頁面很難被引用；四，會不會保證「一定被 AI 推薦」，這類承諾沒有人做得到。ADWire 屬第一類，SEO 與 GEO 同一月費：Starter HK$6,000、Growth HK$9,800、Premium HK$16,800。",
  },
  {
    question: "GEO 服務實際包括啲咩？",
    answer:
      "ADWire 的 GEO 優化服務包括：AI 可見度基準抽測、收錄及 AI 爬蟲存取檢查、Organization／Service／FAQPage 等結構化資料、把服務頁改寫成「結論、價錢範圍、適用條件、限制」清楚的可引用內容、統一官網與 Google 商家等平台的公司資料，以及每月用同一批問題複查 AI 回答的變化。",
  },
  {
    question: "GEO 生成式引擎優化同傳統 SEO 有咩分別？",
    answer:
      "傳統 SEO 爭取網站在 Google、Bing 的搜尋結果排前；GEO（Generative Engine Optimization）則針對 ChatGPT、Perplexity、Google AI Overview 等 AI 搜尋引擎，透過清晰的實體資料、結構化 Schema、真實數據表格及問答結構，爭取 AI 在整理答案時直接引用並推薦你的品牌。兩者共用同一套技術與內容基礎，建議整合執行。",
  },
  {
    question: "香港做 GEO 優化大概點收費？",
    answer:
      "ADWire 將 SEO 與 GEO 整合在同一月費方案內，毋須分開付兩份費用：Starter 方案 HK$6,000／月起（打好技術、關鍵字與 Schema 基礎）；Growth 方案 HK$9,800／月（30 個關鍵字＋每月 4 篇內容＋每月 GEO 可見度追蹤）；Premium 方案 HK$16,800／月（50 個關鍵字＋全面 SEO 與 GEO 部署）。",
  },
  {
    question: "點樣知道我個品牌而家喺 ChatGPT 有冇被提到？",
    answer:
      "我們會整理香港目標客戶最常問 AI 的商業問題（例如「香港邊間 XX 公司好」「XX 收費幾多」），在 ChatGPT、Perplexity 及 Google AI Overview 進行基準抽樣測試，並記錄你與競爭對手的被提及率。你亦可以先用我們的免費 AI 品牌可見度檢查工具初步檢視。",
  },
  {
    question: "做 GEO 要幾耐先見到效果？可唔可以保證一定會出現喺 AI 回答？",
    answer:
      "一般需時 3–6 個月隨技術修正、新內容被收錄及第三方品牌訊號累積而逐步見效。由於 AI 回答由各平台演算法動態生成，任何公司均不能保證百分百固定出現，但透過紮實的技術架構、真實數據與每月抽樣追蹤，可以持續提高被引用的機會。",
  },
  {
    question: "網站已經做緊 SEO，仲洗唔洗特別做 GEO？",
    answer:
      "傳統 SEO 寫法往往偏重堆砌關鍵字而缺乏直接結論、公開比較表及微數據結構，即使排到 Google 首頁，AI 仍可能選擇引用結構更清晰的對手。為現有高價值服務頁補齊結構化資料 Schema、香港收費行情表及問答段落，係最快將現有 SEO 資產升級成 GEO 優勢的做法。",
  },
  {
    question: "GEO 優化覆蓋邊幾個 AI 搜尋平台？",
    answer:
      "主要覆蓋香港用戶最常用的生成式搜尋入口，包括 Google AI Overview（AI 摘要）、Google AI Mode、ChatGPT Search（依賴 Bing 與網頁抓取）、Perplexity、Claude 及 Microsoft Copilot。因此我們會同步優化 Google 與 Bing 的收錄、結構化資料與內容可引用性。",
  },
  {
    question: "2027 年企業規劃 GEO 預算時，點樣量度成效同揀選合約期？",
    answer:
      "量度 GEO 應同時追蹤三層指標：一、Google 與 Bing 核心商業詞排名及曝光（自然流量底座）；二、指定行業商業問題在 ChatGPT、Google AI Overview 及 Copilot 的品牌提及與引用來源變化；三、實際由自然與 AI 搜尋帶來的查詢數量。一般 3 個月可見技術及初步曝光進展，6 個月曝光與點擊更明顯上升；我們的合約期最短僅 3 個月，並歡迎免費下載本頁的《2027 香港企業 GEO 導入預算與 KPI 範本》PDF 參考。",
  },
  {
    question: "ChatGPT、Perplexity 會點樣揀推薦邊間公司？",
    answer:
      "各平台沒有公開完整準則，任何公司都不能保證結果。按公開文件及我們的抽測，較常被提及的品牌有幾個共通點：頁面可以被搜尋引擎正常收錄、服務範圍及價錢寫得具體、各平台的公司資料一致，以及有第三方網站（名錄、媒體、評價）提及。所以 GEO 不只是改網站，站外資料亦要一併整理。",
  },
  {
    question: "AEO 同 GEO 有咩分別？",
    answer:
      "兩者做法大部分重疊。AEO（Answer Engine Optimization，解答引擎優化）著重令內容成為直接答案，例如 Google 精選摘要及語音回答；GEO（生成式引擎優化）著重在 ChatGPT、Perplexity、Google AI 摘要等生成式回答中被引用。實際執行都是清楚的問題與答案、可核實的事實、結構化資料及良好收錄，ADWire 會一併處理，不會分開收費。",
  },
  {
    question: "為什麼我的網站在 Google AI Overview 或 ChatGPT 完全沒有出現？",
    answer:
      "通常不是「網站不夠好」，而是三個具體原因：一、頁面用大量修飾語而沒有可直接抽取的答案（AI 偏好一句話講清楚的結論）；二、缺少結構化資料（FAQPage、Service、Article 等），AI 難以判斷哪段是可引用的答案；三、品牌只在自家網站出現，缺少第三方提及。實測「網頁設計 價錢」這類查詢，AI Overview 引用的都是把價錢分層列明的頁面，而不是只寫「歡迎查詢」的頁面。",
  },
  {
    question: "想 AI 搜尋推薦我的品牌，第一步應該做什麼？",
    answer:
      "第一步不是寫新文章，而是把你已經有的內容改成「可被引用的格式」：每個客戶真正會問的問題，用一句結論開頭、附上具體數字或範圍、寫清楚限制條件。第二步是補 FAQPage 結構化資料，讓問題與答案一一對應。第三步才是擴大覆蓋面——把同一個問題的不同問法（口語、書面語、英文）都納入，因為 AI 與使用者不會只用一種說法。",
  },
  {
    question: "做 GEO 需不需要重寫網站？",
    answer:
      "通常不需要。八成情況可以在現有網站上加：FAQ 區塊、結構化資料、清楚的服務與價錢說明、以及可被引用的具體數字。需要重寫的通常是技術層面已無法配合（例如無法加 schema、載入過慢、內容無法更新）。判斷方法是先做一次結構檢查：如果現有網站能自由加頁、加 schema、改文案，就不需要重做。",
  },
];
