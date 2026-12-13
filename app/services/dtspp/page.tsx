import type { Metadata } from "next";
import DTSPPContent from "./DTSPPContent";
import { getServiceExtras } from "@/lib/service-extras";
import ServicePageJsonLd from "@/components/service-page/ServicePageJsonLd";
import { DTSPP_FAQS } from "@/lib/service-faqs";
import { DTSPP_PAGE } from "@/lib/service-pages/dtspp";

// 2026-12-14 新增（大客及資助內容第 2 批）
const PATH = "/services/dtspp/";
const TITLE = "數碼轉型支援先導計劃 2.0：中小企 AI 方案";
const DESCRIPTION =
  "數碼轉型支援先導計劃 2.0（DTSPP 2.0）最新進展：所有行業中小企、現成 AI 方案、供應商預先登記。等緊開始？ADWire 幫你先整理工序及做 AI 試點，SOP 轉 AI 助手 HK$1,500 起。";
const IMAGE = DTSPP_PAGE.heroImage.src;
const SHARE_IMAGE = { url: "https://adwire.com.hk/adwire_ogimage.png", width: 1200, height: 634, alt: "ADWire Agency" };

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ["數碼轉型支援先導計劃", "DTSPP", "DTSPP 2.0", "數碼轉型 資助", "中小企 AI 資助", "數碼港 資助", "AI 方案 中小企"],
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
        name="數碼轉型支援先導計劃 2.0 AI 方案及試點服務"
        description={DESCRIPTION}
        serviceType="Digital Transformation and AI Adoption Services for SMEs"
        image={IMAGE}
        crumb={DTSPP_PAGE.crumb}
        faqs={DTSPP_FAQS}
      />
      <DTSPPContent extras={getServiceExtras("dtspp")} />
    </>
  );
}
