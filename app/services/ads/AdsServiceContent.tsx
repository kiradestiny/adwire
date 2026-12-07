"use client";

// 2026-12-08 由舊手寫頁轉為統一模板：成效廣告投放，文案見 lib/service-pages/ads.ts
import ServicePage from "@/components/service-page/ServicePage";
import type { ServiceExtras } from "@/lib/service-extras";
import { ADS_PAGE } from "@/lib/service-pages/ads";

export default function AdsServiceContent({ extras }: { extras?: ServiceExtras }) {
  return <ServicePage extras={extras} data={ADS_PAGE} />;
}
