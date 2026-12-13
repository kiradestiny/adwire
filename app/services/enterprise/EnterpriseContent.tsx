"use client";

// 2026-12-14 新增，文案見 lib/service-pages/enterprise.ts
import ServicePage from "@/components/service-page/ServicePage";
import type { ServiceExtras } from "@/lib/service-extras";
import { ENTERPRISE_PAGE } from "@/lib/service-pages/enterprise";

export default function EnterpriseContent({ extras }: { extras?: ServiceExtras }) {
  return <ServicePage extras={extras} data={ENTERPRISE_PAGE} />;
}
