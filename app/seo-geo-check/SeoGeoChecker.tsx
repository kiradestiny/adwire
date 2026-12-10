"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  Search, Loader2, CheckCircle2, AlertTriangle, XCircle, ArrowRight,
  Printer, FileText, MessageCircle, ShieldAlert, Cpu, Gauge, Globe, Sparkles,
  Activity, Target, Bot,
} from "lucide-react";
import { getWhatsAppUrl } from "@/lib/site-config";
import type { AuditActionItem, SeoGeoAuditReport, SiteSignals } from "@/lib/seo-geo-audit";

const TURNSTILE_SITE_KEY = "0x4AAAAAAFFvSQ_aR523_Eeq";

type TurnstileApi = {
  render: (el: HTMLElement, opts: Record<string, unknown>) => string;
  reset: (id?: string) => void;
};
const ts = (): TurnstileApi | undefined => (window as unknown as { turnstile?: TurnstileApi }).turnstile;

const SCAN_STEPS = [
  "正在連線目標網站並量度伺服器回應速度（TTFB）…",
  "正在掃描技術架構（WordPress／Shopify／Astro）、GA4／GTM／Meta Pixel 與 Schema…",
  "正在檢查 robots.txt AI 搜尋爬蟲權限與 XML Sitemap…",
  "AI 顧問正分別整理 SEO 與 GEO 改善建議及視覺化圖表…",
];

/** 圓形 SVG 儀表分數環（大字體易讀版） */
function RadialGauge({ label, score, sub }: { label: string; score: number; sub: string }) {
  const r = 52;
  const circ = 2 * Math.PI * r;
  const offset = circ - (Math.max(0, Math.min(100, score)) / 100) * circ;
  const stroke = score >= 80 ? "#059669" : score >= 55 ? "#f5a623" : "#dc2626";
  const badgeCls =
    score >= 80 ? "bg-emerald-50 text-emerald-800 border-emerald-200"
    : score >= 55 ? "bg-amber-50 text-amber-900 border-amber-200"
    : "bg-red-50 text-red-800 border-red-200";
  const statusText = score >= 80 ? "表現優秀" : score >= 55 ? "有明顯改善空間" : "急需專業優化";

  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-6 flex flex-col items-center text-center shadow-sm print-avoid-break">
      <p className="text-base font-bold text-[#0f4c81] mb-3">{label}</p>
      <div className="relative w-36 h-36 sm:w-40 sm:h-40">
        <svg viewBox="0 0 132 132" className="w-full h-full -rotate-90" aria-hidden="true">
          <circle cx="66" cy="66" r={r} fill="none" stroke="#e2e8f0" strokeWidth="12" />
          <circle
            cx="66"
            cy="66"
            r={r}
            fill="none"
            stroke={stroke}
            strokeWidth="12"
            strokeLinecap="round"
            strokeDasharray={circ}
            strokeDashoffset={offset}
            className="transition-all duration-700"
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-4xl font-extrabold text-[#0f4c81] tabular-nums">{score}</span>
          <span className="text-sm font-semibold text-gray-500">/ 100</span>
        </div>
      </div>
      <span className={`mt-3.5 px-4 py-1 rounded-full text-sm font-bold border ${badgeCls}`}>{statusText}</span>
      <p className="text-sm text-gray-600 mt-2.5 leading-snug">{sub}</p>
    </div>
  );
}

/** 計算 5 大實測維度分數供雷達圖與橫條圖繪製 */
function computeRadarMetrics(s: SiteSignals): { label: string; score: number; note: string }[] {
  const speed = Math.max(
    15,
    Math.min(
      100,
      (s.ttfbMs <= 500 ? 95 : s.ttfbMs <= 900 ? 75 : s.ttfbMs <= 1400 ? 52 : 30) -
        (s.scriptCount > 25 ? 20 : s.scriptCount > 15 ? 8 : 0)
    )
  );
  let onPage = 25;
  if (s.isHttps) onPage += 20;
  if (s.title && s.titleLen >= 10) onPage += 18;
  if (s.metaDescription && s.metaDescLen >= 40) onPage += 15;
  if (s.h1Count === 1) onPage += 12;
  if (s.hasCanonical) onPage += 10;
  if (s.hasNoindex) onPage = 10;

  const schema =
    s.schemaTypes.length >= 3 ? 95 : s.schemaTypes.length === 2 ? 78 : s.schemaTypes.length === 1 ? 50 : 18;

  const blocked = s.aiBots.filter((b) => b.status === "blocked").length;
  const allowed = s.aiBots.filter((b) => b.status === "allowed").length;
  const crawler = blocked > 0 ? 22 : allowed >= 3 ? 95 : allowed >= 1 ? 74 : s.hasRobotsTxt ? 55 : 35;

  const t = s.tracking;
  let tracking = 15;
  if (t?.hasGa4) tracking += 22;
  if (t?.hasGtm) tracking += 18;
  if (t?.hasGoogleAdsConversion) tracking += 15;
  if (t?.hasMetaPixel) tracking += 15;
  if (t?.hasMetaCapiSignals) tracking += 15;
  else if (!t && s.hasAnalyticsOrGtm) tracking = 60;

  return [
    { label: "載入速度", score: Math.min(100, speed), note: `${s.ttfbMs} ms・${s.scriptCount} Script` },
    { label: "基礎 SEO", score: Math.min(100, onPage), note: `H1:${s.h1Count}・${s.hasSitemap ? "有 Sitemap" : "無 Sitemap"}` },
    { label: "Schema 結構", score: Math.min(100, schema), note: s.schemaTypes.length ? `${s.schemaTypes.length} 種結構標記` : "尚未部署" },
    { label: "AI 爬蟲開放", score: Math.min(100, crawler), note: blocked > 0 ? `${blocked} 個遭封鎖` : `${allowed} 個明確開放` },
    { label: "行銷與轉換追蹤", score: Math.min(100, tracking), note: t ? `${[t.hasGa4 && "GA4", t.hasGtm && "GTM", t.hasGoogleAdsConversion && "Ads", t.hasMetaPixel && "Pixel", t.hasMetaCapiSignals && "CAPI"].filter(Boolean).length}/5 項偵測` : "基本檢測" },
  ];
}

/** 放大清晰版 5 軸 SVG 雷達圖＋右側維度橫條對比（桌面、手機與 A4 PDF 均清晰易讀） */
function FiveAxisRadarSection({ signals }: { signals: SiteSignals }) {
  const metrics = computeRadarMetrics(signals);
  const cx = 280;
  const cy = 168;
  const maxR = 96;
  const n = metrics.length;

  const pt = (idx: number, pct: number) => {
    const angle = -Math.PI / 2 + (idx * 2 * Math.PI) / n;
    const r = (pct / 100) * maxR;
    return [cx + r * Math.cos(angle), cy + r * Math.sin(angle)] as const;
  };

  const polyStr = (pct: number) =>
    metrics.map((_, i) => pt(i, pct).map((v) => v.toFixed(1)).join(",")).join(" ");

  const dataPoly = metrics
    .map((m, i) => pt(i, m.score).map((v) => v.toFixed(1)).join(","))
    .join(" ");

  // 為 5 個頂點度身微調標籤位置與對齊方式，配合 560 寬 viewBox 確保大字體絕不裁切
  const labelOffsets: { dx: number; dy: number; anchor: "middle" | "start" | "end" }[] = [
    { dx: 0, dy: -22, anchor: "middle" },      // 頂：載入速度
    { dx: 16, dy: 4, anchor: "start" },        // 右上：基礎 SEO
    { dx: 12, dy: 24, anchor: "start" },       // 右下：Schema 結構
    { dx: -12, dy: 24, anchor: "end" },        // 左下：AI 爬蟲開放
    { dx: -16, dy: 4, anchor: "end" },         // 左上：行銷與轉換追蹤
  ];

  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm print-avoid-break">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <h3 className="text-lg font-bold text-[#0f4c81]">五大維度健康雷達圖</h3>
        <div className="flex items-center gap-4 text-sm font-medium text-gray-600">
          <span className="inline-flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-full bg-[#0f4c81]" />貴站實測
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-4 h-0.5 bg-[#f5a623]" />專業標準 (85)
          </span>
        </div>
      </div>

      <div className="grid lg:grid-cols-[1.2fr_1fr] gap-6 items-center">
        <div className="w-full flex justify-center">
          <svg
            viewBox="0 0 560 340"
            className="w-full max-w-[540px] h-auto"
            role="img"
            aria-label="網站五大維度 SEO 與 GEO 健康雷達圖"
          >
            {[25, 50, 75, 100].map((lv) => (
              <polygon key={lv} points={polyStr(lv)} fill="none" stroke="#cbd5e1" strokeWidth="1.2" />
            ))}
            <polygon points={polyStr(85)} fill="none" stroke="#f5a623" strokeWidth="2" strokeDasharray="6 4" />
            {metrics.map((_, i) => {
              const [x, y] = pt(i, 100);
              return <line key={i} x1={cx} y1={cy} x2={x} y2={y} stroke="#cbd5e1" strokeWidth="1.2" />;
            })}
            <polygon points={dataPoly} fill="#0f4c81" fillOpacity="0.2" stroke="#0f4c81" strokeWidth="3" />
            {metrics.map((m, i) => {
              const [x, y] = pt(i, m.score);
              const [ax, ay] = pt(i, 100);
              const off = labelOffsets[i];
              return (
                <g key={m.label}>
                  <circle cx={x} cy={y} r="5.5" fill="#f5a623" stroke="#0f4c81" strokeWidth="2" />
                  <text
                    x={ax + off.dx}
                    y={ay + off.dy}
                    textAnchor={off.anchor}
                    dominantBaseline="middle"
                    fill="#0f4c81"
                    fontSize="15.5"
                    fontWeight="700"
                  >
                    {m.label} ({m.score})
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* 右側維度進度條（大字體輔助速覽） */}
        <div className="space-y-4">
          {metrics.map((m) => {
            const barColor = m.score >= 80 ? "bg-emerald-500" : m.score >= 55 ? "bg-amber-400" : "bg-red-500";
            return (
              <div key={m.label}>
                <div className="flex items-baseline justify-between gap-2 mb-1.5">
                  <span className="text-base font-bold text-[#0f4c81]">{m.label}</span>
                  <span className="text-sm text-gray-600">
                    {m.note} ｜ <strong className="text-base text-[#0f4c81] tabular-nums">{m.score}</strong> / 100
                  </span>
                </div>
                <div className="relative h-3 rounded-full bg-gray-100 overflow-hidden">
                  <div className={`h-full rounded-full ${barColor}`} style={{ width: `${m.score}%` }} />
                  <div
                    className="absolute top-0 bottom-0 w-0.5 bg-[#0f4c81]/60"
                    style={{ left: "85%" }}
                    title="專業基準線 85 分"
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/** 伺服器速度儀表尺 */
function SpeedometerBar({ ttfbMs, scriptCount, cms }: { ttfbMs: number; scriptCount: number; cms: string }) {
  const pct = Math.min(96, Math.max(4, Math.round((ttfbMs / 2000) * 100)));
  const status = ttfbMs <= 600 ? "快速（理想）" : ttfbMs <= 1400 ? "偏慢（建議加速）" : "過慢（影響排名及轉換）";
  const textCls = ttfbMs <= 600 ? "text-emerald-700" : ttfbMs <= 1400 ? "text-amber-700" : "text-red-700";

  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm print-avoid-break">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
        <div>
          <h3 className="text-lg font-bold text-[#0f4c81]">伺服器回應速度（TTFB）與前端負荷</h3>
          <p className="text-sm sm:text-base text-gray-600 mt-1">
            偵測架構：<strong className="text-[#0f4c81]">{cms}</strong> ｜ 頁面載入 <strong>{scriptCount}</strong> 個 Script
          </p>
        </div>
        <span className={`text-base sm:text-lg font-extrabold ${textCls}`}>{ttfbMs} ms · {status}</span>
      </div>
      <div className="relative pt-2 pb-6">
        <div className="h-4 rounded-full overflow-hidden flex">
          <div className="w-[30%] bg-emerald-400" title="理想 < 600ms" />
          <div className="w-[40%] bg-amber-400" title="偏慢 600-1400ms" />
          <div className="w-[30%] bg-red-400" title="過慢 > 1400ms" />
        </div>
        <div
          className="absolute top-0.5 -translate-x-1/2 flex flex-col items-center transition-all duration-500"
          style={{ left: `${pct}%` }}
        >
          <div className="w-4 h-7 rounded-full bg-[#0f4c81] border-2 border-white shadow" />
        </div>
        <div className="flex justify-between text-xs sm:text-sm text-gray-500 mt-2.5 font-medium">
          <span>0 ms（極速）</span>
          <span>600 ms（標準線）</span>
          <span>1,400 ms（警戒線）</span>
          <span>2,000+ ms</span>
        </div>
      </div>
    </div>
  );
}

/** 5 大廣告與轉換追蹤碼專區（GA4 / GTM / Google Ads / Meta Pixel / CAPI） */
function MarketingTrackingSection({ s }: { s: SiteSignals }) {
  const t = s.tracking;
  if (!t) return null;

  const items: {
    name: string;
    state: "pass" | "warn" | "fail";
    statusText: string;
    detail: string;
  }[] = [
    {
      name: "GA4 數據分析",
      state: t.hasGa4 ? "pass" : t.hasGtm ? "warn" : "fail",
      statusText: t.hasGa4 ? "已偵測" : t.hasGtm ? "疑透過 GTM 載入" : "未偵測到",
      detail: t.ga4Ids.length ? t.ga4Ids.join(", ") : t.hasGtm ? "HTML 未直出 G- ID，請核實 GTM 容器" : "無法追蹤自然及廣告流量來源",
    },
    {
      name: "Google Tag Manager",
      state: t.hasGtm ? "pass" : "warn",
      statusText: t.hasGtm ? "已安裝" : "未偵測到",
      detail: t.gtmIds.length ? t.gtmIds.join(", ") : "建議以 GTM 統一管理所有轉換事件",
    },
    {
      name: "Google Ads 轉換碼",
      state: t.hasGoogleAdsConversion ? "pass" : t.hasGtm ? "warn" : "fail",
      statusText: t.hasGoogleAdsConversion ? "已偵測" : t.hasGtm ? "需於 GTM 核實" : "未偵測到",
      detail: t.googleAdsIds.length ? t.googleAdsIds.join(", ") : "投放 Google 廣告必須核對表單／查詢回傳",
    },
    {
      name: "Meta (FB) Pixel",
      state: t.hasMetaPixel ? "pass" : "fail",
      statusText: t.hasMetaPixel ? "已安裝" : "未偵測到",
      detail: t.metaPixelIds.length ? `ID: ${t.metaPixelIds[0]}` : "未見 Facebook／IG 再行銷及事件追蹤碼",
    },
    {
      name: "Meta Conversion API",
      state: t.hasMetaCapiSignals ? "pass" : "warn",
      statusText: t.hasMetaCapiSignals ? "偵測到伺服器線索" : "未見前端線索",
      detail: t.metaCapiHints.length ? t.metaCapiHints.join("、") : "CAPI 屬後端回傳，需於 Events Manager 核實",
    },
  ];

  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm print-avoid-break">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
        <h3 className="text-lg font-bold text-[#0f4c81] flex items-center gap-2">
          <Activity size={20} className="text-[#f5a623]" />
          五大廣告與轉換追蹤碼偵測（GA4／GTM／轉換代碼／Pixel／CAPI）
        </h3>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
        {items.map((it, idx) => {
          const cls =
            it.state === "pass" ? "border-emerald-200 bg-emerald-50"
            : it.state === "warn" ? "border-amber-200 bg-amber-50"
            : "border-red-200 bg-red-50";
          const spanCls = idx === items.length - 1 ? "sm:col-span-2 lg:col-span-1" : "";
          return (
            <div key={it.name} className={`rounded-xl border p-4 ${cls} ${spanCls}`}>
              <div className="flex items-center justify-between gap-1.5 mb-1.5">
                <span className="text-sm font-bold text-gray-800">{it.name}</span>
                {it.state === "pass" ? (
                  <CheckCircle2 size={18} className="text-emerald-600 flex-shrink-0" />
                ) : it.state === "warn" ? (
                  <AlertTriangle size={18} className="text-amber-600 flex-shrink-0" />
                ) : (
                  <XCircle size={18} className="text-red-600 flex-shrink-0" />
                )}
              </div>
              <p className="text-base font-extrabold text-[#0f4c81]">{it.statusText}</p>
              <p className="text-xs sm:text-sm text-gray-700 mt-1.5 leading-snug break-words">{it.detail}</p>
            </div>
          );
        })}
      </div>
      <p className="text-xs sm:text-sm text-gray-500 mt-3.5 leading-relaxed">
        註：Meta Conversion API（CAPI）屬伺服器端點對點回傳，公開網頁掃描僅可辨識 Server-Side GTM、Stape、eventID 去重參數及常見外掛線索；如需 100% 核對廣告事件配對分數與去重率，建議預約團隊檢查 GTM 與 Meta Events Manager。
      </p>
    </div>
  );
}

/** 8 大核心指標紅綠燈圖卡（放大字體版） */
function TrafficLightGrid({ s }: { s: SiteSignals }) {
  const checks: { label: string; value: string; state: "pass" | "warn" | "fail" }[] = [
    { label: "HTTPS 安全加密", value: s.isHttps ? "已啟用" : "未啟用", state: s.isHttps ? "pass" : "fail" },
    { label: "標題與描述", value: s.title && s.metaDescription ? `${s.titleLen} / ${s.metaDescLen} 字` : "不完整", state: s.title && s.metaDescLen >= 40 ? "pass" : "warn" },
    { label: "H1 結構層級", value: s.h1Count === 1 ? "單一清晰" : `${s.h1Count} 個 H1`, state: s.h1Count === 1 ? "pass" : s.h1Count === 0 ? "fail" : "warn" },
    { label: "XML Sitemap", value: s.hasSitemap ? `${s.sitemapUrlCount} 項` : "未偵測到", state: s.hasSitemap ? "pass" : "fail" },
    { label: "Schema 結構標記", value: s.schemaTypes.length > 0 ? `${s.schemaTypes.length} 種` : "完全欠缺", state: s.schemaTypes.length >= 2 ? "pass" : s.schemaTypes.length === 1 ? "warn" : "fail" },
    { label: "SSR 文字可讀", value: `${s.visibleTextChars.toLocaleString()} 字`, state: s.visibleTextChars >= 500 ? "pass" : s.visibleTextChars >= 200 ? "warn" : "fail" },
    { label: "WebP 圖片率", value: `${s.webpRatioPct}%`, state: s.webpRatioPct >= 60 ? "pass" : s.webpRatioPct >= 30 ? "warn" : "fail" },
    { label: "llms.txt 索引檔", value: s.hasLlmsTxt ? "已建立" : "未建立", state: s.hasLlmsTxt ? "pass" : "warn" },
  ];

  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm print-avoid-break">
      <h3 className="text-lg font-bold text-[#0f4c81] mb-4">八大核心技術體檢紅綠燈</h3>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
        {checks.map((c) => {
          const cls =
            c.state === "pass" ? "border-emerald-200 bg-emerald-50"
            : c.state === "warn" ? "border-amber-200 bg-amber-50"
            : "border-red-200 bg-red-50";
          return (
            <div key={c.label} className={`rounded-xl border p-4 ${cls}`}>
              <div className="flex items-center justify-between gap-1.5 mb-1.5">
                <span className="text-sm font-bold text-gray-800">{c.label}</span>
                {c.state === "pass" ? (
                  <CheckCircle2 size={18} className="text-emerald-600 flex-shrink-0" />
                ) : c.state === "warn" ? (
                  <AlertTriangle size={18} className="text-amber-600 flex-shrink-0" />
                ) : (
                  <XCircle size={18} className="text-red-600 flex-shrink-0" />
                )}
              </div>
              <p className="text-base font-extrabold text-[#0f4c81] truncate">{c.value}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/** 分離式建議卡片區塊（分別用於 SEO 與 GEO） */
function RecommendationSection({
  title,
  subtitle,
  scoreBadge,
  accent,
  items,
  icon,
}: {
  title: string;
  subtitle: string;
  scoreBadge: string;
  accent: "seo" | "geo";
  items: AuditActionItem[];
  icon: React.ReactNode;
}) {
  const borderAccent = accent === "seo" ? "border-t-4 border-t-[#0f4c81]" : "border-t-4 border-t-[#f5a623]";
  const badgeColor =
    accent === "seo" ? "bg-[#0f4c81] text-white" : "bg-[#f5a623] text-[#0f4c81]";

  return (
    <div className={`rounded-2xl border border-gray-200 ${borderAccent} bg-white p-6 shadow-sm print-avoid-break`}>
      <div className="flex flex-wrap items-center justify-between gap-3 mb-2">
        <h3 className="text-lg sm:text-xl font-bold text-[#0f4c81] flex items-center gap-2">
          {icon}
          {title}
        </h3>
        <span className={`px-3.5 py-1 rounded-full text-sm font-extrabold ${badgeColor}`}>{scoreBadge}</span>
      </div>
      <p className="text-sm sm:text-base text-gray-600 mb-5">{subtitle}</p>
      <div className="grid md:grid-cols-2 gap-4">
        {items.map((step, idx) => {
          const isLastOdd = items.length % 2 === 1 && idx === items.length - 1;
          return (
          <div
            key={`${accent}-${step.title}`}
            className={`rounded-xl border border-gray-200 bg-[#fafcff] p-4 sm:p-5 flex flex-col justify-between gap-3 print-avoid-break ${isLastOdd ? "md:col-span-2" : ""}`}
          >
            <div>
              <span
                className={`inline-block text-xs font-bold px-3 py-1 rounded-full mb-2 ${
                  step.priority === "P0"
                    ? "bg-red-100 text-red-800"
                    : step.priority === "P1"
                      ? "bg-blue-100 text-[#0f4c81]"
                      : "bg-gray-100 text-gray-700"
                }`}
              >
                {step.priority} 優先處理
              </span>
              <p className="font-bold text-gray-900 text-base leading-snug">{step.title}</p>
              <p className="text-sm sm:text-[15px] text-gray-700 leading-relaxed mt-2">{step.detail}</p>
            </div>
            <Link
              href={step.serviceHref}
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0f4c81] hover:text-[#f5a623] print:hidden"
            >
              {step.serviceLabel} <ArrowRight size={15} />
            </Link>
          </div>
          );
        })}
      </div>
    </div>
  );
}

export default function SeoGeoChecker() {
  const [url, setUrl] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [email, setEmail] = useState("");
  const [website2, setWebsite2] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "done" | "duplicate" | "error">("idle");
  const [stepIdx, setStepIdx] = useState(0);
  const [errorMsg, setErrorMsg] = useState("");
  const [dupHost, setDupHost] = useState("");
  const [report, setReport] = useState<SeoGeoAuditReport | null>(null);
  const [cached, setCached] = useState(false);

  const startedAt = useRef<number>(Date.now());
  const boxRef = useRef<HTMLDivElement | null>(null);
  const tokenRef = useRef("");
  const widgetId = useRef<string | null>(null);

  useEffect(() => {
    const render = () => {
      const api = ts();
      if (!boxRef.current || !api || widgetId.current) return;
      widgetId.current = api.render(boxRef.current, {
        sitekey: TURNSTILE_SITE_KEY,
        callback: (t: string) => { tokenRef.current = t; },
        "expired-callback": () => { tokenRef.current = ""; },
        "error-callback": () => { tokenRef.current = ""; },
      });
    };
    if (ts()) { render(); return; }
    let script = document.querySelector<HTMLScriptElement>("script[data-adwire-turnstile]");
    if (!script) {
      script = document.createElement("script");
      script.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
      script.async = true;
      script.defer = true;
      script.setAttribute("data-adwire-turnstile", "1");
      document.head.appendChild(script);
    }
    script.addEventListener("load", render);
    return () => script?.removeEventListener("load", render);
  }, []);

  useEffect(() => {
    if (status !== "loading") return;
    setStepIdx(0);
    const id = setInterval(() => {
      setStepIdx((i) => (i < SCAN_STEPS.length - 1 ? i + 1 : i));
    }, 3000);
    return () => clearInterval(id);
  }, [status]);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (status === "loading") return;
    if (!url.trim()) {
      setStatus("error");
      setErrorMsg("請輸入你想檢測的網站網址，例如 example.com.hk。");
      return;
    }
    if (!whatsapp.trim() && !email.trim()) {
      setStatus("error");
      setErrorMsg("請填寫 WhatsApp 電話或公司電郵（至少填寫一項），以便免費生成分析報告。");
      return;
    }
    if (whatsapp.trim() && whatsapp.replace(/\D/g, "").length < 8) {
      setStatus("error");
      setErrorMsg("請輸入有效的 WhatsApp 電話號碼（最少 8 位數字，例如 9586 1027）。");
      return;
    }
    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) {
      setStatus("error");
      setErrorMsg("請輸入有效的電郵地址（例如 name@company.com.hk）。");
      return;
    }

    setStatus("loading");
    setErrorMsg("");
    setDupHost("");
    setReport(null);

    try {
      const res = await fetch("/api/seo-geo-audit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          url: url.trim(),
          whatsapp: whatsapp.trim(),
          email: email.trim(),
          website2,
          formStartedAt: startedAt.current,
          turnstileToken: tokenRef.current,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.status === 409 || data.duplicate) {
        setStatus("duplicate");
        setDupHost(data.host || url.trim());
        setErrorMsg(
          data.message ||
            "你之前已經檢測過此網站。如需進一步了解優化方案或索取詳細報價，歡迎直接 WhatsApp 我們查詢。"
        );
      } else if (!res.ok || !data.success) {
        setStatus("error");
        setErrorMsg(data.message || "掃描暫時未能完成，請稍後再試或直接 WhatsApp 我們免費人手檢測。");
      } else {
        setReport(data.report);
        setCached(Boolean(data.cached));
        setStatus("done");
      }
    } catch {
      setStatus("error");
      setErrorMsg("網絡連線異常，請稍後再試。");
    } finally {
      tokenRef.current = "";
      const api = ts();
      if (widgetId.current && api) api.reset(widgetId.current);
    }
  }

  const totalFindings = report ? report.doneWell.length + report.criticalGaps.length : 0;
  const donePct = totalFindings > 0 && report ? Math.round((report.doneWell.length / totalFindings) * 100) : 50;
  const seoRecs = report?.seoRecommendations?.length ? report.seoRecommendations : (report?.actionPlan ?? []).slice(0, 2);
  const geoRecs = report?.geoRecommendations?.length ? report.geoRecommendations : (report?.actionPlan ?? []).slice(2);

  return (
    <div className="space-y-8 print:space-y-4">
      {/* Input Card */}
      <form
        onSubmit={onSubmit}
        className="rounded-3xl bg-white border border-gray-200 p-6 md:p-8 shadow-sm print:hidden"
      >
        <div className="space-y-4">
          <label className="block">
            <span className="block text-base font-bold text-[#0f4c81] mb-1.5">輸入網站網址 *</span>
            <input
              type="text"
              required
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="例如：yourcompany.com.hk"
              maxLength={160}
              className="w-full rounded-xl border border-gray-300 px-4 py-3.5 text-base text-gray-800 focus:border-[#0f4c81] focus:outline-none focus:ring-2 focus:ring-[#0f4c81]/15"
            />
          </label>

          <div className="rounded-2xl bg-[#f4f8fc] border border-[#0f4c81]/15 p-4">
            <p className="text-sm font-bold text-[#0f4c81] mb-3">
              聯絡資料（WhatsApp 電話或電郵 <span className="text-red-600">* 最少填寫一項</span>，以便發送及跟進報告）
            </p>
            <div className="grid sm:grid-cols-2 gap-4">
              <label className="block">
                <span className="block text-sm font-bold text-gray-700 mb-1.5">WhatsApp 電話</span>
                <input
                  type="tel"
                  value={whatsapp}
                  onChange={(e) => setWhatsapp(e.target.value)}
                  placeholder="例如：9586 1027"
                  maxLength={40}
                  className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-base text-gray-800 focus:border-[#0f4c81] focus:outline-none focus:ring-2 focus:ring-[#0f4c81]/15"
                />
              </label>
              <label className="block">
                <span className="block text-sm font-bold text-gray-700 mb-1.5">公司電郵</span>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="例如：name@company.com.hk"
                  maxLength={120}
                  className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-base text-gray-800 focus:border-[#0f4c81] focus:outline-none focus:ring-2 focus:ring-[#0f4c81]/15"
                />
              </label>
            </div>
          </div>

          <input type="text" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" value={website2} onChange={(e) => setWebsite2(e.target.value)} />
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
          <div ref={boxRef} />
          <button
            type="submit"
            disabled={status === "loading"}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#f5a623] text-[#0f4c81] px-9 py-4 rounded-full text-base font-extrabold hover:bg-[#ffb940] transition-colors shadow-md disabled:opacity-60"
          >
            {status === "loading" ? (
              <><Loader2 size={19} className="animate-spin" /> AI 正在掃描繪製報告…</>
            ) : (
              <><Search size={19} /> 立即免費快速檢測</>
            )}
          </button>
        </div>

        <div className="mt-5 pt-4 border-t border-gray-100 grid sm:grid-cols-3 gap-3 text-sm text-gray-600">
          <div className="flex items-center gap-2"><Gauge size={16} className="text-[#0f4c81] flex-shrink-0" /> 視覺化速度與 5 維雷達評分</div>
          <div className="flex items-center gap-2"><Cpu size={16} className="text-[#0f4c81] flex-shrink-0" /> 架構分析＋GA4／GTM／Pixel／CAPI 偵測</div>
          <div className="flex items-center gap-2"><Globe size={16} className="text-[#0f4c81] flex-shrink-0" /> 分開列出 SEO 與 GEO 改善建議</div>
        </div>

        {status === "loading" && (
          <div className="mt-5 rounded-2xl bg-[#f4f8fc] border border-[#0f4c81]/15 p-4 flex items-center gap-3 text-base text-[#0f4c81] font-medium">
            <Loader2 size={20} className="animate-spin flex-shrink-0 text-[#f5a623]" />
            <span>{SCAN_STEPS[stepIdx]}</span>
          </div>
        )}

        {status === "duplicate" && (
          <div className="mt-5 rounded-2xl bg-amber-50 border-2 border-[#f5a623] p-5 space-y-3" role="status">
            <p className="text-base font-bold text-[#0f4c81]">你之前已經檢測過此網站</p>
            <p className="text-sm sm:text-base text-gray-700 leading-relaxed">{errorMsg}</p>
            <div className="flex flex-wrap gap-3 pt-1">
              <a
                href={getWhatsAppUrl(`你好 ADWire，我之前用免費工具檢測過 ${dupHost}，想進一步了解改善方案同報價。`)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#25D366] text-white px-6 py-3 rounded-full text-sm sm:text-base font-bold hover:bg-[#1fb858] transition-colors"
              >
                <MessageCircle size={18} /> 直接 WhatsApp 我哋查詢
              </a>
              <Link
                href="/contact/"
                className="inline-flex items-center gap-2 bg-[#0f4c81] text-white px-6 py-3 rounded-full text-sm sm:text-base font-bold hover:bg-[#0d3f6b] transition-colors"
              >
                <FileText size={16} /> 預約 30 分鐘免費解讀
              </Link>
            </div>
          </div>
        )}

        {status === "error" && (
          <div className="mt-5 rounded-2xl bg-red-50 border border-red-200 p-4 text-sm sm:text-base text-red-700 space-y-2.5" role="alert">
            <p>{errorMsg}</p>
            <div>
              <a
                href={getWhatsAppUrl(`你好 ADWire，我想幫公司網站（${url.trim() || "尚未填寫"}）安排免費 SEO／GEO 檢測。`)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0f4c81] underline underline-offset-2"
              >
                <MessageCircle size={15} /> 直接 WhatsApp 預約免費人手檢測 →
              </a>
            </div>
          </div>
        )}
      </form>

      {/* VISUAL-FIRST, LARGE-TYPOGRAPHY REPORT */}
      {status === "done" && report && (
        <article className="rounded-3xl bg-white border border-gray-200 shadow-lg overflow-hidden print:rounded-none print:shadow-none print:border-0" aria-live="polite">
          {/* Header Banner */}
          <div className="bg-[#0f4c81] text-white p-6 md:p-8 border-b-4 border-[#f5a623] print-avoid-break">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <p className="text-xs sm:text-sm font-bold tracking-[0.15em] uppercase text-[#f5a623] mb-1.5">
                  ADWire Live AI Website Diagnostic {report.aiEnhanced ? "· AI 實測圖表報告" : "· 實測技術掃描"}
                </p>
                <div className="flex flex-wrap items-center gap-3">
                  <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold break-all">{report.host}</h2>
                  <span className="px-4 py-1 rounded-full bg-[#f5a623] text-[#0f4c81] text-base font-extrabold">
                    綜合等級 {report.grade}
                  </span>
                </div>
                <p className="text-sm sm:text-base text-blue-100 mt-2">
                  架構：{report.signals.cms} ｜ 回應：{report.signals.ttfbMs} ms ｜ 掃描：{new Date(report.scannedAt).toLocaleString("zh-HK")}
                  {cached ? "（快取）" : ""}
                </p>
              </div>
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-2 bg-[#f5a623] text-[#0f4c81] px-6 py-3 rounded-full text-sm sm:text-base font-extrabold hover:bg-[#ffb940] transition-colors print:hidden"
              >
                <Printer size={18} /> 儲存／列印輕量 PDF 報告
              </button>
            </div>
            <p className="mt-5 text-base text-white leading-relaxed bg-[#165a96] rounded-xl p-4 border border-[#3b82b6]">
              {report.executiveSummary}
            </p>
          </div>

          <div className="p-6 md:p-8 space-y-7 bg-[#fafcff] print:bg-white print:p-4 print:space-y-5">
            {/* ROW 1: 2 Large Radial Score Gauges */}
            <div className="grid sm:grid-cols-2 gap-5 print-avoid-break">
              <RadialGauge label="站內 SEO 技術分數" score={report.seoScore} sub="速度・標籤・H1・Sitemap・追蹤碼" />
              <RadialGauge label="GEO（AI 搜尋）就緒度" score={report.geoScore} sub="Schema 結構・AI 爬蟲・SSR 可讀" />
            </div>

            {/* ROW 2: Enlarged Full-Width 5-Axis Radar Chart + Score Bars */}
            <FiveAxisRadarSection signals={report.signals} />

            {/* ROW 3: Speedometer */}
            <SpeedometerBar
              ttfbMs={report.signals.ttfbMs}
              scriptCount={report.signals.scriptCount}
              cms={report.signals.cms}
            />

            {/* ROW 4: 5 Marketing & Conversion Tracking Checks */}
            <MarketingTrackingSection s={report.signals} />

            {/* ROW 5: 8-Item Core Technical Traffic-Light Grid */}
            <TrafficLightGrid s={report.signals} />

            {/* ROW 6: AI Bot Access Visual Matrix */}
            <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm print-avoid-break">
              <h3 className="text-lg font-bold text-[#0f4c81] mb-4">
                搜尋與 AI 爬蟲通行狀態（robots.txt 實測）
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
                {report.signals.aiBots.map((b) => {
                  const style =
                    b.status === "allowed" ? "border-emerald-200 bg-emerald-50 text-emerald-900"
                    : b.status === "blocked" ? "border-red-200 bg-red-50 text-red-800"
                    : "border-amber-200 bg-amber-50 text-amber-900";
                  const label = b.status === "allowed" ? "● 已開放" : b.status === "blocked" ? "✕ 已封鎖" : "▲ 未明示";
                  return (
                    <div key={b.bot} className={`rounded-xl border p-3.5 text-center ${style}`}>
                      <p className="font-bold text-sm truncate">{b.bot}</p>
                      <p className="text-sm font-extrabold mt-1.5">{label}</p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* ROW 7: Done vs Gap Visual Ratio Bar + Large Readable Cards */}
            <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-2 text-base font-bold mb-2.5">
                <span className="text-emerald-700">已做到：{report.doneWell.length} 項（{donePct}%）</span>
                <span className="text-red-700">待修正缺口：{report.criticalGaps.length} 項（{100 - donePct}%）</span>
              </div>
              <div className="h-3.5 rounded-full overflow-hidden flex bg-gray-100 mb-6">
                <div className="bg-emerald-500 h-full" style={{ width: `${donePct}%` }} />
                <div className="bg-red-500 h-full" style={{ width: `${100 - donePct}%` }} />
              </div>

              <div className="grid lg:grid-cols-2 gap-5">
                <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-5 print-avoid-break">
                  <p className="text-base font-bold text-emerald-900 mb-3 flex items-center gap-2">
                    <CheckCircle2 size={18} /> 已做到項目
                  </p>
                  <ul className="space-y-3.5">
                    {report.doneWell.map((item) => (
                      <li key={item.title} className="text-sm sm:text-[15px] leading-relaxed">
                        <strong className="text-gray-900 block">{item.title}</strong>
                        <span className="text-gray-700">{item.detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-xl bg-red-50 border border-red-200 p-5 print-avoid-break">
                  <p className="text-base font-bold text-red-900 mb-3 flex items-center gap-2">
                    <ShieldAlert size={18} /> 關鍵缺口（建議專業處理）
                  </p>
                  <ul className="space-y-3.5">
                    {report.criticalGaps.map((item) => (
                      <li key={item.title} className="text-sm sm:text-[15px] leading-relaxed flex items-start gap-2.5">
                        <span
                          className={`mt-0.5 px-2 py-0.5 rounded text-xs font-bold flex-shrink-0 ${
                            item.impact === "high" ? "bg-red-600 text-white" : "bg-amber-600 text-white"
                          }`}
                        >
                          {item.impact === "high" ? "高" : "中"}
                        </span>
                        <div>
                          <strong className="text-gray-900 block">{item.title}</strong>
                          <span className="text-gray-800">{item.detail}</span>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* ROW 8: Architecture Upgrade Spotlight (WordPress -> Astro etc.) */}
            <div
              className={`rounded-2xl border-2 p-6 print-avoid-break ${
                report.architectureUpgrade.recommended ? "border-[#f5a623] bg-amber-50" : "border-[#0f4c81]/25 bg-white"
              }`}
            >
              <p className="text-sm font-bold uppercase tracking-wider text-[#0f4c81] mb-1">
                {report.architectureUpgrade.recommended ? "⚡ 重點架構升級建議" : "網站架構評估"}
              </p>
              <h3 className="text-xl sm:text-2xl font-bold text-[#0f4c81] mb-2.5">
                {report.architectureUpgrade.headline}
              </h3>
              <p className="text-base text-gray-800 leading-relaxed mb-5">{report.architectureUpgrade.summary}</p>
              <div className="grid sm:grid-cols-3 gap-3.5 mb-5">
                {report.architectureUpgrade.reasons.map((r) => (
                  <div key={r} className="rounded-xl bg-white border border-amber-200 p-4 text-sm sm:text-[15px] text-gray-800 flex items-start gap-2 leading-relaxed">
                    <Sparkles size={16} className="text-[#f5a623] mt-1 flex-shrink-0" />
                    <span>{r}</span>
                  </div>
                ))}
              </div>
              <Link
                href={report.architectureUpgrade.ctaHref}
                className="inline-flex items-center gap-2 bg-[#0f4c81] text-white px-6 py-3 rounded-full text-sm sm:text-base font-bold hover:bg-[#0d3f6b] transition-colors print:hidden"
              >
                {report.architectureUpgrade.ctaLabel} <ArrowRight size={16} />
              </Link>
            </div>

            {/* ROW 9A: 分開列出 — SEO（傳統搜尋引擎）改善建議 */}
            <RecommendationSection
              title="SEO（傳統搜尋引擎排名）改善建議"
              subtitle="針對 Google／Bing 自然排名、網站速度（Core Web Vitals）、技術索引結構及廣告轉換追蹤歸因的具體優化方向。"
              scoreBadge={`SEO 實測 ${report.seoScore} / 100`}
              accent="seo"
              items={seoRecs}
              icon={<Target size={22} className="text-[#0f4c81]" />}
            />

            {/* ROW 9B: 分開列出 — GEO（AI 搜尋與引用）改善建議 */}
            <RecommendationSection
              title="GEO（AI 搜尋與引用）改善建議"
              subtitle="針對 ChatGPT、Perplexity、Google AI Overviews 與 Claude 抓取、結構化資料理解及品牌引用的專屬升級方向。"
              scoreBadge={`GEO 實測 ${report.geoScore} / 100`}
              accent="geo"
              items={geoRecs}
              icon={<Bot size={22} className="text-[#f5a623]" />}
            />

            {/* Conversion Footer */}
            <div className="rounded-2xl bg-[#0f4c81] text-white p-6 md:p-7 flex flex-col md:flex-row md:items-center md:justify-between gap-5 print-avoid-break">
              <div>
                <p className="text-sm font-bold uppercase tracking-wider text-[#f5a623] mb-1">
                  ADWire 香港本地開發＋多年營銷實戰團隊
                </p>
                <p className="text-xl font-bold leading-snug">
                  發現網站仲有唔少技術、追蹤或 SEO／GEO 缺口？交俾專業團隊一次過搞掂
                </p>
                <p className="text-sm sm:text-base text-blue-100 mt-2 leading-relaxed">
                  專長 WordPress 升級 Astro／Next.js、GA4／GTM／CAPI 轉換追蹤設定、合規白帽 SEO／GEO（3 個月見初步進展、6 個月明顯上升；最短合約期 3 個月）及彈性客製化組合套餐，原始碼與帳戶 100% 歸客戶擁有。
                </p>
                <p className="hidden print:block text-sm text-[#f5a623] mt-3 font-bold">
                  免費預約專家解讀報告：https://adwire.com.hk/contact/ ｜ WhatsApp：+852 9586 1027 ｜ 電郵：info@adwire.com.hk
                </p>
              </div>
              <div className="flex flex-wrap gap-3 flex-shrink-0 print:hidden">
                <Link
                  href="/contact/"
                  className="inline-flex items-center gap-2 bg-[#f5a623] text-[#0f4c81] px-6 py-3.5 rounded-full text-sm sm:text-base font-extrabold hover:bg-[#ffb940]"
                >
                  <FileText size={16} /> 填表預約專家解讀
                </Link>
                <a
                  href={getWhatsAppUrl(
                    `你好，我剛用 ADWire 免費檢測工具掃描了 ${report.host}（SEO ${report.seoScore}/100，GEO ${report.geoScore}/100，架構：${report.signals.cms}），想了解點樣優化。`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-white/40 text-white px-6 py-3.5 rounded-full text-sm sm:text-base font-bold hover:bg-white/10"
                >
                  <MessageCircle size={16} /> WhatsApp 傾改善
                </a>
              </div>
            </div>
          </div>
        </article>
      )}
    </div>
  );
}
