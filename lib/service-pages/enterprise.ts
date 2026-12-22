import {
  Database, Workflow, Bot, Users, ShieldCheck, FileText, Split, Clock3, Lock, GraduationCap, Layers, KeyRound,
} from "lucide-react";
import { ENTERPRISE_FAQS } from "@/lib/service-faqs/enterprise";
import type { ServicePageData } from "./types";

/**
 * 企業及集團 /services/enterprise/（2026-12-14 新增）
 *
 * 為何存在：有預算的大公司、集團、上市公司最擔心新系統同現有環境唔夾、被綁死、
 * 資料去向及採購合規。呢頁集中講整合現有系統、分階段、合規文件及 AI 管治。
 * 能力只寫負責人確認的：Dynamics 365、Odoo／HubSpot／Zoho、n8n／Make／Zapier、Copilot 導入、
 * API 整合、資料存放可指定地區；直接客戶品牌只列名，不寫成效數字。
 */
export const ENTERPRISE_PAGE: ServicePageData = {
  key: "enterprise",
  crumb: "企業及集團方案",
  eyebrow: "企業・集團・上市公司・系統整合及 AI",
  h1: ["企業及集團系統整合及 AI 導入", "接駁現有系統，分階段落地"],
  lead:
    "為已經有 ERP、CRM 或 Microsoft 365 的公司，做系統整合、自動化、AI 應用及配套營銷。先接駁現有系統，唔需要推倒重來；按你的採購程序提供分項報價及 SOW，原始碼及帳戶歸你。團隊成員均有十年以上營銷或技術經驗。",
  promises: [
    "先整合現有系統，分階段交付及驗收",
    "分項報價、SOW 及採購文件，方便比價及審批",
    "資料可存放香港或指定地區，AI 使用有書面守則",
  ],
  whatsappMessage: "Hello ADWire，我哋係企業／集團，想了解系統整合同 AI 導入。",
  contactService: "系統/APP開發",
  heroImage: {
    src: "/services/system/system-operations-interview.webp",
    alt: "企業營運主管與顧問討論現有系統及整合需要",
  },

  fit: {
    title: "30 秒自我檢查：你公司而家最需要咩？",
    intro: "揀一個最似你現在情況的描述：",
    options: [
      {
        label: "已有 ERP／CRM，但資料要人手抄來抄去",
        verdict: "fit",
        answer: "先做系統整合：網站、WhatsApp、網店及會計資料自動流入現有系統，唔使換系統。",
      },
      {
        label: "買咗 Copilot 或想用 AI，但唔知點落地",
        verdict: "fit",
        answer: "由部門工作流程入手，揀一至兩個流程做 AI 助手或知識庫，同時訂好公司 AI 使用守則。",
        href: "/services/ai-training/",
        hrefLabel: "看企業 AI 培訓",
      },
      {
        label: "要出標書或攞幾份報價比較",
        verdict: "fit",
        answer: "我們提供分項報價、SOW 草稿及所需的採購文件，可以直接用作內部比價。",
        href: "/vendor-info/",
        hrefLabel: "看供應商資料一覽",
      },
      {
        label: "範圍未定，想先評估",
        verdict: "maybe",
        answer: "先做需求診斷，交付需求清單、流程圖及三個方案的報價；決定落單，診斷費可豁免或扣減。",
      },
    ],
  },

  problems: {
    title: "企業做系統及 AI 項目，最擔心的四件事",
    intro: "以下是 IT、營運及採購同事最常講的情況：",
    items: [
      { icon: Split, problem: "「新系統同現有 ERP、Microsoft 環境唔夾。」", answer: "先做現有系統盤點，以 API 整合為主，唔需要推倒重來。" },
      { icon: Lock, problem: "「怕被一間供應商綁死。」", answer: "原始碼、雲端帳戶及網域登記在你名下；換供應商時提供交接。" },
      { icon: ShieldCheck, problem: "「法務問資料去咗邊、AI 會唔會亂用資料。」", answer: "資料存放地可指定；AI 項目有資料處理安排及人手覆核，見 AI 管治頁。" },
      { icon: Clock3, problem: "「做到一半爛尾，或者越做越貴。」", answer: "分階段交付及 UAT，付款與交付物掛鈎，範圍改動用變更單處理。" },
    ],
  },

  how: {
    title: "由盤點到分階段上線",
    intro: "示意圖會跟住步驟變化：",
    steps: [
      { title: "盤點現有系統及流程", desc: "列出現有系統、資料流向及最花人手的工序。" },
      { title: "方案及分項報價", desc: "三個方案（基本、建議、完整）及 SOW，方便內部審批。" },
      { title: "分階段整合及開發", desc: "每兩週可試用的預覽環境，逐階段 UAT。" },
      { title: "上線、交接及持續優化", desc: "操作手冊、交接文件；可選保養及營銷配套。" },
    ],
  },

  deliverables: {
    title: "我們可以為企業做的部分",
    intro: "可以只做其中一項，亦可以分階段組合：",
    items: [
      { icon: Database, title: "ERP／CRM 整合", desc: "Dynamics 365、Odoo、HubSpot、Zoho 等，資料對接及自動化；網站、WhatsApp 及廣告查詢直接入 CRM。" },
      { icon: Workflow, title: "流程自動化", desc: "n8n、Make、Zapier 或訂造程式，處理重複工序。" },
      { icon: Bot, title: "AI 應用", desc: "知識庫、文件處理、AI 客服；可按資料敏感程度選用模型。" },
      { icon: GraduationCap, title: "Copilot 導入及培訓", desc: "按部門設計例子，訂好公司 AI 使用守則。" },
      { icon: Layers, title: "訂造系統及內部工具", desc: "現成軟件做唔到的流程，按需要訂造。" },
      { icon: KeyRound, title: "SSO 單一登入", desc: "新系統可接 Microsoft Entra ID 等 SSO，同事用公司帳戶登入，離職停用帳戶即時生效。" },
    ],
  },

  compare: {
    title: "推倒重來，還是先整合？",
    intro: "大部分企業項目，先整合比重新開發風險低。",
    columns: ["", "先整合現有系統", "全新開發"],
    rows: [
      { item: "對日常營運影響", values: ["低，逐步接駁", "較高，要資料遷移及重新培訓"] },
      { item: "時間", values: ["以星期計，分階段", "以月計"] },
      { item: "適合", values: ["現有系統大致夠用，只係唔互通", "現有系統已無法支援業務"] },
      { item: "風險控制", values: ["每階段可單獨驗收", "要較完整的規格及測試"] },
    ],
    footnote: "我們會先盤點，再建議合適做法；現成軟件夠用，就唔會建議訂造。",
  },

  pricing: {
    title: "企業項目收費點計？",
    intro: "AI 及系統項目 HK$50,000 起；企業項目一般先做需求診斷，再按範圍報價：",
    factors: [
      { title: "需求診斷", desc: "按範圍報價；決定落單，診斷費可豁免或在項目費中扣減。" },
      { title: "整合數目", desc: "要接駁幾多個系統，以及對方有冇 API。" },
      { title: "權限及審批", desc: "部門、角色及審批層級越多，工作量越大。" },
      { title: "資料遷移", desc: "舊資料的數量及整理程度。" },
      { title: "非功能要求", desc: "資料存放地、操作紀錄、保留年期、私隱評估。" },
      { title: "保養及支援", desc: "三種支援模式，P0 事故最快 1 小時內回覆。" },
    ],
    note: "報價分三個方案（基本、建議、完整），逐項列明包含及不包含的項目；第三方費用另列。",
  },

  proof: {
    title: "企業客戶及系統項目",
    intro: "Rakuten 等為我們的直接客戶；部分上市公司及集團項目因保密要求不作公開。",
    items: [
      { title: "Rakuten 樂天（直接客戶）", industry: "網購平台", stat: "直接客戶", statLabel: "Google 及 Meta 廣告", scope: "Google 搜尋、YouTube、GDN 廣告，配合 Meta 品牌認知及銷售廣告。" },
      { href: "/portfolio/ai-gemini-tools/", title: "AI 辦公助手", industry: "零售／企業服務", stat: "-65%", statLabel: "行政工作時間", scope: "以 Google Gemini API 開發庫存分析、客服草稿及銷售日報工具。" },
      { href: "/portfolio/loan-crm-system/", title: "客戶管理系統", industry: "金融服務", stat: "-50%", statLabel: "行政工作時間", scope: "整合客戶資料、申請及跟進流程，減輕前線同事的重複工作。" },
    ],
  },

  process: {
    title: "合作流程",
    intro: "每一步都有可檢查的交付物：",
    steps: [
      { title: "初步傾談", desc: "了解業務、現有系統及目標。", duration: "約 1 小時" },
      { title: "需求診斷", desc: "需求清單、流程圖及三個方案。", duration: "1–3 星期" },
      { title: "報價及 SOW", desc: "按你的採購程序提供文件。", duration: "約 1 星期" },
      { title: "分階段交付", desc: "每兩週預覽，逐階段 UAT。", duration: "按範圍" },
      { title: "上線及交接", desc: "部署、培訓、操作手冊。", duration: "1–2 星期" },
      { title: "保養及優化", desc: "按支援模式跟進。", duration: "持續" },
    ],
  },

  faqs: ENTERPRISE_FAQS,

  related: [
    { href: "/vendor-info/", title: "供應商資料一覽", desc: "公司資料、團隊、合作模式及採購文件。" },
    { href: "/ai-governance/", title: "AI 管治及私隱", desc: "AI 項目的資料處理、模型選擇及人手覆核。" },
    { href: "/services/crm-erp/", title: "CRM／ERP 系統導入", desc: "Odoo、HubSpot、Zoho、Dynamics 365 設定及整合。" },
    { href: "/services/ai-training/", title: "企業 AI 培訓", desc: "Copilot 及 AI 工作坊。" },
    { href: "/delivery/", title: "交付流程與文件", desc: "七個階段、交付文件及驗收標準。" },
    { href: "/security/", title: "資訊安全及 PDPO", desc: "資料存放、權限、加密及外洩通報。" },
  ],

  finalCta: {
    title: "想評估系統整合或 AI 導入？",
    desc: "WhatsApp 或填表話我們知現有系統及想改善的流程，我們會建議先做哪一部分。",
  },
};
