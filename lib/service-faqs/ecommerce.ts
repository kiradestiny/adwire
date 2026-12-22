import type { ServiceFaq } from "./types";

// ── 網店及電商網站開發 `/services/ecommerce/` ─────────────────────────────
export const ECOMMERCE_FAQS: ServiceFaq[] = [
  {
    question: "香港開網店、做一個電商網站一般要幾錢？",
    answer:
      "以香港市場計，包含度身商品頁設計、手機購物車、FPS／PayMe／信用卡收款、物流設定、商品 SEO 及 GA4 追蹤的品牌電商網站一般 HK$30,000 起。若涉及多門市 POS 同步、ERP 對接、會員積分分級或舊平台大量資料遷移，則按功能清單逐項報價。",
  },
  {
    question: "應該用 Shopify、SHOPLINE 定係自建網店？",
    answer:
      "如果 SKU 數量中等、希望 3–6 星期快速上線並配合 Meta／Google 廣告賣貨，Shopify 生態成熟、結帳穩定且設計彈性高；如果營業額較大、想長遠避免平台加價或抽成，或者需要深度接駁內部 ERP／POS／批發系統，客製化自建電商總持有成本往往更划算。我們會在報價前按你的營運規模列出 3 年成本比較。",
  },
  {
    question: "網店可以接駁香港邊啲收款同物流方式？",
    answer:
      "可以按商戶申請審批結果，對接 Stripe、Visa／Mastercard、Apple Pay、Google Pay、FPS 轉數快、PayMe 及 AlipayHK 等主流收款；物流方面可配置順豐速運、智能櫃／自取點、滿額免運及地區運費規則，並自動發送電郵或 WhatsApp 訂單通知。",
  },
  {
    question: "由 SHOPLINE 或 WooCommerce 搬去新網店，會唔會影響 SEO 排名？",
    answer:
      "只要正確處理搬站就不會。我們會於上線前匯出全部舊商品及分類網址，逐條設定 301 永久轉址對照表，保留原有標題結構及 Product Schema，並於上線後持續監察 Search Console 收錄情況。",
  },
  {
    question: "開網店需要幾耐先可以正式收單？",
    answer:
      "標準 Shopify 品牌網店一般 3–6 星期可完成設計、開發、收款測試及上線；涉及多系統整合或客製化電商平台則一般需時 6–12 星期。金流商戶審批可以於開發初期同步申請，避免臨上線先等批核。",
  },
  {
    question: "網店上線後，自己可唔可以改價錢、上新貨同出優惠碼？",
    answer:
      "可以。交付時會配置中文友善後台並提供操作培訓與錄影，你同同事可以隨時自行上架新商品、改庫存、設定限時折扣、優惠碼及免運門檻，唔需要每次搵工程師幫手。",
  },
  {
    question: "香港開網店支援邊啲收款方式？可唔可以同步實體店 POS 庫存？",
    answer:
      "我們全面支援香港商戶常用的電子付款與物流整合，包括 FPS 轉數快、PayMe、AlipayHK、WeChat Pay、Apple Pay、Visa／Mastercard（Stripe 等）以及順豐速運，並可按需要對接門市 POS 系統同步庫存、會員積分與對帳紀錄。",
  },
  {
    question: "整完網店可以彈性組合廣告代操或 SEO 推廣嗎？",
    answer:
      "可以。我們具備本地開發及多年營銷實戰團隊，可按你的預算客製化組合網店開發、Google／Meta 廣告代操、SEO／GEO 或社交平台管理，月費推廣最短合約期僅 3 個月，毋須綁死長約。",
  },
];
