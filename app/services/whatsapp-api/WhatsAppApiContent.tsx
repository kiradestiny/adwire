"use client";

// 2026-12-07 新增：WhatsApp Business API 頁，文案見 lib/service-pages/whatsapp-api.ts
import ServicePage from "@/components/service-page/ServicePage";
import { WHATSAPP_API_PAGE } from "@/lib/service-pages/whatsapp-api";

export default function WhatsAppApiContent() {
  return <ServicePage data={WHATSAPP_API_PAGE} />;
}
