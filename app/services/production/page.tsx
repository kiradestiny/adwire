import type { Metadata } from "next";
import ProductionServiceContent from "./ProductionServiceContent";
import { getServiceExtras } from "@/lib/service-extras";
import ServicePageJsonLd from "@/components/service-page/ServicePageJsonLd";
import { PRODUCTION_FAQS } from "@/lib/service-faqs";
import { PRODUCTION_PAGE } from "@/lib/service-pages/production";

const SHARE_IMAGE = {
  url: "https://adwire.com.hk/social/20261213/production.jpg",
  width: 1200,
  height: 630,
  type: "image/jpeg",
  alt: "ADWire Production 商業攝影與影片製作｜企業宣傳片・產品拍攝・人物訪問",
};

export const metadata: Metadata = {
  title: "影片製作公司｜企業影片製作報價、流程與交付",
  description: "企業影片製作公司：宣傳片、產品片、活動錄影、訪問及 Podcast 製作。列明報價區間、拍攝日數、交付版本、修改輪數及使用權範圍。",
  alternates: {
    canonical: "/services/production/",
  },
  openGraph: {
    url: "https://adwire.com.hk/services/production/",
    siteName: "ADWire Agency",
    locale: "zh_HK",
    type: "website",
    title: "商業攝影與影片製作",
    description: "企業宣傳片、活動錄影、商業攝影及後期製作，交付內容及使用權清晰列明。",
    images: [SHARE_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: "商業攝影與影片製作",
    description: "企業宣傳片、活動錄影、商業攝影及後期製作，交付內容及使用權清晰列明。",
    images: [SHARE_IMAGE.url],
  },
};

export default function ProductionServicePage() {
  return (
    <>
      <ServicePageJsonLd
        path="/services/production/"
        name="商業攝影與影片製作"
        description="企業影片製作公司：宣傳片、產品片、活動錄影、訪問及 Podcast 製作。列明報價區間、拍攝日數、交付版本、修改輪數及使用權範圍。"
        serviceType="Corporate Video Production and Commercial Photography"
        image={`https://adwire.com.hk${PRODUCTION_PAGE.heroImage.src}`}
        crumb={PRODUCTION_PAGE.crumb}
        faqs={PRODUCTION_FAQS}
        areaServed={["Hong Kong"]}
      />
      <ProductionServiceContent extras={getServiceExtras("production")} />
    </>
  );
}
