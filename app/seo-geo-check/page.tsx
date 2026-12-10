import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SeoGeoChecker from "./SeoGeoChecker";

const TITLE = "免費網站 SEO 及 GEO（AI 搜尋）即時體檢";
const DESCRIPTION =
  "輸入網址 30 秒實時掃描：由 AI 即場分析你的網站速度、技術架構（偵測 WordPress／Wix 升級空間）、結構化資料 Schema 及 AI 搜尋爬蟲開放度，免費輸出專屬 PDF 診斷報告。";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/seo-geo-check/" },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "https://adwire.com.hk/seo-geo-check/",
    siteName: "ADWire Agency",
    type: "website",
    locale: "zh_HK",
  },
};

export default function SeoGeoCheckPage() {
  return (
    <div className="min-h-screen bg-[#f6f9fc] print:bg-white print:min-h-0">
      <div className="print:hidden">
        <Navbar />
      </div>
      <main className="pt-28 md:pt-32 pb-20 print:pt-0 print:pb-0">
        <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 mb-8 text-center print:hidden">
          <span className="inline-block py-1.5 px-4 rounded-full bg-[#0f4c81]/10 text-[#0f4c81] text-xs md:text-sm font-bold tracking-[0.14em] uppercase mb-4">
            最新免費 AI 實時網站掃描工具
          </span>
          <h1 className="text-3xl md:text-5xl font-bold text-[#0f4c81] leading-tight mb-4">
            免費網站 SEO 及 GEO（AI 搜尋）即時體檢
          </h1>
          <p className="text-gray-600 md:text-lg max-w-3xl mx-auto leading-relaxed">
            輸入公司網址及聯絡方式，系統即時抓取網站回應速度、技術架構（如 WordPress 外掛負擔）、GA4／GTM／Meta Pixel 追蹤碼、結構化資料 Schema 及 AI 搜尋爬蟲權限，由 AI 按實測事實生成圖表化 SEO 與 GEO 專屬報告。
          </p>
        </section>

        <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 print:max-w-none print:px-0">
          <SeoGeoChecker />
        </section>
      </main>
      <div className="print:hidden">
        <Footer />
      </div>
    </div>
  );
}
