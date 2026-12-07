"use client";

// 2026-12-08 由舊手寫頁轉為統一模板：社交媒體代管，文案見 lib/service-pages/social.ts
import ServicePage from "@/components/service-page/ServicePage";
import type { ServiceExtras } from "@/lib/service-extras";
import { SOCIAL_PAGE } from "@/lib/service-pages/social";

export default function SocialServiceContent({ extras }: { extras?: ServiceExtras }) {
  return <ServicePage extras={extras} data={SOCIAL_PAGE} />;
}
