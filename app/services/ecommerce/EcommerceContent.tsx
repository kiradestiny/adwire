"use client";

import ServicePage from "@/components/service-page/ServicePage";
import type { ServiceExtras } from "@/lib/service-extras";
import { ECOMMERCE_PAGE } from "@/lib/service-pages/ecommerce";

export default function EcommerceContent({ extras }: { extras?: ServiceExtras }) {
  return <ServicePage extras={extras} data={ECOMMERCE_PAGE} />;
}
