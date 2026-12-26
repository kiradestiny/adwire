import { Metadata } from "next";
import VideoServiceContent from "./VideoServiceContent";
import { getServiceExtras } from "@/lib/service-extras";
import ServicePageJsonLd from "@/components/service-page/ServicePageJsonLd";
import { VIDEO_PAGE } from "@/lib/service-pages/video";
import { VIDEO_FAQS } from "@/lib/service-faqs";

const SHARE_IMAGE = {
  url: "https://adwire.com.hk/social/20261213/video.jpg",
  width: 1200,
  height: 630,
  type: "image/jpeg",
  alt: "ADWire Reels 短片製作｜直式短片策劃、拍攝同剪輯",
};

export const metadata: Metadata = {
  // 2026-11-26：與 /services/production/ 同時以「影片製作公司」為 Title，兩頁自我競爭。
  // 短片（直式、社交平台、短秒數）歸此頁，企業影片／商業攝影歸 /services/production/。
  title: "短片製作公司｜Reels・TikTok・廣告短片拍攝",
  description: "短片製作公司：直式 Reels、TikTok、產品廣告及活動短片的策劃、拍攝及後期。列明腳本、拍攝日數、剪輯版本、字幕、平台比例及交片時間。",
  keywords: ["短片製作公司", "Reels 拍攝", "短片製作", "短片拍攝", "TikTok 廣告短片", "社交短片製作", "香港短片製作", "Viral Shorts"],
  alternates: {
    canonical: "/services/video/",
  },
  openGraph: {
    url: "https://adwire.com.hk/services/video/",
    siteName: "ADWire Agency",
    locale: "zh_HK",
    type: "website",
    title: "短片製作公司｜Reels・TikTok・廣告短片拍攝",
    description: "短片製作公司：直式 Reels、TikTok、產品廣告及活動短片的策劃、拍攝及後期。",
    images: [SHARE_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: "短片製作公司｜Reels・TikTok・廣告短片拍攝",
    description: "短片製作公司：直式 Reels、TikTok、產品廣告及活動短片的策劃、拍攝及後期。",
    images: [SHARE_IMAGE.url],
  },
};


export default function VideoServicePage() {
  return (
    <>
      <ServicePageJsonLd
        path="/services/video/"
        name="短片製作"
        description="短片製作公司：直式 Reels、TikTok、產品廣告及活動短片的策劃、拍攝及後期。列明腳本、拍攝日數、剪輯版本、字幕、平台比例及交片時間。"
        serviceType="Short-form Video Production"
        image={`https://adwire.com.hk${VIDEO_PAGE.heroImage.src}`}
        crumb={VIDEO_PAGE.crumb}
        faqs={VIDEO_FAQS}
        areaServed={["Hong Kong"]}
      />
      <VideoServiceContent extras={getServiceExtras("video", VIDEO_PAGE.heroImage.src)} />
    </>
  );
}
