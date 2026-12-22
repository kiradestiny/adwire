import type { Metadata } from "next";
import PropertyManagementSystemContent from "./PropertyManagementSystemContent";
import { getServiceExtras } from "@/lib/service-extras";
import ServicePageJsonLd from "@/components/service-page/ServicePageJsonLd";
import { PROPERTY_MANAGEMENT_SYSTEM_FAQS } from "@/lib/service-faqs";
import { PROPERTY_MANAGEMENT_SYSTEM_PAGE } from "@/lib/service-pages/property-management-system";

/** 物業管理系統開發 /services/property-management-system/（2026-12-08 新增） */
const PATH = "/services/property-management-system/";
const TITLE = "物業管理系統開發｜管理費、維修、住戶 App";
const DESCRIPTION =
  "為香港物業管理公司、法團及商場訂造物業管理系統：住戶及單位資料、管理費收款及催繳、維修報告、通告、訪客及設施預約，可配自家品牌住戶 App。系統項目 HK$50,000 起。";
const IMAGE = `https://adwire.com.hk${PROPERTY_MANAGEMENT_SYSTEM_PAGE.heroImage.src}`;

const SHARE_IMAGE = {
  url: "https://adwire.com.hk/social/20261213/property-management-system.jpg",
  width: 1200,
  height: 630,
  type: "image/jpeg",
  alt: "ADWire Property 物業管理系統｜管理費、維修單同住戶 App",
};

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ["物業管理系統", "物業管理系統 香港", "property management system Hong Kong", "大廈管理系統", "屋苑管理系統", "物業管理軟件", "管理費系統", "維修報告系統", "住戶App", "設施預約系統", "物管系統"],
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

export default function PropertyManagementSystemPage() {
  return (
    <>
      <ServicePageJsonLd
        path={PATH}
        name="物業管理系統開發"
        description={DESCRIPTION}
        serviceType="Property Management System Development"
        image={IMAGE}
        crumb={PROPERTY_MANAGEMENT_SYSTEM_PAGE.crumb}
        faqs={PROPERTY_MANAGEMENT_SYSTEM_FAQS}
        areaServed={["Hong Kong"]}
      />
      <PropertyManagementSystemContent extras={getServiceExtras("property-management-system", PROPERTY_MANAGEMENT_SYSTEM_PAGE.heroImage.src)} />
    </>
  );
}
