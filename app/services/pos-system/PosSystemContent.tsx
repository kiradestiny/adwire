"use client";

// 2026-12-08 新增：POS 系統導入及對接，文案見 lib/service-pages/pos-system.ts
import ServicePage from "@/components/service-page/ServicePage";
import { POS_SYSTEM_PAGE } from "@/lib/service-pages/pos-system";

export default function PosSystemContent() {
  return <ServicePage data={POS_SYSTEM_PAGE} />;
}
