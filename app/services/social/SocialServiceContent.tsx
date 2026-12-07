"use client";

// 2026-12-08 由舊手寫頁轉為統一模板：社交媒體代管，文案見 lib/service-pages/social.ts
import ServicePage from "@/components/service-page/ServicePage";
import { SOCIAL_PAGE } from "@/lib/service-pages/social";

export default function SocialServiceContent() {
  return <ServicePage data={SOCIAL_PAGE} />;
}
