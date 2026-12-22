/**
 * 服務頁附加資料（適合／不適合、深入了解、技術規格）— 只供 server 端 page.tsx 使用。
 *
 * 為何獨立：SERVICE_FIT／SERVICE_DEEP_DIVE／SERVICE_TECH 三個字典合共約 85KB（gzip），
 * 以前由 client 端 ServicePage 直接 import，令每個服務頁都下載全部 24 頁的資料。
 * 改為 page.tsx 只取該頁的一份，經 props 傳入，內容照樣在 HTML 內（SEO／GEO 不變）。
 */
import { SERVICE_FIT, type ServiceFit } from "@/lib/service-fit";
import { SERVICE_DEEP_DIVE, type DeepDive } from "@/lib/service-deep-dive";
import { buildSrcSet } from "@/lib/imageVariants";
import { SERVICE_TECH, type ServiceTechSpec } from "@/lib/service-tech-stack";

export interface ServiceExtras {
  fit?: ServiceFit;
  deep?: DeepDive;
  tech?: ServiceTechSpec;
  /** 首屏大圖嘅 480／800／1200 寬版本；assets 域名嘅圖未有窄版，會係 undefined */
  heroSrcSet?: string;
}

export function getServiceExtras(key: string, heroSrc?: string): ServiceExtras {
  return { fit: SERVICE_FIT[key], deep: SERVICE_DEEP_DIVE[key], tech: SERVICE_TECH[key], heroSrcSet: heroSrc ? buildSrcSet(heroSrc) : undefined };
}
