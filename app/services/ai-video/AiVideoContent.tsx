"use client";

// 2026-12-07 新增：AI 影片製作頁，文案見 lib/service-pages/ai-video.ts
import ServicePage from "@/components/service-page/ServicePage";
import type { ServiceExtras } from "@/lib/service-extras";
import { AI_VIDEO_PAGE } from "@/lib/service-pages/ai-video";
import AiModels from "@/components/partners/AiModels";

export default function AiVideoContent({ extras }: { extras?: ServiceExtras }) {
  return <ServicePage extras={extras} data={AI_VIDEO_PAGE} afterHow={<AiModels />} />;
}
