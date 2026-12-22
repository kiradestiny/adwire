import type { Metadata } from "next";
import MembershipSystemContent from "./MembershipSystemContent";
import { getServiceExtras } from "@/lib/service-extras";
import ServicePageJsonLd from "@/components/service-page/ServicePageJsonLd";
import { MEMBERSHIP_SYSTEM_FAQS } from "@/lib/service-faqs";
import { MEMBERSHIP_SYSTEM_PAGE } from "@/lib/service-pages/membership-system";

/** 會員系統開發 /services/membership-system/（2026-12-08 新增） */
const PATH = "/services/membership-system/";
const TITLE = "香港會員系統開發｜積分儲值、NGO 會員管理系統";
const DESCRIPTION =
  "香港會員系統開發：為品牌、NGO、商會及協會訂造會員管理系統，包括電子會員卡、積分、儲值、套票、會籍續期、活動報名及捐款紀錄，可接 POS、網店及 WhatsApp。系統項目 HK$50,000 起。";
const IMAGE = `https://adwire.com.hk${MEMBERSHIP_SYSTEM_PAGE.heroImage.src}`;

const SHARE_IMAGE = {
  url: "https://adwire.com.hk/social/20261213/membership-system.jpg",
  width: 1200,
  height: 630,
  type: "image/jpeg",
  alt: "ADWire Membership 會員系統開發｜管理會籍、積分同儲值",
};

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ["會員系統", "會員管理系統", "會員系統 香港", "membership system", "會員積分系統", "CRM會員系統", "NGO會員系統", "商會會員系統", "電子會員卡", "會員App", "儲值系統"],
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

export default function MembershipSystemPage() {
  return (
    <>
      <ServicePageJsonLd
        path={PATH}
        name="香港會員系統開發"
        description={DESCRIPTION}
        serviceType="Membership System Development"
        image={IMAGE}
        crumb={MEMBERSHIP_SYSTEM_PAGE.crumb}
        faqs={MEMBERSHIP_SYSTEM_FAQS}
        areaServed={["Hong Kong"]}
      />
      <MembershipSystemContent extras={getServiceExtras("membership-system", MEMBERSHIP_SYSTEM_PAGE.heroImage.src)} />
    </>
  );
}
