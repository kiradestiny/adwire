import type { Metadata } from "next";
import GeoContent from "./GeoContent";
import { getServiceExtras } from "@/lib/service-extras";
import ServicePageJsonLd from "@/components/service-page/ServicePageJsonLd";
import { GEO_FAQS } from "@/lib/service-faqs";
import { GEO_PAGE } from "@/lib/service-pages/geo";

const PATH = "/services/geo/";
const TITLE = "香港 GEO 公司｜GEO 優化服務及收費 HK$6,000／月起";
const DESCRIPTION =
  "ADWire 係香港 GEO 公司，提供 GEO（生成式引擎優化）及 AI 搜尋優化服務：部署 Schema、可引用內容及品牌實體訊號，爭取 ChatGPT、Perplexity 及 Google AI 摘要引用。收費 HK$6,000／月起，最短 3 個月。";
const IMAGE = GEO_PAGE.heroImage.src;

const SHARE_IMAGE = {
  url: "https://adwire.com.hk/social/20261213/geo.jpg",
  width: 1200,
  height: 630,
  type: "image/jpeg",
  alt: "ADWire GEO 生成式搜尋優化｜提升品牌喺 AI 搜尋嘅能見度",
};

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
    images: [SHARE_IMAGE],
    type: "website",
    locale: "zh_HK",
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [SHARE_IMAGE.url] },
};

export default function GeoPage() {
  return (
    <>
      <ServicePageJsonLd
        path={PATH}
        name="香港 GEO 優化服務（生成式引擎優化）"
        description={DESCRIPTION}
        serviceType="Generative Engine Optimization (GEO)"
        image={IMAGE}
        crumb={GEO_PAGE.crumb}
        faqs={GEO_FAQS}
        areaServed={["Hong Kong"]}
      />
      <GeoContent extras={getServiceExtras("geo", GEO_PAGE.heroImage.src)} />
    </>
  );
}
