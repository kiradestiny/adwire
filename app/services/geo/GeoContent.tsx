"use client";

import ServicePage from "@/components/service-page/ServicePage";
import type { ServiceExtras } from "@/lib/service-extras";
import { GEO_PAGE } from "@/lib/service-pages/geo";

export default function GeoContent({ extras }: { extras?: ServiceExtras }) {
  return <ServicePage extras={extras} data={GEO_PAGE} />;
}
