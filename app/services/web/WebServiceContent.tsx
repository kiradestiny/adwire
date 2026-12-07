"use client";

// 2026-10-25：改用統一服務頁模板，文案見 lib/service-pages/web.ts
import ServicePage from "@/components/service-page/ServicePage";
import type { ServiceExtras } from "@/lib/service-extras";
import { WEB_PAGE } from "@/lib/service-pages/web";

export default function WebServiceContent({ extras }: { extras?: ServiceExtras }) {
  return <ServicePage extras={extras} data={WEB_PAGE} />;
}
