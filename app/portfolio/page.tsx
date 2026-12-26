import type { Metadata } from "next";
import PortfolioContent from "./PortfolioContent";
import { getSerializablePortfolioCases } from "@/lib/data-resolver";
import { clientShowcase } from "@/lib/clientShowcase";

// ─── SEO Metadata ─────────────────────────────────────────────
const SHARE_IMAGE = {
  url: "https://adwire.com.hk/social/20261213/portfolio.jpg",
  width: 1200,
  height: 630,
  type: "image/jpeg",
  alt: "ADWire Portfolio 成功案例｜系統開發・AI 應用・數碼營銷",
};

export const metadata: Metadata = {
  title: "香港 SEO、廣告、網站及系統開發成功案例",
  description:
    "瀏覽 ADWire 10 個附第一手數據或交付實錄之香港實戰案例（HEYAMI、PEKO、AllAboutBeaut、Wellness Service、MEDSKIN、通渠家、Prifoods、FineNutri、YOROKOBI、Morning Global）及自家研發 MVP 原型。",
  keywords: [
    "香港數碼營銷案例",
    "KOL 營銷成功案例",
    "SEO 案例香港",
    "Facebook 廣告 ROAS",
    "WhatsApp 自動化",
    "網站開發案例",
    "App 開發 Hong Kong",
    "成功案例 Portfolio",
    "ADWire Agency",
    "數碼轉型案例",
  ],
  alternates: {
    canonical: "/portfolio/",
  },
  openGraph: {
    siteName: "ADWire Agency",
    locale: "zh_HK",
    title: "香港 SEO、廣告、網站及系統開發成功案例",
    description: "精選 10 個附可追溯 GSC／廣告／KOL 報表或確認交付實錄之香港案例，另有自家研發 MVP 原型。",
    url: "https://adwire.com.hk/portfolio/",
    type: "website",
    images: [SHARE_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: "成功案例 Portfolio | ADWire Agency",
    description: `${clientShowcase.length} 個已確認合作品牌／項目，涵蓋網站開發、Meta 及 Google 廣告、社交媒體管理、影片製作與 SEO／GEO。每個項目列明 ADWire 的實際服務範圍。`,
    images: [SHARE_IMAGE.url],
  },
};

// ─── JSON-LD 結構化數據 ───────────────────────────────────────
function PortfolioJsonLd() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "成功案例 Portfolio — ADWire Agency",
    description:
      "ADWire Agency 的完整成功案例集。涵蓋 KOL 營銷、短片製作、SEO 優化、數碼廣告、自動化系統及 App 開發等多個行業的真實成效案例。",
    url: "https://adwire.com.hk/portfolio/",
    publisher: {
      "@type": "Organization",
      name: "ADWire Agency",
      url: "https://adwire.com.hk",
      logo: {
        "@type": "ImageObject",
        url: "https://adwire.com.hk/logo.png",
      },
      contactPoint: {
        "@type": "ContactPoint",
        telephone: "+852-9586-1027",
        contactType: "customer service",
        areaServed: "HK",
        availableLanguage: ["Chinese", "English"],
      },
    },
    breadcrumb: {
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "首頁",
          item: "https://adwire.com.hk",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "成功案例",
          item: "https://adwire.com.hk/portfolio/",
        },
      ],
    },
    about: [
      { "@type": "Thing", name: "KOL 網紅營銷" },
      { "@type": "Thing", name: "短片製作" },
      { "@type": "Thing", name: "SEO 搜尋引擎優化" },
      { "@type": "Thing", name: "數碼廣告投放" },
      { "@type": "Thing", name: "企業流程自動化及 RPA" },
      { "@type": "Thing", name: "網站開發" },
      { "@type": "Thing", name: "手機 App 開發" },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}

// ─── Page Component ───────────────────────────────────────────
export default async function PortfolioPage() {
  // Build Time 數據取得（API 優先 + 本地 Fallback）
  const cases = await getSerializablePortfolioCases();

  return (
    <>
      <PortfolioJsonLd />
      <PortfolioContent cases={cases} />
    </>
  );
}
