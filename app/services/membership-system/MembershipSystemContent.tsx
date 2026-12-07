"use client";

// 2026-12-08 新增：會員系統開發，文案見 lib/service-pages/membership-system.ts
import ServicePage from "@/components/service-page/ServicePage";
import type { ServiceExtras } from "@/lib/service-extras";
import { MEMBERSHIP_SYSTEM_PAGE } from "@/lib/service-pages/membership-system";

export default function MembershipSystemContent({ extras }: { extras?: ServiceExtras }) {
  return <ServicePage extras={extras} data={MEMBERSHIP_SYSTEM_PAGE} />;
}
