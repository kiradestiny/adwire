import type { Metadata } from "next";
import EducationServiceContent from "./EducationServiceContent";
import { getServiceExtras } from "@/lib/service-extras";
import ServicePageJsonLd from "@/components/service-page/ServicePageJsonLd";
import { EDUCATION_FAQS } from "@/lib/service-faqs";
import { EDUCATION_PAGE } from "@/lib/service-pages/education";

const SHARE_IMAGE = {
  url: "https://adwire.com.hk/social/20261213/education.jpg",
  width: 1200,
  height: 630,
  type: "image/jpeg",
  alt: "ADWire Education 學校系統開發｜校務數碼化及資助申請支援",
};

export const metadata: Metadata = {
  title: "香港學校系統開發及資助申請支援",
  description:
    "ADWire 為香港中小學提供一站式數碼夥伴服務：學校網站、校務系統、家校通訊 App、電子學習及 AI 教學工具整合、資助計劃（QEF、「智」啟學教等）申請支援，以及與 eClass 等現有平台共存。由資助申請、系統開發到上線後的保養跟進，同一隊人跟到底。",
  keywords: [
    "香港學校網站設計",
    "校務系統",
    "考勤系統",
    "點名系統",
    "家校通訊 App",
    "電子學習",
    "AI 教學工具整合",
    "優質教育基金",
    "QEF 申請",
    "智啟學教",
    "學校資助申請",
    "學校系統開發",
    "學校採購報價",
    "eClass 整合",
    "學校數碼轉型",
  ],
  alternates: {
    canonical: "/services/education/",
  },
  openGraph: {
    url: "https://adwire.com.hk/services/education/",
    siteName: "ADWire Agency",
    title: "學校系統開發及資助申請支援｜香港中小學一站式數碼夥伴",
    description:
      "由資助申請、系統開發到上線後的保養跟進，一隊人跟到底。學校網站、校務系統、家校通訊 App、AI 教學工具整合及採購報價支援。",
    images: [SHARE_IMAGE],
    type: "website",
    locale: "zh_HK",
  },
  twitter: {
    card: "summary_large_image",
    title: "學校系統開發及資助申請支援｜香港中小學數碼夥伴",
    description:
      "學校網站、校務系統、家校通訊 App、AI 教學工具整合及資助計劃申請支援，一隊人跟到底。",
    images: [SHARE_IMAGE.url],
  },
};

export default function EducationServicePage() {
  return (
    <>
      <ServicePageJsonLd
        path="/services/education/"
        name="學校系統開發及資助申請支援"
        description="ADWire 為香港中小學提供一站式數碼夥伴服務：學校網站、校務系統、家校通訊 App、電子學習及 AI 教學工具整合、資助計劃（QEF、「智」啟學教等）申請支援，以及與 eClass 等現有平台共存。由資助申請、系統開發到上線後的保養跟進，同一隊人跟到底。"
        serviceType="School System Development and Funding Application Support"
        image={`https://adwire.com.hk${EDUCATION_PAGE.heroImage.src}`}
        crumb={EDUCATION_PAGE.crumb}
        faqs={EDUCATION_FAQS}
        areaServed={["Hong Kong"]}
      />
      <EducationServiceContent extras={getServiceExtras("education", EDUCATION_PAGE.heroImage.src)} />
    </>
  );
}
