"use client";

// 2026-12-08 由舊手寫頁轉為統一模板：商業攝影與影片製作，文案見 lib/service-pages/production.ts
import ServicePage from "@/components/service-page/ServicePage";
import { PRODUCTION_PAGE } from "@/lib/service-pages/production";

export default function ProductionServiceContent() {
  return <ServicePage data={PRODUCTION_PAGE} />;
}
