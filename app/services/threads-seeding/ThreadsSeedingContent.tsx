"use client";

// 2026-12-13 新增：Threads 打手／真人 Seeding 頁，文案見 lib/service-pages/threads-seeding.ts
import ServicePage from "@/components/service-page/ServicePage";
import type { ServiceExtras } from "@/lib/service-extras";
import { THREADS_SEEDING_PAGE } from "@/lib/service-pages/threads-seeding";

export default function ThreadsSeedingContent({ extras }: { extras?: ServiceExtras }) {
  return <ServicePage extras={extras} data={THREADS_SEEDING_PAGE} />;
}
