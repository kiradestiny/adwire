"use client";

// 2026-12-08 新增：物業管理系統開發，文案見 lib/service-pages/property-management-system.ts
import ServicePage from "@/components/service-page/ServicePage";
import type { ServiceExtras } from "@/lib/service-extras";
import { PROPERTY_MANAGEMENT_SYSTEM_PAGE } from "@/lib/service-pages/property-management-system";

export default function PropertyManagementSystemContent({ extras }: { extras?: ServiceExtras }) {
  return <ServicePage extras={extras} data={PROPERTY_MANAGEMENT_SYSTEM_PAGE} />;
}
