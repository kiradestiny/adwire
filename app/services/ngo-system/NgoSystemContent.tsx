"use client";

// 2026-12-14 新增，文案見 lib/service-pages/ngo-system.ts
import ServicePage from "@/components/service-page/ServicePage";
import type { ServiceExtras } from "@/lib/service-extras";
import { NGO_SYSTEM_PAGE } from "@/lib/service-pages/ngo-system";

export default function NgoSystemContent({ extras }: { extras?: ServiceExtras }) {
  return <ServicePage extras={extras} data={NGO_SYSTEM_PAGE} />;
}
