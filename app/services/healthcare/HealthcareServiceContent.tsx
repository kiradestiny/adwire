"use client";

// 2026-12-08 由舊手寫頁轉為統一模板：診所管理系統，文案見 lib/service-pages/healthcare.ts
import ServicePage from "@/components/service-page/ServicePage";
import { HEALTHCARE_PAGE } from "@/lib/service-pages/healthcare";

export default function HealthcareServiceContent() {
  return <ServicePage data={HEALTHCARE_PAGE} />;
}
