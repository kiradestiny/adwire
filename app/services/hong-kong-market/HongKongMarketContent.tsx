"use client";

// 2026-11-01：改用統一服務頁模板，文案見 lib/service-pages/hong-kong-market.ts
import ServicePage from "@/components/service-page/ServicePage";
import type { ServiceExtras } from "@/lib/service-extras";
import { HONG_KONG_MARKET_PAGE } from "@/lib/service-pages/hong-kong-market";

export default function HongKongMarketContent({ extras }: { extras?: ServiceExtras }) {
  return <ServicePage extras={extras} data={HONG_KONG_MARKET_PAGE} />;
}
