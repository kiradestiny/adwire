/** 端對端測試 /api/seo-geo-audit：全部外部連線都係假嘅，唔會打真網站、OpenRouter 或寄信。 */
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { test } from "node:test";
import { onRequestPost } from "../functions/api/seo-geo-audit.ts";
import { AUDIT_MODELS } from "../lib/openrouter.ts";

const OG = `<meta property="og:title" content="x">`;
const PAGE = `<!doctype html><html lang="zh-HK"><head><title>示範公司｜香港網站設計服務</title><meta name=description content="Willy's demo page"><link rel=canonical href=https://www.demo.com.hk/>${OG}</head><body><h1>示範公司</h1><p>${"我們提供香港網站設計服務。".repeat(40)}</p></body></html>`;
const CHALLENGE = `<html><head><link rel="icon" href="data:;"><meta http-equiv="refresh" content="0;/.well-known/sgcaptcha/?r=%2F&y=ipr:1.2.3.4:1.1"></head></html>`;
const AI_JSON = JSON.stringify({
  executiveSummary: "這是由 AI 根據實測數據撰寫的總結內容，長度足夠通過檢查。",
  criticalGaps: [{ title: "欠缺結構化資料", detail: "首頁未見 JSON-LD。", impact: "high" }],
  seoRecommendations: [{ priority: "P0", title: "補回 Sitemap", detail: "建立 XML Sitemap。", serviceKey: "seo" }],
  geoRecommendations: [{ priority: "P1", title: "加入 Schema", detail: "加入 Organization。", serviceKey: "geo" }],
});

type Reply = Response | Error;
const html = (body: string, status = 200, headers: Record<string, string> = {}) =>
  new Response(body, { status, headers: { "content-type": "text/html", ...headers } });
const at = (res: Response, url: string) => Object.defineProperty(res, "url", { value: url });
const aiOk = (content = AI_JSON) => Response.json({ choices: [{ message: { content } }], usage: { cost: 0.0005 } });

function memoryKv() {
  const values = new Map<string, string>();
  const ttl = new Map<string, number | undefined>();
  return {
    values,
    ttl,
    async get(k: string) { return values.get(k) ?? null; },
    async put(k: string, v: string, o?: { expirationTtl?: number }) { values.set(k, v); ttl.set(k, o?.expirationTtl); },
    keys: (prefix: string) => [...values.keys()].filter((k) => k.startsWith(prefix)),
  };
}

async function run(opts: {
  url: string;
  whatsapp?: string;
  kv?: ReturnType<typeof memoryKv>;
  site: (url: string) => Reply;
  ai?: (model: string) => Reply;
  mailStatus?: number;
  font?: boolean;
}) {
  const kv = opts.kv ?? memoryKv();
  const crawled: string[] = [];
  const aiBodies: Record<string, unknown>[] = [];
  const mails: { subject: string; html: string; text: string; attachments?: { filename: string; content: string }[] }[] = [];
  const realFetch = globalThis.fetch;
  const realError = console.error;
  console.error = () => {};
  globalThis.fetch = (async (input: unknown, init: RequestInit = {}) => {
    const u = String(input);
    let reply: Reply;
    if (u.startsWith("https://openrouter.ai/")) {
      const body = JSON.parse(String(init.body)) as Record<string, unknown>;
      aiBodies.push(body);
      reply = (opts.ai ?? (() => aiOk()))(String(body.model));
    } else if (u.startsWith("https://api.resend.com/")) {
      mails.push(JSON.parse(String(init.body)));
      reply = new Response("{}", { status: opts.mailStatus ?? 200 });
    } else {
      crawled.push(u);
      reply = opts.site(u);
    }
    if (reply instanceof Error) throw reply;
    return reply;
  }) as typeof fetch;
  try {
    const request = new Request("https://adwire.com.hk/api/seo-geo-audit", {
      method: "POST",
      headers: { origin: "https://adwire.com.hk", "content-type": "application/json", "cf-connecting-ip": "203.0.113.9" },
      body: JSON.stringify({ url: opts.url, whatsapp: opts.whatsapp ?? "9123 4567", formStartedAt: Date.now() - 10_000 }),
    });
    const res = await onRequestPost({
      request,
      env: {
        OPENROUTER_API_KEY: "fixture",
        RESEND_API_KEY: "fixture",
        ENQUIRIES: kv,
        ASSETS: {
          fetch: async () =>
            opts.font === false ? new Response("", { status: 404 }) : new Response(await readFile(new URL("../public/fonts/report-tc.bin", import.meta.url))),
        },
      },
    });
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    return { status: res.status, body: (await res.json()) as any, kv, crawled, aiBodies, mails };
  } finally {
    globalThis.fetch = realFetch;
    console.error = realError;
  }
}

const normalSite = (u: string): Reply => {
  const p = new URL(u);
  if (p.pathname !== "/") return html(PAGE); // 唔存在嘅檔案都回首頁 200（常見設定）
  return at(html(PAGE), "https://www.demo.com.hk/");
};

test("PDF failure still sends the enquiry email", async () => {
  const r = await run({ url: "www.demo.com.hk", site: normalSite, font: false });
  assert.equal(r.status, 200);
  assert.equal(r.mails[0].attachments, undefined);
  assert.match(r.mails[0].html, /未能製作 PDF/);
});

test("Peko case: root domain shows a challenge page, tool switches to www and reports it", async () => {
  const r = await run({
    url: "peko.com.hk",
    site: (u) => {
      const p = new URL(u);
      if (p.hostname === "peko.com.hk") return at(html(CHALLENGE, 202, { "sg-captcha": "challenge" }), u);
      if (p.pathname === "/robots.txt") return new Response("User-agent: *\nAllow: /\nSitemap: https://www.peko.com.hk/sitemap-index.xml", { headers: { "content-type": "text/plain" } });
      if (p.pathname === "/sitemap-index.xml") return new Response("<sitemapindex><sitemap><loc>x</loc></sitemap></sitemapindex>");
      if (p.pathname !== "/") return html("no", 404);
      return at(html(PAGE), u);
    },
  });
  assert.equal(r.status, 200);
  assert.equal(r.body.report.finalUrl, "https://www.peko.com.hk/");
  assert.match(r.body.report.notice, /peko\.com\.hk 未能正常開啟.*www\.peko\.com\.hk/);
  assert.match(r.body.report.criticalGaps[0].title, /peko\.com\.hk 未能正常開啟/, "AI output must not drop the measured address issue");
  assert.equal(r.body.report.signals.hasSitemap, true, "sitemap listed in robots.txt is found");
  assert.ok(r.crawled.includes("https://www.peko.com.hk/robots.txt"));
  assert.ok(!r.crawled.includes("https://peko.com.hk/robots.txt"), "support files come from the working host");
});

test("healthy site: DeepSeek first, PDF only, no false llms.txt, parser reads unquoted/apostrophe attributes", async () => {
  const r = await run({ url: "www.demo.com.hk", site: normalSite });
  assert.equal(r.aiBodies.length, 1);
  assert.equal(r.aiBodies[0].model, "deepseek/deepseek-v4.1-flash-1214");
  const { report } = r.body;
  assert.equal(report.aiEnhanced, true);
  assert.equal(report.signals.metaDescription, "Willy's demo page");
  assert.equal(report.signals.canonicalUrl, "https://www.demo.com.hk/");
  assert.equal(report.signals.hasLlmsTxt, false);
  assert.equal(report.signals.hasRobotsTxt, false);
  assert.deepEqual(report.signals.variantIssues, []);
  const [mail] = r.mails;
  assert.equal(mail.attachments?.length, 1);
  assert.match(mail.attachments![0].filename, /\.pdf$/);
  const pdf = Buffer.from(mail.attachments![0].content, "base64");
  assert.equal(pdf.subarray(0, 5).toString(), "%PDF-");
  assert.ok(pdf.length < 300_000, `PDF too large: ${pdf.length}`);
  assert.equal(r.kv.keys("seogeo:lead:").length, 1);
});

test("two fallbacks: provider error, then broken JSON, then the third model succeeds", async () => {
  const replies = [new Response("", { status: 404 }), aiOk("not json"), aiOk()];
  const r = await run({ url: "www.demo.com.hk", site: normalSite, ai: () => replies.shift()! });
  assert.deepEqual(r.aiBodies.map((b) => b.model), AUDIT_MODELS.map((m) => m.id));
  assert.equal(r.body.report.model, AUDIT_MODELS[2].id);
  assert.match(r.mails[0].html, /http_404/);
  assert.match(r.mails[0].html, /bad_output/);
});

test("all models fail: report still delivered, reason emailed, short cache", async () => {
  const r = await run({ url: "www.demo.com.hk", site: normalSite, ai: () => new Response("", { status: 402 }) });
  assert.equal(r.status, 200);
  assert.equal(r.body.report.aiEnhanced, false);
  assert.match(r.mails[0].text, /AI 分析：未能運作.*http_402/);
  assert.equal(r.kv.ttl.get(r.kv.keys("seogeo:v4:page:")[0]), 1800);
});

for (const [name, reply, reason] of [
  ["challenge", () => html(CHALLENGE, 202), "challenge"],
  ["403", () => html("<html><title>Forbidden</title></html>", 403), "blocked"],
  ["404", () => html("<html><title>Not found</title></html>", 404), "not_found"],
  ["500", () => html("<html></html>", 500), "server_error"],
  ["empty", () => html(""), "empty"],
  ["dns", () => new TypeError("fetch failed"), "network"],
] as [string, () => Reply, string][]) {
  test(`failed scan (${name}) is never scored, and the contact is kept`, async () => {
    const r = await run({ url: "broken.com.hk", site: reply });
    assert.equal(r.status, 422);
    assert.equal(r.body.reason, reason);
    assert.equal(r.body.report, undefined);
    assert.equal(r.aiBodies.length, 0);
    assert.equal(r.mails.length, 1);
    assert.match(r.mails[0].subject, /檢測失敗，請跟進/);
    assert.match(r.mails[0].text, /9123 4567/);
    const lead = JSON.parse(r.kv.values.get(r.kv.keys("seogeo:lead:")[0])!);
    assert.equal(lead.whatsapp, "9123 4567");
    assert.equal(lead.reason, reason);
    assert.equal(r.kv.keys("seogeo:ip:").length, 0, "failed scan must not use the daily quota");
  });
}

test("retrying a failed site does not hit it again or email twice; another contact is still recorded", async () => {
  const first = await run({ url: "broken.com.hk", site: () => html("", 500) });
  const again = await run({ url: "broken.com.hk", site: () => html("", 500), kv: first.kv });
  assert.equal(again.status, 422);
  assert.equal(again.crawled.length, 0);
  assert.equal(again.mails.length, 0);
  const other = await run({ url: "broken.com.hk", whatsapp: "9876 5432", site: () => html("", 500), kv: first.kv });
  assert.equal(other.mails.length, 1);
});

test("message does not claim the contact was received when nothing could be saved", async () => {
  const kv = memoryKv();
  const put = kv.put;
  kv.put = async (k, v, o) => { if (k.startsWith("seogeo:lead:")) throw new Error("full"); return put(k, v, o); };
  const r = await run({ url: "broken.com.hk", kv, site: () => html("", 500), mailStatus: 500 });
  assert.doesNotMatch(r.body.message, /已收到/);
});

test("same visitor within 24h sees the last report without a second email, and can retest after expiry", async () => {
  const first = await run({ url: "www.demo.com.hk", site: normalSite });
  const again = await run({ url: "www.demo.com.hk", site: normalSite, kv: first.kv });
  assert.equal(again.status, 200);
  assert.equal(again.body.cached, true);
  assert.equal(again.mails.length, 0);
  assert.equal(first.kv.ttl.get(first.kv.keys("seogeo:v4:own:")[0]), 86_400);
  for (const k of [...first.kv.keys("seogeo:v4:own:"), ...first.kv.keys("seogeo:v4:page:")]) first.kv.values.delete(k);
  const later = await run({ url: "www.demo.com.hk", site: normalSite, kv: first.kv });
  assert.equal(later.body.cached, false);
});

test("different pages of one site do not share a cached report", async () => {
  const site = (u: string): Reply => at(html(PAGE.replace("示範公司｜", new URL(u).pathname === "/" ? "首頁｜" : "內頁｜")), u);
  const home = await run({ url: "www.demo.com.hk", site });
  const inner = await run({ url: "www.demo.com.hk/about", site, kv: home.kv });
  assert.equal(inner.body.cached, false);
  assert.match(inner.body.report.signals.title, /內頁/);
});
