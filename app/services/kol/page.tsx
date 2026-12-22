import type { Metadata } from "next";
import KolServiceContent from "./KolServiceContent";
import { getServiceExtras } from "@/lib/service-extras";
import ServicePageJsonLd from "@/components/service-page/ServicePageJsonLd";
import { KOL_PAGE } from "@/lib/service-pages/kol";
import { KOL_FAQS } from "@/lib/service-faqs";

const SHARE_IMAGE = {
  url: "https://adwire.com.hk/social/20261213/kol.jpg",
  width: 1200,
  height: 630,
  type: "image/jpeg",
  alt: "ADWire KOL 網紅營銷｜創作者配對・合作策劃",
};

export const metadata: Metadata = {
  title: "香港 KOL 推廣及 KOL 宣傳公司｜收費、配對及成效追蹤",
  description:
    "香港 KOL 推廣點收費？按 Nano 到 Mega 五個層級、平台及內容形式列明 KOL 宣傳費用結構，並說明網紅篩選、內容監修、發佈及成效追蹤的實際分工。",
  keywords: [
    "KOL 網紅營銷香港",
    "Influencer Marketing HK",
    "香港 KOL 代理",
    "網紅合作香港",
    "小紅書 KOL",
    "Instagram KOL",
    "KOL 種草",
    "Micro Influencer 香港",
    "KOL 配對服務",
    "網紅廣告香港",
    "Influencer Agency Hong Kong",
    "KOL 營銷策略",
    "品牌大使 Hong Kong",
    "社交媒體 KOL",
    "網紅營銷代理",
  ],
  authors: [{ name: "ADWire Agency", url: "https://adwire.com.hk" }],
  alternates: {
    canonical: "/services/kol/",
  },
  openGraph: {
    title: "香港 KOL 推廣及 KOL 宣傳公司｜收費、配對及成效追蹤",
    description:
    "香港 KOL 推廣點收費？按 Nano 到 Mega 五個層級、平台及內容形式列明 KOL 宣傳費用結構，並說明網紅篩選、內容監修、發佈及成效追蹤的實際分工。",
    url: "https://adwire.com.hk/services/kol/",
    siteName: "ADWire Agency",
    images: [SHARE_IMAGE],
    locale: "zh_HK",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "香港 KOL 推廣及 KOL 宣傳公司｜收費、配對及成效追蹤",
    description:
    "香港 KOL 推廣點收費？按 Nano 到 Mega 五個層級、平台及內容形式列明 KOL 宣傳費用結構，並說明網紅篩選、內容監修、發佈及成效追蹤的實際分工。",
    images: [SHARE_IMAGE.url],
  },
};

export default function KolServicePage() {
  return (
    <>
      <ServicePageJsonLd
        path="/services/kol/"
        name="香港 KOL 推廣及網紅營銷"
        description="KOL 網紅營銷：按 Nano 到 Mega 層級篩選及配對 KOL，檢查受眾地區與互動質素，負責內容監修、發佈及成效追蹤。KOL 費用以 KOL 報價為準。"
        serviceType="Influencer Marketing"
        image={`https://adwire.com.hk${KOL_PAGE.heroImage.src}`}
        crumb={KOL_PAGE.crumb}
        faqs={KOL_FAQS}
        areaServed={["Hong Kong", "Greater Bay Area", "China"]}
      />
      <KolServiceContent extras={getServiceExtras("kol", KOL_PAGE.heroImage.src)} />
    </>
  );
}
