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
  title: "香港影片製作公司｜企業影片製作、宣傳片及商業攝影",
  description:
    "香港影片製作公司 ADWire：企業影片製作、企業宣傳片、廣告影片、活動錄影，以及產品、店舖及團隊商業攝影。由腳本、拍攝到剪接調色，逐項列明影片版本、相片數量及使用權。",
  alternates: {
    canonical: "/services/production/",
  },
  openGraph: {
    url: "https://adwire.com.hk/services/production/",
    siteName: "ADWire Agency",
    locale: "zh_HK",
    type: "website",
    title: "香港影片製作公司｜企業影片製作、宣傳片及商業攝影",
    description:
    "香港影片製作公司 ADWire：企業影片製作、企業宣傳片、廣告影片、活動錄影，以及產品、店舖及團隊商業攝影。由腳本、拍攝到剪接調色，逐項列明影片版本、相片數量及使用權。",
    images: [SHARE_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: "香港影片製作公司｜企業影片製作、宣傳片及商業攝影",
    description:
    "香港影片製作公司 ADWire：企業影片製作、企業宣傳片、廣告影片、活動錄影，以及產品、店舖及團隊商業攝影。由腳本、拍攝到剪接調色，逐項列明影片版本、相片數量及使用權。",
    images: [SHARE_IMAGE.url],
  },
};

export default function ProductionServicePage() {
  return (
    <>
      <ServicePageJsonLd
        path="/services/production/"
        name="香港影片製作及商業攝影"
        description="香港商業攝影及影片製作：產品攝影（白底圖、情境圖）、店舖及室內攝影、活動拍照及錄影、企業宣傳片、修圖調色。逐項列明相片數量、影片版本及使用權。"
        serviceType="Corporate Video Production and Commercial Photography"
        image={`https://adwire.com.hk${PRODUCTION_PAGE.heroImage.src}`}
        crumb={PRODUCTION_PAGE.crumb}
        faqs={PRODUCTION_FAQS}
        areaServed={["Hong Kong"]}
      />
      <ProductionServiceContent extras={getServiceExtras("production", PRODUCTION_PAGE.heroImage.src)} />
    </>
  );
}
