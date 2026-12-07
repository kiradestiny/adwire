"use client";

// 2026-12-08 由舊手寫頁轉為統一模板：診所管理系統，文案見 lib/service-pages/healthcare.ts
import ServicePage from "@/components/service-page/ServicePage";
import type { ServiceExtras } from "@/lib/service-extras";
import { HEALTHCARE_PAGE } from "@/lib/service-pages/healthcare";

export default function HealthcareServiceContent({ extras }: { extras?: ServiceExtras }) {
  return <ServicePage extras={extras} data={HEALTHCARE_PAGE} />;
}
