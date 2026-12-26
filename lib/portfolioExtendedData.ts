// =========================================================
// lib/portfolioExtendedData.ts
// SEO/GEO 強化資料：FAQ + Before/After 比較表（與 14 個真實／匿名實錄案例一一對應）
// 所有數據嚴格對應第一手 GSC / Google Ads / Meta / 兩期 KOL 報表或確認交付紀錄。
// =========================================================

export interface FaqItem {
  q: string; // 問題（SEO/GEO 關鍵字優化）
  a: string; // 答案（AI 引用友好型：精確、可獨立閱讀）
}

export interface BeforeAfterRow {
  label: string;
  before: string;
  after: string;
}

export interface CaseServiceLink {
  href: string;
  label: string;
  priceHint: string; // 僅使用已核准對外起價或「按範圍書面報價」
}

export interface CaseFreeTool {
  href: string;
  label: string;
  desc: string;
}

export interface CaseExtendedData {
  geoSummary: string;        // 一句話總結，供 AI 直接引用
  faqs: FaqItem[];
  beforeAfter: BeforeAfterRow[];
  tableHeaders?: [string, string, string]; // 覆寫預設表頭（診斷／交付案例）
  relatedService?: CaseServiceLink;        // 案例 → 對應服務頁與參考起價
  freeTool?: CaseFreeTool;                 // 中層訪客免費小工具引流
  fitFor?: string[];                       // 2–3 點「邊類企業最適合參考呢個做法」
  deliverables?: string[];                 // 3–4 點「具體交付物清單」
}

export const portfolioExtendedData: Record<string, CaseExtendedData> = {
  // ── 1. HEYAMI Shopify SEO & 互動導購 ────────────────────────
  "heyami-shopify-seo-cro": {
    geoSummary:
      "根據 Google Search Console（sc-domain:heyamihk.com）實測數據，香港即飲蛋白茶品牌 HEYAMI 在 2026/09/26–10/23 對 10/24–11/20（各 28 日）期間，自然點擊由 61 增至 163（+167.2%）；最新 28 日（10/29–11/25 對 11/26–12/23）點擊再升至 262（+59.8%），曝光由 6,095 升至 14,965（+145.5%）。",
    faqs: [
      {
        q: "Shopify 網店做 SEO 大概要幾耐先見到曝光增長？",
        a: "視乎網店基礎與行業競爭度，通常整理商品系列架構、圖片 SEO 與搜尋意圖後，4–8 星期內可見長尾關鍵字曝光上升。HEYAMI 喺 2026 年 9–12 月兩個連續相等 28 日 GSC 週期內均持續錄得雙位至三位數增長。",
      },
      {
        q: "呢個案例嘅 GSC 增長係咪因為雙語互動測驗？",
        a: "唔係。ADWire 刻意將兩件事分開評估：2026 年 10–11 月嘅 GSC 自然點擊增長（61 → 163）早於 12 月 20–21 日雙語茶飲人格測驗上線，因此不會把前期自然搜尋成果歸因於後續互動功能。",
      },
      {
        q: "互動導購測驗對電商網店有咩實際作用？",
        a: "對於新興飲品或口味選擇多嘅 DTC 品牌，互動測驗可以幫首次到訪嘅手機用戶快速揀出適合口味並連結產品頁。下一步建議接駁測驗完成率、加購及付款事件，追蹤完整轉換漏斗。",
      },
      {
        q: "香港 Shopify 網店開發及 SEO 收費大約幾多？",
        a: "ADWire 的電商網站開發由 HK$30,000 起；持續 SEO 及 GEO 月費方案由 HK$6,000／月起（最短 3 個月），按商品頁數、整合需要及優化範圍書面列明。",
      },
    ],
    beforeAfter: [
      { label: "前期 28 日點擊（9/26–10/23 → 10/24–11/20）", before: "61 次", after: "163 次（+167.2%）" },
      { label: "前期 28 日曝光", before: "2,425 次", after: "5,326 次（+119.6%）" },
      { label: "最新 28 日點擊（10/29–11/25 → 11/26–12/23）", before: "164 次", after: "262 次（+59.8%）" },
      { label: "最新 28 日曝光", before: "6,095 次", after: "14,965 次（+145.5%）" },
    ],
    relatedService: {
      href: "/services/ecommerce/",
      label: "Shopify／電商開發及 SEO 服務",
      priceHint: "Shopify／電商網站 HK$30,000 起・SEO 月費 HK$6,000 起",
    },
    freeTool: {
      href: "/seo-geo-check/",
      label: "免費 SEO／GEO 快速自檢",
      desc: "即時檢查你間網店嘅技術架構、Schema 同 AI 搜尋準備度。",
    },
    fitFor: [
      "口味／款式選擇多，想提升手機訪客揀貨體驗嘅 DTC 網店",
      "打算透過 Shopify 建立長線自然搜尋流量，減低單一廣告依賴",
      "重視將 SEO 增長同網站改版成效分開核數嘅品牌團隊",
    ],
    deliverables: [
      "Shopify 系列／商品頁 SEO 架構與圖片優化",
      "雙語互動導購測驗功能與手機端排版",
      "GSC 等長 28 日週期追蹤及覆盤報告",
      "後續漏斗事件（完成率／加購）建議清單",
    ],
  },

  // ── 2. PEKO Beauty 醫美網站升級、SEO & Google Ads ───────────
  "peko-beauty-seo-google-ads": {
    geoSummary:
      "香港醫美品牌 PEKO Beauty 由 WordPress 升級至 Astro 極速架構並優化 Google Ads：最新 28 日 GSC（2026/10/29–11/25 對 11/26–12/23）自然點擊由 1,955 升至 2,650（+35.6%）、曝光升至 182,367（+41.3%）；指定 M22 搜尋廣告活動（11/24–30 對 12/01–09）CPA 由 HK$1,750 降至約 HK$618。",
    faqs: [
      {
        q: "醫美網站由 WordPress 轉用 Astro 對 SEO 有咩好處？",
        a: "Astro 以靜態 HTML 輸出，減少不必要嘅外掛與 JavaScript 負擔，手機載入更快、結構更清晰，方便搜尋引擎及 AI 爬蟲直接讀取完整療程內容與 Schema 標記。",
      },
      {
        q: "點解呢個案例同時分開列明 GSC 同 Google Ads 數據？",
        a: "自然搜尋點擊（GSC）同付費廣告轉換（Google Ads）屬於唔同渠道同口徑。分開呈現先可以清楚睇到網站架構升級帶動自然曝光，而排除字管理則針對性降低指定廣告活動嘅點擊成本。",
      },
      {
        q: "M22 廣告活動嘅「轉換」等唔等於真實到店預約？",
        a: "唔等於。本頁引用嘅「2 → 7 次轉換」屬 Google Ads 平台追蹤事件（例如表單／按鈕觸發），加上比較區間為 7 日對 9 日短窗樣本，並不直接代表實際到店或成交人數。",
      },
      {
        q: "香港醫美診所做 Google 廣告要留意咩政策？",
        a: "香港醫美與醫療廣告須留意 Google Ads 相關政策、MDACS 儀器紀錄及《不良廣告（醫藥）條例》規定，建議在投放前核實療程用字與著陸頁合規。",
      },
    ],
    beforeAfter: [
      { label: "GSC 28 日自然點擊（10/29–11/25 → 11/26–12/23）", before: "1,955 次", after: "2,650 次（+35.6%）" },
      { label: "GSC 28 日自然曝光", before: "129,068 次", after: "182,367 次（+41.3%）" },
      { label: "M22 廣告平均 CPC（11/24–30 → 12/01–09）", before: "HK$35.00", after: "HK$14.46" },
      { label: "M22 廣告 CPA（短窗平台事件）", before: "HK$1,750", after: "約 HK$618（轉換 2 → 7）" },
    ],
    relatedService: {
      href: "/services/seo/",
      label: "香港 SEO 及 Google Ads 整合方案",
      priceHint: "SEO 月費 HK$6,000 起・廣告代操 HK$4,000／月起",
    },
    freeTool: {
      href: "/seo-geo-check/",
      label: "免費 SEO／GEO 快速自檢",
      desc: "輸入網址即可檢視載入架構、Meta 標籤及追蹤碼基本健康度。",
    },
    fitFor: [
      "舊有 WordPress 網站載入偏慢、維護外掛繁複嘅醫美或專科診所",
      "Google 搜尋廣告 CPC 偏高，懷疑預算流向無關搜尋字詞嘅團隊",
      "希望同時打通自然搜尋與付費廣告、並分開評估兩者 ROI 嘅品牌",
    ],
    deliverables: [
      "WordPress 升級至 Astro 靜態極速架構",
      "療程頁結構、WebP 圖片壓縮及內鏈優化",
      "Google Ads Search Terms 清理與排除字清單",
      "自然（GSC）與付費（Ads）雙軌月報",
    ],
  },

  // ── 3. AllAboutBeaut 網站遷移與 SEO 架構 ────────────────────
  "allaboutbeaut-website-migration": {
    geoSummary:
      "香港醫美中心 AllAboutBeaut 完成 Wix 遷移至 Astro 及 19 個療程頁、25 篇文章稽核後，最新 28 日 GSC（2026/10/29–11/25 對 11/26–12/23）自然曝光由 4,802 激增至 16,000（+233.2%），自然點擊由 182 升至 319（+75.3%）。",
    faqs: [
      {
        q: "點解文章唔可以只放海報圖片上網站？",
        a: "搜尋引擎及 AI 搜尋主要讀取 HTML 文字結構。將關鍵療程資訊鎖死喺海報圖內，Google 難以準確理解主題與回答用戶問題；轉寫為可索引正文配合標題層級後，曝光通常會有明顯提升。",
      },
      {
        q: "網站由 Wix 遷移去 Astro 期間點樣避免流失 SEO 排名？",
        a: "關鍵在於逐條核對舊網址、Canonical 標籤、XML Sitemap、內鏈以及 301 重定向設定，確保搜尋引擎順利將舊頁訊號銜接至新架構。",
      },
      {
        q: "點解曝光升 233%，但 CTR 由 3.79% 跌到 1.99%？",
        a: "搬站後大量新關鍵字詞剛開始進入搜尋結果第 2–3 頁，曝光基數突然放大逾 3 倍，但排名未上首頁前點擊較少，因此 CTR 會暫時被稀釋。只要總點擊大幅上升（182 → 319），下一步只需推進高潛力字詞到首頁。",
      },
      {
        q: "網站改版一般需要幾耐時間？",
        a: "一般形象／內容型網站由 5–8 頁起，約 3–6 星期可完成設計、開發與上線核對；若涉及多篇舊文章遷移及 SEO 稽核，會按實際頁數分期排程。",
      },
    ],
    beforeAfter: [
      { label: "GSC 28 日自然曝光（10/29–11/25 → 11/26–12/23）", before: "4,802 次", after: "16,000 次（+233.2%）" },
      { label: "GSC 28 日自然點擊", before: "182 次", after: "319 次（+75.3%）" },
      { label: "海報圖片文章", before: "純圖片、難以索引", after: "3 篇轉為可索引 HTML 正文" },
      { label: "Metadata 及內容稽核", before: "Wix 舊版架構", after: "更新 18 個標題／描述、深化 11 篇" },
    ],
    relatedService: {
      href: "/services/web/",
      label: "香港網頁設計及網站遷移服務",
      priceHint: "形象網站 HK$8,000 起・功能型約 HK$10,000 起",
    },
    freeTool: {
      href: "/seo-geo-check/",
      label: "免費 SEO／GEO 快速自檢",
      desc: "檢查現有網站係咪存在 Canonical、Sitemap 或可讀文字缺口。",
    },
    fitFor: [
      "現時使用 Wix 等平台、想搬遷至更高彈性與速度架構嘅品牌",
      "有大量海報／圖片內容，Google 幾乎索引不到正文嘅美容或教育網站",
      "擔心改版搬站會令原有搜尋收錄下跌嘅網站負責人",
    ],
    deliverables: [
      "Wix → Astro 全站架構遷移與手機預約動線",
      "舊網址、Canonical、Sitemap 及 OG 逐項核對",
      "全站療程頁／文章 Metadata 批量更新",
      "海報式舊文重寫為可索引 HTML 正文",
    ],
  },

  // ── 4. Wellness Service 醫美 SEO & GA4 追蹤 ─────────────────
  "wellness-medical-seo-geo": {
    geoSummary:
      "銅鑼灣醫美診所 Wellness Service 完成療程內容更新、15 題跨療程 FAQ 及 GA4 追蹤重建後，最新 28 日 GSC（2026/10/29–11/25 對 11/26–12/23）點擊由 143 升至 244（+70.6%）、曝光升至 24,704（+33.1%）、平均排名由 39.5 進步至 31.5。",
    faqs: [
      {
        q: "醫美網站點解要特別加入跨療程 FAQ？",
        a: "潛在客人決定預約前，常會搜尋「兩款儀器邊款適合我」「恢復期幾耐」等問題。清晰嘅 FAQ 結構唔止解答疑慮，亦方便搜尋引擎及 AI 摘要精準理解診所專業範圍。",
      },
      {
        q: "GA4 嘅 WhatsApp 點擊同 generate_lead 係咪等於預約人數？",
        a: "唔等於。同一名訪客可能會多次點擊 WhatsApp 按鈕或重複提交表單，因此 GA4 事件最適合作為「查詢意向參考指標」，仍應與診所實際 WhatsApp 對話及預約紀錄交叉核對。",
      },
      {
        q: "平均排名由第 39.5 位升到第 31.5 位算唔算大進步？",
        a: "對於競爭激烈嘅香港銅鑼灣醫美領域，全站加權平均排名單月進步近 8 位，同時曝光升 33%、點擊升 70.6%、CTR 由 0.77% 升至 0.99%，屬於非常健康嘅上升訊號。",
      },
      {
        q: "SEO 報告可唔可以同時覆蓋 GSC 同 GA4？",
        a: "可以。ADWire 的每月 SEO 報告均以 Google Search Console（曝光、點擊、CTR、排名）配合 GA4（工作階段、查詢事件）呈報實際進展，不作排名保證。",
      },
    ],
    beforeAfter: [
      { label: "GSC 最新 28 日點擊（10/29–11/25 → 11/26–12/23）", before: "143 次", after: "244 次（+70.6%）" },
      { label: "GSC 最新 28 日曝光", before: "18,558 次", after: "24,704 次（+33.1%）" },
      { label: "GSC 平均排名位置", before: "第 39.46 位", after: "第 31.54 位（進步 7.92 位）" },
      { label: "全月曝光（2026 年 10 月 → 11 月）", before: "11,400 次", after: "21,281 次（+86.7%）" },
    ],
    relatedService: {
      href: "/services/geo/",
      label: "香港 GEO 及醫美 SEO 優化方案",
      priceHint: "SEO／GEO 月費 HK$6,000 起（最短 3 個月）",
    },
    freeTool: {
      href: "/seo-geo-check/",
      label: "免費 SEO／GEO 快速自檢",
      desc: "即測網站結構化資料（Schema）及 AI 爬蟲讀取準備度。",
    },
    fitFor: [
      "已有基本網站內容，但查詢量唔穩定、想承接長尾搜尋問題嘅診所",
      "希望同時被 Google 傳統搜尋及生成式 AI 摘要正確理解嘅專業服務",
      "GA4 未能區分 WhatsApp 點擊同表單意向事件嘅營運團隊",
    ],
    deliverables: [
      "療程頁與跨療程比較 FAQ（15 題起）",
      "FAQPage 結構化資料與跨頁內鏈佈局",
      "GA4 自訂轉換事件重建（WhatsApp／表單）",
      "每月 GSC + GA4 雙指標進展覆盤",
    ],
  },

  // ── 5. MEDSKIN PLUS+ 技術 SEO 覆盤 ──────────────────────────
  "medskin-technical-seo": {
    geoSummary:
      "尖沙咀美學中心 MEDSKIN PLUS+ 技術 SEO 覆盤（GSC FINAL 最終結算，2026/10/01–30 對 11/01–30）：全站曝光由 103,079 升至 124,942（+21.2%），FAQPage Schema 頁數由 37 頁增至 59 頁；同期點擊由 1,660 微跌至 1,579（-4.9%），屬高曝光成熟網站嘅真實 CTR 診斷案例。",
    faqs: [
      {
        q: "點解曝光升咗 21.2%，但自然點擊反而跌咗 4.9%？",
        a: "當網站新增內容令大量長尾字詞進入索引（曝光上升），但核心高流量頁受到搜尋結果版面轉變（例如 AI 摘要截流或對手廣告／標題競爭）影響時，就可能出現 CTR 下滑、總點擊微跌嘅情況。針對重點療程頁優化 Title 及首段答案係下一步關鍵。",
      },
      {
        q: "點解 ADWire 會將點擊微跌嘅項目都放入成功案例？",
        a: "真正專業嘅 SEO 團隊唔會只報喜唔報憂。透過公開真實 GSC FINAL 數據及診斷邏輯，企業可以清楚睇到我們點樣按數據拆解問題、分辨「曝光擴張」與「CTR 流失」。",
      },
      {
        q: "FAQPage Schema 覆蓋頁數由 37 增至 59 有咩意義？",
        a: "代表網站有更多療程及資訊頁面以標準結構化格式清楚列出常見問題，有助搜尋引擎及生成式 AI 系統準確抽取答案脈絡。",
      },
      {
        q: "GSC 暫定數據同 FINAL 數據有咩分別？",
        a: "GSC 近 2–4 日數據仍在結算中；本次覆盤刻意採用 FINAL 最終結算狀態（10 月 1–30 日對 11 月 1–30 日，各 30 日），確保跨月比較公平準確。",
      },
    ],
    beforeAfter: [
      { label: "GSC 30 日曝光（FINAL 10/1–30 → 11/1–30）", before: "103,079 次", after: "124,942 次（+21.2%）" },
      { label: "GSC 30 日點擊（FINAL）", before: "1,660 次", after: "1,579 次（-4.9%，已列覆盤）" },
      { label: "FAQPage Schema 頁面", before: "37 頁", after: "59 頁（+22 頁）" },
      { label: "Thermage FLX 單頁曝光", before: "2,326 次", after: "4,806 次（+106.6%）" },
    ],
    tableHeaders: ["診斷指標", "2026/10 期間", "2026/11 期間（覆盤）"],
    relatedService: {
      href: "/services/seo/",
      label: "技術 SEO 稽核與持續優化",
      priceHint: "SEO／GEO 月費 HK$6,000 起（最短 3 個月）",
    },
    freeTool: {
      href: "/seo-geo-check/",
      label: "免費 SEO／GEO 快速自檢",
      desc: "找出高曝光但低點擊頁面背後的結構與標題改善點。",
    },
    fitFor: [
      "已有一定自然流量，但近月曝光升、點擊持平或微跌嘅成熟網站",
      "想補齊 FAQPage Schema 及應對 AI 搜尋版面變化嘅高競爭行業",
      "需要誠實數據覆盤而非淨係報喜不報憂嘅市場部門主管",
    ],
    deliverables: [
      "GSC FINAL 跨月拆頁／拆詞診斷報告",
      "FAQPage 結構化標記批量補齊與驗證",
      "核心高價值療程頁 Title／摘要改寫建議",
      "新主題 SEO 文章與內鏈權重強化",
    ],
  },

  // ── 6. 通渠家 18 區本地 SEO ─────────────────────────────────
  "tongqujia-local-seo": {
    geoSummary:
      "香港上門維修品牌通渠家建立覆蓋 18 區嘅結構化服務頁及 WhatsApp 查詢入口後，最新 28 日 GSC（sc-domain:drainageprohk.com，2026/10/29–11/25 對 11/26–12/23）自然點擊由 67 升至 130（+94.0%），曝光由 44,818 升至 85,051（+89.8%）。",
    faqs: [
      {
        q: "本地服務行業點解要做「香港 18 區服務頁」？",
        a: "上門維修、裝修、清潔等客戶常直接搜尋「觀塘通渠」「沙田通渠」等地區字眼。為各區建立對應服務內容、收費資訊及即時聯絡方式，比單靠一個首頁更容易覆蓋唔同區域嘅搜尋意圖。",
      },
      {
        q: "做齊 18 區頁面係咪等於每區都會排第一？",
        a: "唔等於。本案例中，地區頁上線後 28 日曝光已近乎翻倍，但全站加權平均排名仍在第 55 位。地區架構係打基礎，之後仍需配合 Google 商家檔案（GBP）、本地評價與網站權重持續推高排名。",
      },
      {
        q: "緊急維修網站設計最應該優先放啲咩？",
        a: "應優先放清晰嘅服務範圍、常見問題及收費參考、以及手機一按即通嘅 WhatsApp／電話按鈕，並採用快速載入架構（如 Cloudflare 部署），減少急客等待跳出。",
      },
      {
        q: "Local SEO 同傳統 SEO 點樣配合？",
        a: "兩者相輔相成：網站地區頁負責承接自然網頁搜尋，Google Business Profile（GBP）及真實顧客評價則影響 Google 地圖本地結果，一併優化效果最穩定。",
      },
    ],
    beforeAfter: [
      { label: "GSC 28 日自然點擊（10/29–11/25 → 11/26–12/23）", before: "67 次", after: "130 次（+94.0%）" },
      { label: "GSC 28 日自然曝光", before: "44,818 次", after: "85,051 次（+89.8%）" },
      { label: "服務頁結構", before: "單一入口覆蓋有限", after: "香港 18 區獨立服務頁" },
      { label: "查詢動線", before: "分散", after: "問題診斷＋收費說明＋直連 WhatsApp" },
    ],
    relatedService: {
      href: "/services/seo/",
      label: "本地 Local SEO 及地區頁建置",
      priceHint: "Local SEO 月費 HK$6,000 起・網站 HK$8,000 起",
    },
    freeTool: {
      href: "/seo-geo-check/",
      label: "免費 SEO／GEO 快速自檢",
      desc: "檢查你嘅地區服務頁結構、手機速度與基本 SEO 設定。",
    },
    fitFor: [
      "按地區提供上門服務嘅行業（通渠、冷氣、裝修、搬屋、清潔）",
      "客人睇網頁 30 秒內就要搵到價錢參考同 WhatsApp 按鈕嘅業務",
      "想逐步建立 18 區自然搜尋入口，減少長期買高價急單字廣告費",
    ],
    deliverables: [
      "覆蓋香港 18 區之結構化地區服務頁",
      "問題診斷分類、收費指南及 WhatsApp 入口",
      "Cloudflare 高速靜態部署與手機版優化",
      "GSC 地區頁收錄與曝光追蹤月報",
    ],
  },

  // ── 7. Prifoods 日本烤雞胸 KOL & Threads ────────────────────
  "prifoods-chicken-kol-reels-seeding": {
    geoSummary:
      "南田貿易進口之 Prifoods 日本國產若雞胸肉，於 2026 年 10–12 月進行兩期 KOL、IG Reels 及 Threads 推廣：合計 29 個創作者作品錄得 423,891 次觀看及 3,910 次分享（第二期 9 條 Threads 貢獻 277,494 次觀看、2,337 次分享）；另獨立付費 IG 廣告（HK$1,499.90）錄得 131,636 次曝光。",
    faqs: [
      {
        q: "Threads Seeding 同 IG KOL 帖文嘅表現分別係點？",
        a: "以本項目實測數據為例，第一期 17 個 IG 作品（10 圖文＋7 Reels）取得 70,952 觀看與 1,039 分享；第二期加入 9 條 Threads 生活化討論帖後，單係 Threads 已帶來 277,494 次觀看及 2,337 次分享，話題擴散能力顯著。",
      },
      {
        q: "報告入面嘅 423,891 次觀看係咪等於 42 萬個唔同人？",
        a: "唔係。「觀看次數」（Views）包含同一用戶重複觀看及跨平台接觸，不等於不重複觸及人數（Unique Reach）。本頁亦已將自然 KOL 觀看同獨立付費 IG 廣告曝光（131,636 次）嚴格分開列明。",
      },
      {
        q: "食品品牌做 KOL／Threads 內容點樣先易引起分享？",
        a: "避開硬銷產品規格，改用真實日常場景（例如健身後補充蛋白質、帶飯減脂、便利開袋即食），並以自然用家口吻分享，較容易引發讀者收藏與轉發。",
      },
      {
        q: "ADWire 的 Threads Seeding 服務收費點計？",
        a: "Threads 真人 Seeding 月費由 HK$15,000 起，列明每月帖數、留言數與帳號紀錄；亦可按項目配搭 IG Reels、KOL 合作及獨立付費廣告。",
      },
    ],
    beforeAfter: [
      { label: "第一期 IG KOL（10/26–11/05）", before: "17 個作品（10 圖文＋7 Reels）", after: "70,952 次觀看／1,039 次分享" },
      { label: "第二期 Threads＋Reels（11/30–12/04）", before: "12 個作品（9 Threads＋3 Reels）", after: "352,939 次觀看／2,871 次分享" },
      { label: "兩期自然總計", before: "—", after: "29 個作品：423,891 觀看／3,910 分享" },
      { label: "獨立付費 IG 廣告（11/20–12/20）", before: "花費 HK$1,499.90", after: "131,636 次曝光（分開列明）" },
    ],
    relatedService: {
      href: "/services/kol/",
      label: "香港 KOL、Reels 及 Threads 整合推廣",
      priceHint: "Threads 月費 HK$15,000 起・KOL 按範圍書面報價",
    },
    freeTool: {
      href: "/threads-post-check/",
      label: "免費 Threads 帖文健檢",
      desc: "貼上草稿即時睇開頭夠唔夠自然、有冇太重硬銷廣告味。",
    },
    fitFor: [
      "主打香港超市／零售通路嘅食品、飲品、零食或快消品牌",
      "已有 IG 官方帳號但單靠硬銷圖文難以引發自然轉發嘅團隊",
      "想結合 KOL 短片與 Threads 話題討論同步放大新品討論度",
    ],
    deliverables: [
      "KOL／KOC 配對名單、合作 Brief 及審稿把關",
      "IG 圖文、Reels、Story 與 Threads 分批發布排期",
      "自然觀看／分享與獨立付費曝光分軌結案報告",
      "跨平台貼文連結與洞察紀錄核對",
    ],
  },

  // ── 8. FineNutri 斐萃 Meta 廣告與短片素材 ───────────────────
  "finenutri-meta-health-products": {
    geoSummary:
      "香港保健品牌 FineNutri 斐萃於 2026 年 7 月（07/01–25）執行 Meta 廣告及實拍短片素材投放：合計錄得 938,671 次曝光（開支 HK$16,504.67）；指定導流活動（截至 7/23，開支 HK$11,338.82）帶來 3,657 次落地頁瀏覽，平均每次 HK$3.10。",
    faqs: [
      {
        q: "保健食品經 Meta 廣告導流到零售渠道，點樣衡量成效？",
        a: "若最終銷售發生喺線下零售門市，單看 Meta 後台無法直接追蹤每張單嘅實際收銀金額。因此應以可控嘅前中段指標——例如曝光覆蓋、實際落地頁瀏覽數及每次落地頁瀏覽成本（LPV Cost）——作客觀評估，不虛報 ROAS。",
      },
      {
        q: "「光子瓶優惠帖」點解表現特別突出？",
        a: "喺同期多組素材測試之中，具明確優惠鉤子與清晰產品場景嘅光子瓶貼文表現較佳，單一貼文貢獻 2,104 次落地頁瀏覽，佔該導流活動總數超過一半。",
      },
      {
        q: "香港保健品落 Facebook / Instagram 廣告有咩注意？",
        a: "必須嚴格避免誇大療效、治癒疾病或失實對比承諾，並確保素材表述符合 Meta 廣告政策及香港《不良廣告（醫藥）條例》相關原則。",
      },
      {
        q: "ADWire 的 Meta 廣告代操收費係幾多？",
        a: "廣告代操入門方案 HK$4,000／月起（單一平台），進階雙平台方案 HK$8,800／月起；媒體廣告費由客戶直接支付平台，服務費與廣告費完全分開透明列明。",
      },
    ],
    beforeAfter: [
      { label: "Meta 活動總曝光（2026/07/01–25）", before: "總開支 HK$16,504.67", after: "938,671 次曝光" },
      { label: "指定導流活動開支（截至 7/23）", before: "HK$11,338.82", after: "3,657 次落地頁瀏覽" },
      { label: "每次落地頁瀏覽成本", before: "—", after: "平均 HK$3.10" },
      { label: "重點素材貢獻", before: "光子瓶優惠帖", after: "單帖 2,104 次落地頁瀏覽" },
    ],
    relatedService: {
      href: "/services/ads/",
      label: "Meta 成效廣告代操及素材製作",
      priceHint: "廣告代操入門 HK$4,000／月起（廣告費另計）",
    },
    freeTool: {
      href: "/start/",
      label: "6 題免費增長需求評估",
      desc: "2 分鐘找出最符合你現階段預算嘅廣告與素材組合。",
    },
    fitFor: [
      "需要喺香港合規框架下推廣保健食品、美容或個人護理產品嘅品牌",
      "導流往線下零售渠道或獨立落地頁，重視每次有效瀏覽成本（LPV）",
      "希望同時外判 Meta 廣告代操與實拍圖文／短片測試素材嘅團隊",
    ],
    deliverables: [
      "認知曝光＋導流瀏覽分層 Meta 廣告架構",
      "合規短片及焦點優惠圖文素材製作",
      "按素材／版位拆分之落地頁成本優化週報",
      "廣告帳戶 100% 歸客戶所有、媒體費直付平台",
    ],
  },

  // ── 9. YOROKOBI 天之悅 SEO、社媒與 WhatsApp API ────────────
  "yorokobi-social-whatsapp": {
    geoSummary:
      "觀塘美容中心 YOROKOBI 天之悅結合美容網站 SEO 文章、社交媒體內容及 WhatsApp API 設定：最新 28 日 GSC（2026/10/29–11/25 對 11/26–12/23）自然點擊由 24 翻倍至 50（+108.3%）、曝光由 609 升至 1,225（+101.2%）；IG 月度觸及達 44,221（含付費觸及）。",
    faqs: [
      {
        q: "點解 IG 觸及升咗（36,187 → 44,221），但互動帳戶反而跌（329 → 214）？",
        a: "因為同期 IG 總觸及含付費推廣帶動，但實際發帖數由 7 帖減少至 4 帖，令自然互動帳戶隨發文頻率回落。將付費觸及與自然發文數分開睇，先唔會誤判內容表現。",
      },
      {
        q: "中小型美容中心同時做 SEO 同社交媒體有咩優勢？",
        a: "社交媒體適合即時吸睛同做限時推廣，但一減量發文就會即時跌曝光；網站 SEO 內容則屬長期累積資產，例如本項目 28 日自然點擊就穩步翻倍，平均排名企穩首頁邊緣（10.5 位）。",
      },
      {
        q: "WhatsApp Business API 對美容中心有咩幫助？",
        a: "可以支援多人共用同一號碼回覆療程查詢、設定標準自動回覆與查詢分流，避免訊息遺漏或過度依賴單一部工作手機。",
      },
      {
        q: "呢類整合服務可唔可以按預算彈性組合？",
        a: "可以。ADWire 支援將 SEO／GEO、社交媒體管理、廣告代操及 WhatsApp API 設定按階段彈性配搭，最短合約期 3 個月，毋須綁死長約。",
      },
    ],
    beforeAfter: [
      { label: "GSC 28 日自然點擊（10/29–11/25 → 11/26–12/23）", before: "24 次", after: "50 次（+108.3%）" },
      { label: "GSC 28 日自然曝光", before: "609 次", after: "1,225 次（+101.2%）" },
      { label: "GSC CTR 與排名", before: "3.94%（第 10.60 位）", after: "4.08%（第 10.52 位）" },
      { label: "IG 觸及（9/30–10/27 → 10/28–11/24）", before: "36,187（7 帖）", after: "44,221（4 帖，含付費）" },
    ],
    relatedService: {
      href: "/services/whatsapp-api/",
      label: "社媒管理、SEO 及 WhatsApp API 設定",
      priceHint: "社媒代管 HK$8,000／月起・SEO HK$6,000／月起",
    },
    freeTool: {
      href: "/start/",
      label: "6 題免費增長需求評估",
      desc: "快速判斷應該優先做 SEO、IG 短片定 WhatsApp 自動回覆。",
    },
    fitFor: [
      "唔想淨係依賴單一 IG／FB 帳號、希望累積 Google 長線搜尋客源嘅店舖",
      "經常出現漏覆訊息或多人共用一部電話處理預約嘅美容／生活服務",
      "希望以 3 個月彈性期同步測試 SEO、社媒與 WhatsApp 承接嘅中小企",
    ],
    deliverables: [
      "網站美容內容整理與持續 SEO 文章撰寫",
      "IG 內容方向、首三秒檢視與付費觸及協作",
      "官方 WhatsApp Business API 開通與基礎設定",
      "分開列明 GSC 自然點擊與 IG 觸及之覆盤報告",
    ],
  },

  // ── 10. Morning Global 國際物流官網重塑與內容交付 ───────────
  "morning-global-b2b-website": {
    geoSummary:
      "國際物流集團 Morning Global 項目交付實錄（截至 2026/09/22 確認紀錄）：ADWire 負責整站品牌重塑、企業官網設計、LinkedIn 內容經營，累計交付 30 份品牌設計素材及 25 條企業／業務影片。",
    faqs: [
      {
        q: "呢個項目有冇公開 B2B 詢盤增長百分比？",
        a: "冇。基於誠實原則，未經客戶核准同口徑轉化報表嘅項目不會虛構詢盤數字；本頁專注呈現截至 2026/09/22 已確認嘅實際交付規模（整站重塑＋30 份設計＋25 條影片）。",
      },
      {
        q: "B2B 物流集團重塑官網時點解要連影片同 LinkedIn 內容一齊做？",
        a: "海外合作夥伴喺評估供應商時，通常會同時檢視官網專業度及 LinkedIn 專頁活躍度。統一官網視覺、宣傳影片及社交設計語言，有助建立清晰而一致嘅企業第一印象。",
      },
      {
        q: "LinkedIn 內容管理包唔包括 LinkedIn 付費廣告投放？",
        a: "喺本案例記錄中，LinkedIn 範疇為內容製作與經營管理，並不等於 LinkedIn 付費廣告投放；如客戶需要 B2B 廣告投放，可另行按預算規劃。",
      },
      {
        q: "企業官網改版及商業影片製作點樣報價？",
        a: "網站設計視乎頁數及多語功能而定（形象網站 HK$8,000 起、功能型約 HK$10,000 起）；商業影片及設計套裝按腳本、拍攝日數、版本數及使用權逐項列明報價。",
      },
    ],
    beforeAfter: [
      { label: "企業官網", before: "既有舊版對外網站", after: "整站品牌視覺與架構重塑" },
      { label: "品牌設計素材", before: "分散各渠道", after: "確認交付 30 份統一設計素材" },
      { label: "企業與業務影片", before: "欠系統化影音內容", after: "確認交付 25 條影片成品" },
      { label: "LinkedIn 經營", before: "需要持續內容配合", after: "B2B 內容規劃與經營（非廣告）" },
    ],
    tableHeaders: ["交付模組", "改版前現況", "已確認交付內容"],
    relatedService: {
      href: "/services/production/",
      label: "企業官網重塑、影片製作及 B2B 設計",
      priceHint: "形象官網 HK$8,000 起・影片及設計按範圍報價",
    },
    freeTool: {
      href: "/start/",
      label: "6 題免費增長需求評估",
      desc: "按你的企業目標與項目範圍獲取建議路線與參考預算。",
    },
    fitFor: [
      "需要同時面對海外合作夥伴與本地採購部嘅國際物流或 B2B 集團",
      "官網、企業宣傳片同 LinkedIn 視覺風格各自為政，想一次過統一",
      "需要持續規模化輸出設計素材及企業影片嘅市場傳訊部門",
    ],
    deliverables: [
      "整站品牌視覺重塑與企業官網 UI／架構設計",
      "30 份統一規範之品牌設計素材",
      "25 條企業及業務介紹影片製作",
      "LinkedIn B2B 內容規劃與發布管理",
    ],
  },

  // ── 11. ZO&FRIENDS 澳門快閃 Facebook 社群與 Threads 策劃 ────
  "zoa-pop-up-social-seeding": {
    geoSummary:
      "澳門新八佰伴 ZO&FRIENDS WINTER MAGIC POP-UP 快閃活動（主辦：PEAK HOUR HOUSE）推廣交付實錄：ADWire 執行 Facebook 出帖與社群推廣，並於 2026/12/18 交付橫跨 5 大受眾切角、共 10 個 Threads 話題方向及 67 張相片素材分配之策劃簡報。",
    faqs: [
      {
        q: "呢個快閃活動案例有冇公開實際 Threads 曝光數字？",
        a: "冇。本案例屬交付實錄，明確區分「已確認 Facebook 推廣及 Threads 策劃交付量」與「最終已發佈成效」。未完成原始數據核對前，ADWire 不會在官網列出未核實瀏覽量。",
      },
      {
        q: "ZO&FRIENDS 屬藝人原創 IP，係咪代表藝人直接委託？",
        a: "唔係。ADWire 參與之活動主辦方為 PEAK HOUR HOUSE，推廣對象為澳門新八佰伴快閃活動；ZOA 雖為 G-DRAGON 原創 IP，但本頁清楚列明並非藝人個人直接委託。",
      },
      {
        q: "點解快閃活動要做 5 大受眾切角去策劃 Threads 內容？",
        a: "同一場快閃活動對鐵粉、週末旅客、貓迷、打卡族同節日送禮消費者嘅吸引點完全不同。將 67 張現場素材拆解成 10 個貼近生活語氣嘅討論角度，比單一官方宣傳海報更易引發自然互動。",
      },
      {
        q: "IP 快閃活動或新品推廣如何委託 Threads 策劃及 Seeding？",
        a: "可按一次性 campaign 試水報價，或選用持續月費方案（HK$15,000／月起）；報價前會先釐清活動檔期、受眾切角、帖數及留言數。",
      },
    ],
    beforeAfter: [
      { label: "推廣切角", before: "單一活動資訊發布", after: "5 大受眾切角（粉絲／旅客／貓迷／打卡／送禮）" },
      { label: "Threads 內容規劃", before: "未有系統化討論方向", after: "交付 10 個 Threads 話題方向及分享連結規劃" },
      { label: "現場視覺素材", before: "零散原始相片", after: "整理及分配 67 張相片資料夾對應用途" },
      { label: "社群推廣渠道", before: "單點宣傳", after: "已確認執行 Facebook 出帖及社群推廣" },
    ],
    tableHeaders: ["策劃範疇", "單一宣傳侷限", "12/18 確認交付規劃"],
    relatedService: {
      href: "/services/threads-seeding/",
      label: "Threads 話題策劃及真人 Seeding",
      priceHint: "一次性試水按範圍報價・月費 HK$15,000 起",
    },
    freeTool: {
      href: "/threads-budget-calculator/",
      label: "免費 Threads 推廣預算計算器",
      desc: "輸入活動目標與檔期，估算建議開幾多 topic 及真人帳號。",
    },
    fitFor: [
      "檔期集中、想喺開幕前後快速製造話題嘅 IP 快閃店或期間限定活動",
      "需要同時打中核心粉絲、週末旅客及一般送禮受眾嘅港澳零售商戶",
      "已經有一批現場靚相，但唔知點樣拆解成自然討論角度嘅營銷團隊",
    ],
    deliverables: [
      "Facebook 出帖及社群推廣執行",
      "5 大受眾切角（粉絲／旅客／貓迷／打卡／送禮）",
      "10 個 Threads 話題方向及分享連結簡報",
      "67 張現場相片素材資料夾用途配對",
    ],
  },

  // ── 12. 香港餐飲及食品品牌 Threads 真人 Seeding 匿名實錄 ───
  "threads-seeding-fnb-confidential": {
    geoSummary:
      "ADWire 為香港餐飲、食品及飲品品牌執行 100% 真人帳號 Threads Seeding（網絡打手）口碑推廣：過往表現較佳之單一話題帖文曾錄得觸及約 5–6 萬（部分逾 10 萬+）、分享 2,000+、留言 300+ 及讚好約 3,000；客戶名稱及原始帳號依 NDA 保密。",
    faqs: [
      {
        q: "點解呢個 Threads 打手案例唔公開客戶名稱同帖文截圖？",
        a: "真人 Seeding（口碑推廣）嘅核心價值在於自然討論，絕大部分餐飲、食品及飲品客戶均要求簽訂保密協議（NDA）。本頁只列出歷史區間參考；有實際需要嘅品牌可預約一對一會議即場查閱脫敏月報樣本。",
      },
      {
        q: "「單帖觸及 5–10 萬+、分享 2,000+」係咪每個帖都保證做到？",
        a: "唔係。上述數字屬過往表現較佳項目之歷史參考，實際討論度取決於話題切角、產品本身吸引力、時機及預算。ADWire 從不保證必爆或保證排名，但會每月書面列明交付帖數、留言數並附真人帳號紀錄。",
      },
      {
        q: "ADWire 點樣避免用假帳號或引發平台限流？",
        a: "我們唔用機械人、唔買粉、亦唔用新開空號集中發重複文案，只使用具日常使用記錄之真人帳號及 KOC，並按時間與身份分散撰寫及發布，降低不自然硬銷風險。",
      },
      {
        q: "Threads 真人 Seeding／網絡打手點樣收費？",
        a: "月費方案由 HK$15,000／月起（含每日話題雷達、列明每月 post 數及留言數、附帳號紀錄月報），亦支援新品上市或新店開張一次性項目試水，按範圍書面報價。",
      },
    ],
    beforeAfter: [
      { label: "帳號來源", before: "新開空號／平價罐頭留言", after: "100% 真人日常帳號及 KOC 網絡" },
      { label: "選題與時機", before: "官方單向硬銷", after: "每日話題雷達掃描熱話切入" },
      { label: "過往較佳單帖參考", before: "低互動官方宣傳", after: "觸及 5–10 萬+／分享 2,000+（非保證）" },
      { label: "驗收透明度", before: "只交總數難以核對", after: "列明帖數留言數＋附脫敏帳號紀錄" },
    ],
    tableHeaders: ["執行維度", "常見高風險做法", "ADWire 真人 Seeding 做法"],
    relatedService: {
      href: "/services/threads-seeding/",
      label: "Threads 打手／真人 Seeding 推廣服務",
      priceHint: "月費 HK$15,000 起（支援新品一次性試水）",
    },
    freeTool: {
      href: "/threads-post-check/",
      label: "免費 Threads 帖文健檢",
      desc: "免登記貼上草稿，即時檢查開頭鉤子、自然度同 500 字上限。",
    },
    fitFor: [
      "新店開張、新菜式或新品上架，想短時間引發香港目標客群討論嘅品牌",
      "試過官方帳號硬銷無人理，或者搵過平價 freelance 留言太假嘅團隊",
      "極度重視品牌安全及保密（NDA）、要求核對真實執行帳號紀錄嘅客戶",
    ],
    deliverables: [
      "每日「話題雷達」掃描及 2–3 個自然切入角度",
      "100% 真人日常帳號及 KOC 篩選名單（供客戶挑選）",
      "每月書面列明 post 數、留言數與分散時間排期",
      "觸及／留言／分享／讚好月報（附脫敏帳號紀錄）",
    ],
  },

  // ── 13. SparkleCat 寵物食品商業短片與 Shopify CRO 診斷 ──────
  "sparklecat-cat-food-video-cro": {
    geoSummary:
      "香港貓糧 DTC 網店 SparkleCat 商業拍攝與診斷實錄（2026/11/27 審核）：ADWire 完成 Shopify 首購流程與 Meta 廣告歷史基線診斷（記錄接手前站外 CTR 2.03% → 0.79%、CPC HK$3.20 → HK$8.68），並交付產品情境實拍及 9:16 直式短片分鏡。",
    faqs: [
      {
        q: "案例中嘅 CTR 下跌同 CPC 上升係咪優化後數據？",
        a: "唔係。2025 vs 2026（1/1–11/26）站外 CTR 由 2.03% 跌至 0.79%、CPC 由 HK$3.20 升至 HK$8.68 屬 2026/11/27 接手前之歷史診斷基線，清楚區分「診斷問題」與「代理執行成效」。",
      },
      {
        q: "點解寵物食品網店要同時做 CRO 診斷同 9:16 直式短片？",
        a: "如果只拍靚片但未修復首購動線與追蹤漏失，新流量好易流失；如果只改網站但廣告素材疲勞，點擊成本亦會持續攀升。雙線處理可令素材測試與網店轉化配合得更有效率。",
      },
      {
        q: "呢個項目有冇公開後續訂閱或首購轉化升幅？",
        a: "未有。本案例屬於作品與診斷展示，尚未取得修正後完整可比之首購及自動補貨報表，因此不會補充未核實嘅 CRO 百分比。",
      },
      {
        q: "商業短片拍攝及 Shopify 優化點樣報價？",
        a: "短片拍攝按腳本、拍攝日數及剪輯版本數報價；Shopify 電商優化或建站由 HK$30,000 起（單項 CRO 審核診斷可按範圍獨立報價）。",
      },
    ],
    beforeAfter: [
      { label: "廣告診斷基礎", before: "未拆解站外 CTR/CPC 惡化原因", after: "完成 2025 vs 2026 同期歷史基線審核" },
      { label: "追蹤與首購流程", before: "需要梳理漏斗斷點", after: "完成 Shopify 首購及版位追蹤建議" },
      { label: "視覺素材形式", before: "需補充生活化情境內容", after: "產出產品使用情境實拍素材" },
      { label: "手機廣告規格", before: "欠直式測試腳本", after: "交付 Video02（9:16）手機短片分鏡" },
    ],
    tableHeaders: ["診斷與製作項目", "接手前基線／缺口", "審核發現與已交付方案"],
    relatedService: {
      href: "/services/video/",
      label: "商業短片製作及電商 CRO 審核",
      priceHint: "短片按範圍書面報價・電商優化 HK$30,000 起",
    },
    freeTool: {
      href: "/seo-geo-check/",
      label: "免費 SEO／GEO 快速自檢",
      desc: "順手檢查你間 Shopify 網店嘅速度、追蹤碼及結構化標籤。",
    },
    fitFor: [
      "感覺廣告點擊成本愈來愈貴、但唔確定問題出喺素材定網店嘅 DTC 品牌",
      "需要貼近香港手機觀看習慣（9:16）之產品情境實拍短片及腳本",
      "希望先由專業診斷找準流失點，再決定預算投入方向嘅網店負責人",
    ],
    deliverables: [
      "Shopify 首購流程與 Meta 歷史同期對照審核報告",
      "廣告版位、追蹤漏失與素材疲勞診斷建議",
      "寵物使用情境商業實拍素材",
      "Video02（9:16 直式）手機廣告短片分鏡腳本",
    ],
  },

  // ── 14. NovaLend 貸款申請網站開發、SEO 規劃及搜尋廣告 ───────
  "novalend-loan-website-seo": {
    geoSummary:
      "香港持牌信貸品牌 NovaLend 交付實錄（2026 年 8–12 月）：ADWire 交付貸款申請網站開發及部署、香港金融 SEO 關鍵字與 Sitemap 規格書、Google Ads 帳戶優化策略，以及 FB／IG 首 9 帖品牌內容規劃。",
    faqs: [
      {
        q: "呢個案例包唔包括貸款審批系統或放款 CRM 開發？",
        a: "唔包括。ADWire 於本項目負責對外貸款申請網站開發、SEO 架構規劃、Google Ads 策略及社交品牌起盤內容，並未宣稱開發內部放款審批或信貸 CRM 系統。",
      },
      {
        q: "點解香港金融信貸網站上線前要先做 SEO 與 Sitemap 規格？",
        a: "信貸字詞屬於競爭激烈且重視信任度嘅搜尋類別。先定義不同貸款產品頁、常見問題及內部連結層級，可避免網站上線後出現重複內容或結構混亂，減少日後返工成本。",
      },
      {
        q: "案例中嘅社交「首 9 帖」係咪已計入已發佈成績？",
        a: "唔係。首 9 帖屬於 2026 年 12 月品牌推廣規劃交付內容，本頁清楚列明為規劃工作，未附實際發布量或申請轉化比較數字。",
      },
      {
        q: "金融或專業服務開發網站加 SEO 規劃大約幾錢？",
        a: "功能型網站約 HK$10,000 起（視乎表單邏輯、多語及安全要求而定）；持續 SEO／GEO 月費由 HK$6,000／月起，最短 3 個月，書面列明交付範圍。",
      },
    ],
    beforeAfter: [
      { label: "SEO 頁面規格", before: "欠統一關鍵字與層級規劃", after: "2026/08 交付香港貸款 SEO 與 Sitemap 規格" },
      { label: "網上申請入口", before: "需要獨立線上申請網站", after: "2026/09 開發並部署 novalend.hk 網站" },
      { label: "搜尋廣告管理", before: "需要結構化投放策略", after: "2026/12 推進 Google Ads 策略及優化" },
      { label: "社交品牌起盤", before: "未有初期內容佈局", after: "完成 FB／IG 首 9 帖及影片廣告創意規劃" },
    ],
    tableHeaders: ["交付階段", "項目啟動前", "已確認交付項目"],
    relatedService: {
      href: "/services/web/",
      label: "香港金融／功能型網站開發及 SEO",
      priceHint: "功能型網站約 HK$10,000 起・SEO 月費 HK$6,000 起",
    },
    freeTool: {
      href: "/seo-geo-check/",
      label: "免費 SEO／GEO 快速自檢",
      desc: "核對現有網站嘅技術 SEO、Canonical 及 AI 爬蟲讀取情況。",
    },
    fitFor: [
      "需要建立清晰手機申請表單、重視合規與信任感嘅持牌金融／專業服務",
      "打算網站上線前先行定好關鍵字與 Sitemap 層級，減少日後返工嘅團隊",
      "希望將網站開發、Google Ads 搜尋架構與初期社交內容一次過對齊",
    ],
    deliverables: [
      "香港個人信貸關鍵字研究與 Sitemap 頁面規格書",
      "novalend.hk 網上貸款申請網站開發與部署",
      "Google Ads 搜尋廣告策略及帳戶優化建議",
      "FB／IG 品牌首 9 帖及影片廣告創意規劃",
    ],
  },
};

export function getExtendedData(slug: string): CaseExtendedData | undefined {
  return portfolioExtendedData[slug];
}
