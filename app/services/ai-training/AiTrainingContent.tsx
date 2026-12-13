"use client";

// 2026-12-14 新增，文案見 lib/service-pages/ai-training.ts
import ServicePage from "@/components/service-page/ServicePage";
import type { ServiceExtras } from "@/lib/service-extras";
import { AI_TRAINING_PAGE } from "@/lib/service-pages/ai-training";

export default function AiTrainingContent({ extras }: { extras?: ServiceExtras }) {
  return <ServicePage extras={extras} data={AI_TRAINING_PAGE} />;
}
