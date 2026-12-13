import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ThreadsBudgetCalculator from "./ThreadsBudgetCalculator";

/**
 * Threads 推廣預算計算器 /threads-budget-calculator/（2026-12-13 新增）
 * 純前端，唔使登記；結果一撳 WhatsApp 帶埋選項。邏輯見 lib/threads-budget.ts。
 */
const PATH = "/threads-budget-calculator/";
const TITLE = "Threads 推廣預算計算器｜幾多帖、幾多錢先夠";
const DESCRIPTION =
  "第一次做 Threads 推廣？揀目標、行業、平台同時間，即時睇建議 topic 數、留言數、真人帳號數同 campaign 時間表。ADWire 真人 Seeding HK$15,000 起，一撳 WhatsApp 帶埋選項攞報價。";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PATH },
  openGraph: { title: TITLE, description: DESCRIPTION, url: `https://adwire.com.hk${PATH}`, siteName: "ADWire Agency", type: "website", locale: "zh_HK" },
};

export default function ThreadsBudgetCalculatorPage() {
  return (
    <div className="min-h-screen bg-[#f6f9fc]">
      <Navbar />
      <main className="pt-28 md:pt-32 pb-20">
        <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mb-10 text-center">
          <span className="inline-block py-1.5 px-4 rounded-full bg-[#0f4c81]/10 text-[#0f4c81] text-xs md:text-sm font-bold tracking-[0.14em] mb-4">
            免費工具・唔使登記
          </span>
          <h1 className="text-3xl md:text-5xl font-bold text-[#0f4c81] leading-tight mb-4">Threads 推廣預算計算器</h1>
          <p className="text-gray-600 md:text-lg max-w-3xl mx-auto leading-relaxed">
            做 Threads 推廣，數量太少做唔起討論。揀你的目標同時間，即時睇要開幾多 topic、幾多個真人帳號、大概點樣排期。
          </p>
        </section>
        <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <ThreadsBudgetCalculator />
        </section>
        <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mt-16 text-sm text-gray-600 leading-relaxed space-y-3">
          <h2 className="text-2xl font-bold text-[#0f4c81]">點解唔可以只出幾篇帖？</h2>
          <p>
            Threads 排序會預測一個帖會唔會有人讚好、回覆，亦會睇帖文下面的回覆情況（Meta Transparency Center 公開說明）。得一兩篇帖、冇人回應，好難被推俾更多人。所以 Seeding 要按排期由唔同身份的真人帳號開 topic、留言同分享，討論先會持續。
          </p>
          <p>
            想了解完整做法，可以睇 <Link href="/services/threads-seeding/" className="text-[#0f4c81] underline font-semibold">Threads 打手及真人 Seeding 服務</Link>、
            <Link href="/blog/threads-dashou-pricing-guide/" className="text-[#0f4c81] underline font-semibold">Threads 打手收費指南</Link>，或者先做
            <Link href="/threads-checklist/" className="text-[#0f4c81] underline font-semibold">開始前 20 項檢查</Link>。
          </p>
        </section>
      </main>
      <Footer />
    </div>
  );
}
