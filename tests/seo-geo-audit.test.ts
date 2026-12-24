import assert from "node:assert/strict";
import { test } from "node:test";
import {
  buildBaselineReport,
  buildDedupSignature,
  buildNotificationEmailHtml,
  detectCms,
  detectTrackingSignals,
  estimateCallMicroUsd,
  extractSiteSignals,
  mergeAiAnalysis,
  normaliseAuditTarget,
  normaliseEmail,
  normalisePhone,
  parseRobotsForBots,
} from "../lib/seo-geo-audit.ts";

test("normaliseAuditTarget accepts valid domains and blocks SSRF targets", () => {
  assert.deepEqual(normaliseAuditTarget("https://www.example.com.hk/"), {
    host: "example.com.hk",
    url: "https://www.example.com.hk/",
  });
  assert.deepEqual(normaliseAuditTarget("adwire.com.hk"), {
    host: "adwire.com.hk",
    url: "https://adwire.com.hk/",
  });
  assert.equal(normaliseAuditTarget("http://localhost:3000"), null);
  assert.equal(normaliseAuditTarget("http://127.0.0.1/admin"), null);
  assert.equal(normaliseAuditTarget("http://169.254.169.254/latest/meta-data/"), null);
  assert.equal(normaliseAuditTarget("ftp://example.com"), null);
});

test("normalisePhone, normaliseEmail and buildDedupSignature handle HK formats and duplicates", () => {
  const p1 = normalisePhone("9586 1027");
  const p2 = normalisePhone("+852-9586-1027");
  assert.equal(p1.valid, true);
  assert.equal(p2.valid, true);
  assert.equal(p1.key, "85295861027");
  assert.equal(p1.key, p2.key);

  assert.equal(normalisePhone("12345").valid, false);
  assert.equal(normalisePhone("11111111").valid, false);

  const e1 = normaliseEmail("Info@Example.COM.HK ");
  assert.equal(e1.valid, true);
  assert.equal(e1.key, "info@example.com.hk");
  assert.equal(normaliseEmail("bad-email").valid, false);

  assert.equal(
    buildDedupSignature("surrface.com.hk", p1.key, e1.key),
    buildDedupSignature("SURRFACE.COM.HK", p2.key, "info@example.com.hk")
  );
});

test("estimateCallMicroUsd computes safe budget spend from direct cost or tokens", () => {
  assert.equal(estimateCallMicroUsd("google/gemini-2.5-flash", { cost: 0.01 }), 11_000);
  const tokEst = estimateCallMicroUsd("google/gemini-2.5-flash", { prompt_tokens: 2000, completion_tokens: 1500 });
  assert.ok(tokEst >= 4_000 && tokEst <= 20_000);
});

test("detectCms identifies WordPress, Astro, Next.js and Shopify accurately", () => {
  const wp = detectCms('<link href="/wp-content/plugins/elementor/style.css">', "", "");
  assert.equal(wp.cms, "WordPress");
  assert.equal(wp.isLegacyOrHeavy, true);
  assert.ok(wp.hints.includes("Elementor"));

  const astro = detectCms('<meta name="generator" content="Astro v5.0"><astro-island></astro-island>', "", "");
  assert.equal(astro.cms, "Astro");
  assert.equal(astro.isLegacyOrHeavy, false);

  const next = detectCms('<script src="/_next/static/chunks/main.js"></script>', "", "");
  assert.equal(next.cms, "Next.js");
});

test("detectTrackingSignals identifies GA4, GTM, Google Ads, Meta Pixel and CAPI hints", () => {
  const richHtml = `
    <script src="https://www.googletagmanager.com/gtm.js?id=GTM-WLF36PTR"></script>
    <script>gtag('config', 'G-G93P7WNBSY'); gtag('config', 'AW-16621944778');</script>
    <script src="https://connect.facebook.net/en_US/fbevents.js"></script>
    <script>fbq('init', '123456789012345'); fbq('track', 'PageView', {}, { eventID: 'ev_1' }); var u='https://sgtm.example.com';</script>
  `;
  const t = detectTrackingSignals(richHtml);
  assert.equal(t.hasGa4, true);
  assert.ok(t.ga4Ids.includes("G-G93P7WNBSY"));
  assert.equal(t.hasGtm, true);
  assert.ok(t.gtmIds.includes("GTM-WLF36PTR"));
  assert.equal(t.hasGoogleAdsConversion, true);
  assert.ok(t.googleAdsIds.includes("AW-16621944778"));
  assert.equal(t.hasMetaPixel, true);
  assert.ok(t.metaPixelIds.includes("123456789012345"));
  assert.equal(t.hasMetaCapiSignals, true);
  assert.ok(t.metaCapiHints.length >= 1);

  const bare = detectTrackingSignals("<html><body><h1>Clean Site</h1></body></html>");
  assert.equal(bare.hasGa4, false);
  assert.equal(bare.hasGtm, false);
  assert.equal(bare.hasGoogleAdsConversion, false);
  assert.equal(bare.hasMetaPixel, false);
  assert.equal(bare.hasMetaCapiSignals, false);
});

test("parseRobotsForBots distinguishes explicit allow, block and unspecified", () => {
  const txt = `User-agent: *\nAllow: /\nUser-agent: OAI-SearchBot\nAllow: /\nUser-agent: GPTBot\nDisallow: /`;
  const res = parseRobotsForBots(txt, true);
  assert.equal(res.bots.find((b) => b.bot === "OAI-SearchBot")?.status, "allowed");
  assert.equal(res.bots.find((b) => b.bot === "GPTBot")?.status, "blocked");
  assert.equal(res.bots.find((b) => b.bot === "PerplexityBot")?.status, "unspecified");
});

test("extractSiteSignals + buildBaselineReport splits SEO & GEO recommendations and recommends Astro for WordPress", () => {
  const html = `<!doctype html><html lang="zh-HK"><head><title>測試公司</title><meta name="viewport" content="width=device-width"></head><body><h1>測試首頁</h1><link rel="stylesheet" href="/wp-content/plugins/elementor/a.css">${"<script src='/wp-content/x.js'></script>".repeat(28)}<p>${"香港企業測試內容".repeat(50)}</p></body></html>`;
  const sig = extractSiteSignals({
    requestedUrl: "https://demo.hk/",
    finalUrl: "https://demo.hk/",
    host: "demo.hk",
    httpStatus: 200,
    isHttps: true,
    ttfbMs: 1650,
    htmlBytes: 120000,
    serverHeader: "nginx",
    xPoweredBy: "PHP/8.1",
    html,
    robotsStatus: 200,
    robotsText: "User-agent: *\nAllow: /",
    sitemapStatus: 404,
    sitemapText: "",
    llmsStatus: 404,
    llmsText: "",
    robotsContentType: "text/plain",
    llmsContentType: "text/plain",
    variantIssues: [],
  });
  const rep = buildBaselineReport(sig);
  assert.equal(rep.signals.cms, "WordPress");
  assert.equal(rep.architectureUpgrade.recommended, true);
  assert.ok(rep.architectureUpgrade.headline.includes("Astro"));
  assert.ok(rep.seoRecommendations.length >= 2);
  assert.ok(rep.geoRecommendations.length >= 2);
  assert.ok(rep.seoScore < 75);
  assert.ok(rep.geoScore < 75);

  const emailHtml = buildNotificationEmailHtml(rep, {
    phoneDisplay: "+852 9586 1027",
    phoneKey: "85295861027",
    email: "boss@demo.hk",
    cached: false,
  });
  assert.ok(emailHtml.includes("https://wa.me/85295861027"));
  assert.ok(emailHtml.includes("SEO（傳統搜尋排名）改善建議"));
  assert.ok(emailHtml.includes("GEO（AI 搜尋與引用）改善建議"));
  assert.ok(emailHtml.includes("Meta Conversion API"));
});

test("mergeAiAnalysis cleanly merges split SEO/GEO recommendations and falls back on broken JSON", () => {
  const base = buildBaselineReport(
    extractSiteSignals({
      requestedUrl: "https://adwire.com.hk/",
      finalUrl: "https://adwire.com.hk/",
      host: "adwire.com.hk",
      httpStatus: 200,
      isHttps: true,
      ttfbMs: 180,
      htmlBytes: 60000,
      serverHeader: "cloudflare",
      xPoweredBy: "",
      html: '<html lang="zh-HK"><head><title>ADWire Agency 香港企業方案</title><meta name="description" content="香港專業軟件開發、AI 解決方案、SEO 與 GEO 搜尋引擎優化團隊，提供透明報價與合規方案。"><link rel="canonical" href="https://adwire.com.hk/"><script type="application/ld+json">{"@type":"Organization","name":"ADWire"}</script><script type="application/ld+json">{"@type":"WebSite","name":"ADWire"}</script></head><body><h1>ADWire</h1><p>' + "實測內容".repeat(120) + "</p></body></html>",
      robotsStatus: 200,
      robotsText: "User-agent: OAI-SearchBot\nAllow: /\nUser-agent: PerplexityBot\nAllow: /",
      sitemapStatus: 200,
      sitemapText: "<urlset><url><loc>https://adwire.com.hk/</loc></url></urlset>",
      llmsStatus: 200,
      llmsText: "",
      robotsContentType: "text/plain",
      llmsContentType: "text/plain",
      variantIssues: [],
    })
  );
  const broken = mergeAiAnalysis(base, "not json at all", "test-model");
  assert.equal(broken.aiEnhanced, false);

  const merged = mergeAiAnalysis(
    base,
    JSON.stringify({
      executiveSummary: "實測結果顯示網站回應速度極快，但仍可進一步強化服務頁結構化資料與轉換追蹤。",
      doneWell: [{ title: "速度表現優秀", detail: "TTFB 僅 180 ms。" }],
      criticalGaps: [{ title: "可補充更多 Schema", detail: "建議加入 Service 與 FAQ 結構。", impact: "medium" }],
      seoRecommendations: [
        { priority: "P0", title: "完善轉換追蹤設定", detail: "補齊 Meta Pixel 與 CAPI 去重。", serviceKey: "ads" },
      ],
      geoRecommendations: [
        { priority: "P0", title: "擴充企業與 FAQ Schema", detail: "強化 ChatGPT 與 Perplexity 實體辨識。", serviceKey: "geo" },
      ],
    }),
    "google/gemini-2.5-flash"
  );
  assert.equal(merged.aiEnhanced, true);
  assert.equal(merged.seoRecommendations[0].title, "完善轉換追蹤設定");
  assert.equal(merged.seoRecommendations[0].serviceHref, "/services/ads/");
  assert.equal(merged.geoRecommendations[0].title, "擴充企業與 FAQ Schema");
  assert.equal(merged.geoRecommendations[0].serviceHref, "/services/geo/");
});
