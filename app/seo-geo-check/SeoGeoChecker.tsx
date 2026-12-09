"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  CheckCircle2, AlertTriangle, XCircle, ArrowRight, Download,
  Printer, Copy, Check, Sparkles, FileText, RotateCcw,
} from "lucide-react";
import { getWhatsAppUrl } from "@/lib/site-config";

type AnswerVal = 2 | 1 | 0; // 2 = 已做到, 1 = 部分做到, 0 = 未做/不確定

interface CheckItem {
  id: string;
  pillar: "tech" | "geo" | "trust" | "cro";
  question: string;
  why: string;
  fix: string;
  targetHref: string;
  targetLabel: string;
}

const PILLARS: { id: CheckItem["pillar"]; label: string; desc: string }[] = [
  { id: "tech", label: "技術 SEO 與 AI 爬蟲", desc: "收錄、速度、結構化資料與爬蟲開放" },
  { id: "geo", label: "GEO 內容與可引用性", desc: "直答塊、對比表、痛點 FAQ 與時效" },
  { id: "trust", label: "品牌實體與信任背書", desc: "本地資料一致、案例與透明交付承諾" },
  { id: "cro", label: "落地頁轉換漏斗（CRO）", desc: "雙軌 CTA、報價透明度與轉換追蹤" },
];

const CHECK_ITEMS: CheckItem[] = [
  // Tech SEO
  {
    id: "t1",
    pillar: "tech",
    question: "網站同時接通 Google Search Console 與 Bing Webmaster Tools，並已提交最新 Sitemap？",
    why: "Google 負責自然搜尋與 AI Overview，Bing 則直接供應 Microsoft Copilot 與部分 AI 搜尋索引。",
    fix: "立即驗證 Google Search Console 及 Bing Webmaster Tools，提交最新 sitemap.xml 並定期檢查 404 與重複網址。",
    targetHref: "/services/seo/",
    targetLabel: "了解技術 SEO 修正",
  },
  {
    id: "t2",
    pillar: "tech",
    question: "手機版載入流暢（3 秒內可閱讀首屏內容），且沒有因舊版插件過多導致嚴重延遲？",
    why: "Core Web Vitals 速度慢會直接拉低搜尋排名、提高廣告每次點擊成本並造成逾半手機訪客流失。",
    fix: "壓縮全站圖片為 WebP、清理冗餘外掛或評估升級至高效能現代前端架構（如 Astro／Next.js）。",
    targetHref: "/services/web/",
    targetLabel: "了解高速網站升級",
  },
  {
    id: "t3",
    pillar: "tech",
    question: "robots.txt 沒有誤封 CSS/JS 資源，並明確開放 OAI-SearchBot、PerplexityBot、Claude-SearchBot 等 AI 搜尋爬蟲？",
    why: "若伺服器或 robots.txt 攔截 AI 搜尋爬蟲，或依賴純客戶端 JS 渲染文字，AI 回答引擎將無法抓取頁面重點。",
    fix: "檢查 robots.txt 爬蟲規則，確保核心服務頁與指南文採用靜態輸出或伺服器端渲染（SSR），並部署正確 JSON-LD Schema。",
    targetHref: "/services/geo/",
    targetLabel: "了解 GEO 技術部署",
  },
  // GEO Content
  {
    id: "g1",
    pillar: "geo",
    question: "每個核心服務頁及文章頭 30% 版面，都有 40–60 字清楚交代「做甚麼、適合誰、參考價錢範圍」的直答摘要？",
    why: "AI 引擎偏好從頁面開頭直接摘錄自給自足的事實段落，含糊的企業口號極少被引用。",
    fix: "在主力服務頁與指南文首段加入「重點摘要／先講結論」框，列出具體香港收費區間、交付週期與適用對象。",
    targetHref: "/services/geo/",
    targetLabel: "參考 GEO 內容架構",
  },
  {
    id: "g2",
    pillar: "geo",
    question: "頁面是否包含真實 HTML 比較表格（例如方案比較、成本對比）及對應真實客戶痛點的 FAQ 問答？",
    why: "結構化比較表與以問題為標題的 FAQ，最能貼合香港用戶在 Google PAA 與 ChatGPT 的自然提問方式。",
    fix: "為核心服務加入方案對比表與 5–6 條真實買家痛點 Q&A（如工期、收費構成、風險保障），並以標準語意標籤輸出。",
    targetHref: "/services/seo/",
    targetLabel: "了解內容與表格規劃",
  },
  {
    id: "g3",
    pillar: "geo",
    question: "過去 6 個月內有持續發佈或更新針對香港買家痛點的原創指南文章，而且沒有多頁重複搶同一個關鍵字？",
    why: "長期無更新或重複主題文章互相搶分（Cannibalization），會攤薄網站權重並令服務頁排唔上首頁。",
    fix: "清理重複舊文章並設 301 重定向，同時按香港搜尋量與真實客戶查詢定期發佈高深度指南文，用內鏈將權重導回服務頁。",
    targetHref: "/blog/",
    targetLabel: "參考實戰深度文章範例",
  },
  // Trust & Entity
  {
    id: "tr1",
    pillar: "trust",
    question: "公司名稱、地址、聯絡方式在官網、Google 商家檔案（GBP）、LinkedIn 及第三方目錄保持 100% 一致？",
    why: "品牌實體資料互相矛盾（例如舊地址或舊網站仍在運作）會大幅削弱本地排名與 AI 引擎推薦信心。",
    fix: "統一全網品牌名稱、地址、電郵與官網連結，並定期維護 Google 商家檔案及收集真實客戶評價。",
    targetHref: "/services/seo/",
    targetLabel: "了解本地 SEO 實體一致",
  },
  {
    id: "tr2",
    pillar: "trust",
    question: "網站展示真實客戶案例、行業覆蓋與具體交付保障（例如：原始碼／帳戶歸客戶、分期驗收、透明合約期）？",
    why: "香港 B2B 買家最怕中伏爛尾或被綁死長約，缺乏透明交付保證會令高客單訪客猶豫離開。",
    fix: "在首屏下方與定價區附近展示明確合作保障條（如原始碼歸客戶、分期驗收、最短合約期、無隱藏收費）及實戰案例。",
    targetHref: "/portfolio/",
    targetLabel: "參考實戰案例展示方式",
  },
  {
    id: "tr3",
    pillar: "trust",
    question: "品牌除官網外，是否在外部可信平台（如行業目錄、專業媒體、YouTube、LinkedIn 或客戶網站）有公開提及？",
    why: "獨立研究顯示站外品牌提及（Brand Mentions）與 AI 搜尋引用高度相關；單靠站內優化容易遇到權威天花板。",
    fix: "逐步建立行業目錄檔案、發佈專業實戰短片或專欄，並爭取合作品牌案例互相連結，累積真實站外權威訊號。",
    targetHref: "/services/geo/",
    targetLabel: "了解站外實體佈局",
  },
  // CRO
  {
    id: "c1",
    pillar: "cro",
    question: "核心服務頁首屏及定價區，是否同時提供「即時通訊（WhatsApp）」與「填表索取正式報價」雙入口？",
    why: "辦公時間用公司電腦搜尋的 B2B 決策者往往不便登入個人 WhatsApp，沒有表單入口會直接流失高意向公司客。",
    fix: "在首屏與每個定價方案下方補齊「填表索取正式報價單」按鈕，點擊即自動預填方案並滑動至表單。",
    targetHref: "/services/web/",
    targetLabel: "了解高轉換落地頁設計",
  },
  {
    id: "c2",
    pillar: "cro",
    question: "每個主要業務（例如網頁設計、網店電商、SEO、GEO、廣告）都有各自獨立的專屬落地頁，而不是全部倒去首頁？",
    why: "專屬落地頁令關鍵字、廣告文案與頁面內容高度一致，同時拉高 Google Ads 品質分數與自然搜尋排名。",
    fix: "為高毛利或正投放廣告的獨立服務建立專屬頁面，配齊對應案例、收費參考及專屬 FAQ。",
    targetHref: "/services/ecommerce/",
    targetLabel: "參考專屬服務頁示範",
  },
  {
    id: "c3",
    pillar: "cro",
    question: "網站表單提交（跳轉 Thank You 頁）與 WhatsApp 點擊，是否均已準確串接 GA4 及 Google／Meta 轉換追蹤？",
    why: "沒有準確區分真表單查詢與一般點擊，廣告系統會錯誤優化流量，亦無法知道哪篇 SEO 文章真正帶來生意。",
    fix: "實測表單送出後的轉換回傳，將真實查詢事件獨立設為廣告主要目標，並定期核對 CRM 實際成交來源。",
    targetHref: "/services/ads/",
    targetLabel: "了解廣告追蹤與診斷",
  },
];

const INDUSTRIES = [
  "B2B 企業服務／顧問",
  "零售／電商網店",
  "專業服務（會計／法律／金融）",
  "醫療／診所／美容",
  "教育／學校／非牟利機構",
  "貿易／批發／製造",
  "其他香港企業",
];

export default function SeoGeoChecker() {
  const [siteUrl, setSiteUrl] = useState("");
  const [industry, setIndustry] = useState(INDUSTRIES[0]);
  const [answers, setAnswers] = useState<Record<string, AnswerVal>>({});
  const [showResult, setShowResult] = useState(false);
  const [copied, setCopied] = useState(false);

  const answeredCount = Object.keys(answers).length;
  const allAnswered = answeredCount === CHECK_ITEMS.length;

  const stats = useMemo(() => {
    const pillarScores: Record<CheckItem["pillar"], { earned: number; max: number; pct: number }> = {
      tech: { earned: 0, max: 6, pct: 0 },
      geo: { earned: 0, max: 6, pct: 0 },
      trust: { earned: 0, max: 6, pct: 0 },
      cro: { earned: 0, max: 6, pct: 0 },
    };
    const gaps: (CheckItem & { val: AnswerVal })[] = [];

    for (const item of CHECK_ITEMS) {
      const val = answers[item.id] ?? 0;
      pillarScores[item.pillar].earned += val;
      if (val < 2) gaps.push({ ...item, val });
    }
    let totalEarned = 0;
    let totalMax = 0;
    for (const k of Object.keys(pillarScores) as CheckItem["pillar"][]) {
      const p = pillarScores[k];
      p.pct = Math.round((p.earned / p.max) * 100);
      totalEarned += p.earned;
      totalMax += p.max;
    }
    const totalPct = Math.round((totalEarned / totalMax) * 100);
    const grade =
      totalPct >= 85 ? { code: "A", label: "基礎優秀，適合進一步放大權威與 AI 引用", color: "text-emerald-700 bg-emerald-50 border-emerald-200" }
      : totalPct >= 65 ? { code: "B", label: "結構尚可，補齊關鍵缺口即可明顯拉升自然點擊與轉換", color: "text-blue-800 bg-blue-50 border-blue-200" }
      : totalPct >= 40 ? { code: "C", label: "存在明顯流失位，建議先修轉換漏斗與核心 GEO 結構", color: "text-amber-800 bg-amber-50 border-amber-200" }
      : { code: "D", label: "急需系統化重整，否則網站與廣告預算難以發揮成效", color: "text-red-700 bg-red-50 border-red-200" };

    // Sort gaps: 0 (未做) before 1 (部分做到)
    gaps.sort((a, b) => a.val - b.val);
    return { pillarScores, totalPct, grade, gaps };
  }, [answers]);

  function pick(id: string, val: AnswerVal) {
    setAnswers((prev) => ({ ...prev, [id]: val }));
  }

  function buildSummaryText() {
    const host = siteUrl.trim() || "未填寫網址";
    const lines = [
      `ADWire 免費網站 SEO／GEO 自檢報告（v1）`,
      `網站：${host}｜行業：${industry}`,
      `綜合評分：${stats.totalPct} / 100（等級 ${stats.grade.code}）`,
      ...PILLARS.map((p) => `· ${p.label}：${stats.pillarScores[p.id].pct}%`),
      ``,
      `優先改善重點（共 ${stats.gaps.length} 項）：`,
      ...stats.gaps.slice(0, 6).map((g, i) => `${i + 1}. [${g.val === 0 ? "未做" : "部分"}] ${g.fix}`),
    ];
    return lines.join("\n");
  }

  async function copySummary() {
    try {
      await navigator.clipboard.writeText(buildSummaryText());
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  }

  function resetAll() {
    setAnswers({});
    setShowResult(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <div className="space-y-8">
      {/* Basic Context Card */}
      <div className="rounded-3xl bg-white border border-gray-200 p-6 md:p-8 shadow-sm">
        <div className="grid md:grid-cols-2 gap-5">
          <label className="block">
            <span className="block text-sm font-bold text-[#0f4c81] mb-1.5">你的網站網址（選填，方便輸出專屬報告）</span>
            <input
              type="text"
              value={siteUrl}
              onChange={(e) => setSiteUrl(e.target.value)}
              placeholder="例如：yourcompany.com.hk"
              maxLength={120}
              className="w-full rounded-xl border border-gray-300 px-4 py-3 text-sm text-gray-800 focus:border-[#0f4c81] focus:outline-none focus:ring-2 focus:ring-[#0f4c81]/15"
            />
          </label>
          <label className="block">
            <span className="block text-sm font-bold text-[#0f4c81] mb-1.5">所屬行業</span>
            <select
              value={industry}
              onChange={(e) => setIndustry(e.target.value)}
              className="w-full rounded-xl border border-gray-300 px-4 py-3 text-sm text-gray-800 bg-white focus:border-[#0f4c81] focus:outline-none focus:ring-2 focus:ring-[#0f4c81]/15"
            >
              {INDUSTRIES.map((ind) => (
                <option key={ind} value={ind}>{ind}</option>
              ))}
            </select>
          </label>
        </div>

        {/* Live progress bar */}
        <div className="mt-6 pt-5 border-t border-gray-100 flex flex-wrap items-center justify-between gap-3">
          <div className="text-sm font-semibold text-gray-700">
            已完成：<span className="text-[#0f4c81] font-bold">{answeredCount} / {CHECK_ITEMS.length}</span> 題
          </div>
          <div className="flex-1 max-w-md h-2.5 bg-gray-100 rounded-full overflow-hidden">
            <div
              className="h-full bg-[#f5a623] transition-all duration-300"
              style={{ width: `${Math.round((answeredCount / CHECK_ITEMS.length) * 100)}%` }}
            />
          </div>
          <button
            type="button"
            onClick={resetAll}
            className="inline-flex items-center gap-1 text-xs font-semibold text-gray-500 hover:text-[#0f4c81]"
          >
            <RotateCcw size={13} /> 重設
          </button>
        </div>
      </div>

      {/* 4 Pillars Checklist */}
      <div className="space-y-6">
        {PILLARS.map((pillar, pIdx) => {
          const items = CHECK_ITEMS.filter((i) => i.pillar === pillar.id);
          return (
            <div key={pillar.id} className="rounded-3xl bg-white border border-gray-200 p-6 md:p-8 shadow-sm">
              <div className="flex flex-wrap items-baseline justify-between gap-2 mb-5 pb-4 border-b border-gray-100">
                <div>
                  <span className="text-xs font-bold tracking-[0.15em] uppercase text-[#f5a623]">維度 0{pIdx + 1}</span>
                  <h2 className="text-xl font-bold text-[#0f4c81] mt-0.5">{pillar.label}</h2>
                </div>
                <p className="text-sm text-gray-500">{pillar.desc}</p>
              </div>

              <div className="space-y-5">
                {items.map((item) => {
                  const cur = answers[item.id];
                  return (
                    <div key={item.id} className="rounded-2xl border border-gray-100 bg-[#fafcff] p-4 md:p-5">
                      <p className="font-semibold text-gray-900 leading-snug">{item.question}</p>
                      <p className="text-xs text-gray-500 mt-1.5 leading-relaxed">{item.why}</p>
                      <div className="mt-3.5 flex flex-wrap gap-2">
                        {([
                          { v: 2 as AnswerVal, label: "已做到", cls: "border-emerald-600 bg-emerald-600 text-white" },
                          { v: 1 as AnswerVal, label: "部分做到", cls: "border-amber-500 bg-amber-500 text-white" },
                          { v: 0 as AnswerVal, label: "未做／不確定", cls: "border-red-600 bg-red-600 text-white" },
                        ]).map((opt) => (
                          <button
                            key={opt.v}
                            type="button"
                            onClick={() => pick(item.id, opt.v)}
                            className={`px-4 py-2 rounded-full text-xs md:text-sm font-bold border transition-all ${
                              cur === opt.v
                                ? opt.cls
                                : "border-gray-200 bg-white text-gray-700 hover:border-[#0f4c81]/40 hover:text-[#0f4c81]"
                            }`}
                          >
                            {opt.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      {/* Generate Report Button */}
      <div className="text-center">
        <button
          type="button"
          onClick={() => setShowResult(true)}
          className="inline-flex items-center justify-center gap-2 bg-[#f5a623] text-[#0f4c81] px-8 py-4 rounded-full text-base md:text-lg font-bold hover:bg-[#ffb940] transition-colors shadow-lg shadow-[#0f4c81]/15"
        >
          <Sparkles size={19} />
          {allAnswered ? "即時生成我的 2027 SEO／GEO 診斷報告" : `查看即時診斷報告（尚餘 ${CHECK_ITEMS.length - answeredCount} 題未選將視作未確認）`}
        </button>
      </div>

      {/* Diagnostic Report Output */}
      {showResult && (
        <div className="rounded-3xl bg-white border-2 border-[#0f4c81] p-6 md:p-10 shadow-xl space-y-8" aria-live="polite">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 pb-6 border-b border-gray-100">
            <div>
              <p className="text-xs font-bold tracking-[0.16em] uppercase text-[#f5a623] mb-1">
                2027 SEO &amp; GEO Diagnostic Result
              </p>
              <h2 className="text-2xl md:text-3xl font-bold text-[#0f4c81]">
                {siteUrl.trim() ? `${siteUrl.trim()} 診斷評分` : "你的網站診斷評分"}
              </h2>
              <p className="text-sm text-gray-500 mt-1">行業：{industry}</p>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-right">
                <div className="text-4xl md:text-5xl font-extrabold text-[#0f4c81] tabular-nums">
                  {stats.totalPct}<span className="text-lg font-semibold text-gray-400"> / 100</span>
                </div>
                <span className={`inline-block mt-1 px-3 py-1 rounded-full text-xs font-bold border ${stats.grade.color}`}>
                  等級 {stats.grade.code}
                </span>
              </div>
            </div>
          </div>

          <p className="text-gray-700 font-medium leading-relaxed bg-[#f4f8fc] rounded-2xl p-4 border border-[#0f4c81]/10">
            結論：{stats.grade.label}
          </p>

          {/* 4-pillar horizontal bars */}
          <div className="grid sm:grid-cols-2 gap-4">
            {PILLARS.map((p) => {
              const sc = stats.pillarScores[p.id];
              const barColor = sc.pct >= 80 ? "bg-emerald-500" : sc.pct >= 50 ? "bg-[#f5a623]" : "bg-red-500";
              return (
                <div key={p.id} className="rounded-2xl border border-gray-100 p-4 bg-gray-50/70">
                  <div className="flex justify-between text-sm font-bold text-[#0f4c81] mb-2">
                    <span>{p.label}</span>
                    <span className="tabular-nums">{sc.pct}%</span>
                  </div>
                  <div className="h-2.5 bg-gray-200 rounded-full overflow-hidden">
                    <div className={`h-full ${barColor} transition-all duration-500`} style={{ width: `${sc.pct}%` }} />
                  </div>
                </div>
              );
            })}
          </div>

          {/* Tailored Priority Action Plan */}
          <div>
            <h3 className="text-lg font-bold text-[#0f4c81] mb-4">
              為你生成的 2027 優先改善清單（{stats.gaps.length} 項待優化）
            </h3>
            {stats.gaps.length === 0 ? (
              <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-5 text-emerald-800 flex items-start gap-3">
                <CheckCircle2 size={20} className="mt-0.5 flex-shrink-0" />
                <div>
                  <p className="font-bold">你的站內 SEO、GEO 與 CRO 基礎非常全面！</p>
                  <p className="text-sm mt-1">建議進一步使用「AI 品牌可見度實測工具」抽查 ChatGPT 與 Google AI 實際回答，並擴展站外品牌提及。</p>
                </div>
              </div>
            ) : (
              <div className="space-y-3">
                {stats.gaps.map((g, idx) => (
                  <div key={g.id} className="rounded-2xl border border-gray-200 p-4 flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
                    <div className="flex items-start gap-3">
                      {g.val === 0 ? (
                        <XCircle size={18} className="text-red-500 mt-0.5 flex-shrink-0" />
                      ) : (
                        <AlertTriangle size={18} className="text-amber-500 mt-0.5 flex-shrink-0" />
                      )}
                      <div>
                        <span className={`inline-block text-[11px] font-bold px-2 py-0.5 rounded-full mb-1 ${g.val === 0 ? "bg-red-50 text-red-700" : "bg-amber-50 text-amber-800"}`}>
                          {g.val === 0 ? `P0 高優先 #${idx + 1}` : `P1 進階改善 #${idx + 1}`}
                        </span>
                        <p className="font-semibold text-gray-900 text-sm">{g.fix}</p>
                      </div>
                    </div>
                    <Link
                      href={g.targetHref}
                      className="inline-flex items-center gap-1 text-xs font-bold text-[#0f4c81] hover:text-[#f5a623] whitespace-nowrap flex-shrink-0"
                    >
                      {g.targetLabel} <ArrowRight size={13} />
                    </Link>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Action Bar: Print / Copy / 2027 PDF / Live AI Check / Form */}
          <div className="pt-6 border-t border-gray-100 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={copySummary}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full text-sm font-bold border border-gray-300 text-gray-700 hover:bg-gray-50"
            >
              {copied ? <Check size={15} className="text-emerald-600" /> : <Copy size={15} />}
              {copied ? "已複製診斷摘要" : "複製診斷摘要"}
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full text-sm font-bold border border-gray-300 text-gray-700 hover:bg-gray-50"
            >
              <Printer size={15} /> 列印／儲存 PDF
            </button>
            <a
              href="/downloads/2027-hk-enterprise-geo-kpi-template.pdf"
              download
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full text-sm font-bold border border-[#0f4c81]/30 text-[#0f4c81] hover:bg-blue-50"
            >
              <Download size={15} /> 下載 2027 GEO KPI 範本 PDF
            </a>
            <Link
              href="/ai-visibility-check/"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full text-sm font-bold bg-[#0f4c81] text-white hover:bg-[#0d3f6b]"
            >
              進階：實時抽測 AI 有冇提你品牌 <ArrowRight size={15} />
            </Link>
          </div>

          {/* Lead Handoff Box */}
          <div className="rounded-2xl bg-[#0f4c81] text-white p-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <p className="font-bold text-lg">想由香港本地技術＋營銷團隊幫你逐項落實？</p>
              <p className="text-sm text-blue-100 mt-1">
                填表提交網址與需求，我們會先做人工深入檢視，再安排會議講解優化次序與客製化組合報價（不綁長約，最短合約期 3 個月）。
              </p>
            </div>
            <div className="flex flex-wrap gap-2.5 flex-shrink-0">
              <Link
                href="/contact/"
                className="inline-flex items-center gap-1.5 bg-[#f5a623] text-[#0f4c81] px-5 py-3 rounded-full text-sm font-bold hover:bg-[#ffb940]"
              >
                <FileText size={15} /> 填表預約深度評估
              </Link>
              <a
                href={getWhatsAppUrl(`你好，我剛完成網站 SEO／GEO 自檢工具（${siteUrl.trim() || "我的網站"}，得分 ${stats.totalPct}/100），想了解更多改善方案。`)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 border border-white/35 text-white px-5 py-3 rounded-full text-sm font-bold hover:bg-white/10"
              >
                WhatsApp 傾結果
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
