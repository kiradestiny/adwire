"use client";

// 2026-12-07 新增：BUD 專項基金服務供應商頁，文案見 lib/service-pages/bud-fund.ts
import ServicePage from "@/components/service-page/ServicePage";
import type { ServiceExtras } from "@/lib/service-extras";
import { BUD_FUND_PAGE } from "@/lib/service-pages/bud-fund";

export default function BudFundContent({ extras }: { extras?: ServiceExtras }) {
  return <ServicePage extras={extras} data={BUD_FUND_PAGE} />;
}
