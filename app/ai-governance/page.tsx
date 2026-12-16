import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ShieldCheck, ExternalLink } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FAQJsonLd from "@/components/FAQJsonLd";

/**
 * AI 管治及私隱 /ai-governance/（2026-12-14 新增）
 *
 * 為何存在：企業、學校、NGO 做 AI 項目，最難過的是法務及 IT 審批。呢頁用私隱專員公署
 * 《人工智能：個人資料保障模範框架》（2024-06）的四個範疇，講清楚 ADWire AI 項目的做法。
 *
 * 只寫負責人 2026-12-14 確認的事實：AI 以 API 接入 OpenAI、Gemini、DeepSeek、Kimi、GLM 等；
 * 資料存放香港本地或亞洲區（新加坡、馬來西亞），可指定地區。
 * 未確認的不寫成承諾：例如「模型不會用你的資料訓練」—— 改為「揀模型時核對供應商條款並寫入方案」。
 * 唔寫「確保合規安全」等禁止字句；本頁不構成法律意見。
 */

export const metadata: Metadata = {
  title: { absolute: "AI 管治及私隱：企業 AI 項目點樣過法務審批｜ADWire Agency" },
  description:
    "ADWire AI 項目的資料處理做法：用邊啲模型、資料放喺邊、會唔會用作訓練、人手覆核及 AI 輸出處理，按私隱專員公署 AI 模範框架四個範疇整理，方便法務及 IT 審閱。",
  alternates: { canonical: "/ai-governance/" },
  openGraph: {
    images: [{ url: "https://adwire.com.hk/adwire_ogimage.png", width: 1200, height: 634, alt: "ADWire Agency" }],
    title: "AI 管治及私隱｜ADWire",
    description: "AI 模型、資料存放、人手覆核及輸出處理，方便法務審閱。",
    url: "https://adwire.com.hk/ai-governance/",
    siteName: "ADWire Agency",
    type: "website",
    locale: "zh_HK",
  },
};

const QUESTIONS = [
  {
    q: "用邊啲 AI 模型？",
    a: "以 API 方式接入 OpenAI、Gemini，或 Qwen、DeepSeek（經阿里雲 Model Studio 企業帳戶）、Kimi、GLM 等模型。按項目的資料敏感程度、處理地點及你公司的政策選用，亦可以限定只用你批准的模型供應商。",
  },
  {
    q: "資料放喺邊？",
    a: "系統資料存放於香港本地伺服器，或亞洲區（例如新加坡、馬來西亞）的雲端節點，可按你的要求指定地區。送往 AI 模型處理的內容，會在方案文件列明經哪個模型供應商、在哪裡處理；敏感資料可先去識別化。",
  },
  {
    q: "我哋的資料會唔會被用嚟訓練模型？",
    a: "各模型供應商的條款不同。揀模型時，我們會核對其條款（包括輸入內容會否用作訓練及保留多久），寫入方案文件同你確認，由你決定是否接受。",
  },
  {
    q: "AI 出錯點算？邊個負責？",
    a: "按風險分級設計人手覆核：AI 草擬的回覆、報告由同事確認後先使用；涉及客戶權益的決定（例如批核、收費）不交由 AI 自動決定。覆核責任及流程會寫入公司 AI 使用守則。",
  },
  {
    q: "AI 輸出的內容點處理？",
    a: "可按需要設計：輸出前去除或遮蓋個人資料、標示 AI 生成內容、過濾不當內容，以及記錄輸入輸出作審計，紀錄保留期按你訂明。",
  },
  {
    q: "合約同評估點安排？",
    a: "我們作為資料處理者，可提供資料處理者條款草稿及資料流向圖；涉及個人資料的項目，建議上線前完成私隱影響評估（PIA）。外洩通報流程見資訊安全頁。",
  },
];

const FRAMEWORK = [
  {
    area: "AI 策略及管治",
    pcpd: "訂立 AI 策略、管治架構及採購 AI 方案的考慮",
    we: "協助訂立公司 AI 使用守則；方案文件列明模型供應商、資料處理安排及負責人",
  },
  {
    area: "風險評估及人為監督",
    pcpd: "按資料量、敏感程度及潛在影響評估風險，風險越高，人為監督越多",
    we: "按用途分級設計人手覆核；高風險決定保留人手批核",
  },
  {
    area: "AI 模型的定制、實施及管理",
    pcpd: "資料準備、測試、系統保安及持續監察",
    we: "只用完成工作必需的資料；上線前測試準確度；權限、加密及備份按資訊安全做法",
  },
  {
    area: "與持份者溝通",
    pcpd: "對使用者及受影響人士保持透明",
    we: "可標示 AI 生成內容；客戶查詢可轉真人處理",
  },
];

const FAQS = QUESTIONS.map((x) => ({ question: x.q, answer: x.a }));

export default function AiGovernancePage() {
  return (
    <>
      <FAQJsonLd faqs={FAQS} />
      <Navbar />
      <main className="pt-28">
        <section className="py-16 bg-slate-900 text-white">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <p className="text-xs font-bold tracking-[0.2em] text-[#f5a623] uppercase mb-4">AI Governance</p>
            <h1 className="text-3xl md:text-4xl font-bold leading-tight mb-5">AI 管治及私隱：法務及 IT 審閱用</h1>
            <p className="text-white/75 text-lg leading-relaxed max-w-3xl">
              AI 項目最難過的，往往是法務同 IT 嗰關。這一頁講清楚我們的 AI 項目用什麼模型、資料放在哪裡、
              誰覆核 AI 的輸出，並按私隱專員公署 AI 模範框架的四個範疇整理。
            </p>
          </div>
        </section>

        <section className="py-16 bg-white">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-8">法務最常問的六個問題</h2>
            <div className="grid gap-4 md:grid-cols-2">
              {QUESTIONS.map((x) => (
                <div key={x.q} className="rounded-2xl border border-gray-200 p-6">
                  <h3 className="font-bold text-[#0f4c81] mb-2 flex items-start gap-2">
                    <ShieldCheck size={18} className="text-[#f5a623] mt-0.5 flex-shrink-0" />{x.q}
                  </h3>
                  <p className="text-sm text-gray-700 leading-relaxed">{x.a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16 bg-gray-50">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-3">對應私隱專員公署 AI 模範框架</h2>
            <p className="text-gray-600 mb-8 text-sm leading-relaxed">
              《人工智能：個人資料保障模範框架》（2024 年 6 月）建議機構在採購、實施及使用 AI 時考慮以下四個範疇。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full text-sm bg-white rounded-2xl border border-gray-200">
                <thead>
                  <tr className="bg-[#0f4c81] text-white text-left">
                    <th className="p-4 font-semibold">範疇</th>
                    <th className="p-4 font-semibold">框架重點</th>
                    <th className="p-4 font-semibold">我們的做法</th>
                  </tr>
                </thead>
                <tbody>
                  {FRAMEWORK.map((r) => (
                    <tr key={r.area} className="border-t border-gray-100 align-top">
                      <th scope="row" className="p-4 font-semibold text-gray-900 text-left">{r.area}</th>
                      <td className="p-4 text-gray-600">{r.pcpd}</td>
                      <td className="p-4 text-gray-800">{r.we}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <a
              href="https://pcpd.org.hk/english/news_events/media_statements/press_20240611.html"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 mt-4 text-xs text-gray-500 hover:text-gray-800"
            >
              私隱專員公署新聞稿（2024-06-11） <ExternalLink size={12} />
            </a>
          </div>
        </section>

        <section className="py-16 bg-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-3">使用內地模型的注意事項</h2>
            <p className="text-gray-700 leading-relaxed">
              DeepSeek、Kimi、GLM 等內地模型在中文處理及成本上有優勢。如使用這類模型的 API，送出的內容可能涉及跨境處理，
              我們會在方案文件中事前說明，並建議只送出已去識別化或不含個人資料的內容，由你按公司政策決定。
              Qwen、Wan 及 DeepSeek 我們經阿里雲國際版 Model Studio 調用，處理區域按帳戶設定（例如新加坡），會在方案文件列明。
            </p>
            <p className="mt-6 text-xs text-gray-400">本頁為技術實務說明，不構成法律意見。個別合規安排建議由你的法律顧問確認。</p>
          </div>
        </section>

        <section className="py-20 bg-[#0f4c81] text-white text-center">
          <div className="max-w-3xl mx-auto px-4">
            <h2 className="text-2xl md:text-3xl font-bold mb-3">需要一份可交法務審閱的 AI 方案文件？</h2>
            <p className="text-white/75 mb-7">我們可按項目提供模型及資料處理安排、資料流向圖及資料處理者條款草稿。</p>
            <div className="flex flex-wrap gap-3 justify-center">
              <Link href="/contact/" className="inline-flex items-center gap-2 bg-[#f5a623] text-white font-bold px-7 py-3.5 rounded-xl hover:bg-[#e09210] transition-colors">
                索取方案文件 <ArrowRight size={18} />
              </Link>
              <Link href="/security/" className="inline-flex items-center gap-2 border border-white/30 px-7 py-3.5 rounded-xl hover:bg-white/10 transition-colors">
                看資訊安全及 PDPO
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
