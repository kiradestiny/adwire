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
  title: "KOL 推廣收費｜網紅營銷服務費與配對流程",
  description:
    "KOL 推廣收費如何計算？按 Nano 到 Mega 五個層級、平台與內容形式說明服務費結構，並列明篩選、內容監修、發佈與成效追蹤的實際分工。",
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
    title: "KOL 網紅營銷",
    description: "按品牌定位、受眾及預算配對 KOL 層級，由篩選、內容監修到成效追蹤。",
    url: "https://adwire.com.hk/services/kol/",
    siteName: "ADWire Agency",
    images: [SHARE_IMAGE],
    locale: "zh_HK",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "KOL 網紅營銷服務 | ADWire Agency 香港",
    description: "香港一站式 KOL 配對與內容監修，涵蓋 IG、Facebook、小紅書及 Threads。以數據追蹤受眾真偽、觸及及轉化表現。",
    images: [SHARE_IMAGE.url],
  },
};

export default function KolServicePage() {
  return (
    <>
      <ServicePageJsonLd
        path="/services/kol/"
        name="KOL 網紅營銷"
        description="KOL 網紅營銷：按 Nano 到 Mega 層級篩選及配對 KOL，檢查受眾地區與互動質素，負責內容監修、發佈及成效追蹤。KOL 費用以 KOL 報價為準。"
        serviceType="Influencer Marketing"
        image={`https://adwire.com.hk${KOL_PAGE.heroImage.src}`}
        crumb={KOL_PAGE.crumb}
        faqs={KOL_FAQS}
        areaServed={["Hong Kong", "Greater Bay Area", "China"]}
      />
      <KolServiceContent extras={getServiceExtras("kol")} />
    </>
  );
}
