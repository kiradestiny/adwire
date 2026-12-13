"use client";

// 2026-12-13 新增：Threads 打手／真人 Seeding 頁，文案見 lib/service-pages/threads-seeding.ts
// 同日加「第一次做 Threads」區塊（點解要做、campaign 時間表、過往成效、報告示意、底線）
import ServicePage from "@/components/service-page/ServicePage";
import { ThreadsCampaignWaves, ThreadsResultsAndSafety, ThreadsWhySection } from "@/components/service-page/threads/ThreadsBeginnerSections";
import type { ServiceExtras } from "@/lib/service-extras";
import { THREADS_SEEDING_PAGE } from "@/lib/service-pages/threads-seeding";

export default function ThreadsSeedingContent({ extras }: { extras?: ServiceExtras }) {
  return (
    <ServicePage
      extras={extras}
      data={THREADS_SEEDING_PAGE}
      afterProblems={<ThreadsWhySection />}
      afterHow={<ThreadsCampaignWaves />}
      afterPricing={<ThreadsResultsAndSafety />}
    />
  );
}
