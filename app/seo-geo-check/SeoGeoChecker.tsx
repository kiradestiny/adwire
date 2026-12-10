"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  Search, Loader2, CheckCircle2, AlertTriangle, XCircle, ArrowRight,
  Printer, FileText, MessageCircle, ShieldAlert, Cpu, Gauge, Globe, Sparkles,
} from "lucide-react";
import { getWhatsAppUrl } from "@/lib/site-config";
import type { SeoGeoAuditReport, SiteSignals } from "@/lib/seo-geo-audit";

const TURNSTILE_SITE_KEY = "0x4AAAAAAFFvSQ_aR523_Eeq";

type TurnstileApi = {
  render: (el: HTMLElement, opts: Record<string, unknown>) => string;
  reset: (id?: string) => void;
};
const ts = (): TurnstileApi | undefined => (window as unknown as { turnstile?: TurnstileApi }).turnstile;

const SCAN_STEPS = [
  "正在連線目標網站並量度伺服器回應速度（TTFB）…",
  "正在掃描技術架構（WordPress／Shopify／Astro）、Meta 標籤及 Schema…",
  "正在檢查 robots.txt AI 搜尋爬蟲權限與 XML Sitemap…",
  "AI 顧問正根據實測事實生成視覺化 SEO／GEO 診斷圖表…",
];

/** 圓形 SVG 儀表分數環 */
function RadialGauge({ label, score, sub }: { label: string; score: number; sub: string }) {
  const r = 46;
  const circ = 2 * Math.PI * r;
  const offset = circ - (Math.max(0, Math.min(100, score)) / 100) * circ;
  const stroke = score >= 80 ? "#059669" : score >= 55 ? "#f5a623" : "#dc2626";
  const badgeCls =
    score >= 80 ? "bg-emerald-50 text-emerald-700 border-emerald-200"
    : score >= 55 ? "bg-amber-50 text-amber-800 border-amber-200"
    : "bg-red-50 text-red-700 border-red-200";
  const statusText = score >= 80 ? "表現優秀" : score >= 55 ? "有明顯改善空間" : "急需專業優化";

  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-5 flex flex-col items-center text-center shadow-sm">
      <p className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-3">{label}</p>
      <div className="relative w-32 h-32">
        <svg viewBox="0 0 120 120" className="w-full h-full -rotate-90" aria-hidden="true">
          <circle cx="60" cy="60" r={r} fill="none" stroke="#e2e8f0" strokeWidth="11" />
          <circle
            cx="60"
            cy="60"
            r={r}
            fill="none"
            stroke={stroke}
            strokeWidth="11"
            strokeLinecap="round"
            strokeDasharray={circ}
            strokeDashoffset={offset}
            className="transition-all duration-700"
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-3xl font-extrabold text-[#0f4c81] tabular-nums">{score}</span>
          <span className="text-[11px] font-semibold text-gray-400">/ 100</span>
        </div>
      </div>
      <span className={`mt-3 px-3 py-0.5 rounded-full text-xs font-bold border ${badgeCls}`}>{statusText}</span>
      <p className="text-xs text-gray-500 mt-2 leading-snug">{sub}</p>
    </div>
  );
}

/** 計算 5 大實測維度分數供雷達圖繪製 */
function computeRadarMetrics(s: SiteSignals): { label: string; score: number }[] {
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

  let tracking = 20;
  if (s.hasAnalyticsOrGtm) tracking += 35;
  if (s.hasForm) tracking += 25;
  if (s.hasWhatsApp) tracking += 20;

  return [
    { label: "載入速度", score: Math.min(100, speed) },
    { label: "基礎 SEO", score: Math.min(100, onPage) },
    { label: "Schema 結構", score: Math.min(100, schema) },
    { label: "AI 爬蟲開放", score: Math.min(100, crawler) },
    { label: "追蹤與轉換", score: Math.min(100, tracking) },
  ];
}

/** 5 軸 SVG 雷達圖（一目了然睇邊一角凹陷） */
function FiveAxisRadar({ signals }: { signals: SiteSignals }) {
  const metrics = computeRadarMetrics(signals);
  const cx = 150;
  const cy = 128;
  const maxR = 82;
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

  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm flex flex-col justify-between">
      <div className="flex items-center justify-between mb-1">
        <p className="text-xs font-bold uppercase tracking-wider text-[#0f4c81]">五大維度健康雷達圖</p>
        <div className="flex items-center gap-3 text-[11px] text-gray-500">
          <span className="inline-flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-full bg-[#0f4c81]/80" />貴站實測</span>
          <span className="inline-flex items-center gap-1"><span className="w-2.5 h-0.5 bg-[#f5a623]" />專業標準 (85)</span>
        </div>
      </div>
      <svg viewBox="0 0 300 250" className="w-full max-w-[320px] mx-auto" role="img" aria-label="網站五大維度 SEO 與 GEO 健康雷達圖">
        {[25, 50, 75, 100].map((lv) => (
          <polygon key={lv} points={polyStr(lv)} fill="none" stroke="#e2e8f0" strokeWidth="1" />
        ))}
        {/* Benchmark 85% dashed */}
        <polygon points={polyStr(85)} fill="none" stroke="#f5a623" strokeWidth="1.5" strokeDasharray="4 3" />
        {/* Axes */}
        {metrics.map((_, i) => {
          const [x, y] = pt(i, 100);
          return <line key={i} x1={cx} y1={cy} x2={x} y2={y} stroke="#e2e8f0" strokeWidth="1" />;
        })}
        {/* Data shape */}
        <polygon points={dataPoly} fill="rgba(15, 76, 129, 0.22)" stroke="#0f4c81" strokeWidth="2.5" />
        {metrics.map((m, i) => {
          const [x, y] = pt(i, m.score);
          const [lx, ly] = pt(i, 122);
          return (
            <g key={m.label}>
              <circle cx={x} cy={y} r="4" fill="#f5a623" stroke="#0f4c81" strokeWidth="1.5" />
              <text x={lx} y={ly} textAnchor="middle" dominantBaseline="middle" className="fill-[#0f4c81] text-[10.5px] font-bold">
                {m.label} ({m.score})
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

/** 伺服器速度儀表尺 */
function SpeedometerBar({ ttfbMs, scriptCount, cms }: { ttfbMs: number; scriptCount: number; cms: string }) {
  const pct = Math.min(96, Math.max(4, Math.round((ttfbMs / 2000) * 100)));
  const status = ttfbMs <= 600 ? "快速（理想）" : ttfbMs <= 1400 ? "偏慢（建議加速）" : "過慢（影響排名及轉換）";
  const textCls = ttfbMs <= 600 ? "text-emerald-700" : ttfbMs <= 1400 ? "text-amber-700" : "text-red-700";

  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-[#0f4c81]">伺服器回應速度（TTFB）與前端負荷</p>
          <p className="text-xs text-gray-500 mt-0.5">偵測架構：<strong className="text-[#0f4c81]">{cms}</strong> ｜ 頁面載入 <strong>{scriptCount}</strong> 個 Script</p>
        </div>
        <span className={`text-sm font-extrabold ${textCls}`}>{ttfbMs} ms · {status}</span>
      </div>
      <div className="relative pt-2 pb-5">
        <div className="h-3.5 rounded-full overflow-hidden flex">
          <div className="w-[30%] bg-emerald-400" title="理想 < 600ms" />
          <div className="w-[40%] bg-amber-400" title="偏慢 600-1400ms" />
          <div className="w-[30%] bg-red-400" title="過慢 > 1400ms" />
        </div>
        <div
          className="absolute top-0.5 -translate-x-1/2 flex flex-col items-center transition-all duration-500"
          style={{ left: `${pct}%` }}
        >
          <div className="w-3.5 h-6 rounded-full bg-[#0f4c81] border-2 border-white shadow" />
        </div>
        <div className="flex justify-between text-[11px] text-gray-400 mt-2 font-medium">
          <span>0 ms（極速）</span>
          <span>600 ms（標準線）</span>
          <span>1,400 ms（警戒線）</span>
          <span>2,000+ ms</span>
        </div>
      </div>
    </div>
  );
}

/** 8 大核心指標紅綠燈圖卡 */
function TrafficLightGrid({ s }: { s: SiteSignals }) {
  const checks: { label: string; value: string; state: "pass" | "warn" | "fail" }[] = [
    { label: "HTTPS 加密", value: s.isHttps ? "已啟用" : "未啟用", state: s.isHttps ? "pass" : "fail" },
    { label: "標題與描述", value: s.title && s.metaDescription ? `${s.titleLen} / ${s.metaDescLen} 字` : "不完整", state: s.title && s.metaDescLen >= 40 ? "pass" : "warn" },
    { label: "H1 結構層級", value: s.h1Count === 1 ? "單一清晰" : `${s.h1Count} 個 H1`, state: s.h1Count === 1 ? "pass" : s.h1Count === 0 ? "fail" : "warn" },
    { label: "XML Sitemap", value: s.hasSitemap ? `${s.sitemapUrlCount} 項` : "未偵測到", state: s.hasSitemap ? "pass" : "fail" },
    { label: "Schema 標記", value: s.schemaTypes.length > 0 ? `${s.schemaTypes.length} 種` : "完全欠缺", state: s.schemaTypes.length >= 2 ? "pass" : s.schemaTypes.length === 1 ? "warn" : "fail" },
    { label: "SSR 文字可讀", value: `${s.visibleTextChars.toLocaleString()} 字`, state: s.visibleTextChars >= 500 ? "pass" : s.visibleTextChars >= 200 ? "warn" : "fail" },
    { label: "WebP 圖片率", value: `${s.webpRatioPct}%`, state: s.webpRatioPct >= 60 ? "pass" : s.webpRatioPct >= 30 ? "warn" : "fail" },
    { label: "GA4／轉換碼", value: s.hasAnalyticsOrGtm ? "已偵測" : "未偵測到", state: s.hasAnalyticsOrGtm ? "pass" : "warn" },
  ];

  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
      {checks.map((c) => {
        const cls =
          c.state === "pass" ? "border-emerald-200 bg-emerald-50/60"
          : c.state === "warn" ? "border-amber-200 bg-amber-50/60"
          : "border-red-200 bg-red-50/60";
        return (
          <div key={c.label} className={`rounded-xl border p-3.5 ${cls}`}>
            <div className="flex items-center justify-between gap-1 mb-1">
              <span className="text-xs font-bold text-gray-700">{c.label}</span>
              {c.state === "pass" ? (
                <CheckCircle2 size={15} className="text-emerald-600 flex-shrink-0" />
              ) : c.state === "warn" ? (
                <AlertTriangle size={15} className="text-amber-600 flex-shrink-0" />
              ) : (
                <XCircle size={15} className="text-red-600 flex-shrink-0" />
              )}
            </div>
            <p className="text-sm font-extrabold text-[#0f4c81] truncate">{c.value}</p>
          </div>
        );
      })}
    </div>
  );
}

export default function SeoGeoChecker() {
  const [url, setUrl] = useState("");
  const [contact, setContact] = useState("");
  const [website2, setWebsite2] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "done" | "error">("idle");
  const [stepIdx, setStepIdx] = useState(0);
  const [errorMsg, setErrorMsg] = useState("");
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
    setStatus("loading");
    setErrorMsg("");
    setReport(null);

    try {
      const res = await fetch("/api/seo-geo-audit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          url: url.trim(),
          contact: contact.trim(),
          website2,
          formStartedAt: startedAt.current,
          turnstileToken: tokenRef.current,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.success) {
        setStatus("error");
        setErrorMsg(data.message || "掃描暫時未能完成，請稍後再試或聯絡我們免費人手檢測。");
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

  return (
    <div className="space-y-8">
      {/* Input Card */}
      <form
        onSubmit={onSubmit}
        className="rounded-3xl bg-white border border-gray-200 p-6 md:p-8 shadow-sm print:hidden"
      >
        <div className="grid md:grid-cols-[1.5fr_1fr] gap-4">
          <label className="block">
            <span className="block text-sm font-bold text-[#0f4c81] mb-1.5">輸入網站網址 *</span>
            <input
              type="text"
              required
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="例如：yourcompany.com.hk"
              maxLength={160}
              className="w-full rounded-xl border border-gray-300 px-4 py-3.5 text-sm text-gray-800 focus:border-[#0f4c81] focus:outline-none focus:ring-2 focus:ring-[#0f4c81]/15"
            />
          </label>
          <label className="block">
            <span className="block text-sm font-bold text-[#0f4c81] mb-1.5">電郵或 WhatsApp（選填）</span>
            <input
              type="text"
              value={contact}
              onChange={(e) => setContact(e.target.value)}
              placeholder="留低方便我們跟進解讀報告"
              maxLength={120}
              className="w-full rounded-xl border border-gray-300 px-4 py-3.5 text-sm text-gray-800 focus:border-[#0f4c81] focus:outline-none focus:ring-2 focus:ring-[#0f4c81]/15"
            />
          </label>
          <input type="text" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" value={website2} onChange={(e) => setWebsite2(e.target.value)} />
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
          <div ref={boxRef} />
          <button
            type="submit"
            disabled={status === "loading"}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#f5a623] text-[#0f4c81] px-8 py-3.5 rounded-full text-base font-bold hover:bg-[#ffb940] transition-colors shadow-md disabled:opacity-60"
          >
            {status === "loading" ? (
              <><Loader2 size={18} className="animate-spin" /> AI 正在掃描繪製報告…</>
            ) : (
              <><Search size={18} /> 立即免費快速檢測</>
            )}
          </button>
        </div>

        <div className="mt-5 pt-4 border-t border-gray-100 grid sm:grid-cols-3 gap-3 text-xs text-gray-500">
          <div className="flex items-center gap-2"><Gauge size={15} className="text-[#0f4c81]" /> 視覺化速度與 5 維雷達評分</div>
          <div className="flex items-center gap-2"><Cpu size={15} className="text-[#0f4c81]" /> 自動識別架構（如 WordPress 升級評估）</div>
          <div className="flex items-center gap-2"><Globe size={15} className="text-[#0f4c81]" /> 一眼睇清 Schema 與 AI 爬蟲紅綠燈</div>
        </div>

        {status === "loading" && (
          <div className="mt-5 rounded-2xl bg-[#f4f8fc] border border-[#0f4c81]/15 p-4 flex items-center gap-3 text-sm text-[#0f4c81] font-medium">
            <Loader2 size={18} className="animate-spin flex-shrink-0 text-[#f5a623]" />
            <span>{SCAN_STEPS[stepIdx]}</span>
          </div>
        )}

        {status === "error" && (
          <div className="mt-5 rounded-2xl bg-red-50 border border-red-200 p-4 text-sm text-red-700" role="alert">
            {errorMsg}
          </div>
        )}
      </form>

      {/* VISUAL-FIRST REPORT */}
      {status === "done" && report && (
        <article className="rounded-3xl bg-white border border-gray-200 shadow-lg overflow-hidden print:shadow-none print:border-0" aria-live="polite">
          {/* Header Banner */}
          <div className="bg-[#0f4c81] text-white p-6 md:p-8 border-b-4 border-[#f5a623]">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <p className="text-xs font-bold tracking-[0.16em] uppercase text-[#f5a623] mb-1">
                  ADWire Live AI Website Diagnostic {report.aiEnhanced ? "· AI 實測圖表報告" : "· 實測技術掃描"}
                </p>
                <div className="flex flex-wrap items-center gap-3">
                  <h2 className="text-2xl md:text-3xl font-bold break-all">{report.host}</h2>
                  <span className="px-3 py-1 rounded-full bg-[#f5a623] text-[#0f4c81] text-sm font-extrabold">
                    綜合等級 {report.grade}
                  </span>
                </div>
                <p className="text-xs text-blue-100 mt-1.5">
                  架構：{report.signals.cms} ｜ 回應：{report.signals.ttfbMs} ms ｜ 掃描：{new Date(report.scannedAt).toLocaleString("zh-HK")}
                  {cached ? "（快取）" : ""}
                </p>
              </div>
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-2 bg-[#f5a623] text-[#0f4c81] px-5 py-2.5 rounded-full text-sm font-bold hover:bg-[#ffb940] transition-colors print:hidden"
              >
                <Printer size={16} /> 下載／列印 PDF 報告
              </button>
            </div>
            <p className="mt-4 text-sm text-white/95 leading-relaxed bg-white/10 rounded-xl p-3.5 border border-white/15">
              {report.executiveSummary}
            </p>
          </div>

          <div className="p-6 md:p-8 space-y-7 bg-[#fafcff]">
            {/* VISUAL ROW 1: 2 Radial Gauges + 5-Axis Radar Chart */}
            <div className="grid md:grid-cols-3 gap-4">
              <RadialGauge label="站內 SEO 技術分數" score={report.seoScore} sub="速度・標籤・H1・Sitemap" />
              <RadialGauge label="GEO（AI 搜尋）就緒度" score={report.geoScore} sub="Schema・AI 爬蟲・SSR 可讀" />
              <FiveAxisRadar signals={report.signals} />
            </div>

            {/* VISUAL ROW 2: Speedometer + 8-Item Traffic-Light Grid */}
            <SpeedometerBar
              ttfbMs={report.signals.ttfbMs}
              scriptCount={report.signals.scriptCount}
              cms={report.signals.cms}
            />
            <div>
              <h3 className="text-sm font-bold uppercase tracking-wider text-[#0f4c81] mb-3">八大核心體檢紅綠燈</h3>
              <TrafficLightGrid s={report.signals} />
            </div>

            {/* VISUAL ROW 3: AI Bot Access Visual Matrix */}
            <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
              <h3 className="text-sm font-bold uppercase tracking-wider text-[#0f4c81] mb-3">
                搜尋與 AI 爬蟲通行狀態（robots.txt 實測）
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
                {report.signals.aiBots.map((b) => {
                  const style =
                    b.status === "allowed" ? "border-emerald-200 bg-emerald-50 text-emerald-800"
                    : b.status === "blocked" ? "border-red-200 bg-red-50 text-red-700"
                    : "border-amber-200 bg-amber-50 text-amber-800";
                  const label = b.status === "allowed" ? "● 開放" : b.status === "blocked" ? "✕ 封鎖" : "▲ 未明示";
                  return (
                    <div key={b.bot} className={`rounded-xl border p-3 text-center ${style}`}>
                      <p className="font-bold text-xs truncate">{b.bot}</p>
                      <p className="text-xs font-extrabold mt-1">{label}</p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* VISUAL ROW 4: Done vs Gap Visual Ratio Bar + Compact Side-by-Side Cards */}
            <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
              <div className="flex items-center justify-between text-xs font-bold mb-2">
                <span className="text-emerald-700">已做到：{report.doneWell.length} 項（{donePct}%）</span>
                <span className="text-red-700">待修正缺口：{report.criticalGaps.length} 項（{100 - donePct}%）</span>
              </div>
              <div className="h-3 rounded-full overflow-hidden flex bg-gray-100 mb-5">
                <div className="bg-emerald-500 h-full" style={{ width: `${donePct}%` }} />
                <div className="bg-red-500 h-full" style={{ width: `${100 - donePct}%` }} />
              </div>

              <div className="grid lg:grid-cols-2 gap-5">
                <div className="rounded-xl bg-emerald-50/50 border border-emerald-200 p-4">
                  <p className="text-sm font-bold text-emerald-800 mb-2.5 flex items-center gap-1.5">
                    <CheckCircle2 size={16} /> 已做到項目
                  </p>
                  <ul className="space-y-2.5">
                    {report.doneWell.map((item) => (
                      <li key={item.title} className="text-xs leading-relaxed">
                        <strong className="text-gray-900 block">{item.title}</strong>
                        <span className="text-gray-600">{item.detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-xl bg-red-50/50 border border-red-200 p-4">
                  <p className="text-sm font-bold text-red-800 mb-2.5 flex items-center gap-1.5">
                    <ShieldAlert size={16} /> 關鍵缺口（建議專業處理）
                  </p>
                  <ul className="space-y-2.5">
                    {report.criticalGaps.map((item) => (
                      <li key={item.title} className="text-xs leading-relaxed flex items-start gap-2">
                        <span className={`mt-0.5 px-1.5 py-0.5 rounded text-[10px] font-bold flex-shrink-0 ${item.impact === "high" ? "bg-red-600 text-white" : "bg-amber-500 text-white"}`}>
                          {item.impact === "high" ? "高" : "中"}
                        </span>
                        <div>
                          <strong className="text-gray-900 block">{item.title}</strong>
                          <span className="text-gray-700">{item.detail}</span>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Architecture Upgrade Spotlight (WordPress -> Astro etc.) */}
            <div className={`rounded-2xl border-2 p-5 md:p-6 ${report.architectureUpgrade.recommended ? "border-[#f5a623] bg-amber-50/70" : "border-[#0f4c81]/20 bg-white"}`}>
              <p className="text-xs font-bold uppercase tracking-wider text-[#0f4c81] mb-1">
                {report.architectureUpgrade.recommended ? "⚡ 重點架構升級建議" : "網站架構評估"}
              </p>
              <h3 className="text-lg md:text-xl font-bold text-[#0f4c81] mb-2">{report.architectureUpgrade.headline}</h3>
              <p className="text-sm text-gray-700 leading-relaxed mb-4">{report.architectureUpgrade.summary}</p>
              <div className="grid sm:grid-cols-3 gap-3 mb-5">
                {report.architectureUpgrade.reasons.map((r) => (
                  <div key={r} className="rounded-xl bg-white/90 border border-amber-200/80 p-3 text-xs text-gray-800 flex items-start gap-2">
                    <Sparkles size={14} className="text-[#f5a623] mt-0.5 flex-shrink-0" />
                    <span>{r}</span>
                  </div>
                ))}
              </div>
              <Link
                href={report.architectureUpgrade.ctaHref}
                className="inline-flex items-center gap-2 bg-[#0f4c81] text-white px-5 py-2.5 rounded-full text-sm font-bold hover:bg-[#0d3f6b] transition-colors print:hidden"
              >
                {report.architectureUpgrade.ctaLabel} <ArrowRight size={15} />
              </Link>
            </div>

            {/* Action Roadmap Cards */}
            <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
              <h3 className="text-sm font-bold uppercase tracking-wider text-[#0f4c81] mb-3">優先優化路線圖</h3>
              <div className="grid md:grid-cols-2 gap-3">
                {report.actionPlan.map((step) => (
                  <div key={step.title} className="rounded-xl border border-gray-200 p-4 flex flex-col justify-between gap-2">
                    <div>
                      <span className={`inline-block text-[11px] font-bold px-2.5 py-0.5 rounded-full mb-1.5 ${step.priority === "P0" ? "bg-red-100 text-red-700" : "bg-blue-100 text-[#0f4c81]"}`}>
                        {step.priority} 優先
                      </span>
                      <p className="font-bold text-gray-900 text-sm">{step.title}</p>
                      <p className="text-xs text-gray-600 leading-relaxed mt-1">{step.detail}</p>
                    </div>
                    <Link
                      href={step.serviceHref}
                      className="inline-flex items-center gap-1 text-xs font-bold text-[#0f4c81] hover:text-[#f5a623] print:hidden"
                    >
                      {step.serviceLabel} <ArrowRight size={13} />
                    </Link>
                  </div>
                ))}
              </div>
            </div>

            {/* Conversion Footer */}
            <div className="rounded-2xl bg-[#0f4c81] text-white p-6 flex flex-col md:flex-row md:items-center md:justify-between gap-5">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#f5a623] mb-1">ADWire 香港本地開發＋多年營銷實戰團隊</p>
                <p className="text-lg font-bold">發現網站仲有唔少技術、架構或 SEO／GEO 缺口？交俾專業團隊一次過搞掂</p>
                <p className="text-xs text-blue-100 mt-1.5 leading-relaxed">
                  專長 WordPress 升級 Astro／Next.js、合規白帽 SEO／GEO（3 個月見初步進展、6 個月明顯上升；最短合約期 3 個月）及彈性客製化組合套餐，原始碼與帳戶 100% 歸客戶擁有。
                </p>
                <p className="hidden print:block text-xs text-[#f5a623] mt-2 font-bold">
                  免費預約專家解讀報告：https://adwire.com.hk/contact/ ｜ WhatsApp：+852 9586 1027
                </p>
              </div>
              <div className="flex flex-wrap gap-2.5 flex-shrink-0 print:hidden">
                <Link
                  href="/contact/"
                  className="inline-flex items-center gap-1.5 bg-[#f5a623] text-[#0f4c81] px-5 py-3 rounded-full text-sm font-bold hover:bg-[#ffb940]"
                >
                  <FileText size={15} /> 填表預約專家解讀
                </Link>
                <a
                  href={getWhatsAppUrl(`你好，我剛用 ADWire 免費檢測工具掃描了 ${report.host}（SEO ${report.seoScore}/100，GEO ${report.geoScore}/100，架構：${report.signals.cms}），想了解點樣優化。`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 border border-white/35 text-white px-5 py-3 rounded-full text-sm font-bold hover:bg-white/10"
                >
                  <MessageCircle size={15} /> WhatsApp 傾改善
                </a>
              </div>
            </div>
          </div>
        </article>
      )}
    </div>
  );
}
