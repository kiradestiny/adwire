/**
 * tests/ai-visibility.test.ts — lib/ai-visibility.ts 單元測試（零網絡）
 *   node --experimental-strip-types tests/ai-visibility.test.ts
 */
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import {
  normaliseHost, isValidContact, buildQuestions, analyse, parseOpenRouter, dailyCap, hkDateKey, cleanText, AIVIS_LIMITS,
} from "../lib/ai-visibility.ts";

test("normaliseHost 接受網址、去 www、拒絕 IP／localhost／亂碼", () => {
  assert.equal(normaliseHost("https://www.Example.com.hk/about"), "example.com.hk");
  assert.equal(normaliseHost("adwire.com.hk"), "adwire.com.hk");
  assert.equal(normaliseHost("127.0.0.1"), "");
  assert.equal(normaliseHost("localhost"), "");
  assert.equal(normaliseHost("not a url"), "");
});

test("isValidContact：電郵或 8 位以上電話", () => {
  assert.ok(isValidContact("a@b.hk"));
  assert.ok(isValidContact("+852 9123 4567"));
  assert.ok(!isValidContact("1234"));
});

test("cleanText 移除角括號同控制字元", () => {
  assert.equal(cleanText("<script>x</script>\n", 50), "script x /script");
});

test("buildQuestions 5 條，2 條包含公司名", () => {
  const q = buildQuestions({ company: "測試公司", host: "test.hk", service: "會計服務" });
  assert.equal(q.length, 5);
  assert.equal(q.filter((x) => x.includes("測試公司")).length, 2);
});

test("parseOpenRouter 讀 url_citation 及內文網址", () => {
  const r = parseOpenRouter("q", {
    choices: [{ message: { content: "推薦 ABC https://abc.hk", annotations: [{ type: "url_citation", url_citation: { url: "https://www.xyz.com/a" } }] } }],
  });
  assert.equal(r.error, false);
  assert.deepEqual(r.citations.map((c) => c.url), ["https://www.xyz.com/a", "https://abc.hk"]);
  assert.equal(parseOpenRouter("q", {}).error, true);
});

test("analyse：計分唔計出錯問題，認得公司名及網域", () => {
  const input = { company: "ADWire", host: "adwire.com.hk", service: "SEO" };
  const rep = analyse(input, [
    { question: "1", answer: "可以考慮 adwire 同 other", citations: [{ url: "https://other.hk" }] },
    { question: "2", answer: "其他公司", citations: [{ url: "https://other.hk/x" }] },
    { question: "3", answer: "", citations: [], error: true },
    { question: "4", answer: "冇資料", citations: [{ url: "https://www.adwire.com.hk/" }] },
    { question: "5", answer: "冇資料", citations: [] },
  ], "m", new Date("2026-12-07T00:00:00Z"));
  assert.equal(rep.answeredCount, 4);
  assert.equal(rep.mentionedCount, 2);
  assert.equal(rep.score, 50);
  assert.deepEqual(rep.topOtherSites, ["other.hk"]);
  assert.ok(rep.questions[3].citedOwnSite);
});

test("dailyCap 有預設及硬上限；hkDateKey 用香港日期", () => {
  assert.equal(dailyCap(undefined), AIVIS_LIMITS.defaultDailyCap);
  assert.equal(dailyCap("99999"), AIVIS_LIMITS.hardMaxDaily);
  assert.equal(hkDateKey(new Date("2026-12-07T17:00:00Z")), "2026-12-08");
});

test("handler 防護接線：Turnstile、快取、IP 及每日上限喺呼叫 AI 之前", () => {
  const src = readFileSync(new URL("../functions/api/ai-visibility.ts", import.meta.url), "utf8");
  const iAsk = src.indexOf("buildQuestions(input).map");
  for (const k of ["validateSubmissionEnvelope(", "verifyHumanToken(", "aivis:domain:", "perIpPerDay", "dailyCap(env.AIVIS_DAILY_CAP)"]) {
    const i = src.indexOf(k);
    assert.ok(i > 0 && i < iAsk, `${k} 要喺呼叫 AI 之前`);
  }
  assert.ok(!/OPENROUTER_API_KEY[^\n]*json\(/.test(src), "唔可以回傳 key");
});
