import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AiVisibilityForm from "./AiVisibilityForm";

/**
 * 免費 AI 可見度檢查 /ai-visibility-check/（2026-12-07 新增）
 * 後端：functions/api/ai-visibility.ts；邏輯：lib/ai-visibility.ts
 */
const PATH = "/ai-visibility-check/";
const TITLE = "免費 AI 可見度檢查｜AI 搜尋有冇推薦你嘅公司？";
const DESCRIPTION =
  "輸入公司名、網址同主要服務，系統會用開啟網上搜尋嘅 AI 問 5 條香港客人常問嘅問題，睇吓 AI 有冇提到你、引用咗邊啲網站，並提供改善建議。免費，每個網址 7 日內檢查一次。";

export const metadata: Metadata = {
  title: { absolute: `${TITLE} | ADWire` },
  description: DESCRIPTION,
  keywords: ["AI 可見度", "GEO", "AI 搜尋優化", "AEO", "ChatGPT 推薦", "Google AI 摘要", "免費 GEO 檢查", "香港 GEO"],
  alternates: { canonical: PATH },
  // Willy 2026-12-07：功能暫未開放，頁面不收錄、不放連結，等確定做法後再開
  robots: { index: false, follow: false },
  openGraph: {
    images: [{ url: "https://adwire.com.hk/adwire_ogimage.png", width: 1200, height: 634, alt: "ADWire Agency" }],
    title: TITLE,
    description: DESCRIPTION,
    url: PATH,
  },
};

const STEPS = [
  ["1", "填 4 項資料", "公司名、網址、主要服務、聯絡方法"],
  ["2", "AI 搜尋 5 條問題", "約 30 至 60 秒"],
  ["3", "即時睇報告", "有冇被提及、引用咗邊個、點改善"],
];

export default function AiVisibilityCheckPage() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <div className="relative overflow-x-clip">
        <div aria-hidden="true" data-mobile-glow="true" className="pointer-events-none absolute -top-24 left-1/2 h-80 w-[36rem] -translate-x-1/2 rounded-full bg-[#0f4c81]/10 blur-3xl" />
        <div className="relative mx-auto max-w-4xl px-4 pb-24 pt-28 sm:px-6 sm:pt-32 lg:px-8">
          <header className="mx-auto mb-10 max-w-3xl text-center">
            <p className="inline-flex items-center gap-2 rounded-full bg-[#f5a623]/10 px-4 py-1.5 text-sm font-semibold text-[#b8760a]">
              免費・約 1 分鐘
            </p>
            <h1 className="mt-4 text-3xl font-bold text-[#0f4c81] sm:text-5xl">免費 AI 可見度檢查</h1>
            <p className="mx-auto mt-4 max-w-2xl text-slate-600">
              越來越多客人直接問 AI「香港邊間公司好」。輸入你嘅公司資料，系統會用開啟網上搜尋嘅 AI
              問 5 條香港客人常問嘅問題，睇吓 AI 有冇提到你、引用咗邊啲網站，再俾你改善建議。
            </p>
            <ol className="mx-auto mt-7 grid max-w-2xl grid-cols-1 gap-3 text-left sm:grid-cols-3">
              {STEPS.map(([n, t, d]) => (
                <li key={n} className="rounded-xl border border-gray-200 bg-white p-4">
                  <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#0f4c81] text-sm font-bold text-white">{n}</span>
                  <p className="mt-2 font-semibold text-[#0f4c81]">{t}</p>
                  <p className="text-sm text-slate-500">{d}</p>
                </li>
              ))}
            </ol>
          </header>

          <AiVisibilityForm />

          <section className="mx-auto mt-14 max-w-3xl space-y-4 text-slate-700">
            <h2 className="text-2xl font-bold text-[#0f4c81]">呢個檢查點做？</h2>
            <p>
              系統會問 5 條問題：3 條係客人搵服務時會問嘅（例如「香港有邊幾間做某服務比較好」），2 條直接問你公司名。
              AI 會先上網搜尋再作答，我們再檢查答案有冇提到你嘅公司名或網站，以及引用咗邊啲網站做來源。
            </p>
            <p>
              <strong>請注意：</strong>結果係「AI 搜尋模擬」，唔等於 ChatGPT、Gemini 或 Google AI 摘要喺每個人面前嘅真實答案。
              AI 答案會因時間、地區同問法而變，適合用嚟睇大方向。如果想要完整檢查（包括 Google AI 摘要及更多問題），可以了解我們嘅
              <a href="/services/seo/" className="font-semibold text-[#0f4c81] hover:underline"> SEO 及 GEO 服務</a>，或者睇
              <a href="/blog/aeo-answer-engine-optimization-hong-kong/" className="font-semibold text-[#0f4c81] hover:underline"> AEO 答案引擎優化指南</a>。
            </p>
          </section>
        </div>
      </div>
      <Footer />
    </div>
  );
}
