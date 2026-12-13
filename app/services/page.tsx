import type { Metadata } from "next";
import ServicesContent from "./ServicesContent";
import FAQJsonLd from "@/components/FAQJsonLd";
import { SERVICES_OVERVIEW_FAQS } from "@/lib/service-faqs";

const SHARE_IMAGE = {
  url: "https://adwire.com.hk/social/20261213/services.jpg",
  width: 1200,
  height: 630,
  type: "image/jpeg",
  alt: "ADWire Services 服務範疇｜AI、軟件開發、搜尋優化及營銷",
};

export const metadata: Metadata = {
  title: "服務範疇｜AI 自動化・系統開發・SEO",
  description: "四大服務線：AI & Automation、Software Development、SEO & GEO、Digital Marketing。每項列出適用對象、實際交付內容及對應服務頁，方便按需求快速判斷。",
  alternates: {
    canonical: "/services/",
  },
  openGraph: {
    title: "服務範疇｜AI 自動化・系統開發・SEO",
    description: "四大服務線：AI & Automation、Software Development、SEO & GEO、Digital Marketing。每項列出適用對象、實際交付內容及對應服務頁，方便按需求快速判斷。",
    url: "https://adwire.com.hk/services/",
    siteName: "ADWire Agency",
    locale: "zh_HK",
    type: "website",
    images: [SHARE_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: "服務範疇｜AI 自動化・系統開發・SEO",
    description: "四大服務線：AI & Automation、Software Development、SEO & GEO、Digital Marketing。每項列出適用對象、實際交付內容及對應服務頁，方便按需求快速判斷。",
    images: [SHARE_IMAGE.url],
  },
};

export default function ServicesPage() {
  return (
    <>
      <FAQJsonLd faqs={SERVICES_OVERVIEW_FAQS} />
      <ServicesContent />
    </>
  );
}
