import type { Metadata } from "next";
import ThreadsSeedingContent from "./ThreadsSeedingContent";
import { getServiceExtras } from "@/lib/service-extras";
import ServicePageJsonLd from "@/components/service-page/ServicePageJsonLd";
import { THREADS_SEEDING_FAQS } from "@/lib/service-faqs";
import { THREADS_SEEDING_PAGE } from "@/lib/service-pages/threads-seeding";

/**
 * Threads 打手／真人 Seeding /services/threads-seeding/（2026-12-13 新增）
 * Title 對準 threads打手（~30／月）及網絡打手公司（~50／月，CPC 最高）；
 * 研究見 /mnt/project-files/adwire/reports/threads-seeding-research-2026-12-12.html
 */
const PATH = "/services/threads-seeding/";
const TITLE = "Threads 打手推廣｜網絡打手公司・真人 Seeding";
const DESCRIPTION =
  "香港 Threads 打手及真人 Seeding：100% 真人帳號及 KOC，每日話題雷達，按排期開 topic、留言及分享，延伸 IG 及小紅書。每月列明帖數及留言數，報告附帳號記錄。月費 HK$15,000 起。";
const IMAGE = "/editorial/services/threads-seeding/threads-seeding-hk-og.webp";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    "Threads 打手", "網絡打手公司", "網絡打手", "Threads 推廣", "Threads Seeding", "打手公司",
    "Threads 代操", "口碑營銷", "KOC 推廣", "種草", "Threads 流量", "小紅書種草", "IG 打手",
  ],
  alternates: { canonical: PATH },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: `https://adwire.com.hk${PATH}`,
    siteName: "ADWire Agency",
    images: [{ url: IMAGE, width: 1200, height: 630, type: "image/webp", alt: "ADWire 香港 Threads 真人 Seeding 推廣" }],
    type: "website",
    locale: "zh_HK",
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [IMAGE] },
};

export default function ThreadsSeedingPage() {
  return (
    <>
      <ServicePageJsonLd
        path={PATH}
        name="Threads 打手及真人 Seeding 推廣"
        description={DESCRIPTION}
        serviceType="Social Media Seeding"
        image={`https://adwire.com.hk${THREADS_SEEDING_PAGE.heroImage.src}`}
        crumb={THREADS_SEEDING_PAGE.crumb}
        faqs={THREADS_SEEDING_FAQS}
        offers={[{ name: "月費 Seeding", description: "Threads 真人 Seeding 月費方案，每月列明帖數及留言數。", price: "15000", unitText: "月" }]}
        areaServed={["Hong Kong"]}
      />
      <ThreadsSeedingContent extras={getServiceExtras("threads-seeding", THREADS_SEEDING_PAGE.heroImage.src)} />
    </>
  );
}
