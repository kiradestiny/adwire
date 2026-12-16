import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check, FileText, ShieldCheck, Wrench, Server } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { OFFICE_ADDRESS, OFFICE_HOURS } from "@/lib/about-faqs";
import { CONTACT_EMAIL, WHATSAPP_DISPLAY } from "@/lib/site-config";

/**
 * 供應商資料一覽 /vendor-info/（2026-12-14 新增）
 *
 * 為何存在：大機構開新供應商要填 vendor registration form，採購、IT 及法務
 * 會先查公司資料、團隊規模、合作模式、可提供的採購文件同安全做法。
 * 以前呢啲資料散落 /security、/warranty、/delivery，亦冇寫成立年份同團隊規模。
 *
 * 內容全部由負責人 2026-12-14 確認：
 *   - 公司名稱 ADWire Agency Limited；2025 年 4 月成立；不寫商業登記號碼
 *   - 團隊約 10–20 人；技術及 AI 約 5 人，其餘部門各約 3–4 人；成員均有十年以上相關經驗
 *   - 月費服務最短 3 個月；需求診斷按範圍報價，落單可豁免或扣減
 *   - 每日備份、每月漏洞掃描、P0 1 小時回覆（優先支援）屬實際做法
 *   - 資料可放香港本地或亞洲區（新加坡、馬來西亞），可按客戶指定地區
 * 不寫：員工姓名、相片、辦公室相；未確認的認證或保險；不公開的學校／上市公司／政府項目名稱。
 */

export const metadata: Metadata = {
  title: { absolute: "供應商資料一覽：公司、團隊及採購文件｜ADWire Agency" },
  description:
    "ADWire Agency Limited 供應商資料：2025 年 4 月成立，約 10–20 人團隊、成員均有十年以上營銷或技術經驗；合作模式、可提供的採購文件、資料存放地及安全做法，方便採購、IT 及法務審閱。",
  alternates: { canonical: "/vendor-info/" },
  openGraph: {
    images: [{ url: "https://adwire.com.hk/adwire_ogimage.png", width: 1200, height: 634, alt: "ADWire Agency" }],
    title: "供應商資料一覽｜ADWire",
    description: "公司資料、團隊、合作模式、採購文件及安全做法。",
    url: "https://adwire.com.hk/vendor-info/",
    siteName: "ADWire Agency",
    type: "website",
    locale: "zh_HK",
  },
};

const FACTS: { k: string; v: string }[] = [
  { k: "公司名稱", v: "ADWire Agency Limited" },
  { k: "成立", v: "2025 年 4 月" },
  { k: "辦公室", v: OFFICE_ADDRESS },
  { k: "辦公時間", v: OFFICE_HOURS },
  { k: "團隊規模", v: "約 10–20 人，分 6 個部門" },
  { k: "團隊經驗", v: "成員均有十年以上營銷或技術經驗" },
  { k: "聯絡", v: `${CONTACT_EMAIL}　WhatsApp ${WHATSAPP_DISPLAY}` },
];

const TEAMS = [
  { name: "技術及 AI", size: "約 5 人", desc: "系統、App、網站開發，AI 應用、API 整合及自動化。" },
  { name: "設計", size: "約 3–4 人", desc: "UI／UX、品牌視覺、網站及廣告設計。" },
  { name: "Production", size: "約 3–4 人", desc: "商業攝影、影片拍攝、剪接及 AI 影片製作。" },
  { name: "SEO／GEO", size: "約 3–4 人", desc: "搜尋優化、內容策略及 AI 搜尋可見度。" },
  { name: "社交媒體", size: "約 3–4 人", desc: "專頁經營、內容排期、KOL 及社群推廣。" },
  { name: "銷售及客戶服務", size: "約 3–4 人", desc: "需求整理、報價、項目溝通及跟進。" },
];

const MODELS = [
  {
    name: "項目制",
    fit: "系統、App、網站、AI 應用",
    points: ["先出 SOW，列明做什麼、不做什麼", "付款與交付物及驗收掛鈎", "UAT 簽核後才上線"],
  },
  {
    name: "月費服務",
    fit: "SEO、GEO、廣告、社交媒體等",
    points: ["最短 3 個月，毋須簽 12 個月", "每月報告列明工作及數據", "試做後再決定是否續約"],
  },
  {
    name: "需求診斷",
    fit: "未確定範圍或預算的項目",
    points: ["按診斷範圍報價（SEO／GEO、網站、業務流程等）", "交付需求清單及建議方案", "決定落單後，診斷費可豁免或在項目費中扣減"],
  },
];

const DOCS = [
  "分項報價單：逐項列明範圍、交付物、工期及價錢，可對應資助申請項目",
  "工作說明書（SOW）草稿及時間表，方便內部審批及向其他供應商比價",
  "按採購程序要求簽署廉潔條款及反圍標確認書",
  "公司註冊資料，供採購程序作利益衝突申報之用",
  "保密協議（NDA）",
  "資料處理者條款草稿、資料流向圖及安全控制清單",
];

const SECURITY = [
  "每日自動備份，並定期做還原演練",
  "每月掃描第三方套件的已知漏洞，高危即時修補",
  "優先支援方案：P0 事故 1 小時內回覆，非工作時間亦適用",
  "資料存放於香港本地伺服器或亞洲區（如新加坡、馬來西亞），可按你的要求指定地區",
  "AI 功能以 API 方式接入 OpenAI、Gemini，或 Qwen、DeepSeek（經阿里雲 Model Studio 企業帳戶）、Kimi、GLM 等模型，按項目要求及資料敏感程度選用",
  "原始碼、雲端帳戶、網域及第三方帳號登記在客戶名下，轉換供應商時提供交接",
  "可整合 SSO 單一登入，包括 Microsoft Entra ID（前稱 Azure AD），由貴司 IT 集中管理帳戶及權限",
];

const LINKS = [
  { href: "/delivery/", title: "交付流程、文件與驗收標準", icon: FileText },
  { href: "/security/", title: "資訊安全、PDPO 與資料處理", icon: ShieldCheck },
  { href: "/warranty/", title: "保固、保養方案與 SLA", icon: Wrench },
  { href: "/tech-stack/", title: "技術棧與選型原則", icon: Server },
  { href: "/ai-governance/", title: "AI 管治及私隱", icon: ShieldCheck },
];

const WHY = [
  { t: "合規做法寫清楚", d: "資料存放、權限、備份、外洩通報及 AI 資料處理都有書面做法，方便法務及 IT 審閱。" },
  { t: "月費服務最短 3 個月", d: "毋須簽 12 個月，試做後再決定是否續約。" },
  { t: "原始碼及帳戶歸你", d: "唔綁死一間供應商；轉換供應商時提供交接文件及會議。" },
  { t: "系統同營銷一隊做晒", d: "系統、AI、網站、SEO／GEO、廣告由同一團隊負責，查詢可直接入系統。" },
  { t: "先用現成平台，唔夠先訂造", d: "Dynamics 365、Odoo、HubSpot、Zoho、n8n 等先整合，減低風險及成本。" },
];

const BRANDS = ["Rakuten", "7-Eleven", "The Ritz-Carlton", "Kerry Hotel", "Hotel ICON", "Kirin Ichiban", "Mister Donut", "Matsuya", "Miki House"];

export default function VendorInfoPage() {
  return (
    <>
      <Navbar />
      <main className="pt-28">
        <section className="py-16 bg-slate-900 text-white">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <p className="text-xs font-bold tracking-[0.2em] text-[#f5a623] uppercase mb-4">Vendor Information</p>
            <h1 className="text-3xl md:text-4xl font-bold leading-tight mb-5">供應商資料一覽</h1>
            <p className="text-white/75 text-lg leading-relaxed max-w-3xl">
              給採購、IT 及法務部門：開新供應商、做內部審批或比較報價時最常要的資料，集中在這一頁。
              需要正式文件，可直接向我們索取。
            </p>
          </div>
        </section>

        <section className="py-16 bg-white">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">公司資料</h2>
            <dl className="divide-y divide-gray-100 border-y border-gray-100">
              {FACTS.map((f) => (
                <div key={f.k} className="grid grid-cols-[7rem_1fr] sm:grid-cols-[10rem_1fr] gap-4 py-3.5">
                  <dt className="text-sm text-gray-500">{f.k}</dt>
                  <dd className="text-sm md:text-base text-gray-900 font-medium">{f.v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section className="py-16 bg-white">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-8">點解機構會揀 ADWire</h2>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {WHY.map((w) => (
                <div key={w.t} className="rounded-2xl border border-gray-200 p-5">
                  <h3 className="font-bold text-[#0f4c81] mb-1.5">{w.t}</h3>
                  <p className="text-sm text-gray-600 leading-relaxed">{w.d}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16 bg-gray-50">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-3">團隊分工</h2>
            <p className="text-gray-600 mb-8">系統、AI 及營銷由同一團隊負責，項目毋須在幾間供應商之間協調。</p>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {TEAMS.map((t) => (
                <div key={t.name} className="bg-white rounded-2xl border border-gray-200 p-5">
                  <div className="flex items-baseline justify-between gap-2 mb-2">
                    <h3 className="font-bold text-[#0f4c81]">{t.name}</h3>
                    <span className="text-xs text-gray-500">{t.size}</span>
                  </div>
                  <p className="text-sm text-gray-600 leading-relaxed">{t.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16 bg-white">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-8">合作模式</h2>
            <div className="grid gap-4 md:grid-cols-3">
              {MODELS.map((m) => (
                <div key={m.name} className="rounded-2xl border border-gray-200 p-6">
                  <h3 className="font-bold text-gray-900 mb-1">{m.name}</h3>
                  <p className="text-xs text-[#0f4c81] mb-4">{m.fit}</p>
                  <ul className="space-y-2">
                    {m.points.map((p) => (
                      <li key={p} className="text-sm text-gray-700 flex items-start gap-2">
                        <Check size={14} className="text-[#f5a623] mt-1 flex-shrink-0" />{p}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16 bg-gray-50">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 grid gap-10 md:grid-cols-2">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-3">可提供的採購文件</h2>
              <p className="text-gray-600 mb-6 text-sm leading-relaxed">
                公司、學校、NGO 及資助申請通常要 2 至 5 份報價比較。我們的文件按這類程序的要求準備。
              </p>
              <ul className="space-y-3">
                {DOCS.map((d) => (
                  <li key={d} className="flex items-start gap-3 bg-white rounded-xl border border-gray-200 p-4 text-sm text-gray-700 leading-relaxed">
                    <Check size={16} className="text-[#0f4c81] mt-0.5 flex-shrink-0" />{d}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-3">安全及資料處理</h2>
              <p className="text-gray-600 mb-6 text-sm leading-relaxed">以下為我們實際執行中的做法，細節見各專頁。</p>
              <ul className="space-y-3">
                {SECURITY.map((s) => (
                  <li key={s} className="flex items-start gap-3 bg-white rounded-xl border border-gray-200 p-4 text-sm text-gray-700 leading-relaxed">
                    <ShieldCheck size={16} className="text-[#f5a623] mt-0.5 flex-shrink-0" />{s}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="py-16 bg-white">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-3">部分直接客戶</h2>
            <p className="text-gray-600 mb-6 text-sm leading-relaxed">
              以下品牌為 ADWire 的直接客戶；非牟利機構方面，我們曾為義務工作發展局（AVS）策劃 KOL 推廣。
              部分學校、上市公司及公營相關項目因保密要求不作公開，可於合適情況下另行說明。
            </p>
            <div className="flex flex-wrap gap-2.5">
              {BRANDS.map((b) => (
                <span key={b} className="px-4 py-2 rounded-full border border-gray-200 text-sm font-semibold text-gray-800">{b}</span>
              ))}
            </div>
            <Link href="/portfolio/" className="inline-flex items-center gap-1.5 mt-6 text-sm font-semibold text-[#0f4c81] hover:underline">
              看全部客戶及服務範圍 <ArrowRight size={15} />
            </Link>
          </div>
        </section>

        <section className="py-16 bg-gray-50">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">IT 及法務審閱用的專頁</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              {LINKS.map(({ href, title, icon: Icon }) => (
                <Link key={href} href={href} className="flex items-center gap-3 bg-white rounded-2xl border border-gray-200 p-5 hover:border-[#0f4c81] transition-colors">
                  <Icon size={20} className="text-[#0f4c81] flex-shrink-0" />
                  <span className="font-semibold text-gray-900 flex-1">{title}</span>
                  <ArrowRight size={16} className="text-gray-400" />
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="py-20 bg-[#0f4c81] text-white text-center">
          <div className="max-w-3xl mx-auto px-4">
            <h2 className="text-2xl md:text-3xl font-bold mb-3">需要正式報價或供應商文件？</h2>
            <p className="text-white/75 mb-7">告訴我們項目範圍及採購要求，我們會按格式準備分項報價、SOW 草稿及所需文件。</p>
            <div className="flex flex-wrap gap-3 justify-center">
              <Link href="/contact/" className="inline-flex items-center gap-2 bg-[#f5a623] text-white font-bold px-7 py-3.5 rounded-xl hover:bg-[#e09210] transition-colors">
                索取報價及文件 <ArrowRight size={18} />
              </Link>
              <Link href="/delivery/" className="inline-flex items-center gap-2 border border-white/30 px-7 py-3.5 rounded-xl hover:bg-white/10 transition-colors">
                看交付流程
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
