"use client";

// 2026-12-07 新增：BUD 專項基金服務供應商頁，文案見 lib/service-pages/bud-fund.ts
import ServicePage from "@/components/service-page/ServicePage";
import { BUD_FUND_PAGE } from "@/lib/service-pages/bud-fund";

export default function BudFundContent() {
  return <ServicePage data={BUD_FUND_PAGE} />;
}
