import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ThreadsChecklist from "./ThreadsChecklist";

/** 第一次做 Threads 推廣 checklist /threads-checklist/（2026-12-13 新增，免費、唔使登記） */
const PATH = "/threads-checklist/";
const TITLE = "Threads 推廣 Checklist｜開始前 20 項檢查";
const DESCRIPTION =
  "第一次做 Threads 推廣？用 20 項檢查清單睇吓目標、賣點、帳號、合規同量度準備好未。可以剔選、列印或存 PDF，免費、唔使登記。";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PATH },
  openGraph: { title: TITLE, description: DESCRIPTION, url: `https://adwire.com.hk${PATH}`, siteName: "ADWire Agency", type: "website", locale: "zh_HK" },
};

export default function ThreadsChecklistPage() {
  return (
    <div className="min-h-screen bg-[#f6f9fc] print:bg-white">
      <div className="print:hidden"><Navbar /></div>
      <main className="pt-28 md:pt-32 pb-20 print:pt-0">
        <section className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 mb-8 text-center">
          <span className="inline-block py-1.5 px-4 rounded-full bg-[#0f4c81]/10 text-[#0f4c81] text-xs md:text-sm font-bold tracking-[0.14em] mb-4 print:hidden">
            免費清單・可列印
          </span>
          <h1 className="text-3xl md:text-5xl font-bold text-[#0f4c81] leading-tight mb-4">第一次做 Threads 推廣：開始前 20 項檢查</h1>
          <p className="text-gray-600 md:text-lg leading-relaxed">
            逐項剔一剔，2 分鐘知道你準備好未。勾選結果只會留喺你部機。
          </p>
        </section>
        <section className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <ThreadsChecklist />
        </section>
        <section className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 text-sm text-gray-600 leading-relaxed print:hidden">
          <p>
            延伸閱讀：<Link href="/blog/threads-new-brand-30-day-plan/" className="text-[#0f4c81] underline font-semibold">新品牌 Threads 30 日計劃</Link>、
            <Link href="/blog/threads-dashou-account-ban-risk/" className="text-[#0f4c81] underline font-semibold">用 Threads 打手會唔會被封</Link>、
            <Link href="/services/threads-seeding/" className="text-[#0f4c81] underline font-semibold">Threads 打手及真人 Seeding 服務</Link>。
          </p>
        </section>
      </main>
      <div className="print:hidden"><Footer /></div>
    </div>
  );
}
