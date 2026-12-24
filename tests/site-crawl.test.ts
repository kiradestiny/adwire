import assert from "node:assert/strict";
import { test } from "node:test";
import { alternateHostUrl, classifyCrawl, findVariantIssues, readTags, sitemapFromRobots, type CrawlResponse } from "../lib/site-crawl.ts";

const res = (o: Partial<CrawlResponse>): CrawlResponse => ({
  status: 200, finalUrl: "https://x.com/", ttfbMs: 1, text: "<html><body>hi</body></html>", bytes: 1,
  serverHeader: "", xPoweredBy: "", contentType: "text/html", challengeHeader: false, ...o,
});

test("readTags copes with mixed quotes, > in values, unquoted and malformed tags", () => {
  assert.deepEqual(readTags(`<meta name="description" content="Willy's > best &amp; more">`, "meta"), [{ name: "description", content: "Willy's > best & more" }]);
  assert.deepEqual(readTags(`<link rel=canonical href=https://x.com/a/><p>`, "link"), [{ rel: "canonical", href: "https://x.com/a/" }]);
  assert.deepEqual(readTags(`<META CONTENT='say "hi"' NAME=a>`, "meta"), [{ content: 'say "hi"', name: "a" }]);
  assert.equal(readTags(`<metadata name="x"><meta name="y">`, "meta").length, 1);
  assert.equal(readTags(`<img alt="unclosed`, "img").length, 0);
});

test("readTags stays fast on hostile input", () => {
  const started = Date.now();
  readTags(`<meta x="`.repeat(150_000), "meta");
  assert.ok(Date.now() - started < 5_000);
});

test("ordinary Cloudflare pages are not mistaken for challenge pages", () => {
  assert.equal(classifyCrawl(res({ text: `<html><title>店</title><script src="/cdn-cgi/challenge-platform/scripts/jsd/main.js"></script></html>` })), "ok");
  assert.equal(classifyCrawl(res({ status: 403, text: `<title>Just a moment...</title><script>window._cf_chl_opt={}</script>` })), "challenge");
  assert.equal(classifyCrawl(res({ status: 530 })), "network");
  assert.equal(classifyCrawl(res({ text: "%PDF-1.7", contentType: "application/pdf" })), "not_html");
});

test("alternateHostUrl only toggles www on root domains", () => {
  assert.equal(alternateHostUrl("https://peko.com.hk/a?b=1"), "https://www.peko.com.hk/a?b=1");
  assert.equal(alternateHostUrl("https://www.peko.com.hk/"), "https://peko.com.hk/");
  assert.equal(alternateHostUrl("https://demo.hk/"), "https://www.demo.hk/");
  assert.equal(alternateHostUrl("https://shop.demo.com/"), null);
  assert.equal(alternateHostUrl("https://shop.demo.com.hk/"), null);
});

test("findVariantIssues reports broken, duplicate and insecure addresses only", () => {
  const main = "https://www.x.com/";
  assert.deepEqual(findVariantIssues(main, [
    { url: "https://x.com/", outcome: "ok", status: 200, finalUrl: main },
    { url: "http://www.x.com/", outcome: "ok", status: 200, finalUrl: main },
  ]), []);
  const issues = findVariantIssues(main, [
    { url: "https://x.com/", outcome: "ok", status: 200, finalUrl: "https://x.com/" },
    { url: "http://www.x.com/", outcome: "ok", status: 200, finalUrl: "http://www.x.com/" },
  ]);
  assert.deepEqual(issues.map((i) => i.impact), ["medium", "high"]);
});

test("sitemapFromRobots ignores other sites", () => {
  assert.equal(sitemapFromRobots("Sitemap: https://evil.com/s.xml\nsitemap: /map.xml", "https://www.x.com/"), "https://www.x.com/map.xml");
});
