import type { Metadata } from "next";
import PosSystemContent from "./PosSystemContent";
import { getServiceExtras } from "@/lib/service-extras";
import ServicePageJsonLd from "@/components/service-page/ServicePageJsonLd";
import { POS_SYSTEM_FAQS } from "@/lib/service-faqs";
import { POS_SYSTEM_PAGE } from "@/lib/service-pages/pos-system";

/** POS 系統導入及對接 /services/pos-system/（2026-12-08 新增） */
const PATH = "/services/pos-system/";
const TITLE = "香港 POS 系統公司｜收銀系統導入、網店及會員同步";
const DESCRIPTION =
  "香港 POS 系統公司 ADWire：按店型揀 POS／收銀系統，再接通網店庫存、會員積分、會計及 WhatsApp；現成 POS 做不到的流程可訂造。不收 POS 佣金，系統項目 HK$50,000 起。";
const IMAGE = `https://adwire.com.hk${POS_SYSTEM_PAGE.heroImage.src}`;

const SHARE_IMAGE = {
  url: "https://adwire.com.hk/social/20261213/pos-system.jpg",
  width: 1200,
  height: 630,
  type: "image/jpeg",
  alt: "ADWire POS 門市收銀系統｜同步門市、網店同會員資料",
};

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ["POS系統", "POS system", "POS system Hong Kong", "收銀系統", "香港POS系統", "零售POS系統", "餐廳POS系統", "POS 對接", "POS 網店同步", "POS 會員系統", "雲端POS", "POS系統 推薦"],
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

export default function PosSystemPage() {
  return (
    <>
      <ServicePageJsonLd
        path={PATH}
        name="香港 POS 系統導入及對接"
        description={DESCRIPTION}
        serviceType="POS System Implementation and Integration"
        image={IMAGE}
        crumb={POS_SYSTEM_PAGE.crumb}
        faqs={POS_SYSTEM_FAQS}
        areaServed={["Hong Kong"]}
      />
      <PosSystemContent extras={getServiceExtras("pos-system", POS_SYSTEM_PAGE.heroImage.src)} />
    </>
  );
}
