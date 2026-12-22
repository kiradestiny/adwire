import type { Metadata } from "next";
import EcommerceContent from "./EcommerceContent";
import { getServiceExtras } from "@/lib/service-extras";
import ServicePageJsonLd from "@/components/service-page/ServicePageJsonLd";
import { ECOMMERCE_FAQS } from "@/lib/service-faqs";
import { ECOMMERCE_PAGE } from "@/lib/service-pages/ecommerce";

const PATH = "/services/ecommerce/";
const TITLE = "香港網店設計及電商開發｜HK$30,000 起";
const DESCRIPTION =
  "香港網店設計及電商網站開發：Shopify 品牌網店或客製化電商，支援 FPS／PayMe／信用卡收款、順豐物流、手機極速結帳、商品頁 SEO 及 GA4 轉換追蹤。電商網站 HK$30,000 起。";
const IMAGE = ECOMMERCE_PAGE.heroImage.src;

const SHARE_IMAGE = {
  url: "https://adwire.com.hk/social/20261213/ecommerce.jpg",
  width: 1200,
  height: 630,
  type: "image/jpeg",
  alt: "ADWire E-commerce 網店開發｜整合落單、收款同出貨流程",
};

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    "網店設計", "開網店", "香港網店設計", "電商網站開發", "Shopify 網店設計",
    "Shopify 香港", "網上商店設計", "電商網站報價", "網店開發", "SHOPLINE 搬站",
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

export default function EcommercePage() {
  return (
    <>
      <ServicePageJsonLd
        path={PATH}
        name="香港網店設計及電商網站開發"
        description={DESCRIPTION}
        serviceType="E-commerce Website Design and Development"
        image={IMAGE}
        crumb={ECOMMERCE_PAGE.crumb}
        faqs={ECOMMERCE_FAQS}
        areaServed={["Hong Kong"]}
      />
      <EcommerceContent extras={getServiceExtras("ecommerce", ECOMMERCE_PAGE.heroImage.src)} />
    </>
  );
}
