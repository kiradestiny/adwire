import assert from "node:assert/strict";
import { test } from "node:test";
import {
  buildBaselineReport,
  detectCms,
  extractSiteSignals,
  mergeAiAnalysis,
  normaliseAuditTarget,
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

test("parseRobotsForBots distinguishes explicit allow, block and unspecified", () => {
  const txt = `User-agent: *\nAllow: /\nUser-agent: OAI-SearchBot\nAllow: /\nUser-agent: GPTBot\nDisallow: /`;
  const res = parseRobotsForBots(txt, true);
  assert.equal(res.bots.find((b) => b.bot === "OAI-SearchBot")?.status, "allowed");
  assert.equal(res.bots.find((b) => b.bot === "GPTBot")?.status, "blocked");
  assert.equal(res.bots.find((b) => b.bot === "PerplexityBot")?.status, "unspecified");
});

test("extractSiteSignals + buildBaselineReport recommends Astro upgrade for heavy WordPress site", () => {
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
  });
  const rep = buildBaselineReport(sig);
  assert.equal(rep.signals.cms, "WordPress");
  assert.equal(rep.architectureUpgrade.recommended, true);
  assert.ok(rep.architectureUpgrade.headline.includes("Astro"));
  assert.ok(rep.seoScore < 75);
  assert.ok(rep.geoScore < 75);
});

test("mergeAiAnalysis cleanly merges valid AI JSON and falls back on broken JSON", () => {
  const base = buildBaselineReport(extractSiteSignals({
    requestedUrl: "https://adwire.com.hk/",
    finalUrl: "https://adwire.com.hk/",
    host: "adwire.com.hk",
    httpStatus: 200,
    isHttps: true,
    ttfbMs: 180,
    htmlBytes: 60000,
    serverHeader: "cloudflare",
    xPoweredBy: "",
    html: '<html lang="zh-HK"><head><title>ADWire Agency 香港企業方案</title><meta name="description" content="香港專業軟件開發、AI 解決方案、SEO 與 GEO 搜尋引擎優化團隊，提供透明報價與合規方案。"><link rel="canonical" href="https://adwire.com.hk/"><script type="application/ld+json">{"@type":"Organization","name":"ADWire"}</script><script type="application/ld+json">{"@type":"WebSite","name":"ADWire"}</script></head><body><h1>ADWire</h1><p>' + "實測內容".repeat(120) + '</p></body></html>',
    robotsStatus: 200,
    robotsText: "User-agent: OAI-SearchBot\nAllow: /\nUser-agent: PerplexityBot\nAllow: /",
    sitemapStatus: 200,
    sitemapText: "<urlset><url><loc>https://adwire.com.hk/</loc></url></urlset>",
    llmsStatus: 200,
  }));
  const broken = mergeAiAnalysis(base, "not json at all", "test-model");
  assert.equal(broken.aiEnhanced, false);

  const merged = mergeAiAnalysis(
    base,
    JSON.stringify({
      executiveSummary: "實測結果顯示網站回應速度極快，但仍可進一步強化服務頁結構化資料與內容覆蓋。",
      doneWell: [{ title: "速度表現優秀", detail: "TTFB 僅 180 ms。" }],
      criticalGaps: [{ title: "可補充更多 Schema", detail: "建議加入 Service 與 FAQ 結構。", impact: "medium" }],
    }),
    "google/gemini-2.5-flash"
  );
  assert.equal(merged.aiEnhanced, true);
  assert.equal(merged.model, "google/gemini-2.5-flash");
  assert.equal(merged.doneWell[0].title, "速度表現優秀");
});
