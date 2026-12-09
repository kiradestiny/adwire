import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SeoGeoChecker from "./SeoGeoChecker";

const TITLE = "免費網站 SEO 及 GEO（AI 搜尋）快速自檢工具";
const DESCRIPTION =
  "3 分鐘免費自檢你的香港企業網站：從技術 SEO、GEO AI 可引用性、品牌實體信任到轉換漏斗（CRO）即時評分（0–100 分），自動生成 2027 優先改善清單。";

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
    <div className="min-h-screen bg-[#f6f9fc]">
      <Navbar />
      <main className="pt-28 md:pt-32 pb-20">
        <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 mb-10 text-center">
          <span className="inline-block py-1.5 px-4 rounded-full bg-[#0f4c81]/10 text-[#0f4c81] text-xs md:text-sm font-bold tracking-[0.14em] uppercase mb-4">
            Free Self-Check Tool v1 · 2027 Ready
          </span>
          <h1 className="text-3xl md:text-5xl font-bold text-[#0f4c81] leading-tight mb-4">
            免費網站 SEO 及 GEO（AI 搜尋）快速自檢工具
          </h1>
          <p className="text-gray-600 md:text-lg max-w-3xl mx-auto leading-relaxed">
            毋須登入、毋須等待。按你網站現況回答 12 條實務問題，即時獲得 0–100 分診斷評分、四大維度強弱拆解，以及專屬你的 2027 優先優化清單。
          </p>
        </section>

        <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <SeoGeoChecker />
        </section>
      </main>
      <Footer />
    </div>
  );
}
