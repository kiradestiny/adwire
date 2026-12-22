import type { Metadata } from "next";
import AdsServiceContent from "./AdsServiceContent";
import { getServiceExtras } from "@/lib/service-extras";
import ServicePageJsonLd, { type ServiceOffer } from "@/components/service-page/ServicePageJsonLd";
import { ADS_PAGE } from "@/lib/service-pages/ads";
import { ADS_FAQS } from "@/lib/service-faqs";

const SHARE_IMAGE = {
  url: "https://adwire.com.hk/social/20261213/ads.jpg",
  width: 1200,
  height: 630,
  type: "image/jpeg",
  alt: "ADWire Google & Meta 成效廣告投放｜追蹤查詢成本同廣告轉換",
};

export const metadata: Metadata = {
  title: "香港 Google 廣告公司及 Meta 廣告代操｜HK$4,000／月起",
  description:
    "香港 Google 廣告公司及 Facebook／IG 廣告代理：負責帳戶設定、轉換追蹤、素材測試及每月優化。代操月費 HK$4,000 起，服務費與廣告費分開列明，廣告帳戶歸你所有。",
  keywords: [
    "Google Ads 香港",
    "Facebook 廣告代操",
    "IG 廣告投放",
    "Meta Ads HK",
    "成效廣告香港",
    "Performance Marketing HK",
    "ROAS 優化",
    "CPA 降低",
    "Google 廣告代理香港",
    "YouTube Ads",
    "LinkedIn 廣告",
    "SEM 搜尋廣告",
    "廣告代操香港",
    "數位廣告代理",
    "FB IG 廣告香港",
    "廣告公司",
    "香港廣告公司",
    "廣告公司 香港",
    "廣告服務公司",
  ],
  authors: [{ name: "ADWire Agency", url: "https://adwire.com.hk" }],
  alternates: {
    canonical: "/services/ads/",
  },
  openGraph: {
    title: "香港 Google 廣告公司及 Meta 廣告代操｜HK$4,000／月起",
    description:
    "香港 Google 廣告公司及 Facebook／IG 廣告代理：負責帳戶設定、轉換追蹤、素材測試及每月優化。代操月費 HK$4,000 起，服務費與廣告費分開列明，廣告帳戶歸你所有。",
    url: "https://adwire.com.hk/services/ads/",
    siteName: "ADWire Agency",
    images: [SHARE_IMAGE],
    locale: "zh_HK",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "香港 Google 廣告公司及 Meta 廣告代操｜HK$4,000／月起",
    description:
    "香港 Google 廣告公司及 Facebook／IG 廣告代理：負責帳戶設定、轉換追蹤、素材測試及每月優化。代操月費 HK$4,000 起，服務費與廣告費分開列明，廣告帳戶歸你所有。",
    images: [SHARE_IMAGE.url],
  },
};

const OFFERS: ServiceOffer[] = [
  { name: "入門方案", description: "單一平台（Meta 或 Google），每月廣告預算 HK$5,000–15,000，基本素材及月度報告。", price: "4000", unitText: "月" },
  { name: "進階方案", description: "雙平台（Meta + Google），每月廣告預算 HK$15,000–50,000，A/B 測試、Pixel 追蹤及每週報告。", price: "8800", unitText: "月" },
];

export default function AdsServicePage() {
  return (
    <>
      <ServicePageJsonLd
        path="/services/ads/"
        name="香港 Google 及 Meta 廣告代操"
        description="香港成效廣告代操：Meta（FB／IG）、Google、YouTube 及 LinkedIn 廣告策略、素材測試與持續優化。代操月費 HK$4,000 起，服務費與媒體預算分開計算。"
        serviceType="Performance Advertising"
        image={`https://adwire.com.hk${ADS_PAGE.heroImage.src}`}
        crumb={ADS_PAGE.crumb}
        faqs={ADS_FAQS}
        offers={OFFERS}
        areaServed={["Hong Kong", "Greater Bay Area"]}
      />
      <AdsServiceContent extras={getServiceExtras("ads", ADS_PAGE.heroImage.src)} />
    </>
  );
}
