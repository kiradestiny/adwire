import type { Metadata } from "next";
import AiAgencyContent from "./AiAgencyContent";
import { getServiceExtras } from "@/lib/service-extras";
import ServicePageJsonLd from "@/components/service-page/ServicePageJsonLd";
import { AI_AGENCY_FAQS } from "@/lib/service-faqs";
import { AI_AGENCY_PAGE } from "@/lib/service-pages/ai-agency";

const PATH = "/services/ai-agency/";
const TITLE = "AI Agency 香港｜AI 開發及數碼營銷同一隊";
const DESCRIPTION =
  "不肯定應該做 AI、自動化、SEO 還是廣告？ADWire 由業務問題出發，同一隊人負責 AI 開發及數碼營銷，說明與傳統廣告公司、技術供應商的分別。AI 系統項目 HK$50,000 起，按需求報價。";
const IMAGE = "https://assets.adwire.com.hk/services/ai-agency-choose-path.jpg";

const SHARE_IMAGE = {
  url: "https://adwire.com.hk/social/20261213/ai-agency.jpg",
  width: 1200,
  height: 630,
  type: "image/jpeg",
  alt: "ADWire AI Agency AI 開發與營銷｜同一個團隊，由策劃做到執行",
};

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ["AI Agency", "AI Agency 香港", "AI 公司 香港", "AI 營銷公司", "AI 廣告公司", "AI marketing agency HK", "點揀 AI 公司", "AI Agency 收費"],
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

export default function AiAgencyPage() {
  return (
    <>
      <ServicePageJsonLd
        path={PATH}
        name="AI Agency 服務：AI 開發及數碼營銷"
        description={DESCRIPTION}
        serviceType="AI Consulting and Digital Marketing"
        image={IMAGE}
        crumb={AI_AGENCY_PAGE.crumb}
        faqs={AI_AGENCY_FAQS}
      />
      <AiAgencyContent extras={getServiceExtras("ai-agency", AI_AGENCY_PAGE.heroImage.src)} />
    </>
  );
}
