"use client";

// 2026-12-07 新增：CRM／ERP 系統導入頁，文案見 lib/service-pages/crm-erp.ts
import ServicePage from "@/components/service-page/ServicePage";
import { CRM_ERP_PAGE } from "@/lib/service-pages/crm-erp";

export default function CrmErpContent() {
  return <ServicePage data={CRM_ERP_PAGE} />;
}
