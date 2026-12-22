import type { Metadata } from "next";
import WhatsAppApiContent from "./WhatsAppApiContent";
import { getServiceExtras } from "@/lib/service-extras";
import ServicePageJsonLd from "@/components/service-page/ServicePageJsonLd";
import { WHATSAPP_API_FAQS } from "@/lib/service-faqs";
import { WHATSAPP_API_PAGE } from "@/lib/service-pages/whatsapp-api";

/**
 * WhatsApp Business API /services/whatsapp-api/（2026-12-07 新增）
 * Title 對準 whatsapp business api（~720／月）、whatsapp 自動回覆（~320）。
 */
const PATH = "/services/whatsapp-api/";
const TITLE = "WhatsApp Business API 香港｜申請、收費及自動回覆設定";
const DESCRIPTION =
  "香港 WhatsApp Business API 申請及設定：Meta 商業驗證、多人共用號碼、自動回覆及 Chatbot、預約提醒、CRM 及網店對接、廣告查詢追蹤。先按你的訊息量免費估算 WhatsApp API 收費。";
const IMAGE = WHATSAPP_API_PAGE.heroImage.src;

const SHARE_IMAGE = {
  url: "https://adwire.com.hk/social/20261213/whatsapp-api.jpg",
  width: 1200,
  height: 630,
  type: "image/jpeg",
  alt: "ADWire WhatsApp Business API｜自動回覆・團隊共用收件箱",
};

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    "WhatsApp Business API", "WhatsApp API", "WhatsApp 自動回覆", "WhatsApp Chatbot",
    "WhatsApp 共用", "WhatsApp CRM", "WhatsApp 群發", "Click to WhatsApp", "WhatsApp API 收費",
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

export default function WhatsAppApiPage() {
  return (
    <>
      <ServicePageJsonLd
        path={PATH}
        name="WhatsApp Business API 設定及自動化"
        description={DESCRIPTION}
        serviceType="WhatsApp Business API Integration"
        image={IMAGE}
        crumb={WHATSAPP_API_PAGE.crumb}
        faqs={WHATSAPP_API_FAQS}
      />
      <WhatsAppApiContent extras={getServiceExtras("whatsapp-api", WHATSAPP_API_PAGE.heroImage.src)} />
    </>
  );
}
