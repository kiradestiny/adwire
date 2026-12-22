import type { Metadata } from "next";
import CrmErpContent from "./CrmErpContent";
import { getServiceExtras } from "@/lib/service-extras";
import ServicePageJsonLd from "@/components/service-page/ServicePageJsonLd";
import { CRM_ERP_FAQS } from "@/lib/service-faqs";
import { CRM_ERP_PAGE } from "@/lib/service-pages/crm-erp";

/**
 * CRM／ERP 系統導入 /services/crm-erp/（2026-12-07 新增）
 * Title 對準 erp system（~1,900／月）、crm system（~880）、erp系統（~590）、crm系統（~260）。
 */
const PATH = "/services/crm-erp/";
const TITLE = "香港 CRM 系統及 ERP 系統公司｜Dynamics 365、Odoo 導入";
const DESCRIPTION =
  "香港 CRM 及 ERP 系統公司 ADWire：Dynamics 365、Odoo、HubSpot、Zoho 設定，客戶管理系統訂造，會計／網店／WhatsApp 整合，舊 Excel 資料遷移及培訓。先梳理流程再選型，系統項目 HK$50,000 起。";
const IMAGE = CRM_ERP_PAGE.heroImage.src;

const SHARE_IMAGE = {
  url: "https://adwire.com.hk/social/20261213/crm-erp.jpg",
  width: 1200,
  height: 630,
  type: "image/jpeg",
  alt: "ADWire CRM / ERP 客戶與營運管理｜整合客戶資料、訂單同庫存",
};

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    "CRM系統", "CRM system", "ERP系統", "ERP system", "ERP system Hong Kong", "CRM 香港",
    "ERP 香港", "CRM 導入", "ERP 實施", "Odoo 香港", "HubSpot 香港", "Zoho CRM", "Dynamics 365", "Dynamics 365 香港", "客戶管理系統",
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

export default function CrmErpPage() {
  return (
    <>
      <ServicePageJsonLd
        path={PATH}
        name="香港 CRM 及 ERP 系統導入"
        description={DESCRIPTION}
        serviceType="CRM and ERP Implementation"
        image={IMAGE}
        crumb={CRM_ERP_PAGE.crumb}
        faqs={CRM_ERP_FAQS}
        areaServed={["Hong Kong"]}
      />
      <CrmErpContent extras={getServiceExtras("crm-erp", CRM_ERP_PAGE.heroImage.src)} />
    </>
  );
}
