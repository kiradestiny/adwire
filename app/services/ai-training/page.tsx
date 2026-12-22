import type { Metadata } from "next";
import AiTrainingContent from "./AiTrainingContent";
import { getServiceExtras } from "@/lib/service-extras";
import ServicePageJsonLd from "@/components/service-page/ServicePageJsonLd";
import { AI_TRAINING_FAQS } from "@/lib/service-faqs";
import { AI_TRAINING_PAGE } from "@/lib/service-pages/ai-training";

// 2026-12-14 新增（大客及資助內容第 2 批）
const PATH = "/services/ai-training/";
const TITLE = "企業 AI 培訓及 Copilot 導入｜可配合 NITTP";
const DESCRIPTION =
  "按部門及崗位設計的企業 AI 工作坊：Microsoft Copilot、ChatGPT、Gemini 實際操作，包括公司 AI 使用守則；培訓後把流程轉成 AI 助手。可提供 NITTP 申請所需課程資料。";
const IMAGE = AI_TRAINING_PAGE.heroImage.src;
const SHARE_IMAGE = { url: "https://adwire.com.hk/adwire_ogimage.png", width: 1200, height: 634, alt: "ADWire Agency" };

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ["企業 AI 培訓", "AI 培訓", "Copilot 培訓", "AI 工作坊", "NITTP", "新型工業化及科技培訓計劃", "ChatGPT 培訓"],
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
        name="企業 AI 培訓及 Copilot 導入"
        description={DESCRIPTION}
        serviceType="Corporate AI Training and Microsoft Copilot Adoption"
        image={IMAGE}
        crumb={AI_TRAINING_PAGE.crumb}
        faqs={AI_TRAINING_FAQS}
      />
      <AiTrainingContent extras={getServiceExtras("ai-training", AI_TRAINING_PAGE.heroImage.src)} />
    </>
  );
}
