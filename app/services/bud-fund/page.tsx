import type { Metadata } from "next";
import BudFundContent from "./BudFundContent";
import { getServiceExtras } from "@/lib/service-extras";
import ServicePageJsonLd from "@/components/service-page/ServicePageJsonLd";
import { BUD_FUND_FAQS } from "@/lib/service-faqs";
import { BUD_FUND_PAGE } from "@/lib/service-pages/bud-fund";

/**
 * BUD 專項基金服務供應商 /services/bud-fund/（2026-12-07 新增）
 * Title 對準「bud fund」「BUD專項基金」「easy bud」搜尋（合共約 2,000+／月）。
 */
const PATH = "/services/bud-fund/";
const TITLE = "BUD 專項基金供應商（BUD Fund／申請易）｜網站、營銷及系統";
const DESCRIPTION =
  "打算用 BUD 專項基金（BUD Fund）或申請易（Easy BUD）拓展內地及海外市場？ADWire 做營銷及技術供應商：網站、SEO、廣告、小紅書、系統及 AI，逐項列明範圍及報價。申請由你提交，由政府審批。";
const IMAGE = BUD_FUND_PAGE.heroImage.src;

const SHARE_IMAGE = {
  url: "https://adwire.com.hk/social/20261213/bud-fund.jpg",
  width: 1200,
  height: 630,
  type: "image/jpeg",
  alt: "ADWire BUD 專項基金項目｜數碼營銷及 AI 系統服務供應商",
};

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    "BUD專項基金", "BUD Fund", "Easy BUD", "申請易", "BUD 供應商", "BUD 營銷", "BUD 網站",
    "BUD 系統開發", "BUD AI", "中小企業市場推廣基金", "EMF", "政府資助 數碼營銷",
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

export default function BudFundPage() {
  return (
    <>
      <ServicePageJsonLd
        path={PATH}
        name="BUD 專項基金營銷及技術服務供應商"
        description={DESCRIPTION}
        serviceType="Marketing and Technology Services for BUD Fund Projects"
        image={IMAGE}
        crumb={BUD_FUND_PAGE.crumb}
        faqs={BUD_FUND_FAQS}
        areaServed={["Hong Kong", "China", "ASEAN"]}
      />
      <BudFundContent extras={getServiceExtras("bud-fund", BUD_FUND_PAGE.heroImage.src)} />
    </>
  );
}
