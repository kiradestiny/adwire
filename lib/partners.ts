/**
 * 合作平台及 AI 模型資料（2026-12-16）
 *
 * 身份字眼（負責人確認，見 thread「規劃 Wati 同阿里雲合作夥伴推廣」）：
 *   - Wati：ADWire 係 Wati 聯盟計劃夥伴（Affiliate Partner）。唔好寫「官方代理／認證夥伴／Premier Partner」。
 *   - 阿里雲：ADWire 以企業帳戶使用阿里雲 Model Studio。阿里雲 Partner Network 條款 7(d)：
 *     冇 partner badge 唔可以自稱 partner，所以只寫「使用」，唔寫「合作夥伴」。
 *   - Logo 用官方原檔，唔改比例、顏色，唔加效果（Wati branding 頁規定）。
 *
 * Affiliate 連結一律用 /go/wati（public/_redirects 302 去 PartnerStack 連結），
 * 換連結只改 _redirects 一處；連結要加 rel="sponsored"，旁邊要有披露句。
 */

export const WATI_GO_PATH = "/go/wati";

export const WATI_DISCLOSURE =
  "合作連結：ADWire 係 Wati 聯盟計劃夥伴，經此連結訂閱，我們可能獲得佣金；價錢以 Wati 官方為準。";

export const WATI_REASONS: { title: string; desc: string }[] = [
  {
    title: "Meta 官方商業夥伴",
    desc: "據 Wati 官網，Wati 係 Meta Business Partner，亦係香港唯一嘅 WhatsApp Premier 合作夥伴。",
  },
  {
    title: "同事一學就識",
    desc: "共用收件箱、按鈕分流、自動回覆、Chatbot 同群發都喺同一個介面，唔識技術都用到。",
  },
  {
    title: "由細做起，查詢多再升級",
    desc: "官網有港幣定價，可以先用入門方案，查詢量多咗再升級或者加 CRM 對接。",
  },
];

/** 模型區塊：只寫已確認在用的模型；作品示例要用真實輸出，冇就唔放 */
export type AiModel = {
  name: string;
  /** public/partners/ 內的官方 logo；冇官方檔就用文字徽章 */
  logo?: string;
  maker: string;
  use: string;
  tags: string[];
};

export const AI_MODELS: AiModel[] = [
  {
    name: "Qwen",
    logo: "/partners/qwen-color.svg",
    maker: "阿里巴巴通義",
    use: "中文理解強，用嚟做 AI 客服、文件整理、報價及文案草稿。",
    tags: ["AI 客服", "文件處理", "知識庫"],
  },
  {
    name: "DeepSeek",
    logo: "/partners/deepseek-color.svg",
    maker: "DeepSeek",
    use: "推理同中文寫作，成本較低，適合大量文件及資料整理。",
    tags: ["推理", "大量文件", "成本控制"],
  },
  {
    name: "Qwen-Image",
    logo: "/partners/qwen-color.svg",
    maker: "阿里巴巴通義",
    use: "產品圖、廣告圖、資訊圖，3.0 版官方列明可清楚顯示細至 10px 嘅文字，支援 12 種語言。",
    tags: ["產品圖", "廣告圖", "社交媒體"],
  },
  {
    name: "Wan",
    maker: "阿里巴巴通義萬相",
    use: "AI 廣告短片、產品示範片，可用文字、圖片、影片或聲音做參考，單段最長 30 秒、最高 1080P。",
    tags: ["廣告短片", "產品示範", "圖生片"],
  },
  {
    name: "HappyWan",
    maker: "阿里巴巴通義萬相",
    use: "較長嘅 AI 影片片段，可指定首尾畫面同延長片段，單段最長 45 秒、最高 1080P，適合有故事嘅品牌片。",
    tags: ["品牌片", "微電影", "較長片段"],
  },
];

export const AI_MODELS_NOTE =
  "以上模型經阿里雲 Model Studio 以企業帳戶調用；亦會按項目要求使用 OpenAI、Gemini 等其他模型。模型名稱及商標屬各自擁有者。";
