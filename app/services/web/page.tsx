import type { Metadata } from "next";
import WebServiceContent from "./WebServiceContent";
import { getServiceExtras } from "@/lib/service-extras";
import ServicePageJsonLd, { type ServiceOffer } from "@/components/service-page/ServicePageJsonLd";
import { WEB_FAQS } from "@/lib/service-faqs";
import { WEB_PAGE } from "@/lib/service-pages/web";

const PATH = "/services/web/";
const TITLE = "香港網頁設計公司｜網站設計及網頁製作 HK$8,000 起";
const DESCRIPTION =
  "香港網頁設計公司 ADWire：網站設計、網頁製作、Landing Page 及電商網站，由內容結構、速度到 SEO 一併規劃。形象網站 HK$8,000 起，價錢及交付內容寫明，網域、主機及原始碼歸你所有。";
const IMAGE = "https://assets.adwire.com.hk/services/web-visitors-to-enquiries.jpg";

const OFFERS: ServiceOffer[] = [
  { name: "形象／內容網站", description: "5–8 頁響應式網站，基本 SEO 結構、聯絡表單及 WhatsApp 入口。起步價。", price: "8000" },
  { name: "功能型網站", description: "會員、預約或多步驟表單、多語系及系統對接。約 HK$10,000 起。", price: "10000" },
  { name: "電商網站", description: "購物車、結帳、訂單及庫存管理、本地收款。HK$30,000 以上。", price: "30000" },
];

const SHARE_IMAGE = {
  url: "https://adwire.com.hk/social/20261213/web.jpg",
  width: 1200,
  height: 630,
  type: "image/jpeg",
  alt: "ADWire Web Design 網頁設計｜由網站規劃到查詢表格",
};

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ["網頁設計", "網頁設計公司", "香港網頁設計", "網站設計", "企業網站", "Landing Page", "電商網站", "網站開發", "響應式網站", "轉換率優化"],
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

export default function WebServicePage() {
  return (
    <>
      <ServicePageJsonLd
        path={PATH}
        name="香港網頁設計及網站製作"
        description={DESCRIPTION}
        serviceType="Web Design and Development"
        image={IMAGE}
        crumb={WEB_PAGE.crumb}
        faqs={WEB_FAQS}
        offers={OFFERS}
      />
      <WebServiceContent extras={getServiceExtras("web", WEB_PAGE.heroImage.src)} />
    </>
  );
}
