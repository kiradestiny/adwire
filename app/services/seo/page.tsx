import type { Metadata } from "next";
import SeoServiceContent from "./SeoServiceContent";
import { getServiceExtras } from "@/lib/service-extras";
import ServicePageJsonLd, { type ServiceOffer } from "@/components/service-page/ServicePageJsonLd";
import { SEO_FAQS } from "@/lib/service-faqs";
import { SEO_PAGE } from "@/lib/service-pages/seo";

const PATH = "/services/seo/";
const TITLE = "香港 SEO 公司｜SEO 服務及收費 HK$6,000／月起";
const DESCRIPTION =
  "香港 SEO 公司 ADWire：先修正技術問題，再做關鍵字及內容，Google 排名與 AI 搜尋一併規劃。SEO 收費 HK$6,000／月起，關鍵字數、文章篇數及優化頁數寫明，每月報告列明工作及數據，最短 3 個月。";
const IMAGE = "https://assets.adwire.com.hk/services/seo-google-and-ai-search.jpg";

const OFFERS: ServiceOffer[] = [
  { name: "Starter", description: "15 個重點關鍵字、每月 2 篇內容、每月 2 頁優化、每月成效報告。", price: "6000", unitText: "月" },
  { name: "Growth", description: "30 個重點關鍵字、每月 4 篇內容、每月 4 頁優化、GEO 可見度追蹤及月度策略檢視。", price: "9800", unitText: "月" },
  { name: "Premium", description: "50 個重點關鍵字、每月 6 篇內容、每月 6 頁優化、較深入技術支援及更全面 SEO + GEO 部署。", price: "16800", unitText: "月" },
];

const SHARE_IMAGE = {
  url: "https://adwire.com.hk/social/20261213/seo.jpg",
  width: 1200,
  height: 630,
  type: "image/jpeg",
  alt: "ADWire SEO 搜尋引擎優化｜由關鍵字研究到網站技術優化",
};

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ["GEO 公司", "GEO 收費", "SEO 收費", "SEO 月費", "SEO 公司", "香港 SEO 公司", "SEO 香港", "GEO 優化", "AI 搜尋優化", "Local SEO 香港", "Technical SEO", "SEO Agency 香港", "搜尋引擎優化", "ChatGPT SEO"],
  alternates: { canonical: PATH },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: `https://adwire.com.hk${PATH}`,
    siteName: "ADWire Agency",
    images: [SHARE_IMAGE],
    type: "website",
    locale: "zh_HK",
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: [SHARE_IMAGE.url],
  },
};

export default function SeoServicePage() {
  return (
    <>
      <ServicePageJsonLd
        path={PATH}
        name="香港 SEO 服務"
        description={DESCRIPTION}
        serviceType="Search Engine Optimization"
        image={IMAGE}
        crumb={SEO_PAGE.crumb}
        faqs={SEO_FAQS}
        offers={OFFERS}
      />
      <SeoServiceContent extras={getServiceExtras("seo", SEO_PAGE.heroImage.src)} />
    </>
  );
}
