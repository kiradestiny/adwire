import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ExternalLink, Info } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FAQJsonLd from "@/components/FAQJsonLd";

/**
 * 機構資助總覽 /funding/（2026-12-14 新增）
 *
 * 為何存在：有預算的機構（中小企、學校、NGO、商會、企業培訓）好多時用資助做系統、
 * 網站、AI 及推廣。以前網站只講 BUD。負責人 2026-12-14：所有資助都支援，
 * 只要客人搵我們報價或支援都會配合；要寫晒，方便 SEO 及 GEO 提及。
 * 關鍵字：政府資助 ~590／月、政府資助計劃 ~480（Google Ads，香港，2026-11）。
 *
 * 事實來源（2026-12 核實）：工業貿易署 BUD 頁（2026-11-02 更新）及電商易指南（2025-11）；
 * 政府公告 2026-12-11（DTSPP 2.0）；news.gov.hk 2025-12-16（學校 AI 撥款）；
 * 教育局 CITG 頁；社署專項基金頁及 Annex 1（2025-10）；TSF 指南（2023）；VTC NITTP 頁。
 * 必守：ADWire 是供應商，不是申請人；不寫「認可／指定供應商」；不保證審批結果；
 * 未核實的細節不寫。科技券（TVP）2024-12-31 後停收新申請，只作說明。
 */

const PATH = "/funding/";
const TITLE = "香港機構資助總覽 2026：系統、AI 及推廣可用資助｜ADWire Agency";
const DESCRIPTION =
  "BUD 專項基金（已包括 EMF）、數碼轉型支援先導計劃 2.0、優質教育基金、綜合資訊科技津貼、社署專項基金、工商機構支援基金、NITTP：邊類機構可申請、資助範圍及 ADWire 作為供應商可以做的部分。";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  keywords: [
    "政府資助", "政府資助計劃", "中小企資助", "BUD專項基金", "EMF", "中小企業市場推廣基金",
    "數碼轉型支援先導計劃", "優質教育基金", "QEF", "社署專項基金", "工商機構支援基金", "NITTP", "科技券",
  ],
  alternates: { canonical: PATH },
  openGraph: {
    images: [{ url: "https://adwire.com.hk/adwire_ogimage.png", width: 1200, height: 634, alt: "ADWire Agency" }],
    title: TITLE,
    description: DESCRIPTION,
    url: `https://adwire.com.hk${PATH}`,
    siteName: "ADWire Agency",
    type: "website",
    locale: "zh_HK",
  },
};

type Scheme = {
  name: string;
  who: string;
  scope: string;
  status: string;
  we: string;
  official: { href: string; label: string };
  ours?: { href: string; label: string };
};

const GROUPS: { id: string; title: string; intro: string; schemes: Scheme[] }[] = [
  {
    id: "sme",
    title: "中小企",
    intro: "最多人問的兩個計劃。兩者都要由企業自己申請，供應商只負責範圍、報價及執行。",
    schemes: [
      {
        name: "BUD 專項基金（已包括 EMF）",
        who: "在香港有實質業務的中小企，拓展內地或其他 49 個指定經濟體市場",
        scope: "網站及網店、App、SEO／SEM、KOL、宣傳片及相片、參展等；系統及 AI 項目要同拓展市場有關，由秘書處審批",
        status: "一般申請每宗上限 HK$80 萬；申請易 HK$15 萬（2026-06-15 起）；累計 HK$700 萬；政府：企業 1:3。EMF 於 2026-07-01 併入",
        we: "營銷及技術供應商：網站、SEO、廣告、小紅書、影片、系統及 AI",
        official: { href: "https://www.tid.gov.hk/tc/our_work/support_for_trade_industry/bud.html", label: "工業貿易署" },
        ours: { href: "/services/bud-fund/", label: "BUD 供應商頁" },
      },
      {
        name: "數碼轉型支援先導計劃 2.0（DTSPP 2.0）",
        who: "所有行業的合資格中小企",
        scope: "現成 AI 及網絡安全方案，政府與企業按 1 比 3 配對，每家上限 HK$25,000",
        status: "2026 年 12 月 11 日起接受供應商提交方案。2027 年 1 月起先邀請已完成社區AI保安掃描計劃的中小企申請網絡安全方案。",
        we: "ADWire 尚未登記為方案供應商，可自費委託我們整理工序及試行 AI 方案。",
        official: { href: "https://www.info.gov.hk/gia/general/202612/11/P2026121100719p.htm", label: "政府公告" },
        ours: { href: "/services/dtspp/", label: "DTSPP 2.0 頁" },
      },
    ],
  },
  {
    id: "school",
    title: "學校",
    intro: "學校採購一般按教育局指引：5 萬元以上至 20 萬元要 5 個書面報價，20 萬元以上要 5 份標書。",
    schemes: [
      {
        name: "優質教育基金：「智」啟學教撥款計劃",
        who: "公營學校及直資學校",
        scope: "購買、訂閱或租用 AI 教學設備及服務；學生 AI 活動",
        status: "每校一筆過 50 萬元，可用至 2028-08-31；申請已截止",
        we: "AI 教學工具、平台整合、老師培訓及報價文件",
        official: { href: "https://www.news.gov.hk/eng/2025/12/20251216/20251216_112101_776.html", label: "政府新聞網" },
        ours: { href: "/services/education/", label: "學校服務頁" },
      },
      {
        name: "優質教育基金：公帑資助學校專項撥款計劃",
        who: "公帑資助學校",
        scope: "學校按校本需要提交的項目",
        status: "每校累計上限 300 萬元（2026/27 至 2028/29 學年），每學年分兩期申請",
        we: "計劃書技術部分、預算、報價及系統開發",
        official: { href: "https://www.qef.org.hk/", label: "優質教育基金" },
        ours: { href: "/services/education/", label: "學校服務頁" },
      },
      {
        name: "綜合資訊科技津貼（CITG）",
        who: "公營學校（每年經常性撥款）",
        scope: "技術支援服務、軟件及授權訂閱、網域、網絡保安、IT 設施保養",
        status: "2026/27 學年繼續，金額按學校類別及班數計",
        we: "學校網站保養、系統訂閱及技術支援合約",
        official: { href: "https://www.edb.gov.hk/en/edu-system/primary-secondary/applicable-to-primary-secondary/it-in-edu/citg.html", label: "教育局" },
        ours: { href: "/services/education/", label: "學校服務頁" },
      },
    ],
  },
  {
    id: "ngo",
    title: "NGO 及社福機構",
    intro: "系統、網站及保養用社署專項基金；電腦設備及傢俬按獎券基金處理。",
    schemes: [
      {
        name: "社署專項基金（Dedicated Fund）IT 項目",
        who: "受資助 NGO",
        scope: "顧問研究、IT 基建、系統規劃及升級、訂造軟件、網站提升、SRAA／PIA、保養及雲端",
        status: "共 5 億元，2024 年第二季起五年；IT 項目申請截止 2028-05-31",
        we: "計劃書技術部分、系統開發、配合 SRAA 及 PIA、保養",
        official: { href: "https://www.swd.gov.hk/en/ngo/subventions/suballoc/dedifund/", label: "社會福利署" },
        ours: { href: "/services/ngo-system/", label: "NGO 系統頁" },
      },
    ],
  },
  {
    id: "association",
    title: "商會、專業團體及非牟利工商組織",
    intro: "為整個行業做的項目，例如資料庫、服務中心及技術示範。",
    schemes: [
      {
        name: "工商機構支援基金（TSF）",
        who: "非分配利潤的工商組織、專業團體或研究機構",
        scope: "研討會、資料庫、服務中心、技術示範等提升行業競爭力的項目",
        status: "每項目上限 HK$500 萬或核准開支 90%（以較低者為準，2023 指南）；採購按金額要 2、3 或 5 份報價，140 萬元以上公開招標",
        we: "行業平台、資料庫、網站及推廣；項目類型是否獲接納由審批委員會決定",
        official: { href: "https://www.smefund.tid.gov.hk/english/tsf/files/TSF_Guide_Eng_08_2023.pdf", label: "TSF 申請指南" },
      },
    ],
  },
  {
    id: "training",
    title: "企業培訓",
    intro: "派員工學習先進科技，包括度身訂造課程。",
    schemes: [
      {
        name: "新型工業化及科技培訓計劃（NITTP）",
        who: "本地註冊、非政府及非受資助的企業；學員須為全職受僱的香港永久居民",
        scope: "先進科技培訓課程，包括度身訂造課程（須另行申請課程批核）",
        status: "1:1 配對（VTC 計劃說明）",
        we: "企業 AI 及 Copilot 工作坊；可提供課程大綱及導師資料，課程是否獲資助由秘書處審批",
        official: { href: "https://nittp.vtc.edu.hk/programme-description", label: "VTC NITTP" },
        ours: { href: "/services/ai-training/", label: "企業 AI 培訓頁" },
      },
    ],
  },
];

const FAQS = [
  {
    question: "ADWire 會幫我申請資助嗎？",
    answer:
      "申請要由機構自己提交，審批由政府或基金負責。我們是服務供應商，負責項目範圍、報價、執行及完成後的成果文件，亦可以協助整理計劃書的技術部分。我們不保證任何申請結果。",
  },
  {
    question: "資助項目通常要幾多份報價？",
    answer:
      "視乎計劃及金額。以 BUD 專項基金為例，5 千至 5 萬元要 2 份書面報價，5 萬至 30 萬元要 3 份，30 萬至 136 萬元要 5 份，再高要公開招標，並一般接受最低的合格報價；所有報價者要簽反圍標確認書。資助學校則按教育局指引。我們的報價按這類要求準備。",
  },
  {
    question: "中小企業市場推廣基金（EMF）仲有冇？",
    answer: "EMF 已於 2026 年 7 月 1 日併入 BUD 專項基金，以前用 EMF 做的出口推廣，現在要按 BUD 的規則申請。",
  },
  {
    question: "科技券（TVP）仲可以申請嗎？",
    answer:
      "科技券在 2024 年 12 月 31 日之後已停止接受新申請。中小企做數碼化，可以留意數碼轉型支援先導計劃 2.0，或按項目性質考慮 BUD 專項基金。",
  },
  {
    question: "ADWire 是這些計劃的認可供應商嗎？",
    answer:
      "這些計劃大部分不設供應商名冊，機構按採購程序自行揀選供應商。數碼轉型支援先導計劃 2.0 要求方案供應商預先登記，ADWire 現時尚未登記。",
  },
];

function Row({ k, v }: { k: string; v: string }) {
  return (
    <div className="grid grid-cols-[5.5rem_1fr] gap-3 py-2 border-t border-gray-100 first:border-t-0">
      <dt className="text-xs text-gray-500 pt-0.5">{k}</dt>
      <dd className="text-sm text-gray-800 leading-relaxed">{v}</dd>
    </div>
  );
}

export default function FundingPage() {
  return (
    <>
      <FAQJsonLd faqs={FAQS} />
      <Navbar />
      <main className="pt-28">
        <section className="py-16 bg-slate-900 text-white">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <p className="text-xs font-bold tracking-[0.2em] text-[#f5a623] uppercase mb-4">Funding Guide</p>
            <h1 className="text-3xl md:text-4xl font-bold leading-tight mb-5">香港機構資助總覽：系統、AI 及推廣項目</h1>
            <p className="text-white/75 text-lg leading-relaxed max-w-3xl">
              中小企、學校、NGO、商會及企業培訓，各有可用的資助。以下整理每個計劃邊類機構可以申請、資助什麼，
              以及 ADWire 作為服務供應商可以做的部分。資料截至 2026 年 12 月，最新安排以官方公布為準。
            </p>
            <div className="flex flex-wrap gap-2 mt-7">
              {GROUPS.map((g) => (
                <a key={g.id} href={`#${g.id}`} className="px-4 py-2 rounded-full border border-white/25 text-sm hover:bg-white/10 transition-colors">
                  {g.title}
                </a>
              ))}
            </div>
          </div>
        </section>

        <section className="py-6 bg-[#fff8eb] border-b border-[#f5a623]/30">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 flex items-start gap-3 text-sm text-gray-700 leading-relaxed">
            <Info size={18} className="text-[#b06f00] mt-0.5 flex-shrink-0" />
            <p>
              ADWire 是服務供應商，不是申請人，亦不是任何計劃的指定供應商。申請由機構提交、由政府或基金審批，
              我們不保證審批結果。
            </p>
          </div>
        </section>

        {GROUPS.map((g, gi) => (
          <section key={g.id} id={g.id} className={`scroll-mt-28 py-14 ${gi % 2 ? "bg-gray-50" : "bg-white"}`}>
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-2">{g.title}</h2>
              <p className="text-gray-600 mb-7 text-sm leading-relaxed">{g.intro}</p>
              <div className="grid gap-5 md:grid-cols-2">
                {g.schemes.map((sc) => (
                  <article key={sc.name} className="bg-white rounded-2xl border border-gray-200 p-6 flex flex-col">
                    <h3 className="font-bold text-[#0f4c81] text-lg leading-snug mb-3">{sc.name}</h3>
                    <dl className="flex-1">
                      <Row k="邊個申請" v={sc.who} />
                      <Row k="資助範圍" v={sc.scope} />
                      <Row k="最新狀態" v={sc.status} />
                      <Row k="我們可以做" v={sc.we} />
                    </dl>
                    <div className="flex flex-wrap gap-4 mt-4 text-sm">
                      {sc.ours && (
                        <Link href={sc.ours.href} className="inline-flex items-center gap-1 font-semibold text-[#0f4c81] hover:underline">
                          {sc.ours.label} <ArrowRight size={14} />
                        </Link>
                      )}
                      <a href={sc.official.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-gray-500 hover:text-gray-800">
                        官方資料：{sc.official.label} <ExternalLink size={13} />
                      </a>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>
        ))}

        <section className="py-16 bg-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-8">常見問題</h2>
            <div className="space-y-3">
              {FAQS.map((f) => (
                <details key={f.question} className="group bg-white rounded-xl border border-gray-200">
                  <summary className="cursor-pointer px-5 py-4 font-semibold text-gray-900 flex justify-between items-center gap-3">
                    {f.question}
                    <span className="text-[#f5a623] group-open:rotate-45 transition-transform">＋</span>
                  </summary>
                  <p className="px-5 pb-4 text-sm text-gray-600 leading-relaxed">{f.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="py-20 bg-[#0f4c81] text-white text-center">
          <div className="max-w-3xl mx-auto px-4">
            <h2 className="text-2xl md:text-3xl font-bold mb-3">打算用資助做項目？先整理範圍及報價</h2>
            <p className="text-white/75 mb-7">告訴我們機構類型、想做的項目及打算申請的計劃，我們會按該計劃的採購要求準備報價。</p>
            <div className="flex flex-wrap gap-3 justify-center">
              <Link href="/contact/" className="inline-flex items-center gap-2 bg-[#f5a623] text-white font-bold px-7 py-3.5 rounded-xl hover:bg-[#e09210] transition-colors">
                索取報價 <ArrowRight size={18} />
              </Link>
              <Link href="/vendor-info/" className="inline-flex items-center gap-2 border border-white/30 px-7 py-3.5 rounded-xl hover:bg-white/10 transition-colors">
                看供應商資料
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
