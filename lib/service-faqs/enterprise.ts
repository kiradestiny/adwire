import type { ServiceFaq } from "./types";

// ── 企業及集團 `/services/enterprise/`（2026-12-14 新增）─────────────────
// 只寫負責人確認的能力：Dynamics 365、Odoo／HubSpot／Zoho、n8n／Make／Zapier、Copilot 導入、API 整合；
// 資料存放香港／亞洲可指定；月費服務最短 3 個月；診斷費落單可豁免或扣減。SSO／Microsoft Entra ID 登入整合：負責人 2026-12-14 確認做過。
export const ENTERPRISE_FAQS: ServiceFaq[] = [
  {
    question: "我哋已經用緊 Microsoft Dynamics 365 或其他 ERP，你哋會叫我哋換系統嗎？",
    answer:
      "唔會。大部分項目是在現有系統之上做整合、自動化或補足功能，例如把網站查詢、WhatsApp 及網店訂單接入 CRM 或 ERP。我們做過 Dynamics 365、Odoo、HubSpot 及 Zoho 等項目，有 API 的軟件大部分都可以對接。",
  },
  {
    question: "可以按我哋的採購程序報價嗎？",
    answer:
      "可以。我們提供分項報價及 SOW 草稿，方便比較 2 至 5 份報價；如採購程序要求，可簽署廉潔條款及反圍標確認書，並提供公司註冊資料作利益申報。供應商資料見「供應商資料一覽」頁。",
  },
  {
    question: "唔確定範圍，可以先做一個細啲的項目嗎？",
    answer:
      "可以先做需求診斷，按範圍報價（例如業務流程、網站、SEO／GEO）。診斷交付需求清單、流程圖及三個方案的報價（基本、建議、完整）；如決定落單，診斷費可豁免或在項目費中扣減。",
  },
  {
    question: "新系統可以用公司 Microsoft 帳戶登入（SSO）嗎？",
    answer:
      "可以。我們做過 SSO 及 Microsoft Entra ID（前稱 Azure AD）登入整合，同事用公司帳戶登入新系統，IT 部門可以集中管理權限，員工離職停用帳戶後即時失去存取權。具體做法要視乎你現有的 Microsoft 365 設定及系統架構。",
  },
  {
    question: "資料可以放喺香港嗎？",
    answer:
      "可以。系統資料可存放於香港本地伺服器，或亞洲區（例如新加坡、馬來西亞）的雲端節點，亦可以按你的要求指定地區。AI 功能涉及的資料處理方式，見「AI 管治及私隱」頁。",
  },
  {
    question: "營銷服務要簽幾耐？",
    answer:
      "SEO、GEO、廣告及社交媒體等月費服務最短 3 個月，毋須簽 12 個月，試做後再決定是否續約。系統及 AI 項目按項目制，付款與交付物掛鈎。",
  },
];
