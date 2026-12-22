"use client";

/**
 * 服務頁統一模板（2026-10-25）
 *
 * 轉換路線：Hero（講清做咩、幫邊類客）→ 30 秒自我檢查（即刻知道適唔適合）
 * → 客人常見問題 → 做法圖解 → 交付 → 收費 → 真實案例 → 流程 → FAQ → CTA。
 * 視覺沿用全站舊風格：深藍 #0f4c81 + 金色 #f5a623。
 */
import { useEffect, useState, type ReactNode } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight, Check, X, ChevronDown, MessageCircle, Sparkles, CheckCircle2,
  AlertCircle, Compass, ExternalLink, FileText, ShieldCheck, Layers, Download,
} from "lucide-react";

function prefillAndJumpToContact(message: string) {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent("adwire:prefill-plan", { detail: { message } }));
  const el = document.getElementById("contact");
  if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
}
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ContactSection from "@/components/ContactSection";
import ServiceDiagram from "@/components/service-page/diagrams";
import { getWhatsAppUrl } from "@/lib/site-config";
import type { ServiceExtras } from "@/lib/service-extras";
import type { FitOption, MarketRates, ServicePageData, ServiceIllustration } from "@/lib/service-pages/types";

const NAVY = "#0f4c81";
const GOLD = "#f5a623";

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-60px" },
  transition: { duration: 0.5 },
};

function SectionHead({ eyebrow, title, intro, light }: { eyebrow?: string; title: string; intro?: string; light?: boolean }) {
  return (
    <motion.div {...fadeUp} data-mobile-visible="true" className="max-w-3xl mb-10 md:mb-12">
      {eyebrow && (
        <p className="text-xs font-bold tracking-[0.18em] uppercase mb-3" style={{ color: GOLD }}>
          {eyebrow}
        </p>
      )}
      <h2 className={`text-2xl md:text-4xl font-bold leading-tight mb-4 ${light ? "text-white" : "text-[#0f4c81]"}`}>{title}</h2>
      {intro && <p className={`leading-relaxed md:text-lg ${light ? "text-blue-100" : "text-gray-600"}`}>{intro}</p>}
    </motion.div>
  );
}

// ─── 1. Hero ──────────────────────────────────────────────────────────

function Hero({ d, heroSrcSet }: { d: ServicePageData; heroSrcSet?: string }) {
  return (
    <section className="pt-28 md:pt-32 pb-16 md:pb-20 bg-[#0f4c81] text-white relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div data-mobile-glow="true" aria-hidden="true" className="absolute top-[-20%] right-[-10%] w-[560px] h-[560px] bg-[#f5a623]/10 rounded-full filter blur-[110px]" />
        <div data-mobile-glow="true" aria-hidden="true" className="absolute bottom-[-25%] left-[-10%] w-[480px] h-[480px] bg-blue-400/15 rounded-full filter blur-[110px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <nav aria-label="breadcrumb" className="mb-8">
          <ol className="flex items-center gap-2 text-sm text-blue-200">
            <li><Link href="/" className="hover:text-white transition-colors">首頁</Link></li>
            <li className="text-blue-400">/</li>
            <li><Link href="/services/" className="hover:text-white transition-colors">服務</Link></li>
            <li className="text-blue-400">/</li>
            <li className="text-white font-medium">{d.crumb}</li>
          </ol>
        </nav>

        <div className="grid lg:grid-cols-[1.05fr_1fr] gap-10 lg:gap-14 items-center">
          <motion.div data-mobile-visible="true" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <span className="inline-block py-1.5 px-4 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-[#f5a623] text-xs md:text-sm font-bold mb-6 tracking-[0.12em]">
              {d.eyebrow}
            </span>
            <h1 className="text-3xl md:text-5xl lg:text-[3.25rem] font-bold leading-[1.2] tracking-tight mb-6">
              <span className="block text-balance">{d.h1[0]}</span>
              <span className="block text-balance text-[#f5a623] text-2xl md:text-4xl lg:text-[2.6rem] mt-2">{d.h1[1]}</span>
            </h1>
            <p className="text-base md:text-lg text-blue-100 leading-relaxed mb-7">{d.lead}</p>

            <ul className="space-y-2.5 mb-8">
              {d.promises.map((p) => (
                <li key={p} className="flex items-start gap-2.5 text-sm md:text-base text-white/90">
                  <CheckCircle2 size={18} className="text-[#f5a623] mt-0.5 flex-shrink-0" />
                  <span>{p}</span>
                </li>
              ))}
            </ul>

            <div className="flex flex-col sm:flex-row flex-wrap gap-3">
              <a
                href={getWhatsAppUrl(d.whatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-[#f5a623] text-[#0f4c81] px-7 py-3.5 rounded-full font-bold hover:bg-[#ffb940] transition-colors shadow-lg shadow-black/20"
              >
                <MessageCircle size={18} /> WhatsApp 免費諮詢
              </a>
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full font-bold bg-white text-[#0f4c81] hover:bg-blue-50 transition-colors shadow-lg shadow-black/15"
              >
                <FileText size={17} /> 填表索取正式報價
              </a>
            </div>
            <div className="mt-4">
              <a
                href="#fit"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-blue-100 hover:text-[#f5a623] transition-colors"
              >
                未確定方向？30 秒睇下適唔適合你 <ChevronDown size={15} />
              </a>
            </div>
          </motion.div>

          <motion.div
            data-mobile-visible="true"
            // 首屏大圖係 LCP 元素：唔好由 opacity 0 淡入，否則桌面版要等 JS hydrate 先計 LCP（實測約 3.1s）
            initial={false}
            className="relative"
          >
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="rounded-3xl overflow-hidden border border-white/15 shadow-2xl shadow-black/30 bg-white"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={d.heroImage.src}
                srcSet={heroSrcSet}
                sizes={heroSrcSet ? "(min-width: 1280px) 600px, (min-width: 1024px) 46vw, 94vw" : undefined}
                alt={d.heroImage.alt}
                width={1600}
                height={900}
                className="w-full h-auto block"
                fetchPriority="high"
              />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// ─── 2. 區內導覽 ──────────────────────────────────────────────────────

const NAV_ITEMS = [
  { id: "fit", label: "適合你嗎" },
  { id: "how", label: "做法" },
  { id: "deliverables", label: "交付" },
  { id: "pricing", label: "收費" },
  { id: "proof", label: "案例" },
  { id: "process", label: "流程" },
  { id: "faq", label: "常見問題" },
];

function SubNav({ whatsapp }: { whatsapp: string }) {
  const [current, setCurrent] = useState("fit");
  useEffect(() => {
    const els = NAV_ITEMS.map((n) => document.getElementById(n.id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        const vis = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (vis[0]) setCurrent(vis[0].target.id);
      },
      { rootMargin: "-130px 0px -55% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <nav aria-label="本頁內容" className="sticky top-[72px] md:top-[80px] z-40 bg-white/95 backdrop-blur border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center gap-3">
        <div className="flex-1 flex gap-1 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden py-2.5 -mx-1 px-1">
          {NAV_ITEMS.map((n) => (
            <a
              key={n.id}
              href={`#${n.id}`}
              className={`relative whitespace-nowrap px-3.5 py-1.5 rounded-full text-sm font-medium transition-colors ${
                current === n.id ? "text-white" : "text-gray-600 hover:text-[#0f4c81]"
              }`}
            >
              {current === n.id && (
                <motion.span layoutId="svcNavPill" className="absolute inset-0 rounded-full bg-[#0f4c81]" transition={{ type: "spring", stiffness: 400, damping: 34 }} />
              )}
              <span className="relative">{n.label}</span>
            </a>
          ))}
        </div>
        <div className="hidden md:flex items-center gap-2 flex-shrink-0">
          <a
            href="#contact"
            className="inline-flex items-center gap-1.5 border border-[#0f4c81]/30 text-[#0f4c81] px-3.5 py-1.5 rounded-full text-sm font-bold hover:bg-blue-50 transition-colors"
          >
            <FileText size={14} /> 索取報價
          </a>
          <a
            href={getWhatsAppUrl(whatsapp)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 bg-[#f5a623] text-[#0f4c81] px-4 py-1.5 rounded-full text-sm font-bold hover:bg-[#ffb940] transition-colors"
          >
            <MessageCircle size={15} /> WhatsApp
          </a>
        </div>
      </div>
    </nav>
  );
}

// ─── 3. 30 秒自我檢查 ────────────────────────────────────────────────

const VERDICT_STYLE: Record<FitOption["verdict"], { label: string; icon: typeof Check; cls: string }> = {
  fit: { label: "我們可以直接幫到你", icon: CheckCircle2, cls: "bg-green-50 text-green-800 border-green-200" },
  maybe: { label: "可以做，但要先釐清幾點", icon: AlertCircle, cls: "bg-amber-50 text-amber-800 border-amber-200" },
  other: { label: "建議你先看另一個服務", icon: Compass, cls: "bg-blue-50 text-[#0f4c81] border-blue-200" },
};

function FitCheck({ d, extras }: { d: ServicePageData; extras?: ServiceExtras }) {
  const [picked, setPicked] = useState<number>(0);
  const opt = d.fit.options[picked] ?? d.fit.options[0] ?? null;
  const fitList = extras?.fit;

  return (
    <section id="fit" className="scroll-mt-32 py-16 md:py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHead eyebrow="30-second check" title={d.fit.title} intro={d.fit.intro} />

        <div className="grid lg:grid-cols-[1fr_1.1fr] gap-6 lg:gap-10 items-start">
          <div role="radiogroup" aria-label={d.fit.title} className="grid gap-2.5">
            {d.fit.options.map((o, i) => {
              const on = picked === i;
              return (
                <button
                  key={o.label}
                  type="button"
                  role="radio"
                  aria-checked={on}
                  onClick={() => setPicked(i)}
                  className={`text-left flex items-center gap-3 rounded-2xl border-2 px-4 py-3.5 transition-all ${
                    on ? "border-[#f5a623] bg-white shadow-lg shadow-[#f5a623]/10" : "border-transparent bg-white hover:border-[#0f4c81]/20"
                  }`}
                >
                  <span
                    className={`w-6 h-6 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-colors ${
                      on ? "border-[#f5a623] bg-[#f5a623]" : "border-gray-300"
                    }`}
                  >
                    {on && <Check size={14} className="text-white" />}
                  </span>
                  <span className={`text-sm md:text-base ${on ? "text-[#0f4c81] font-semibold" : "text-gray-700"}`}>{o.label}</span>
                </button>
              );
            })}
          </div>

          <div className="lg:sticky lg:top-40">
            <AnimatePresence mode="wait">
              {opt ? (
                <motion.div
                  key={picked}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                  className="rounded-3xl bg-white border border-gray-100 shadow-xl p-6 md:p-8"
                  aria-live="polite"
                >
                  {(() => {
                    const v = VERDICT_STYLE[opt.verdict];
                    return (
                      <span className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-sm font-bold mb-4 ${v.cls}`}>
                        <v.icon size={16} /> {v.label}
                      </span>
                    );
                  })()}
                  <p className="text-gray-700 leading-relaxed md:text-lg mb-6">{opt.answer}</p>
                  <div className="flex flex-col sm:flex-row gap-3">
                    {opt.href && (
                      <Link
                        href={opt.href}
                        className={`inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full font-bold transition-colors ${
                          opt.verdict === "other" ? "bg-[#0f4c81] text-white hover:bg-[#0d3f6b]" : "border border-[#0f4c81]/30 text-[#0f4c81] hover:bg-blue-50"
                        }`}
                      >
                        {opt.hrefLabel ?? "了解更多"} <ArrowRight size={16} />
                      </Link>
                    )}
                    <a
                      href={getWhatsAppUrl(`${d.whatsappMessage}\n我的情況：${opt.label}`)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full font-bold transition-colors ${
                        opt.verdict === "other" ? "border border-gray-200 text-gray-700 hover:bg-gray-50" : "bg-[#f5a623] text-[#0f4c81] hover:bg-[#ffb940]"
                      }`}
                    >
                      <MessageCircle size={16} /> WhatsApp 傾下
                    </a>
                    {opt.verdict !== "other" && (
                      <a
                        href="#contact"
                        onClick={(e) => {
                          e.preventDefault();
                          prefillAndJumpToContact(`我的情況：${opt.label}\n希望安排會議及索取正式報價方案：`);
                        }}
                        className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full font-bold border border-[#0f4c81]/30 text-[#0f4c81] hover:bg-blue-50 transition-colors"
                      >
                        <FileText size={16} /> 填表約會議／報價
                      </a>
                    )}
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="empty"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="rounded-3xl border-2 border-dashed border-gray-200 p-8 text-center text-gray-500"
                >
                  <Sparkles className="mx-auto mb-3 text-[#f5a623]" />
                  點選最貼近你現況的項目，即刻查看我們的建議做法。
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {fitList && (
          <motion.div {...fadeUp} data-mobile-visible="true" className="mt-12 grid md:grid-cols-2 gap-5">
            <div className="bg-white rounded-2xl border border-green-200 p-6">
              <p className="font-bold text-green-800 mb-4 flex items-center gap-2"><Check size={18} /> 較適合</p>
              <ul className="space-y-2.5">
                {fitList.suitable.map((s) => (
                  <li key={s} className="flex items-start gap-2.5 text-sm text-gray-700 leading-relaxed">
                    <Check size={15} className="text-green-600 mt-0.5 flex-shrink-0" /> <span>{s}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-white rounded-2xl border border-gray-200 p-6">
              <p className="font-bold text-gray-700 mb-4 flex items-center gap-2"><X size={18} /> 未必適合</p>
              <ul className="space-y-2.5">
                {fitList.notSuitable.map((s) => (
                  <li key={s} className="flex items-start gap-2.5 text-sm text-gray-600 leading-relaxed">
                    <X size={15} className="text-gray-400 mt-0.5 flex-shrink-0" /> <span>{s}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
}

// ─── 4. 客人常見問題 ─────────────────────────────────────────────────

function Problems({ d }: { d: ServicePageData }) {
  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHead eyebrow="Sound familiar?" title={d.problems.title} intro={d.problems.intro} />
        <div className="grid md:grid-cols-2 gap-5">
          {d.problems.items.map((p, i) => (
            <motion.div
              key={p.problem}
              {...fadeUp}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              data-mobile-visible="true"
              className="group rounded-2xl border border-gray-100 bg-white p-6 md:p-7 hover:shadow-xl hover:-translate-y-1 transition-all"
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-[#0f4c81]/5 text-[#0f4c81] flex items-center justify-center flex-shrink-0 group-hover:bg-[#f5a623] group-hover:text-white transition-colors">
                  <p.icon size={22} />
                </div>
                <div>
                  <p className="font-bold text-gray-900 text-lg leading-snug mb-3">{p.problem}</p>
                  <p className="text-gray-600 leading-relaxed flex items-start gap-2">
                    <ArrowRight size={16} className="text-[#f5a623] mt-1 flex-shrink-0" />
                    <span>{p.answer}</span>
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── 5. 做法圖解（步驟同動畫同步）────────────────────────────────────

function HowItWorks({ d }: { d: ServicePageData }) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const n = d.how.steps.length;

  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => setActive((a) => (a + 1) % n), 2800);
    return () => clearInterval(t);
  }, [paused, n]);

  return (
    <section id="how" className="scroll-mt-32 py-16 md:py-24 bg-gradient-to-b from-white to-[#f4f8fc]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHead eyebrow="How it works" title={d.how.title} intro={d.how.intro} />
        <div className="grid lg:grid-cols-[0.9fr_1.1fr] gap-8 lg:gap-12 items-center">
          <ol className="space-y-3" onMouseLeave={() => setPaused(false)}>
            {d.how.steps.map((s, i) => {
              const on = i === active;
              return (
                <li key={s.title}>
                  <button
                    type="button"
                    onMouseEnter={() => { setPaused(true); setActive(i); }}
                    onFocus={() => { setPaused(true); setActive(i); }}
                    onClick={() => { setPaused(true); setActive(i); }}
                    className={`w-full text-left rounded-2xl border-2 p-4 md:p-5 transition-all ${
                      on ? "border-[#f5a623] bg-white shadow-lg" : "border-transparent bg-white/60 hover:bg-white"
                    }`}
                  >
                    <div className="flex items-start gap-3.5">
                      <span
                        className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0 transition-colors"
                        style={{ background: on ? GOLD : "#e5edf5", color: on ? "#fff" : NAVY }}
                      >
                        {i + 1}
                      </span>
                      <div>
                        <h3 className={`font-bold md:text-lg ${on ? "text-[#0f4c81]" : "text-gray-800"}`}>{s.title}</h3>
                        <p className="text-sm md:text-base text-gray-600 leading-relaxed mt-1">{s.desc}</p>
                      </div>
                    </div>
                    {on && !paused && (
                      <motion.div
                        key={`bar-${active}`}
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{ duration: 2.8, ease: "linear" }}
                        className="mt-3 h-0.5 origin-left rounded-full bg-[#f5a623]/60"
                      />
                    )}
                  </button>
                </li>
              );
            })}
          </ol>
          <motion.div {...fadeUp} data-mobile-visible="true" className="rounded-3xl bg-white border border-gray-100 shadow-xl p-4 md:p-6">
            <ServiceDiagram kind={d.key} active={active} />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// ─── 6. 交付 ─────────────────────────────────────────────────────────

function ServiceThumbnail({ photo }: { photo: ServiceIllustration }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={photo.src}
      alt={photo.alt}
      width={640}
      height={360}
      loading="lazy"
      decoding="async"
      className="mb-4 w-full aspect-video rounded-xl object-cover"
    />
  );
}

function Deliverables({ d }: { d: ServicePageData }) {
  return (
    <section id="deliverables" className="scroll-mt-32 py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHead eyebrow="What you get" title={d.deliverables.title} intro={d.deliverables.intro} />
        {d.deliverables.items.some(it => it.illustration) && (
          <p className="-mt-5 mb-5 text-sm text-gray-500">以下為 AI 生成示意圖，供了解各項服務用途。</p>
        )}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {d.deliverables.items.map((it, i) => (
            <motion.div
              key={it.title}
              {...fadeUp}
              transition={{ duration: 0.45, delay: (i % 3) * 0.08 }}
              data-mobile-visible="true"
              className="rounded-2xl border border-gray-100 bg-gray-50/60 p-6 hover:bg-white hover:shadow-lg transition-all"
            >
              {it.illustration ? (
                <ServiceThumbnail photo={it.illustration} />
              ) : (
                <it.icon size={26} className="text-[#f5a623] mb-4" />
              )}
              <h3 className="font-bold text-[#0f4c81] text-lg mb-2">{it.title}</h3>
              <p className="text-sm text-gray-600 leading-relaxed">{it.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── 6b. 系統類型（可選）──────────────────────────────────────────────

function Capabilities({ d }: { d: ServicePageData }) {
  if (!d.capabilities) return null;
  const c = d.capabilities;
  return (
    <section id="capabilities" className="scroll-mt-32 py-16 md:py-24 bg-[#f4f8fc]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHead eyebrow={d.key === "production" ? "Photography & Video" : "Systems we build"} title={c.title} intro={c.intro} />
        {c.items.some(it => it.illustration) && (
          <p className="-mt-5 mb-5 text-sm text-gray-500">以下為 AI 生成示意圖，實拍作品請參閱成功案例。</p>
        )}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {c.items.map((it, i) => {
            const inner = (
              <>
                {it.illustration && <ServiceThumbnail photo={it.illustration} />}
                <div className="flex items-start gap-4">
                  <span className="flex-shrink-0 w-11 h-11 rounded-xl bg-[#0f4c81] flex items-center justify-center">
                    <it.icon size={22} className="text-[#f5a623]" />
                  </span>
                  <div className="min-w-0">
                    <h3 className="font-bold text-[#0f4c81] text-lg mb-1.5">{it.title}</h3>
                    <p className="text-sm text-gray-600 leading-relaxed">{it.desc}</p>
                  </div>
                </div>
                {it.tags && it.tags.length > 0 && (
                  <ul className="flex flex-wrap gap-1.5 mt-4">
                    {it.tags.map((t) => (
                      <li key={t} className="text-xs px-2.5 py-1 rounded-full bg-[#0f4c81]/5 text-[#0f4c81]">{t}</li>
                    ))}
                  </ul>
                )}
                {it.href && (
                  <span className="inline-flex items-center gap-1 text-sm font-semibold text-[#0f4c81] mt-4 group-hover:gap-2 transition-all">
                    了解詳情 <ArrowRight size={14} />
                  </span>
                )}
              </>
            );
            const cls = "group block h-full rounded-2xl bg-white border border-gray-100 p-6 transition-all";
            return (
              <motion.div key={it.title} {...fadeUp} transition={{ duration: 0.45, delay: (i % 3) * 0.06 }} data-mobile-visible="true">
                {it.href ? (
                  <Link href={it.href} className={`${cls} hover:border-[#0f4c81]/30 hover:shadow-lg`}>{inner}</Link>
                ) : (
                  <div className={cls}>{inner}</div>
                )}
              </motion.div>
            );
          })}
        </div>
        {c.footnote && <p className="mt-6 text-sm text-gray-500 leading-relaxed">{c.footnote}</p>}
      </div>
    </section>
  );
}

// ─── 7. 比較表 ───────────────────────────────────────────────────────

function Compare({ d }: { d: ServicePageData }) {
  if (!d.compare) return null;
  const c = d.compare;
  const last = c.columns.length - 1;
  return (
    <section className="py-16 md:py-24 bg-[#f4f8fc]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHead eyebrow="Compare" title={c.title} intro={c.intro} />
        <motion.div {...fadeUp} data-mobile-visible="true" className="overflow-x-auto rounded-2xl border border-gray-200 bg-white">
          <table className="w-full min-w-[640px] text-sm md:text-base">
            <thead>
              <tr className="bg-[#0f4c81] text-white">
                {c.columns.map((col, i) => (
                  <th key={i} className={`px-4 md:px-6 py-4 text-left font-bold ${i === last ? "text-[#f5a623]" : ""}`}>{col}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {c.rows.map((r) => (
                <tr key={r.item}>
                  <th scope="row" className="px-4 md:px-6 py-4 text-left font-semibold text-gray-900 bg-gray-50/60 whitespace-nowrap">{r.item}</th>
                  {r.values.map((v, i) => (
                    <td key={i} className={`px-4 md:px-6 py-4 leading-relaxed ${i === r.values.length - 1 ? "text-[#0f4c81] font-medium bg-[#fff8eb]/60" : "text-gray-600"}`}>{v}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </motion.div>
        {c.footnote && <p className="mt-4 text-sm text-gray-500">{c.footnote}</p>}
      </div>
    </section>
  );
}

// ─── 8. 收費 ─────────────────────────────────────────────────────────

/**
 * 香港市場收費行情（2026-11）
 *
 * 為何要有：AI Overview 同 Google 答「幾多錢」時，用嘅係「項目 × 市場區間」嘅
 * 真表格，唔係散句。div 扮表格機器抽唔到行／列關係，所以呢度用真 <table>、
 * caption 同 th scope="row"，令「項目 ↔ 價錢」可以被逐行讀出。
 * 所有市場數字必須來自公開可查資料，並列明更新月份；ADWire 自身價位由 tiers 提供。
 */
function MarketRatesTable({ m }: { m: MarketRates }) {
  return (
    <motion.div {...fadeUp} data-mobile-visible="true" className="mb-10 md:mb-12">
      <h3 className="text-lg md:text-xl font-bold text-[#0f4c81] mb-2">{m.title}</h3>
      <p className="text-sm md:text-base text-gray-600 leading-relaxed mb-5 max-w-3xl">{m.intro}</p>
      <div className="overflow-x-auto rounded-2xl border border-gray-200">
        <table className="w-full text-sm md:text-base border-collapse min-w-[520px]">
          <caption className="sr-only">
            {m.title}——{m.marketLabel}與{m.adwireLabel}對照，資料更新至{m.updated}
          </caption>
          <thead>
            <tr className="bg-[#0f4c81] text-white">
              <th scope="col" className="text-left font-semibold px-4 md:px-5 py-3">項目</th>
              <th scope="col" className="text-left font-semibold px-4 md:px-5 py-3">{m.marketLabel}</th>
              <th scope="col" className="text-left font-semibold px-4 md:px-5 py-3">{m.adwireLabel}</th>
            </tr>
          </thead>
          <tbody>
            {m.rows.map((r) => (
              <tr key={r.item} className="border-t border-gray-100 even:bg-gray-50/60 align-top">
                <th scope="row" className="text-left font-semibold text-gray-900 px-4 md:px-5 py-3.5">
                  {r.item}
                  {r.note && <span className="block text-xs font-normal text-gray-500 mt-1">{r.note}</span>}
                </th>
                <td className="px-4 md:px-5 py-3.5 text-gray-700">{r.market}</td>
                <td className="px-4 md:px-5 py-3.5 font-semibold text-[#0f4c81]">{r.adwire ?? "另議"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-4 text-xs md:text-sm text-gray-500 leading-relaxed">
        {m.disclaimer}（{m.source}，資料更新：{m.updated}）
      </p>
    </motion.div>
  );
}

function Pricing({ d, whatsapp }: { d: ServicePageData; whatsapp: string }) {
  const p = d.pricing;
  return (
    <section id="pricing" className="scroll-mt-32 py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHead eyebrow="Pricing" title={p.title} intro={p.intro} />

        {p.marketRates && <MarketRatesTable m={p.marketRates} />}

        {p.tiers && (
          <div className="grid md:grid-cols-3 gap-5 mb-12">
            {p.tiers.map((t, i) => (
              <motion.div
                key={t.name}
                {...fadeUp}
                transition={{ duration: 0.45, delay: i * 0.08 }}
                data-mobile-visible="true"
                className={`relative rounded-3xl p-7 flex flex-col ${
                  t.highlight ? "bg-[#0f4c81] text-white shadow-2xl md:-translate-y-2" : "bg-white border border-gray-200"
                }`}
              >
                {t.highlight && (
                  <span className="absolute -top-3 left-7 bg-[#f5a623] text-[#0f4c81] text-xs font-bold px-3 py-1 rounded-full">最多客人選擇</span>
                )}
                <h3 className={`font-bold text-lg ${t.highlight ? "text-white" : "text-[#0f4c81]"}`}>{t.name}</h3>
                <p className={`text-sm mb-4 ${t.highlight ? "text-blue-100" : "text-gray-500"}`}>{t.summary}</p>
                <p className="mb-5">
                  <span className={`text-3xl font-bold ${t.highlight ? "text-[#f5a623]" : "text-gray-900"}`}>{t.price}</span>
                  {t.unit && <span className={`text-sm ml-1 ${t.highlight ? "text-blue-100" : "text-gray-500"}`}>{t.unit}</span>}
                </p>
                <ul className="space-y-2 mb-6 flex-1">
                  {t.includes.map((x) => (
                    <li key={x} className={`flex items-start gap-2 text-sm ${t.highlight ? "text-white/90" : "text-gray-700"}`}>
                      <Check size={15} className="text-[#f5a623] mt-0.5 flex-shrink-0" /> <span>{x}</span>
                    </li>
                  ))}
                </ul>
                <p className={`text-xs mb-5 ${t.highlight ? "text-blue-100" : "text-gray-500"}`}>適合：{t.bestFor}</p>
                <div className="flex flex-col gap-2.5">
                  <a
                    href={getWhatsAppUrl(`${whatsapp}\n想查詢：${t.name}（${t.price}${t.unit ?? ""}）`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full font-bold transition-colors ${
                      t.highlight ? "bg-[#f5a623] text-[#0f4c81] hover:bg-[#ffb940]" : "bg-[#0f4c81] text-white hover:bg-[#0d3f6b]"
                    }`}
                  >
                    WhatsApp 查詢此方案 <ArrowRight size={16} />
                  </a>
                  <a
                    href="#contact"
                    onClick={(e) => {
                      e.preventDefault();
                      prefillAndJumpToContact(`想索取「${t.name}（${t.price}${t.unit ?? ""}）」的正式報價單及安排會議了解更多：`);
                    }}
                    className={`inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-full text-sm font-semibold transition-colors ${
                      t.highlight ? "border border-white/30 text-white hover:bg-white/10" : "border border-[#0f4c81]/25 text-[#0f4c81] hover:bg-blue-50"
                    }`}
                  >
                    <FileText size={14} /> 填表索取正式報價單
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        )}

        <motion.div {...fadeUp} data-mobile-visible="true" className="rounded-3xl bg-gray-50 border border-gray-100 p-6 md:p-8">
          <h3 className="font-bold text-[#0f4c81] text-lg mb-5">{p.tiers ? "影響最終報價的因素" : "決定價錢的主要因素"}</h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-5">
            {p.factors.map((f, i) => (
              <div key={f.title} className="flex gap-3">
                <span className="w-7 h-7 rounded-full bg-white border border-gray-200 text-[#0f4c81] text-xs font-bold flex items-center justify-center flex-shrink-0">{i + 1}</span>
                <div>
                  <p className="font-semibold text-gray-900">{f.title}</p>
                  <p className="text-sm text-gray-600 leading-relaxed mt-0.5">{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
          {p.note && <p className="mt-6 pt-5 border-t border-gray-200 text-sm text-gray-600 leading-relaxed">{p.note}</p>}
        </motion.div>
      </div>
    </section>
  );
}

// ─── 9. 真實案例 ─────────────────────────────────────────────────────

/** 有項目頁就成張卡可以撳；冇（例如過往項目數字）就係普通卡，避免假連結 */
function ProofCard({ href, children }: { href?: string; children: ReactNode }) {
  const cls = "group block h-full rounded-3xl bg-white overflow-hidden transition-all";
  return href ? (
    <Link href={href} className={`${cls} hover:-translate-y-1.5 hover:shadow-2xl`}>{children}</Link>
  ) : (
    <div className={cls}>{children}</div>
  );
}

function Proof({ d }: { d: ServicePageData }) {
  return (
    <section id="proof" className="scroll-mt-32 py-16 md:py-24 bg-[#0f4c81] relative overflow-hidden">
      <div aria-hidden="true" data-mobile-glow="true" className="absolute top-[-30%] left-[30%] w-[600px] h-[600px] bg-[#f5a623]/10 rounded-full blur-[120px]" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <SectionHead eyebrow="Real projects" title={d.proof.title} intro={d.proof.intro} light />
        <div className="grid md:grid-cols-3 gap-5">
          {d.proof.items.map((p, i) => (
            <motion.div key={p.title} {...fadeUp} transition={{ duration: 0.45, delay: i * 0.08 }} data-mobile-visible="true">
              <ProofCard href={p.href}>
                {p.image ? (
                  <div className="aspect-[16/10] overflow-hidden bg-gray-100">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={p.image} alt={`${p.title} 網站截圖`} loading="lazy" width={1200} height={750} className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500" />
                  </div>
                ) : (
                  <div className="aspect-[16/10] bg-gradient-to-br from-[#f4f8fc] to-[#e3edf7] flex flex-col items-center justify-center">
                    <span className="text-5xl font-bold text-[#0f4c81]">{p.stat}</span>
                    <span className="text-sm text-gray-600 mt-2">{p.statLabel}</span>
                  </div>
                )}
                <div className="p-6">
                  <p className="text-xs font-bold tracking-wide text-[#f5a623] mb-1.5">{p.industry}</p>
                  <h3 className="font-bold text-lg text-gray-900 mb-2 group-hover:text-[#0f4c81] transition-colors">{p.title}</h3>
                  <p className="text-sm text-gray-600 leading-relaxed mb-3">{p.scope}</p>
                  {p.image && p.stat && (
                    <p className="text-sm"><span className="font-bold text-[#0f4c81]">{p.stat}</span> <span className="text-gray-500">{p.statLabel}</span></p>
                  )}
                  {p.href && (
                    <span className="inline-flex items-center gap-1 text-sm font-semibold text-[#0f4c81] mt-2 group-hover:gap-2 transition-all">
                      查看項目 <ArrowRight size={14} />
                    </span>
                  )}
                </div>
              </ProofCard>
            </motion.div>
          ))}
        </div>
        <div className="mt-10 text-center">
          <Link href="/portfolio/" className="inline-flex items-center gap-2 text-white font-semibold border-b border-[#f5a623] pb-0.5 hover:text-[#f5a623] transition-colors">
            查看全部客戶項目及成功案例 <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}

// ─── 10. 流程 ────────────────────────────────────────────────────────

function Process({ d }: { d: ServicePageData }) {
  return (
    <section id="process" className="scroll-mt-32 py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHead eyebrow="Process" title={d.process.title} intro={d.process.intro} />
        <ol className="relative grid md:grid-cols-3 lg:grid-cols-6 gap-6 lg:gap-4">
          <motion.div
            aria-hidden="true"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.4, ease: "easeOut" }}
            className="hidden lg:block absolute top-5 left-[5%] right-[5%] h-0.5 bg-gradient-to-r from-[#0f4c81] to-[#f5a623] origin-left"
          />
          {d.process.steps.map((s, i) => (
            <motion.li
              key={s.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.15 * i }}
              data-mobile-visible="true"
              className="relative"
            >
              <span className="relative z-10 w-10 h-10 rounded-full bg-[#0f4c81] text-white font-bold flex items-center justify-center mb-4 ring-4 ring-white">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="font-bold text-gray-900 mb-1.5">{s.title}</h3>
              {s.duration && <p className="text-xs font-semibold text-[#f5a623] mb-1.5">{s.duration}</p>}
              <p className="text-sm text-gray-600 leading-relaxed">{s.desc}</p>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}

// ─── 10b. 採購同 IT 部門常問（2026-12-14）────────────────────────────
// 大機構揀系統／AI 供應商，最關心爛尾、私隱、保養同綁死。相關專頁本來只喺 footer，
// 呢度喺系統、網站、AI 類服務頁嘅主要閱讀路線直接連過去。
const PROCUREMENT_KEYS = new Set<ServicePageData["key"]>([
  "system", "crm-erp", "pos-system", "membership-system", "property-management-system",
  "web", "ecommerce", "ai", "ai-agency", "automation", "whatsapp-api", "bud-fund", "education", "consulting", "dtspp", "ngo-system", "ai-training", "enterprise",
]);

const PROCUREMENT_ITEMS = [
  { href: "/delivery/", title: "做到一半會唔會爛尾？", desc: "七個階段、每階段交付文件、UAT 驗收，付款同交付物掛鈎。" },
  { href: "/security/", title: "客戶資料放喺邊？點符合 PDPO？", desc: "資料存放地、存取權限、加密、備份及外洩通報流程。" },
  { href: "/warranty/", title: "上線之後邊個跟？會唔會被綁死？", desc: "保固範圍、三種保養模式及 SLA；原始碼同帳戶歸你，換供應商有交接。" },
  { href: "/vendor-info/", title: "開新供應商要填嘅資料", desc: "公司資料、團隊分工、合作模式，以及可提供嘅採購文件。" },
  { href: "/ai-governance/", title: "AI 用邊個模型？法務點審？", desc: "模型選擇、資料處理地點、人手覆核及 AI 輸出處理。" },
  { href: "/contact/", title: "要 2 至 5 份報價比較？", desc: "分項報價、SOW 草稿，按需要簽廉潔及反圍標確認書。" },
];

function ProcurementBlock({ d }: { d: ServicePageData }) {
  if (!PROCUREMENT_KEYS.has(d.key)) return null;
  return (
    <section id="procurement" aria-label="採購同 IT 部門常問" className="scroll-mt-32 py-16 md:py-20 bg-[#f4f8fc] border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHead
          eyebrow="For Procurement & IT"
          title="採購、IT 同法務部門通常會問"
          intro="公司、學校、NGO 開新供應商時最常問嘅問題，答案都寫咗喺專頁，方便你直接轉交同事審閱。"
        />
        {/* 2026-12-14：付費需求診斷（負責人確認：按範圍報價，落單可豁免或扣減） */}
        <div className="mb-6 rounded-2xl bg-[#0f4c81] text-white p-6 md:p-7 flex flex-col md:flex-row md:items-center gap-5">
          <div className="flex-1">
            <p className="font-bold text-lg">範圍未定？可以先做需求診斷</p>
            <p className="text-sm text-white/80 leading-relaxed mt-1.5">
              按診斷範圍報價（業務流程、網站或 SEO／GEO）。交付需求清單、流程圖，以及基本、建議、完整三個方案的報價，
              方便你內部比較同審批。決定落單，診斷費可豁免或在項目費中扣減。
            </p>
          </div>
          <a href="#contact" className="inline-flex items-center justify-center gap-2 bg-[#f5a623] text-white font-bold px-6 py-3 rounded-xl hover:bg-[#e09210] transition-colors whitespace-nowrap">
            查詢需求診斷 <ArrowRight size={16} />
          </a>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {PROCUREMENT_ITEMS.map((it) => (
            <Link
              key={it.href}
              href={it.href}
              className="group rounded-2xl bg-white border border-gray-100 p-5 shadow-sm hover:border-[#0f4c81]/40 hover:shadow-md transition-all"
            >
              <p className="font-bold text-[#0f4c81] leading-snug flex items-start gap-2">
                <ShieldCheck size={18} className="text-[#f5a623] mt-0.5 flex-shrink-0" />
                {it.title}
              </p>
              <p className="text-sm text-gray-600 leading-relaxed mt-2">{it.desc}</p>
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#0f4c81] mt-3 group-hover:gap-2 transition-all">
                了解詳情 <ArrowRight size={13} />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── 11. 深入了解（深度內容 + 技術規格，摺疊）──────────────────────────

function DeepDive({ extra, extras }: { extra?: ReactNode; extras?: ServiceExtras }) {
  const deep = extras?.deep;
  const tech = extras?.tech;
  if (!deep && !tech && !extra) return null;
  return (
    <section className="py-16 md:py-24 bg-gray-50">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHead eyebrow="Go deeper" title={deep?.title ?? "深入了解"} intro={deep?.intro ?? "想了解更多細節，可以展開以下內容。"} />
        {extra}
        <div className="space-y-3">
          {deep?.sections.map((s) => (
            <details key={s.heading} className="group rounded-2xl bg-white border border-gray-100 open:shadow-md transition-shadow">
              <summary className="flex items-center justify-between gap-4 cursor-pointer list-none px-5 md:px-6 py-4 md:py-5 font-bold text-gray-900">
                <span>{s.heading}</span>
                <ChevronDown size={18} className="text-gray-400 group-open:rotate-180 transition-transform flex-shrink-0" />
              </summary>
              <div className="px-5 md:px-6 pb-6 text-gray-600 leading-relaxed [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:space-y-1 [&_ul]:mt-2 [&_a]:text-[#0f4c81] [&_a]:font-medium [&_p+p]:mt-2">
                <div dangerouslySetInnerHTML={{ __html: s.body }} />
                {s.link && (
                  <Link href={s.link.href} className="inline-flex items-center gap-1 text-[#0f4c81] text-sm font-semibold mt-3 hover:gap-2 transition-all">
                    延伸閱讀：{s.link.label} <ArrowRight size={14} />
                  </Link>
                )}
              </div>
            </details>
          ))}
          {tech && (
            <details className="group rounded-2xl bg-white border border-gray-100 open:shadow-md transition-shadow">
              <summary className="flex items-center justify-between gap-4 cursor-pointer list-none px-5 md:px-6 py-4 md:py-5 font-bold text-gray-900">
                <span>{tech.title}（供 IT 同事參考）</span>
                <ChevronDown size={18} className="text-gray-400 group-open:rotate-180 transition-transform flex-shrink-0" />
              </summary>
              <div className="px-5 md:px-6 pb-6">
                <p className="text-gray-600 leading-relaxed mb-4">{tech.intro}</p>
                <div className="flex flex-wrap gap-2 mb-5">
                  {tech.stack.map((t) => (
                    <span key={t} className="text-xs font-medium px-2.5 py-1 rounded-full bg-[#0f4c81]/5 text-[#0f4c81]">{t}</span>
                  ))}
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[560px] text-sm">
                    <thead>
                      <tr className="text-left text-gray-500 border-b border-gray-100">
                        <th className="py-2 pr-4 font-semibold">層級</th>
                        <th className="py-2 pr-4 font-semibold">使用技術</th>
                        <th className="py-2 pr-4 font-semibold">原因</th>
                        <th className="py-2 font-semibold">與現有系統</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-50">
                      {tech.rows.map((r) => (
                        <tr key={r.layer} className="align-top">
                          <td className="py-3 pr-4 font-semibold text-gray-900 whitespace-nowrap">{r.layer}</td>
                          <td className="py-3 pr-4 text-gray-700">{r.use}</td>
                          <td className="py-3 pr-4 text-gray-600">{r.why}</td>
                          <td className="py-3 text-gray-600">{r.integrate}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </details>
          )}
        </div>
      </div>
    </section>
  );
}

// ─── 12. FAQ ─────────────────────────────────────────────────────────

const FAQ_VISIBLE = 8;

function Faq({ d }: { d: ServicePageData }) {
  const [open, setOpen] = useState<number | null>(0);
  const [showAll, setShowAll] = useState(false);
  return (
    <section id="faq" className="scroll-mt-32 py-16 md:py-24 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHead eyebrow="FAQ" title="常見問題" intro="以下問題來自客人實際查詢，答案先講結論，再講限制。" />
        <div className="space-y-3">
          {d.faqs.map((f, i) => {
            const isOpen = open === i;
            // 全部 FAQ 都喺 DOM（同 FAQPage schema 一致），只係摺埋第 9 條之後嘅
            const hidden = !showAll && i >= FAQ_VISIBLE;
            return (
              <div key={f.question} className={`rounded-2xl border transition-colors ${isOpen ? "border-[#0f4c81]/20 bg-[#f4f8fc]" : "border-gray-100 bg-white"} ${hidden ? "hidden" : ""}`}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="w-full flex items-center justify-between gap-4 text-left px-5 md:px-6 py-4 md:py-5"
                >
                  <h3 className="font-bold text-gray-900 md:text-lg">{f.question}</h3>
                  <ChevronDown size={18} className={`text-gray-400 flex-shrink-0 transition-transform ${isOpen ? "rotate-180" : ""}`} />
                </button>
                <div className={`grid transition-all duration-300 ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                  <div className="overflow-hidden">
                    <p className="px-5 md:px-6 pb-5 text-gray-600 leading-relaxed">{f.answer}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        {d.faqs.length > FAQ_VISIBLE && !showAll && (
          <div className="text-center mt-6">
            <button
              type="button"
              onClick={() => setShowAll(true)}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-gray-200 text-sm font-semibold text-[#0f4c81] hover:bg-gray-50"
            >
              顯示全部 {d.faqs.length} 條問題 <ChevronDown size={16} />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

// ─── 13. 相關服務 + 最後 CTA ──────────────────────────────────────────

function Related({ d }: { d: ServicePageData }) {
  return (
    <section className="py-16 md:py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHead eyebrow="Related" title="相關服務及延伸閱讀" />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {d.related.map((r) => (
            <Link key={r.href} href={r.href} className="group rounded-2xl bg-white border border-gray-100 p-6 hover:border-[#0f4c81]/30 hover:shadow-lg transition-all">
              <h3 className="font-bold text-gray-900 mb-2 group-hover:text-[#0f4c81] transition-colors">{r.title}</h3>
              <p className="text-sm text-gray-600 leading-relaxed mb-3">{r.desc}</p>
              <span className="inline-flex items-center gap-1 text-sm font-semibold text-[#0f4c81] group-hover:gap-2 transition-all">
                了解更多 <ArrowRight size={14} />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

function FinalCta({ d }: { d: ServicePageData }) {
  return (
    <section className="py-16 md:py-24 bg-[#0f4c81] text-white relative overflow-hidden">
      <div aria-hidden="true" data-mobile-glow="true" className="absolute bottom-[-40%] right-[-10%] w-[600px] h-[600px] bg-[#f5a623]/15 rounded-full blur-[120px]" />
      <motion.div {...fadeUp} data-mobile-visible="true" className="max-w-3xl mx-auto px-4 text-center relative">
        <h2 className="text-2xl md:text-4xl font-bold mb-5 leading-tight">{d.finalCta.title}</h2>
        <p className="text-blue-100 md:text-lg leading-relaxed mb-8">{d.finalCta.desc}</p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <a
            href={getWhatsAppUrl(d.whatsappMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 bg-[#f5a623] text-[#0f4c81] px-8 py-4 rounded-full font-bold hover:bg-[#ffb940] transition-colors"
          >
            <MessageCircle size={18} /> WhatsApp 免費諮詢
          </a>
          <a href="#contact" className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full font-bold border border-white/30 hover:bg-white/10 transition-colors">
            填表提交需求 <ExternalLink size={16} />
          </a>
        </div>
      </motion.div>
    </section>
  );
}

// ─── 組合 ────────────────────────────────────────────────────────────

const DEFAULT_TRUST_ITEMS = [
  { title: "原始碼及帳戶 100% 歸客戶", desc: "網域、系統原始碼及廣告帳戶全權移交客戶公司，絕不鎖死" },
  { title: "分期驗收・報價透明", desc: "按階段交付驗收，分項報價無隱藏收費，支援公司採購比價" },
  { title: "不綁長約・最短 3 個月", desc: "SEO、廣告及社媒月費毋須綁死一年，按實質進展彈性續約" },
  { title: "香港本地團隊・初創至上市公司", desc: "本地開發結合多年營銷實戰，並支援跨服務彈性客製化組合套餐" },
];

function TrustBar({ d }: { d: ServicePageData }) {
  const items = d.guarantees && d.guarantees.length > 0 ? d.guarantees : DEFAULT_TRUST_ITEMS;
  return (
    <section aria-label="合作保障與賣點" className="bg-[#f4f8fc] border-b border-gray-100 py-8 md:py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {items.map((item) => (
            <div key={item.title} className="flex items-start gap-3 rounded-2xl bg-white border border-gray-100 p-4 shadow-sm">
              <ShieldCheck size={20} className="text-[#f5a623] mt-0.5 flex-shrink-0" />
              <div>
                <p className="font-bold text-[#0f4c81] text-sm leading-snug">{item.title}</p>
                <p className="text-xs text-gray-600 leading-relaxed mt-1">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function VisualSpotlight({ d }: { d: ServicePageData }) {
  if (!d.visualSection) return null;
  const v = d.visualSection;
  return (
    <section className="py-14 md:py-20 bg-white border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-[1.05fr_1fr] gap-8 lg:gap-12 items-center rounded-3xl bg-[#f4f8fc] border border-[#0f4c81]/10 p-6 md:p-10">
          <div>
            <p className="text-xs font-bold tracking-[0.18em] uppercase mb-2.5 text-[#f5a623]">{v.eyebrow}</p>
            <h2 className="text-2xl md:text-3xl font-bold text-[#0f4c81] leading-tight mb-3">{v.title}</h2>
            <p className="text-gray-600 leading-relaxed mb-5">{v.desc}</p>
            <ul className="space-y-2.5">
              {v.bullets.map((b) => (
                <li key={b} className="flex items-start gap-2.5 text-sm text-gray-700 leading-relaxed">
                  <CheckCircle2 size={16} className="text-[#f5a623] mt-0.5 flex-shrink-0" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl overflow-hidden border border-gray-200 shadow-md bg-white">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={v.src} alt={v.alt} loading="lazy" width={1200} height={675} className="w-full h-auto object-cover" />
          </div>
        </div>
      </div>
    </section>
  );
}

function CustomBundleSection({ d }: { d: ServicePageData }) {
  if (!d.customBundle) return null;
  const cb = d.customBundle;
  return (
    <section className="py-14 md:py-20 bg-[#f4f8fc] border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHead eyebrow="Flexible Packages" title={cb.title} intro={cb.intro} />
        <div className="grid md:grid-cols-3 gap-5">
          {cb.combos.map((c) => (
            <div key={c.name} className="rounded-3xl bg-white border border-gray-200 p-6 flex flex-col justify-between shadow-sm">
              <div>
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0f4c81] bg-blue-50 px-3 py-1 rounded-full mb-3">
                  <Layers size={13} /> 客製化組合
                </span>
                <h3 className="font-bold text-lg text-[#0f4c81] mb-2">{c.name}</h3>
                <p className="text-sm text-gray-700 leading-relaxed mb-3">{c.scope}</p>
                <p className="text-xs text-gray-500 leading-relaxed mb-5">好處：{c.benefit}</p>
              </div>
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  prefillAndJumpToContact(`我想了解客製化組合套餐「${c.name}」的彈性報價及安排會議：`);
                }}
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full text-sm font-bold border border-[#0f4c81]/30 text-[#0f4c81] hover:bg-blue-50 transition-colors"
              >
                <FileText size={14} /> 索取組合報價
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function LeadMagnetBanner({ d }: { d: ServicePageData }) {
  if (!d.leadMagnet) return null;
  const lm = d.leadMagnet;
  return (
    <section className="py-12 md:py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-gradient-to-r from-[#0f4c81] to-[#165e9c] text-white p-7 md:p-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 shadow-lg">
          <div className="max-w-2xl">
            <p className="text-xs font-bold tracking-[0.18em] uppercase text-[#f5a623] mb-2">{lm.eyebrow}</p>
            <h2 className="text-2xl md:text-3xl font-bold leading-tight mb-3">{lm.title}</h2>
            <p className="text-blue-100 leading-relaxed">{lm.desc}</p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 flex-shrink-0">
            {lm.primaryDownload ? (
              <a
                href={lm.primaryHref}
                download
                className="inline-flex items-center justify-center gap-2 bg-[#f5a623] text-[#0f4c81] px-6 py-3.5 rounded-full font-bold hover:bg-[#ffb940] transition-colors"
              >
                <Download size={17} /> {lm.primaryLabel}
              </a>
            ) : lm.primaryHref.startsWith("#") ? (
              <a
                href={lm.primaryHref}
                onClick={(e) => {
                  if (lm.primaryHref === "#contact") {
                    e.preventDefault();
                    prefillAndJumpToContact(`我想預約「${lm.title}」，請與我們安排會議：`);
                  }
                }}
                className="inline-flex items-center justify-center gap-2 bg-[#f5a623] text-[#0f4c81] px-6 py-3.5 rounded-full font-bold hover:bg-[#ffb940] transition-colors"
              >
                <FileText size={17} /> {lm.primaryLabel}
              </a>
            ) : (
              <Link
                href={lm.primaryHref}
                className="inline-flex items-center justify-center gap-2 bg-[#f5a623] text-[#0f4c81] px-6 py-3.5 rounded-full font-bold hover:bg-[#ffb940] transition-colors"
              >
                {lm.primaryLabel} <ArrowRight size={17} />
              </Link>
            )}
            {lm.secondaryHref && lm.secondaryLabel && (
              lm.secondaryHref.startsWith("#") ? (
                <a
                  href={lm.secondaryHref}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full font-bold border border-white/35 text-white hover:bg-white/10 transition-colors"
                >
                  {lm.secondaryLabel}
                </a>
              ) : (
                <Link
                  href={lm.secondaryHref}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full font-bold border border-white/35 text-white hover:bg-white/10 transition-colors"
                >
                  {lm.secondaryLabel}
                </Link>
              )
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export default function ServicePage({ data, afterProblems, afterHow, afterPricing, deepDiveExtra, extras }: {
  data: ServicePageData;
  /** 可選：常見問題之後的頁專屬區塊（例如 Threads「點解要做」） */
  afterProblems?: ReactNode;
  /** 可選：做法圖解之後的頁專屬區塊（例如 campaign 時間表） */
  afterHow?: ReactNode;
  afterPricing?: ReactNode;
  deepDiveExtra?: ReactNode;
  extras?: ServiceExtras;
}) {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <Hero d={data} heroSrcSet={extras?.heroSrcSet} />
      <TrustBar d={data} />
      <SubNav whatsapp={data.whatsappMessage} />
      <FitCheck d={data} extras={extras} />
      <Problems d={data} />
      {afterProblems}
      <HowItWorks d={data} />
      {afterHow}
      <VisualSpotlight d={data} />
      <Capabilities d={data} />
      <Deliverables d={data} />
      <Compare d={data} />
      <Pricing d={data} whatsapp={data.whatsappMessage} />
      <CustomBundleSection d={data} />
      <LeadMagnetBanner d={data} />
      {afterPricing}
      <Proof d={data} />
      <Process d={data} />
      <ProcurementBlock d={data} />
      <Faq d={data} />
      <DeepDive extra={deepDiveExtra} extras={extras} />
      <Related d={data} />
      <FinalCta d={data} />
      <ContactSection defaultService={data.contactService} />
      <Footer />
    </div>
  );
}
