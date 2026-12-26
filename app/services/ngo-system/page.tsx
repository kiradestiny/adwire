import type { Metadata } from "next";
import NgoSystemContent from "./NgoSystemContent";
import { getServiceExtras } from "@/lib/service-extras";
import ServicePageJsonLd from "@/components/service-page/ServicePageJsonLd";
import { NGO_SYSTEM_FAQS } from "@/lib/service-faqs";
import { NGO_SYSTEM_PAGE } from "@/lib/service-pages/ngo-system";

// 2026-12-14 新增（大客及資助內容第 2 批）
const PATH = "/services/ngo-system/";
const TITLE = "社福機構及 NGO 系統開發｜會員義工系統與專項基金";
const DESCRIPTION =
  "社福機構及 NGO 系統開發：訂造會員、義工、活動報名及預約系統，協助社署專項基金 IT 項目技術部分、預算及報價，配合 SRAA 及 PIA 要求。AI 及系統項目 HK$50,000 起。";
const IMAGE = NGO_SYSTEM_PAGE.heroImage.src;
const SHARE_IMAGE = { url: "https://adwire.com.hk/adwire_ogimage.png", width: 1200, height: 634, alt: "ADWire Agency" };

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ["NGO 系統", "社福機構 系統", "社署專項基金", "專項基金 IT 項目", "義工管理系統", "NGO 會員系統", "SRAA PIA"],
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
        name="NGO 及社福機構系統開發"
        description={DESCRIPTION}
        serviceType="Software Development for NGOs and Social Welfare Organisations"
        image={IMAGE}
        crumb={NGO_SYSTEM_PAGE.crumb}
        faqs={NGO_SYSTEM_FAQS}
      />
      <NgoSystemContent extras={getServiceExtras("ngo-system", NGO_SYSTEM_PAGE.heroImage.src)} />
    </>
  );
}
