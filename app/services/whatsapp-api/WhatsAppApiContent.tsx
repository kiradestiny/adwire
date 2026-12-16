"use client";

// 2026-12-07 新增：WhatsApp Business API 頁，文案見 lib/service-pages/whatsapp-api.ts
import ServicePage from "@/components/service-page/ServicePage";
import type { ServiceExtras } from "@/lib/service-extras";
import { WHATSAPP_API_PAGE } from "@/lib/service-pages/whatsapp-api";
import WatiPlatform from "@/components/partners/WatiPlatform";

export default function WhatsAppApiContent({ extras }: { extras?: ServiceExtras }) {
  return <ServicePage extras={extras} data={WHATSAPP_API_PAGE} afterHow={<WatiPlatform />} />;
}
