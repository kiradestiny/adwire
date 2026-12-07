"use client";

// 2026-12-08 由舊手寫頁轉為統一模板：商業攝影與影片製作，文案見 lib/service-pages/production.ts
import ServicePage from "@/components/service-page/ServicePage";
import type { ServiceExtras } from "@/lib/service-extras";
import { PRODUCTION_PAGE } from "@/lib/service-pages/production";

export default function ProductionServiceContent({ extras }: { extras?: ServiceExtras }) {
  return <ServicePage extras={extras} data={PRODUCTION_PAGE} />;
}
