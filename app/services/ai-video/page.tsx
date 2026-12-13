import type { Metadata } from "next";
import AiVideoContent from "./AiVideoContent";
import { getServiceExtras } from "@/lib/service-extras";
import ServicePageJsonLd from "@/components/service-page/ServicePageJsonLd";
import { AI_VIDEO_FAQS } from "@/lib/service-faqs";
import { AI_VIDEO_PAGE } from "@/lib/service-pages/ai-video";

/**
 * AI 影片製作 /services/ai-video/（2026-12-07 新增）
 * Title 對準 ai 影片、ai剪片、ai配音、ai 配音 廣東話（合共約 2,600／月）。
 */
const PATH = "/services/ai-video/";
const TITLE = "AI 影片製作｜AI 剪片、廣東話 AI 配音及廣告素材";
const DESCRIPTION =
  "香港 AI 影片製作：AI 剪片、廣東話 AI 配音、infographic 動畫、AI 廣告素材及 YouTube 經營。用現有素材出多個版本做廣告測試，每條片人手審核。傳參考片即建議做法。";
const IMAGE = `https://adwire.com.hk${AI_VIDEO_PAGE.heroImage.src}`;

const SHARE_IMAGE = {
  url: "https://adwire.com.hk/social/20261213/ai-video.jpg",
  width: 1200,
  height: 630,
  type: "image/jpeg",
  alt: "ADWire AI Video AI 影片製作｜AI 剪片・廣東話配音・廣告素材",
};

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    "AI 影片", "AI 影片製作", "AI 剪片", "AI 配音", "AI 配音 廣東話", "AI 廣告", "AI 廣告素材",
    "infographic 影片", "動畫影片製作", "YouTube 經營", "YouTube 代營運", "短片製作",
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

export default function AiVideoPage() {
  return (
    <>
      <ServicePageJsonLd
        path={PATH}
        name="AI 影片製作（AI 剪片、AI 配音、廣告素材）"
        description={DESCRIPTION}
        serviceType="AI Video Production"
        image={IMAGE}
        crumb={AI_VIDEO_PAGE.crumb}
        faqs={AI_VIDEO_FAQS}
      />
      <AiVideoContent extras={getServiceExtras("ai-video")} />
    </>
  );
}
