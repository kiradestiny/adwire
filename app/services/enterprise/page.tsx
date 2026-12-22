import type { Metadata } from "next";
import EnterpriseContent from "./EnterpriseContent";
import { getServiceExtras } from "@/lib/service-extras";
import ServicePageJsonLd from "@/components/service-page/ServicePageJsonLd";
import { ENTERPRISE_FAQS } from "@/lib/service-faqs";
import { ENTERPRISE_PAGE } from "@/lib/service-pages/enterprise";

// 2026-12-14 新增（大客內容第 3 批）
const PATH = "/services/enterprise/";
const TITLE = "企業及集團系統整合及 AI 導入：Dynamics 365、CRM";
const DESCRIPTION =
  "為已有 ERP、CRM 或 Microsoft 365 的企業及集團做系統整合、自動化、AI 應用及 Copilot 導入。分階段交付、分項報價及 SOW，資料可存放香港或指定地區，原始碼及帳戶歸客戶。";
const IMAGE = ENTERPRISE_PAGE.heroImage.src;
const SHARE_IMAGE = { url: "https://adwire.com.hk/adwire_ogimage.png", width: 1200, height: 634, alt: "ADWire Agency" };

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ["企業系統整合", "集團 系統開發", "Dynamics 365 香港", "ERP 整合", "CRM 整合", "企業 AI 導入", "Copilot 導入", "上市公司 系統供應商"],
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

export default function Page() {
  return (
    <>
      <ServicePageJsonLd
        path={PATH}
        name="企業及集團系統整合及 AI 導入"
        description={DESCRIPTION}
        serviceType="Enterprise Systems Integration and AI Adoption"
        image={IMAGE}
        crumb={ENTERPRISE_PAGE.crumb}
        faqs={ENTERPRISE_FAQS}
      />
      <EnterpriseContent extras={getServiceExtras("enterprise", ENTERPRISE_PAGE.heroImage.src)} />
    </>
  );
}
