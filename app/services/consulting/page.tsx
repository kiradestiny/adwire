import type { Metadata } from "next";
import ConsultingServiceContent from "./ConsultingServiceContent";
import { getServiceExtras } from "@/lib/service-extras";
import ServicePageJsonLd from "@/components/service-page/ServicePageJsonLd";
import { CONSULTING_FAQS } from "@/lib/service-faqs";
import { CONSULTING_PAGE } from "@/lib/service-pages/consulting";

const SHARE_IMAGE = {
  url: "https://adwire.com.hk/social/20261213/consulting.jpg",
  width: 1200,
  height: 630,
  type: "image/jpeg",
  alt: "ADWire Consulting 企業顧問服務｜規劃 AI 應用同系統導入",
};

export const metadata: Metadata = {
  title: "AI 與系統導入顧問｜企業落實實施夥伴",
  description:
    "ADWire 提供企業 AI 與系統導入顧問服務：AI 導入、系統選型、系統整合、流程自動化、開發及資助計劃顧問。由免費診斷、工序盤點、方案報價到 PoC 與正式交付，協助香港企業把 AI 與系統真正落實，並以一手資料查核可行的資助安排。",
  keywords: [
    "數碼轉型顧問",
    "AI 導入顧問",
    "系統選型顧問",
    "系統整合顧問",
    "流程自動化顧問",
    "開發顧問",
    "資助計劃顧問",
    "BUD 專項基金",
    "企業 AI 落實",
    "ERP 選型",
    "CRM 選型",
    "香港顧問服務",
    "IT 顧問",
    "數碼轉型",
  ],
  alternates: {
    canonical: "/services/consulting/",
  },
  openGraph: {
    title: "AI 與系統導入顧問服務｜企業落實實施夥伴",
    description:
      "由診斷、選型、整合到交付，ADWire 以開發顧問及 AI 顧問身分，協助香港企業把 AI 與系統真正落實。",
    url: "https://adwire.com.hk/services/consulting/",
    siteName: "ADWire Agency",
    images: [SHARE_IMAGE],
    type: "website",
    locale: "zh_HK",
  },
  twitter: {
    card: "summary_large_image",
    title: "AI 與系統導入顧問服務｜企業落實實施夥伴",
    description:
      "由診斷、選型、整合到交付，協助香港企業把 AI 與系統真正落實。",
    images: [SHARE_IMAGE.url],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function ConsultingServicePage() {
  return (
    <>
      <ServicePageJsonLd
        path="/services/consulting/"
        name="AI 與系統導入顧問"
        description="ADWire 提供企業 AI 與系統導入顧問服務：AI 導入、系統選型、系統整合、流程自動化、開發及資助計劃顧問。由免費診斷、工序盤點、方案報價到 PoC 與正式交付，協助香港企業把 AI 與系統真正落實，並以一手資料查核可行的資助安排。"
        serviceType="AI and Systems Implementation Consulting"
        image={`https://adwire.com.hk${CONSULTING_PAGE.heroImage.src}`}
        crumb={CONSULTING_PAGE.crumb}
        faqs={CONSULTING_FAQS}
        areaServed={["Hong Kong"]}
      />
      <ConsultingServiceContent extras={getServiceExtras("consulting", CONSULTING_PAGE.heroImage.src)} />
    </>
  );
}
