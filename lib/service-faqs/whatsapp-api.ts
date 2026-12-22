import type { ServiceFaq } from "./types";

// ── WhatsApp Business API `/services/whatsapp-api/` ─────────────────────
// 2026-12-07 新增。關鍵字（Google Ads 香港）：whatsapp business api 720、
// whatsapp 自動回覆 320、whatsapp chatbot 110。Meta 訊息費不寫金額（以官方為準）。
export const WHATSAPP_API_FAQS: ServiceFaq[] = [
  {
    question: "WhatsApp Business App 同 WhatsApp Business API 有咩分別？",
    answer:
      "Business App 是手機程式，適合一兩個人回覆、查詢量不多的小店。API（WhatsApp Business Platform）沒有手機介面，要接駁系統使用，好處是多人同時用同一個號碼、自動回覆及分流、預約提醒、與 CRM 及網店對接，以及追蹤廣告帶來的查詢。查詢量多或者需要自動化，就應該用 API。",
  },
  {
    question: "WhatsApp API 點收費？",
    answer:
      "分兩部分：Meta 按送達的訊息收費，按訊息類別（營銷、通知、驗證、客服）及客人所在地而定，以 Meta 官方最新價目為準；另外是我們的設定及系統費用，按自動化範圍報價。我們會先按你每月訊息量估算 Meta 費用，再決定方案。",
  },
  {
    question: "WhatsApp 自動回覆可以做到咩？",
    answer:
      "常見做法包括：非辦公時間自動回覆、按客人選擇的按鈕分流（價錢、預約、地址）、常見問題即時回答、收集客人資料再轉交同事，以及預約前提醒及確認。需要較自然的對答，可以再接 AI 客服，但對外重要回覆仍建議保留人手確認。",
  },
  {
    question: "申請 WhatsApp API 要咩資料？",
    answer:
      "一般需要 Meta Business 帳戶、商業驗證資料（例如商業登記證）、一個未用作個人 WhatsApp 的電話號碼，以及顯示名稱。已經用緊 Business App 的號碼可以轉移，但要先備份對話。我們會協助整個設定流程。",
  },
  {
    question: "可以用 WhatsApp API 群發推廣訊息嗎？",
    answer:
      "可以發送營銷範本訊息，但必須是客人同意接收的名單，而且範本要經 Meta 審批。亂發容易被客人封鎖，令號碼質素評分下降甚至被限制。我們會協助設計同意收集方式及發送頻率，香港亦要留意個人資料（私隱）條例的直接促銷規定。",
  },
  {
    question: "可以同 CRM、網店或者 Google Sheets 對接嗎？",
    answer:
      "可以。常見對接包括 Google Sheets（輕量 CRM）、HubSpot 等 CRM、Shopify 網店訂單通知，以及預約系統。對接後每次查詢都有記錄，同事跟進時可以睇返之前的對話及資料。",
  },
  {
    question: "設定要幾耐？",
    answer:
      "基本設定（號碼、商業驗證、共用收件箱、自動回覆）一般約 1 至 2 星期，視乎 Meta 驗證進度；有自動化流程及系統對接的項目約 3 至 6 星期。",
  },
  {
    question: "可以追蹤邊個廣告帶嚟 WhatsApp 查詢嗎？",
    answer:
      "可以。Click to WhatsApp 廣告及網站 WhatsApp 按鈕都可以加追蹤，令你知道查詢來自哪個廣告或頁面，再配合轉換 API 把成交回傳廣告平台，幫助廣告優化。",
  },
  {
    question: "你哋用邊個 WhatsApp API 平台？",
    answer:
      "一般建議香港中小企用 Wati：共用收件箱、自動回覆、Chatbot 同群發都喺同一個介面，同事容易上手。ADWire 係 Wati 聯盟計劃夥伴（Affiliate Partner），經我們連結訂閱我們可能獲得佣金，價錢以 Wati 官方為準。如果你已經用緊 SleekFlow、respond.io 或其他平台，我們一樣可以幫你設定及對接。",
  },
  {
    question: "用 WhatsApp API 會唔會被封號？",
    answer:
      "用官方 WhatsApp Business API 比用非官方群發工具安全得多，因為係 Meta 認可的接駁方式。但 Meta 仍然會按訊息質素評分，客人大量封鎖或舉報、發送未經同意的推廣訊息，都可能令號碼被限制發送量甚至停用。我們設定時會用客人同意收訊息的名單、按 Meta 規則分類訊息，並監察號碼質素評分。",
  },
  {
    question: "Wati 適合邊類公司？",
    answer:
      "適合每日有一定查詢量、幾個同事要用同一個 WhatsApp 號碼覆客，或者想做自動回覆、預約提醒、群發通知的香港中小企。如果每日只有幾個查詢、一個人覆就得，WhatsApp Business App 已經夠用，未必需要 API。",
  },
];
