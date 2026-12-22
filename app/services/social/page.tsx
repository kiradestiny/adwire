import type { Metadata } from "next";
import SocialServiceContent from "./SocialServiceContent";
import { getServiceExtras } from "@/lib/service-extras";
import ServicePageJsonLd, { type ServiceOffer } from "@/components/service-page/ServicePageJsonLd";
import { SOCIAL_PAGE } from "@/lib/service-pages/social";
import { SOCIAL_FAQS } from "@/lib/service-faqs";

const SHARE_IMAGE = {
  url: "https://adwire.com.hk/social/20261213/social.jpg",
  width: 1200,
  height: 630,
  type: "image/jpeg",
  alt: "ADWire Social Media 社交媒體代管｜內容策劃・製作・發布",
};

export const metadata: Metadata = {
  title: "香港社交媒體管理公司｜IG、FB、小紅書代管 HK$8,000／月起",
  description:
    "香港社交媒體管理公司 ADWire：代管 Instagram、Facebook、小紅書、LinkedIn 及 Threads，包括內容企劃、文案、設計、Reels、回覆 Inbox 及每月成效報告。月費 HK$8,000 起。",
  keywords: [
    "社交媒體代管香港",
    "Social Media Agency HK",
    "IG 代營運",
    "Facebook 專頁管理",
    "小紅書代管",
    "社交媒體管理香港",
    "Content Marketing 香港",
    "小編代管",
    "Reels 製作",
    "IG Shop 代營運",
    "社群管理服務",
    "Social Media Marketing HK",
    "香港社交媒體公司",
    "Instagram 代管",
    "Facebook 代管香港",
  ],
  authors: [{ name: "ADWire Agency", url: "https://adwire.com.hk" }],
  alternates: {
    canonical: "/services/social/",
  },
  openGraph: {
    title: "香港社交媒體管理公司｜IG、FB、小紅書代管 HK$8,000／月起",
    description:
    "香港社交媒體管理公司 ADWire：代管 Instagram、Facebook、小紅書、LinkedIn 及 Threads，包括內容企劃、文案、設計、Reels、回覆 Inbox 及每月成效報告。月費 HK$8,000 起。",
    url: "https://adwire.com.hk/services/social/",
    siteName: "ADWire Agency",
    images: [SHARE_IMAGE],
    locale: "zh_HK",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "香港社交媒體管理公司｜IG、FB、小紅書代管 HK$8,000／月起",
    description:
    "香港社交媒體管理公司 ADWire：代管 Instagram、Facebook、小紅書、LinkedIn 及 Threads，包括內容企劃、文案、設計、Reels、回覆 Inbox 及每月成效報告。月費 HK$8,000 起。",
    images: [SHARE_IMAGE.url],
  },
};

const OFFERS: ServiceOffer[] = [
  { name: "基礎方案", description: "每月 8–10 個 Feed Post、文案、靜態圖設計及月度數據報告。", price: "8000", unitText: "月" },
  { name: "進階方案", description: "每月 12–15 個 Feed Post、2 條 Reels、Story 企劃及詳細數據分析。", price: "15000", unitText: "月" },
];

export default function SocialServicePage() {
  return (
    <>
      <ServicePageJsonLd
        path="/services/social/"
        name="香港社交媒體管理"
        description="社交媒體代管：內容企劃、文案、視覺設計、Reels、Inbox 回覆及每月數據報告，覆蓋 IG、Facebook、小紅書、LinkedIn 及 Threads。月費 HK$8,000 起。"
        serviceType="Social Media Management"
        image={`https://adwire.com.hk${SOCIAL_PAGE.heroImage.src}`}
        crumb={SOCIAL_PAGE.crumb}
        faqs={SOCIAL_FAQS}
        offers={OFFERS}
        areaServed={["Hong Kong", "Greater Bay Area"]}
      />
      <SocialServiceContent extras={getServiceExtras("social", SOCIAL_PAGE.heroImage.src)} />
    </>
  );
}
