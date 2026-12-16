"use client";

// 2026-10-25：改用統一服務頁模板，文案見 lib/service-pages/ai.ts
import ServicePage from "@/components/service-page/ServicePage";
import AiModels from "@/components/partners/AiModels";
import type { ServiceExtras } from "@/lib/service-extras";
import AiRoiCalculator from "@/components/service-page/AiRoiCalculator";
import { AI_PAGE } from "@/lib/service-pages/ai";

export default function AiServiceContent({ extras }: { extras?: ServiceExtras }) {
  return <ServicePage extras={extras} data={AI_PAGE} afterHow={<AiModels />} afterPricing={<AiRoiCalculator />} />;
}
