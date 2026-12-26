"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ContactSection from "@/components/ContactSection";
import { motion, AnimatePresence, useInView, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useRef, useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ChevronRight,
  Clock,
  Tag,
  Building2,
  CheckCircle2,
  TrendingUp,
  Quote,
  ArrowUpRight,
  Layers,
  Target,
  Lightbulb,
  BarChart3,
  MessageSquare,
  ShieldCheck,
  Sparkles,
  FileCheck2,
  Wrench,
} from "lucide-react";
import {
  type PortfolioCase,
  getCaseBySlug,
  getRelatedCases,
} from "@/lib/portfolioData";
import { getExtendedData } from "@/lib/portfolioExtendedData";
import type { SerializablePortfolioCase } from "@/lib/admin-types";
import type { CaseExtendedData } from "@/lib/portfolioExtendedData";
import { toPortfolioCase, toPortfolioCases } from "@/lib/admin-types";
import { notFound } from "next/navigation";

// ─── 帶案例名稱之 WhatsApp 查詢連結 ───────────────────────────
function buildCaseWhatsAppUrl(caseTitle: string, extraContext?: string): string {
  const text = extraContext
    ? `Hello ADWire，我剛睇完「${caseTitle}」案例，${extraContext}`
    : `Hello ADWire，我剛睇完「${caseTitle}」案例，想了解同類方案及報價。`;
  return `https://wa.me/85295861027?text=${encodeURIComponent(text)}`;
}

const RISK_REVERSALS = [
  "帳戶及原始碼 100% 歸你",
  "最短 3 個月・不綁長約",
  "廣告費直付平台零差價",
  "可簽訂保密協議（NDA）",
] as const;

// ─── 數字滾動元件（修復千分位逗號與小數位數問題）──────────────
// 問題根源：舊 regex 把 "2,650" 拆成 "2" + ",650"，並把 "2.03%→0.79%" 截斷為 "2.0%→0.79%"。
// 修復：僅對單純單一數值做動畫、正確處理千分位逗號與小數位數、結束時還原精確原字串。
function AnimatedNumber({
  value,
  isInView,
}: {
  value: string;
  isInView: boolean;
}) {
  const [displayed, setDisplayed] = useState(value);
  const hasAnimated = useRef(false);

  useEffect(() => {
    if (!isInView || hasAnimated.current) return;
    hasAnimated.current = true;

    const trimmed = value.trim();
    if (/[→–—]/.test(trimmed)) return;

    const numMatch = trimmed.match(
      /^([+\-]?(?:HK\$|\$)?)(\d{1,3}(?:,\d{3})+|\d+)(?:\.(\d+))?(%|次|個|篇|份|條|方向|萬\+?)?$/
    );
    if (!numMatch) return;

    const [, prefix, numRaw, decStr, suffix = ""] = numMatch;
    const hasComma = numRaw.includes(",");
    const decimals = decStr ? decStr.length : 0;
    const target = parseFloat((decStr ? `${numRaw}.${decStr}` : numRaw).replace(/,/g, ""));
    if (!Number.isFinite(target) || target === 0) return;

    const duration = 1200;
    const startTime = performance.now();
    let rafId: number;

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      if (progress >= 1) {
        setDisplayed(trimmed);
        return;
      }
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = target * eased;
      const fixed = decimals > 0 ? current.toFixed(decimals) : String(Math.round(current));
      const formatted = hasComma
        ? fixed.replace(/\B(?=(\d{3})+(?!\d))/g, ",")
        : fixed;
      setDisplayed(`${prefix}${formatted}${suffix}`);
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isInView, value]);

  return <span>{displayed}</span>;
}

// ─── 結果指標卡 ───────────────────────────────────────────────
function MetricCard({
  metric,
  index,
  accentColor,
}: {
  metric: PortfolioCase["resultMetrics"][0];
  index: number;
  accentColor: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      data-mobile-visible="true"
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
      className={`relative rounded-2xl overflow-hidden transition-all duration-300 ${
        metric.highlight
          ? "bg-gradient-to-br from-[#0f4c81] to-[#1a2a6c] text-white shadow-xl"
          : "bg-white border border-gray-100 shadow-md hover:shadow-lg"
      }`}
    >
      {metric.highlight && (
        <>
          <div data-mobile-glow="true" aria-hidden="true" className="absolute top-0 right-0 w-32 h-32 rounded-full bg-white/5 -mr-10 -mt-10 blur-2xl" />
          <div data-mobile-glow="true" aria-hidden="true" className="absolute bottom-0 left-0 w-20 h-20 rounded-full bg-white/5 -ml-5 -mb-5 blur-xl" />
        </>
      )}
      {/* ✅ RWD：padding 手機縮小，桌面保持 p-6 */}
      <div className="relative z-10 p-4 sm:p-6">
        {/* ✅ RWD：字型由 text-xl 漸增至 text-4xl，避免在窄格中溢出 */}
        <p
          className={`text-xl sm:text-2xl md:text-3xl lg:text-4xl font-black mb-1 stat-number tracking-tight leading-none break-words ${
            metric.highlight ? "text-white" : ""
          }`}
          style={metric.highlight ? {} : { color: accentColor }}
        >
          <AnimatedNumber value={metric.value} isInView={isInView} />
        </p>
        <p
          className={`font-bold text-sm sm:text-base mb-1 leading-tight ${
            metric.highlight ? "text-white/90" : "text-gray-800"
          }`}
        >
          {metric.label}
        </p>
        <p
          className={`text-xs leading-relaxed ${
            metric.highlight ? "text-white/60" : "text-gray-400"
          }`}
        >
          {metric.description}
        </p>
      </div>
    </motion.div>
  );
}

// ─── 流程步驟卡 ───────────────────────────────────────────────
function ProcessStep({
  step,
  index,
  total,
  accentColor,
}: {
  step: PortfolioCase["processSteps"][0];
  index: number;
  total: number;
  accentColor: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: -30 }}
      data-mobile-visible="true"
      animate={isInView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.12, ease: [0.16, 1, 0.3, 1] }}
      className="flex gap-5"
    >
      {/* 時間軸線 */}
      <div className="flex flex-col items-center flex-shrink-0">
        <div
          className="w-10 h-10 rounded-full flex items-center justify-center text-white text-sm font-bold shadow-lg z-10"
          style={{ backgroundColor: accentColor }}
        >
          {index + 1}
        </div>
        {index < total - 1 && (
          <div
            className="w-0.5 flex-1 mt-2"
            style={{
              background: `linear-gradient(to bottom, ${accentColor}60, ${accentColor}15)`,
            }}
          />
        )}
      </div>

      {/* 內容 */}
      <div className={`pb-10 ${index === total - 1 ? "pb-0" : ""}`}>
        <span
          className="inline-block text-xs font-bold uppercase tracking-widest px-2.5 py-1 rounded-lg mb-2"
          style={{
            backgroundColor: `${accentColor}15`,
            color: accentColor,
          }}
        >
          {step.phase}
        </span>
        <h4 className="text-lg font-bold text-gray-900 mb-2">{step.title}</h4>
        <p className="text-gray-500 leading-relaxed text-sm">{step.description}</p>
      </div>
    </motion.div>
  );
}

// ─── 相關案例卡 ───────────────────────────────────────────────
function RelatedCard({ item }: { item: PortfolioCase }) {
  return (
    <Link href={`/portfolio/${item.slug}/`} className="group block">
      <div className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
        <div className={`h-40 bg-gradient-to-br ${item.color} relative overflow-hidden`}>
          {item.image && (
            <>
              <Image
                src={item.image}
                alt={item.alt}
                fill
                sizes="(max-width: 768px) 100vw, 400px"
                className="object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/30" />
            </>
          )}
          <div className="absolute top-3 left-3">
            <span className="liquid-glass px-2.5 py-1 rounded-full text-white text-[11px] font-bold">
              {item.displayCategory}
            </span>
          </div>
        </div>
        <div className="p-5">
          <h4 className="font-bold text-gray-900 mb-1 group-hover:text-[#0f4c81] transition-colors text-base">
            {item.title}
          </h4>
          <p className="text-gray-400 text-xs line-clamp-2 mb-3">{item.shortDescription}</p>
          <div className="flex items-center justify-between">
            <span className="font-black text-lg" style={{ color: item.accentColor }}>
              {item.stats}
            </span>
            <span className="text-[10px] text-gray-400 uppercase tracking-wide">
              {item.statLabel}
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}

// ─── GEO 快速答案卡 ─────────────────────────────────────────────
// 設計目標：讓 ChatGPT、Perplexity、Gemini 在回答相關問題時直接引用此段
function GeoSnapshotBox({
  summary,
  accentColor,
}: {
  summary: string;
  accentColor: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      data-mobile-visible="true"
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8"
    >
      <div
        className="rounded-2xl p-5 sm:p-6 border flex gap-4 items-start"
        style={{
          backgroundColor: `${accentColor}08`,
          borderColor: `${accentColor}30`,
        }}
      >
        {/* AI 圖示 */}
        <div
          className="w-10 h-10 rounded-xl flex-shrink-0 flex items-center justify-center mt-0.5 text-white font-black text-xs"
          style={{ backgroundColor: accentColor }}
        >
          AI
        </div>
        <div className="min-w-0">
          <p
            className="text-xs font-bold uppercase tracking-widest mb-2"
            style={{ color: accentColor }}
          >
            AI 快速答案 · 案例精要
          </p>
          {/* 此段落為 GEO 優化核心：明確、可獨立閱讀的一句話總結 */}
          <p className="text-gray-700 text-sm sm:text-base leading-relaxed">
            {summary}
          </p>
          <p className="text-gray-400 text-xs mt-3">
            來源：ADWire Agency 成功案例庫 ·{" "}
            <a
              href="https://adwire.com.hk/portfolio/"
              className="underline hover:text-gray-600 transition-colors"
            >
              adwire.com.hk/portfolio
            </a>
          </p>
        </div>
      </div>
    </motion.div>
  );
}

// ─── Before/After 比較表 ─────────────────────────────────────────
// 結構化表格：按案例類型動態切換表頭，避免診斷／交付案例硬套「合作前 ❌／合作後 ✅」
function BeforeAfterTable({
  rows,
  accentColor,
  headers,
  caseType,
}: {
  rows: { label: string; before: string; after: string }[];
  accentColor: string;
  headers?: [string, string, string];
  caseType?: PortfolioCase["caseType"];
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });
  const [col1, col2, col3]: [string, string, string] =
    headers ??
    (caseType === "delivery-showcase"
      ? ["交付項目", "執行前現況", "已確認交付內容"]
      : ["核心指標", "前期 / 優化前", "後期 / 實測數據"]);
  const heading =
    caseType === "delivery-showcase" ? "交付前後對比" : "數據及執行對比";

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      data-mobile-visible="true"
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="flex items-center gap-3 mb-5">
        <div
          className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
          style={{ backgroundColor: `${accentColor}15`, color: accentColor }}
        >
          <TrendingUp size={20} />
        </div>
        <h2 className="text-2xl font-black text-gray-900">{heading}</h2>
      </div>
      {/* 可被 Google 解析為表格型富結果 */}
      <div className="overflow-x-auto rounded-2xl border border-gray-100 shadow-sm bg-white">
        <table className="w-full text-sm min-w-[480px]">
          <thead>
            <tr style={{ backgroundColor: `${accentColor}12` }}>
              <th className="text-left py-3 px-4 font-bold text-gray-700 w-1/3">{col1}</th>
              <th className="text-left py-3 px-4 font-bold text-slate-600 w-1/3">
                {col2}
              </th>
              <th className="text-left py-3 px-4 font-bold text-emerald-700 w-1/3">
                {col3}
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {rows.map((row, i) => (
              <tr
                key={i}
                className="transition-colors hover:bg-gray-50"
              >
                <td className="py-3 px-4 font-semibold text-gray-700">{row.label}</td>
                <td className="py-3 px-4 text-gray-500">{row.before}</td>
                <td className="py-3 px-4 font-semibold" style={{ color: accentColor }}>
                  {row.after}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </motion.div>
  );
}

// ─── 可選：作品與實證截圖畫廊（有圖才顯示）────────────────────────
function VisualGallery({
  gallery,
  accentColor,
}: {
  gallery: NonNullable<PortfolioCase["gallery"]>;
  accentColor: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      data-mobile-visible="true"
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="flex items-center gap-3 mb-5">
        <div
          className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
          style={{ backgroundColor: `${accentColor}15`, color: accentColor }}
        >
          <Layers size={20} />
        </div>
        <h2 className="text-2xl font-black text-gray-900">畫面與交付參考</h2>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {gallery.map((item, i) => (
          <figure
            key={i}
            className="rounded-2xl overflow-hidden border border-slate-200 bg-white shadow-sm"
          >
            <div className="relative aspect-[16/10] bg-slate-100">
              <Image
                src={item.src}
                alt={item.alt}
                fill
                sizes="(max-width: 640px) 100vw, 400px"
                className="object-cover"
              />
              {item.label && (
                <span className="absolute top-3 left-3 rounded-full bg-black/65 px-2.5 py-1 text-[11px] font-bold text-white backdrop-blur-sm">
                  {item.label}
                </span>
              )}
            </div>
            <figcaption className="p-3.5 text-xs text-gray-600 leading-relaxed">
              {item.caption}
            </figcaption>
          </figure>
        ))}
      </div>
    </motion.div>
  );
}

// ─── FAQ Accordion ───────────────────────────────────────────────
// FAQPage Schema 的前端呈現：Framer Motion 展開動畫 + 搜尋引擎友好結構
function FaqAccordion({
  faqs,
  accentColor,
}: {
  faqs: { q: string; a: string }[];
  accentColor: string;
}) {
  // 預設展開第 1 題核心疑問，減低訪客點擊成本
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      ref={ref}
      className="py-16 bg-gray-50"
      aria-label="常見問題"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          data-mobile-visible="true"
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-10"
        >
          <h2 className="text-2xl sm:text-3xl font-black text-[#0f4c81] mb-2">
            常見問題 FAQ
          </h2>
          <p className="text-gray-400 text-sm">
            針對此類型服務的真實疑問與專業解答
          </p>
        </motion.div>

        {/* FAQ Accordion */}
        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 15 }}
              data-mobile-visible="true"
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.07, ease: [0.16, 1, 0.3, 1] }}
              className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100"
            >
              {/* 問題 */}
              <button
                className="w-full text-left flex items-center justify-between gap-4 px-5 sm:px-6 py-4 sm:py-5 hover:bg-gray-50 transition-colors"
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                aria-expanded={openIndex === i}
              >
                <span
                  className="font-bold text-sm sm:text-base text-gray-900 leading-snug"
                >
                  {faq.q}
                </span>
                <span
                  className="flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center text-white text-lg font-bold transition-transform duration-300"
                  style={{
                    backgroundColor: accentColor,
                    transform: openIndex === i ? "rotate(45deg)" : "rotate(0deg)",
                  }}
                >
                  +
                </span>
              </button>

              {/* 答案 */}
              <AnimatePresence initial={false}>
                {openIndex === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <div
                      className="px-5 sm:px-6 pb-5 pt-2 border-t text-sm sm:text-base text-gray-600 leading-relaxed"
                      style={{ borderColor: `${accentColor}20` }}
                    >
                      {faq.a}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── 主元件 ─────────────────────────────────────────────────────
// ✅ 接收可序列化 props（SerializablePortfolioCase），避免 Server→Client 邊界傳遞 LucideIcon 函數
// 如果未傳入 props，則 fallback 到本地硬編碼數據
interface CaseStudyContentProps {
  slug: string;
  caseData?: SerializablePortfolioCase;
  relatedCasesData?: SerializablePortfolioCase[];
  extendedData?: CaseExtendedData;
}

export default function CaseStudyContent({ slug, caseData, relatedCasesData, extendedData }: CaseStudyContentProps) {
  // 優先使用傳入的可序列化數據，fallback 到本地硬編碼數據
  const caseItem: PortfolioCase | undefined = caseData
    ? toPortfolioCase(caseData)
    : getCaseBySlug(slug);

  if (!caseItem) {
    notFound();
  }

  const relatedCases: PortfolioCase[] = relatedCasesData && relatedCasesData.length > 0
    ? toPortfolioCases(relatedCasesData)
    : getRelatedCases(caseItem.slug, 3);

  const extended: CaseExtendedData | undefined = extendedData
    ? extendedData
    : getExtendedData(caseItem.slug);
  const heroRef = useRef<HTMLElement>(null);

  // 視差效果
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 40, damping: 20 });
  const smoothY = useSpring(mouseY, { stiffness: 40, damping: 20 });
  const parallaxX = useTransform(smoothX, [0, 1], [-15, 15]);
  const parallaxY = useTransform(smoothY, [0, 1], [-10, 10]);

  useEffect(() => {
    const handleMouse = (e: MouseEvent) => {
      if (!heroRef.current) return;
      const rect = heroRef.current.getBoundingClientRect();
      mouseX.set((e.clientX - rect.left) / rect.width);
      mouseY.set((e.clientY - rect.top) / rect.height);
    };
    const el = heroRef.current;
    el?.addEventListener("mousemove", handleMouse);
    return () => el?.removeEventListener("mousemove", handleMouse);
  }, [mouseX, mouseY]);

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      {/* ═══════════════════════════════════════════════════════
          HERO — 沉浸式案例封面
          ═══════════════════════════════════════════════════════ */}
      <section
        ref={heroRef}
        className="relative min-h-[62vh] md:min-h-[70vh] flex flex-col justify-end overflow-hidden"
        aria-label={`${caseItem.title} 案例封面`}
      >
        {/* 背景圖片 */}
        <div className="absolute inset-0">
          <Image
            src={caseItem.image}
            alt={caseItem.alt}
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          {/* 深色漸層遮罩 */}
          <div
            className="absolute inset-0"
            style={{
              background: `linear-gradient(to top, rgba(4,12,30,0.97) 0%, rgba(4,12,30,0.75) 40%, rgba(4,12,30,0.30) 70%, rgba(4,12,30,0.15) 100%)`,
            }}
          />
          {/* 品牌色調漸層 */}
          <div
            className="absolute inset-0 opacity-30"
            style={{
              background: `radial-gradient(ellipse at 80% 20%, ${caseItem.accentColor}30 0%, transparent 60%)`,
            }}
          />
        </div>

        {/* 視差浮動光球 */}
        <motion.div data-mobile-glow="true" aria-hidden="true"
          className="absolute top-[20%] right-[15%] w-72 h-72 rounded-full pointer-events-none"
          style={{
            background: `radial-gradient(circle, ${caseItem.accentColor}20 0%, transparent 70%)`,
            filter: "blur(40px)",
            x: parallaxX,
            y: parallaxY,
          }}
        />

        {/* 主要文字內容 */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 sm:pt-32 pb-12 sm:pb-14">
          {/* 麵包屑 */}
          <motion.nav
            initial={{ opacity: 0, y: -10 }}
            data-mobile-visible="true"
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            aria-label="breadcrumb"
            className="mb-8"
          >
            <ol className="flex items-center gap-2 text-sm text-white/50">
              <li>
                <Link href="/" className="hover:text-white transition-colors">
                  首頁
                </Link>
              </li>
              <ChevronRight size={14} />
              <li>
                <Link href="/portfolio/" className="hover:text-white transition-colors">
                  成功案例
                </Link>
              </li>
              <ChevronRight size={14} />
              <li className="text-white/80 truncate max-w-[200px]">{caseItem.title}</li>
            </ol>
          </motion.nav>

          {/* 分類標籤 */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            data-mobile-visible="true"
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="flex flex-wrap gap-2 mb-5"
          >
            <span
              className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest px-3 py-1.5 rounded-full text-white"
              style={{ backgroundColor: `${caseItem.accentColor}CC` }}
            >
              <caseItem.icon size={12} />
              {caseItem.displayCategory}
            </span>
            <span className="liquid-glass inline-flex items-center gap-1.5 text-xs text-white/80 px-3 py-1.5 rounded-full">
              <Building2 size={11} />
              {caseItem.industry}
            </span>
            <span className="liquid-glass inline-flex items-center gap-1.5 text-xs text-white/80 px-3 py-1.5 rounded-full">
              <Clock size={11} />
              {caseItem.duration}
            </span>
          </motion.div>

          {/* 標題 */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            data-mobile-visible="true"
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="text-4xl md:text-5xl lg:text-6xl font-black text-white leading-tight mb-6 max-w-3xl"
          >
            {caseItem.title}
          </motion.h1>

          {/* 簡介 */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            data-mobile-visible="true"
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="text-white/65 text-lg max-w-2xl leading-relaxed mb-10"
          >
            {caseItem.shortDescription}
          </motion.p>

          {/* 主要成效指標（Hero 底部）*/}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            data-mobile-visible="true"
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-wrap gap-4 mb-8"
          >
            {caseItem.resultMetrics
              .filter((m) => m.highlight)
              .map((m, i) => (
                <div
                  key={i}
                  className="liquid-glass rounded-2xl px-4 sm:px-6 py-3 sm:py-4 min-w-0"
                >
                  {/* ✅ RWD：手機縮至 text-2xl 避免長字串溢出 */}
                  <p
                    className="text-2xl sm:text-3xl font-black text-white stat-number leading-none break-words"
                    style={{ textShadow: `0 0 30px ${caseItem.accentColor}80` }}
                  >
                    {m.value}
                  </p>
                  <p className="text-white/50 text-xs mt-1 uppercase tracking-wide">
                    {m.label}
                  </p>
                </div>
              ))}
          </motion.div>

          {/* 首屏即時轉換 CTA（唔使碌到頁底先見到聯絡入口） */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            data-mobile-visible="true"
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.42, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-wrap items-center gap-3"
          >
            <a
              href={buildCaseWhatsAppUrl(caseItem.title)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-[#f5a623] hover:bg-[#e8951a] text-white font-bold px-6 py-3.5 rounded-2xl transition-all duration-300 hover:shadow-[0_8px_28px_rgba(245,166,35,0.4)] text-sm sm:text-base"
            >
              <MessageSquare size={17} />
              WhatsApp 查詢同類方案
            </a>
            <a
              href="#contact-form"
              className="inline-flex items-center justify-center gap-2 liquid-glass text-white font-semibold px-6 py-3.5 rounded-2xl transition-all duration-300 hover:liquid-glass-hover text-sm sm:text-base"
            >
              跳去免費診斷表格
              <ArrowUpRight size={16} />
            </a>
          </motion.div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          服務標籤列
          ═══════════════════════════════════════════════════════ */}
      <div className="bg-white border-b border-gray-100 py-5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-3">
            <span className="flex items-center gap-1.5 text-gray-400 text-xs font-semibold uppercase tracking-widest">
              <Tag size={12} />
              服務範疇
            </span>
            {caseItem.services.map((service, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                data-mobile-visible="true"
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.05 }}
                className="text-sm font-medium px-3 py-1.5 rounded-full border"
                style={{
                  color: caseItem.accentColor,
                  borderColor: `${caseItem.accentColor}40`,
                  backgroundColor: `${caseItem.accentColor}0D`,
                }}
              >
                {service}
              </motion.span>
            ))}
          </div>
        </div>
      </div>

      {/* ✅ GEO 快速答案卡（AI 引用友好型摘要）*/}
      {extended?.geoSummary && (
        <GeoSnapshotBox
          summary={extended.geoSummary}
          accentColor={caseItem.accentColor}
        />
      )}

      {/* ═══════════════════════════════════════════════════════
          主要內容區域
          ═══════════════════════════════════════════════════════ */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-16">
          {/* ── 左側主要內容 ── */}
          <div className="lg:col-span-2 space-y-16 min-w-0">

            {/* 完整描述 */}
            <ContentSection
              icon={Lightbulb}
              title="案例背景"
              accentColor={caseItem.accentColor}
              delay={0}
            >
              <p className="text-gray-600 leading-relaxed text-lg">
                {caseItem.fullDescription}
              </p>
            </ContentSection>

            {/* 挑戰 */}
            <ContentSection
              icon={Target}
              title="客戶面臨的挑戰"
              accentColor={caseItem.accentColor}
              delay={0.05}
            >
              <div className="bg-red-50 border-l-4 border-red-400 rounded-r-2xl p-6">
                <p className="text-gray-700 leading-relaxed">{caseItem.challenge}</p>
              </div>
            </ContentSection>

            {/* 策略方案 */}
            <ContentSection
              icon={Layers}
              title="ADWire 的策略與方案"
              accentColor={caseItem.accentColor}
              delay={0.1}
            >
              <div
                className="rounded-2xl p-6 border"
                style={{
                  backgroundColor: `${caseItem.accentColor}08`,
                  borderColor: `${caseItem.accentColor}25`,
                }}
              >
                <p className="text-gray-700 leading-relaxed">{caseItem.solution}</p>
              </div>
            </ContentSection>

            {/* 執行成效 */}
            <ContentSection
              icon={TrendingUp}
              title="執行成效摘要"
              accentColor={caseItem.accentColor}
              delay={0.15}
            >
              <p className="text-gray-600 leading-relaxed">{caseItem.outcome}</p>
            </ContentSection>

            {/* ✅ Before/After 比較表（按案例類型動態切換表頭）*/}
            {extended?.beforeAfter && extended.beforeAfter.length > 0 && (
              <BeforeAfterTable
                rows={extended.beforeAfter}
                accentColor={caseItem.accentColor}
                headers={extended.tableHeaders}
                caseType={caseItem.caseType}
              />
            )}

            {/* ✅ 可選：實景截圖與交付畫面畫廊 */}
            {caseItem.gallery && caseItem.gallery.length > 0 && (
              <VisualGallery
                gallery={caseItem.gallery}
                accentColor={caseItem.accentColor}
              />
            )}

            {/* ✅ 數據口徑與誠實覆盤（建立 B2B 信任與 GEO E-E-A-T） */}
            {(caseItem.evidenceSource || caseItem.honestReview) && (
              <ContentSection
                icon={Lightbulb}
                title="數據口徑與項目覆盤"
                accentColor={caseItem.accentColor}
                delay={0.18}
              >
                <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 space-y-4 text-sm leading-relaxed text-gray-700">
                  {caseItem.evidenceSource && (
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-[#0f4c81] mb-1">
                        資料來源與統計期間
                      </p>
                      <p>{caseItem.evidenceSource}</p>
                    </div>
                  )}
                  {caseItem.honestReview && (
                    <div className={caseItem.evidenceSource ? "pt-4 border-t border-slate-200" : ""}>
                      <p className="text-xs font-bold uppercase tracking-wider text-amber-700 mb-1">
                        專業覆盤與統計限制
                      </p>
                      <p>{caseItem.honestReview}</p>
                    </div>
                  )}
                  <div className="pt-4 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                    <p className="text-xs text-slate-600">
                      想核對同類項目嘅實際報表格式與執行細節？
                    </p>
                    <a
                      href={buildCaseWhatsAppUrl(
                        caseItem.title,
                        "想預約 15 分鐘視像會議查閱脫敏月報／後台樣本。"
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0f4c81] hover:text-[#f5a623] transition-colors whitespace-nowrap"
                    >
                      預約 15 分鐘會議即場睇脫敏樣本
                      <ArrowUpRight size={14} />
                    </a>
                  </div>
                </div>
              </ContentSection>
            )}

            {/* 執行流程 */}
            <ContentSection
              icon={BarChart3}
              title="執行流程"
              accentColor={caseItem.accentColor}
              delay={0.2}
            >
              <div className="space-y-0">
                {caseItem.processSteps.map((step, i) => (
                  <ProcessStep
                    key={i}
                    step={step}
                    index={i}
                    total={caseItem.processSteps.length}
                    accentColor={caseItem.accentColor}
                  />
                ))}
              </div>
            </ContentSection>

            {/* ✅ 中段釋疑與轉換模組（適用對象＋交付清單＋風險逆轉保障＋免費小工具） */}
            {(extended?.fitFor?.length || extended?.deliverables?.length || extended?.freeTool) && (
              <ContentSection
                icon={FileCheck2}
                title="適唔適合我？合作前重點一覽"
                accentColor={caseItem.accentColor}
                delay={0.22}
              >
                <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-7 shadow-sm space-y-6">
                  {extended.fitFor && extended.fitFor.length > 0 && (
                    <div>
                      <h3 className="text-sm font-bold text-[#0f4c81] mb-3">
                        邊類企業最適合參考呢個做法？
                      </h3>
                      <ul className="space-y-2.5">
                        {extended.fitFor.map((item, i) => (
                          <li key={i} className="flex items-start gap-2.5 text-sm text-gray-700 leading-relaxed">
                            <CheckCircle2 size={16} className="text-emerald-600 flex-shrink-0 mt-0.5" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {extended.deliverables && extended.deliverables.length > 0 && (
                    <div className={extended.fitFor?.length ? "pt-5 border-t border-slate-100" : ""}>
                      <h3 className="text-sm font-bold text-[#0f4c81] mb-3">
                        同類項目實際交付物清單
                      </h3>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        {extended.deliverables.map((item, i) => (
                          <div
                            key={i}
                            className="flex items-start gap-2 rounded-xl bg-slate-50 border border-slate-100 px-3.5 py-2.5 text-xs sm:text-sm text-gray-700"
                          >
                            <Sparkles size={14} className="flex-shrink-0 mt-0.5" style={{ color: caseItem.accentColor }} />
                            <span>{item}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="pt-5 border-t border-slate-100">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-5">
                      {RISK_REVERSALS.map((g, i) => (
                        <div key={i} className="flex items-center gap-2 text-xs font-semibold text-slate-700">
                          <ShieldCheck size={15} className="text-[#0f4c81] flex-shrink-0" />
                          <span>{g}</span>
                        </div>
                      ))}
                    </div>

                    <div className="flex flex-col sm:flex-row gap-3">
                      <a
                        href={buildCaseWhatsAppUrl(caseItem.title)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0f4c81] hover:bg-[#0d4373] text-white font-bold px-5 py-3 text-sm transition-colors"
                      >
                        <MessageSquare size={16} />
                        WhatsApp 查詢同類方案
                      </a>
                      {extended.freeTool && (
                        <Link
                          href={extended.freeTool.href}
                          className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#0f4c81]/25 hover:bg-slate-50 text-[#0f4c81] font-semibold px-5 py-3 text-sm transition-colors"
                        >
                          <Wrench size={15} />
                          {extended.freeTool.label}
                          <ArrowUpRight size={14} />
                        </Link>
                      )}
                    </div>
                  </div>
                </div>
              </ContentSection>
            )}
          </div>

          {/* ── 右側 Sticky 轉換 Sidebar ── */}
          <div className="lg:sticky lg:top-28 lg:self-start space-y-6 min-w-0">
            {/* 案例資訊與轉換卡 */}
            <SidebarInfoCard caseItem={caseItem} extended={extended} />

            {/* 客戶見證（僅於取得書面原話及授權時顯示） */}
            {caseItem.testimonial?.quote && <TestimonialCard caseItem={caseItem} />}

            {/* 返回按鈕 */}
            <Link
              href="/portfolio/"
              className="flex items-center gap-2 text-sm font-semibold text-gray-500 hover:text-[#0f4c81] transition-colors group"
            >
              <ArrowLeft
                size={16}
                className="group-hover:-translate-x-1 transition-transform"
              />
              返回全部案例
            </Link>
          </div>
        </div>
      </div>

      {/* ═══════════════════════════════════════════════════════
          成效數字 — 全寬展示
          ═══════════════════════════════════════════════════════ */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            data-mobile-visible="true"
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-black text-[#0f4c81] mb-3">
              {caseItem.caseType === "delivery-showcase" ? "實際交付紀錄" : "量化成效數據"}
            </h2>
            <p className="text-gray-400">
              {caseItem.caseType === "delivery-showcase"
                ? "列出經確認的項目交付範圍與產出"
                : "列明原始數據、統計期間及資料來源"}
            </p>
          </motion.div>

          {/* ✅ RWD：gap 手機縮小，不強制 2 欄，讓長字串數值有足夠空間 */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-5">
            {caseItem.resultMetrics.map((metric, i) => (
              <MetricCard
                key={i}
                metric={metric}
                index={i}
                accentColor={caseItem.accentColor}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ✅ FAQ Accordion（FAQPage Schema + AI 問答引用友好）*/}
      {extended?.faqs && extended.faqs.length > 0 && (
        <FaqAccordion
          faqs={extended.faqs}
          accentColor={caseItem.accentColor}
        />
      )}

      {/* ═══════════════════════════════════════════════════════
          相關案例
          ═══════════════════════════════════════════════════════ */}
      {relatedCases.length > 0 && (
        <section className="py-20 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              data-mobile-visible="true"
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="flex items-center justify-between mb-10"
            >
              <div>
                <h2 className="text-2xl md:text-3xl font-black text-[#0f4c81]">
                  相關成功案例
                </h2>
                <p className="text-gray-400 text-sm mt-1">同類型行業的更多成效</p>
              </div>
              <Link
                href="/portfolio/"
                className="hidden md:flex items-center gap-1.5 text-sm font-semibold text-[#0f4c81] hover:gap-2.5 transition-all"
              >
                查看全部
                <ArrowUpRight size={16} />
              </Link>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedCases.map((item, i) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 30 }}
                  data-mobile-visible="true"
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                >
                  <RelatedCard item={item} />
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ═══════════════════════════════════════════════════════
          CTA 橫幅
          ═══════════════════════════════════════════════════════ */}
      <section className="py-24 relative overflow-hidden">
        <div className="animated-gradient-hero absolute inset-0" />
        <div className="hero-mesh-gradient absolute inset-0" />
        <div className="relative z-10 max-w-3xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            data-mobile-visible="true"
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="text-[#f5a623] text-sm font-semibold tracking-widest uppercase mb-4">
              免費項目評估
            </p>
            <h2 className="text-3xl md:text-5xl font-black text-white mb-6 leading-tight">
              想評估你的品牌
              <br />
              適唔適合呢套做法？
            </h2>
            <p className="text-white/70 text-base md:text-lg mb-10 leading-relaxed">
              告訴我們你的行業、現況與目標，15 分鐘免費盤點可行方向、交付範圍與參考預算——唔適合會直接話你知。
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href={buildCaseWhatsAppUrl(caseItem.title)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-[#f5a623] hover:bg-[#e8951a] text-white font-bold px-8 py-4 rounded-2xl transition-all duration-300 hover:shadow-[0_8px_30px_rgba(245,166,35,0.4)] hover:-translate-y-0.5 text-base"
              >
                <MessageSquare size={18} />
                WhatsApp 查詢同類方案
              </a>
              <a
                href="#contact-form"
                className="inline-flex items-center justify-center gap-2 liquid-glass text-white font-semibold px-8 py-4 rounded-2xl transition-all duration-300 hover:liquid-glass-hover text-base"
              >
                填表預約免費診斷
                <ArrowUpRight size={18} />
              </a>
            </div>
            <div className="mt-6">
              <Link
                href="/start/"
                className="inline-flex items-center gap-1.5 text-sm text-white/70 hover:text-white underline underline-offset-4 transition-colors"
              >
                未確定方向？做 6 題快速需求評估
                <ArrowUpRight size={14} />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ✅ id 錨點：供 #contact-form 定位 */}
      <div id="contact-form">
        <ContactSection />
      </div>
      <Footer />
    </div>
  );
}

// ─── 內容區塊包裝元件 ─────────────────────────────────────────
function ContentSection({
  icon: Icon,
  title,
  children,
  accentColor,
  delay = 0,
}: {
  icon: React.ComponentType<{ size?: number }>;
  title: string;
  children: React.ReactNode;
  accentColor: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      data-mobile-visible="true"
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="flex items-center gap-3 mb-5">
        <div
          className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
          style={{
            backgroundColor: `${accentColor}15`,
            color: accentColor,
          }}
        >
          <Icon size={20} />
        </div>
        <h2 className="text-2xl font-black text-gray-900">{title}</h2>
      </div>
      {children}
    </motion.div>
  );
}

// ─── Sidebar 資訊與轉換卡 ──────────────────────────────────────
function SidebarInfoCard({
  caseItem,
  extended,
}: {
  caseItem: PortfolioCase;
  extended?: CaseExtendedData;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true });

  const infoRows = [
    { icon: Building2, label: "行業", value: caseItem.industry },
    { icon: Clock, label: "項目週期", value: caseItem.duration },
    { icon: Tag, label: "分類", value: caseItem.displayCategory },
    {
      icon: CheckCircle2,
      label: "資料性質",
      value:
        caseItem.caseType === "delivery-showcase"
          ? "已確認交付實錄"
          : "第一手數據 / 匿名實錄",
    },
  ];

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: 30 }}
      data-mobile-visible="true"
      animate={isInView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="bg-white rounded-3xl shadow-md overflow-hidden border border-gray-100"
    >
      {/* 頂部色條 */}
      <div className={`h-2 bg-gradient-to-r ${caseItem.color}`} />

      <div className="p-6">
        <h3 className="font-black text-gray-900 text-lg mb-4 flex items-center gap-2">
          <caseItem.icon size={20} style={{ color: caseItem.accentColor }} />
          案例資訊與查詢
        </h3>

        <div className="space-y-3.5 border-t border-gray-100 pt-4">
          {infoRows.map(({ icon: Icon, label, value }, i) => (
            <div key={i} className="flex items-start gap-3">
              <div
                className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5"
                style={{
                  backgroundColor: `${caseItem.accentColor}12`,
                  color: caseItem.accentColor,
                }}
              >
                <Icon size={14} />
              </div>
              <div className="min-w-0">
                <p className="text-[11px] text-gray-400 uppercase tracking-wide font-medium">
                  {label}
                </p>
                <p className="text-gray-800 font-semibold text-sm mt-0.5">{value}</p>
              </div>
            </div>
          ))}
        </div>

        {/* 相關服務與參考起價 */}
        {extended?.relatedService && (
          <div className="mt-5 pt-4 border-t border-gray-100">
            <p className="text-[11px] text-gray-400 uppercase tracking-wide font-medium mb-2">
              相關服務與參考起價
            </p>
            <Link
              href={extended.relatedService.href}
              className="group block rounded-2xl bg-slate-50 border border-slate-200/80 hover:border-[#0f4c81]/40 p-3.5 transition-colors"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-sm font-bold text-[#0f4c81] group-hover:text-[#f5a623] transition-colors">
                  {extended.relatedService.label}
                </span>
                <ArrowUpRight size={15} className="text-[#0f4c81] flex-shrink-0" />
              </div>
              <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                {extended.relatedService.priceHint}
              </p>
            </Link>
          </div>
        )}

        {/* 主轉換 CTA（帶案例名稱預填 WhatsApp） */}
        <div className="mt-5 space-y-2.5">
          <a
            href={buildCaseWhatsAppUrl(caseItem.title)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 w-full rounded-xl bg-[#f5a623] hover:bg-[#e8951a] px-4 py-3 text-sm font-bold text-white transition-colors shadow-sm"
          >
            <MessageSquare size={16} />
            WhatsApp 查詢同類方案
          </a>
          <a
            href="#contact-form"
            className="inline-flex items-center justify-center gap-1.5 w-full rounded-xl bg-[#0f4c81] hover:bg-[#0d4373] px-4 py-2.5 text-sm font-semibold text-white transition-colors"
          >
            預約免費項目評估
            <ArrowUpRight size={15} />
          </a>
        </div>

        {/* 免費小工具輕量入口 */}
        {extended?.freeTool && (
          <div className="mt-4 rounded-xl bg-[#0f4c81]/5 border border-[#0f4c81]/15 p-3">
            <Link
              href={extended.freeTool.href}
              className="group flex items-start gap-2"
            >
              <Wrench size={14} className="text-[#0f4c81] mt-0.5 flex-shrink-0" />
              <div className="min-w-0">
                <p className="text-xs font-bold text-[#0f4c81] group-hover:text-[#f5a623] transition-colors">
                  未準備聯絡？試用{extended.freeTool.label} →
                </p>
                <p className="text-[11px] text-slate-500 mt-0.5 leading-snug">
                  {extended.freeTool.desc}
                </p>
              </div>
            </Link>
          </div>
        )}

        {/* 風險逆轉保障清單 */}
        <ul className="mt-5 pt-4 border-t border-gray-100 space-y-2">
          {RISK_REVERSALS.map((g, i) => (
            <li key={i} className="flex items-center gap-2 text-xs text-slate-600">
              <ShieldCheck size={14} className="text-emerald-600 flex-shrink-0" />
              <span>{g}</span>
            </li>
          ))}
        </ul>

        {caseItem.liveUrl && (
          <div className="mt-4 pt-4 border-t border-gray-100">
            <a
              href={caseItem.liveUrl}
              target="_blank"
              rel="noopener noreferrer nofollow"
              className="inline-flex items-center justify-center gap-1.5 w-full text-xs font-semibold text-slate-500 hover:text-[#0f4c81] transition-colors"
            >
              瀏覽客戶網站
              <ArrowUpRight size={13} />
            </a>
          </div>
        )}

        {/* Tags */}
        <div className="mt-4 pt-4 border-t border-gray-100">
          <div className="flex flex-wrap gap-1.5">
            {caseItem.tags.map((tag, i) => (
              <span
                key={i}
                className="text-[11px] px-2 py-1 rounded-lg font-medium"
                style={{
                  color: caseItem.accentColor,
                  backgroundColor: `${caseItem.accentColor}10`,
                }}
              >
                #{tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

// ─── 客戶見證卡 ───────────────────────────────────────────────
function TestimonialCard({ caseItem }: { caseItem: PortfolioCase }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true });
  const testimonial = caseItem.testimonial;
  if (!testimonial) return null;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: 30 }}
      data-mobile-visible="true"
      animate={isInView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
      className="relative bg-[#0f1e3d] rounded-3xl p-6 overflow-hidden"
    >
      {/* 背景裝飾 */}
      <div data-mobile-glow="true" aria-hidden="true"
        className="absolute top-0 right-0 w-40 h-40 rounded-full opacity-20 -mr-10 -mt-10 blur-2xl"
        style={{ backgroundColor: caseItem.accentColor }}
      />

      <Quote
        size={32}
        className="mb-4 opacity-30"
        style={{ color: caseItem.accentColor }}
      />

      <blockquote className="text-white/75 text-sm leading-relaxed mb-5 italic">
        &ldquo;{testimonial.quote}&rdquo;
      </blockquote>

      <div className="flex items-center gap-3 border-t border-white/10 pt-4">
        <div
          className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-sm flex-shrink-0"
          style={{ backgroundColor: caseItem.accentColor }}
        >
          {testimonial.author.charAt(0)}
        </div>
        <div>
          <p className="text-white font-bold text-sm">
            {testimonial.author}
          </p>
          <p className="text-white/40 text-xs">
            {testimonial.role} · {testimonial.company}
          </p>
        </div>
      </div>
    </motion.div>
  );
}
