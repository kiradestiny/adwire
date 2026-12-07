"use client";

// 2026-12-08 由舊手寫頁轉為統一模板：AI 與系統導入顧問，文案見 lib/service-pages/consulting.ts
import ServicePage from "@/components/service-page/ServicePage";
import type { ServiceExtras } from "@/lib/service-extras";
import { CONSULTING_PAGE } from "@/lib/service-pages/consulting";

export default function ConsultingServiceContent({ extras }: { extras?: ServiceExtras }) {
  return <ServicePage extras={extras} data={CONSULTING_PAGE} />;
}
