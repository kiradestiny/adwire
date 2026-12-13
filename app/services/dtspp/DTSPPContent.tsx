"use client";

// 2026-12-14 新增，文案見 lib/service-pages/dtspp.ts
import ServicePage from "@/components/service-page/ServicePage";
import type { ServiceExtras } from "@/lib/service-extras";
import { DTSPP_PAGE } from "@/lib/service-pages/dtspp";

export default function DTSPPContent({ extras }: { extras?: ServiceExtras }) {
  return <ServicePage extras={extras} data={DTSPP_PAGE} />;
}
