import type { Metadata } from "next";
import AutomationServiceContent from "./AutomationServiceContent";
import { getServiceExtras } from "@/lib/service-extras";
import ServicePageJsonLd from "@/components/service-page/ServicePageJsonLd";
import { AUTOMATION_FAQS } from "@/lib/service-faqs";
import { AUTOMATION_PAGE } from "@/lib/service-pages/automation";

const SHARE_IMAGE = {
  url: "https://adwire.com.hk/social/20261213/automation.jpg",
  width: 1200,
  height: 630,
  type: "image/jpeg",
  alt: "ADWire Automation 企業流程自動化｜由報價到訂單，減少重複輸入",
};

export const metadata: Metadata = {
  title: "企業流程自動化及 RPA｜連接現有系統",
  description: "將 Email、表格、Excel、報價、訂單及客戶跟進等重複工序自動化，並與 CRM／ERP 或現有系統整合。涵蓋 RPA 機械人流程自動化、規則式流程及 AI 協助流程，包含人工覆核、失敗重試、錯誤通知及監控日誌。",
  alternates: {
    canonical: "/services/automation/",
  },
  openGraph: {
    url: "https://adwire.com.hk/services/automation/",
    siteName: "ADWire Agency",
    locale: "zh_HK",
    type: "website",
    title: "企業流程自動化及 RPA",
    description: "將重複工序自動化並與 CRM／ERP 整合，涵蓋 RPA 機械人流程自動化，包含人工覆核、失敗重試、錯誤通知及監控日誌。",
    images: [SHARE_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: "企業流程自動化及 RPA",
    description: "將重複工序自動化並與 CRM／ERP 整合，涵蓋 RPA 機械人流程自動化，包含人工覆核、失敗重試、錯誤通知及監控日誌。",
    images: [SHARE_IMAGE.url],
  },
};

export default function AutomationServicePage() {
  return (
    <>
      <ServicePageJsonLd
        path="/services/automation/"
        name="企業流程自動化及 RPA"
        description="將 Email、表格、Excel、報價、訂單及客戶跟進等重複工序自動化，並與 CRM／ERP 或現有系統整合。涵蓋 RPA 機械人流程自動化、規則式流程及 AI 協助流程，包含人工覆核、失敗重試、錯誤通知及監控日誌。"
        serviceType="Business Process Automation and RPA"
        image={`https://adwire.com.hk${AUTOMATION_PAGE.heroImage.src}`}
        crumb={AUTOMATION_PAGE.crumb}
        faqs={AUTOMATION_FAQS}
        areaServed={["Hong Kong"]}
      />
      <AutomationServiceContent extras={getServiceExtras("automation", AUTOMATION_PAGE.heroImage.src)} />
    </>
  );
}
