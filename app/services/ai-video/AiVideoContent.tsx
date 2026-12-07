"use client";

// 2026-12-07 新增：AI 影片製作頁，文案見 lib/service-pages/ai-video.ts
import ServicePage from "@/components/service-page/ServicePage";
import { AI_VIDEO_PAGE } from "@/lib/service-pages/ai-video";

export default function AiVideoContent() {
  return <ServicePage data={AI_VIDEO_PAGE} />;
}
