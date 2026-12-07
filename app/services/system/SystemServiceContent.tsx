"use client";

// 2026-10-25：改用統一服務頁模板，文案見 lib/service-pages/system.ts
import ServicePage from "@/components/service-page/ServicePage";
import type { ServiceExtras } from "@/lib/service-extras";
import { SYSTEM_PAGE } from "@/lib/service-pages/system";

export default function SystemServiceContent({ extras }: { extras?: ServiceExtras }) {
  return <ServicePage extras={extras} data={SYSTEM_PAGE} />;
}
