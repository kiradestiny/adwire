import type { Metadata } from "next";
import SystemServiceContent from "./SystemServiceContent";
import { getServiceExtras } from "@/lib/service-extras";
import ServicePageJsonLd from "@/components/service-page/ServicePageJsonLd";
import { SYSTEM_FAQS } from "@/lib/service-faqs";
import { SYSTEM_PAGE } from "@/lib/service-pages/system";

const PATH = "/services/system/";
const TITLE = "香港系統開發公司及 App 開發｜HK$50,000 起";
const DESCRIPTION =
  "香港系統開發公司 ADWire：為企業訂造內部管理系統、Web App 及手機 App，包括會員、預約、POS 對接、物業管理、進銷存及 HR 系統。先整理流程及 Prototype，再開發、測試及上線，原始碼歸你所有。HK$50,000 起。";
const IMAGE = "https://assets.adwire.com.hk/services/system-messy-to-system.jpg";

const SHARE_IMAGE = {
  url: "https://adwire.com.hk/social/20261213/system.jpg",
  width: 1200,
  height: 630,
  type: "image/jpeg",
  alt: "ADWire Software 系統及 App 開發｜將日常工序整合到同一套系統",
};

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ["CRM 系統開發", "香港系統開發", "App 開發公司", "企業系統開發", "ERP 系統", "會員系統", "預約系統", "Web App 開發", "MVP 開發", "系統定制開發", "客戶管理系統", "客戶管理系統 香港", "香港CRM系統", "POS系統", "物業管理系統", "進銷存系統", "庫存管理系統", "HR系統", "採購系統", "點名系統", "診所管理系統", "會計系統"],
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

export default function SystemServicePage() {
  return (
    <>
      <ServicePageJsonLd
        path={PATH}
        name="香港系統開發及 App 開發"
        description={DESCRIPTION}
        serviceType="Custom Software Development"
        image={IMAGE}
        crumb={SYSTEM_PAGE.crumb}
        faqs={SYSTEM_FAQS}
      />
      <SystemServiceContent extras={getServiceExtras("system", SYSTEM_PAGE.heroImage.src)} />
    </>
  );
}
