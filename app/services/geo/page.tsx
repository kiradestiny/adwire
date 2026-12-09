import type { Metadata } from "next";
import GeoContent from "./GeoContent";
import { getServiceExtras } from "@/lib/service-extras";
import ServicePageJsonLd from "@/components/service-page/ServicePageJsonLd";
import { GEO_FAQS } from "@/lib/service-faqs";
import { GEO_PAGE } from "@/lib/service-pages/geo";

const PATH = "/services/geo/";
const TITLE = "香港 GEO 生成式引擎優化｜ChatGPT・AI 搜尋品牌曝光 HK$6,000 起";
const DESCRIPTION =
  "香港 GEO 生成式引擎優化及 AI 搜尋優化服務：部署結構化資料 Schema、可引用內容與品牌實體訊號，爭取 ChatGPT、Perplexity 及 Google AI Overview 引用推薦。方案 HK$6,000／月起。";
const IMAGE = GEO_PAGE.heroImage.src;

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    "GEO 優化", "生成式引擎優化", "香港 GEO 服務", "AI 搜尋引擎優化",
    "ChatGPT 搜尋優化", "AI Overview 優化", "品牌引用優化", "GEO 收費", "AEO 香港",
  ],
  alternates: { canonical: PATH },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: `https://adwire.com.hk${PATH}`,
    siteName: "ADWire Agency",
    images: [{ url: IMAGE, alt: GEO_PAGE.heroImage.alt }],
    type: "website",
    locale: "zh_HK",
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [IMAGE] },
};

export default function GeoPage() {
  return (
    <>
      <ServicePageJsonLd
        path={PATH}
        name="香港 GEO 生成式引擎優化"
        description={DESCRIPTION}
        serviceType="Generative Engine Optimization (GEO)"
        image={IMAGE}
        crumb={GEO_PAGE.crumb}
        faqs={GEO_FAQS}
        areaServed={["Hong Kong"]}
      />
      <GeoContent extras={getServiceExtras("geo")} />
    </>
  );
}
