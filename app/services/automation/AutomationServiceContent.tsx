"use client";

// 2026-12-08 由舊手寫頁轉為統一模板：企業流程自動化及 RPA，文案見 lib/service-pages/automation.ts
import ServicePage from "@/components/service-page/ServicePage";
import { AUTOMATION_PAGE } from "@/lib/service-pages/automation";

export default function AutomationServiceContent() {
  return <ServicePage data={AUTOMATION_PAGE} />;
}
