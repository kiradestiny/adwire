"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, CalendarClock, CheckCircle2, ClipboardList, Info, MessageCircle, Sparkles, Wallet } from "lucide-react";
import { getWhatsAppUrl } from "@/lib/site-config";
import {
  BUDGET_ACCOUNTS, BUDGET_DURATIONS, BUDGET_GOALS, BUDGET_INDUSTRIES, BUDGET_PLATFORMS, BUDGET_SCALES,
  PAST_RESULTS, PAST_RESULTS_NOTE, buildBudgetPlan,
  type BudgetAccounts, type BudgetDuration, type BudgetGoal, type BudgetPlatform, type BudgetScale,
} from "@/lib/threads-budget";

function Pills<T extends string>({ value, onChange, options }: { value: T; onChange: (v: T) => void; options: [T, string][] }) {
  return (
    <div className="flex flex-wrap gap-2">
      {options.map(([v, label]) => (
        <button
          key={v}
          type="button"
          onClick={() => onChange(v)}
          aria-pressed={value === v}
          className={`px-3.5 py-2 rounded-full text-sm font-semibold border transition-colors ${
            value === v ? "bg-[#0f4c81] text-white border-[#0f4c81]" : "bg-white text-gray-700 border-gray-300 hover:border-[#0f4c81]"
          }`}
        >
          {label}
        </button>
      ))}
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <p className="text-sm font-bold text-gray-700 mb-2">{label}</p>
      {children}
    </div>
  );
}

const range = (r: [number, number]) => (r[0] === r[1] ? `${r[0]}` : `${r[0]}–${r[1]}`);

export default function ThreadsBudgetCalculator() {
  const [goal, setGoal] = useState<BudgetGoal>("launch");
  const [industry, setIndustry] = useState("food");
  const [duration, setDuration] = useState<BudgetDuration>("1m");
  const [scale, setScale] = useState<BudgetScale>("trial");
  const [platforms, setPlatforms] = useState<BudgetPlatform[]>(["threads"]);
  const [accounts, setAccounts] = useState<BudgetAccounts>("ordinary");

  const plan = useMemo(
    () => buildBudgetPlan({ goal, industry, duration, scale, platforms, accounts }),
    [goal, industry, duration, scale, platforms, accounts]
  );

  const togglePlatform = (p: BudgetPlatform) => {
    if (p === "threads") return; // Threads 一定包
    setPlatforms((cur) => (cur.includes(p) ? cur.filter((x) => x !== p) : [...cur, p]));
  };

  return (
    <div className="grid lg:grid-cols-[1fr_1.15fr] gap-8 items-start">
      <div className="rounded-3xl bg-white border border-gray-200 p-6 md:p-8 shadow-sm space-y-6 lg:sticky lg:top-28">
        <Field label="1. 今次想做咩？"><Pills value={goal} onChange={setGoal} options={BUDGET_GOALS} /></Field>
        <Field label="2. 行業">
          <select
            value={industry}
            onChange={(e) => setIndustry(e.target.value)}
            className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-base text-gray-800 focus:border-[#0f4c81] focus:outline-none focus:ring-2 focus:ring-[#0f4c81]/15"
          >
            {BUDGET_INDUSTRIES.map(([id, label]) => <option key={id} value={id}>{label}</option>)}
          </select>
        </Field>
        <Field label="3. 平台（Threads 必選）">
          <div className="flex flex-wrap gap-2">
            {BUDGET_PLATFORMS.map(([p, label]) => {
              const on = platforms.includes(p);
              return (
                <button
                  key={p}
                  type="button"
                  onClick={() => togglePlatform(p)}
                  aria-pressed={on}
                  className={`px-3.5 py-2 rounded-full text-sm font-semibold border transition-colors ${
                    on ? "bg-[#0f4c81] text-white border-[#0f4c81]" : "bg-white text-gray-700 border-gray-300 hover:border-[#0f4c81]"
                  } ${p === "threads" ? "cursor-default" : ""}`}
                >
                  {on ? "✓ " : "+ "}{label}
                </button>
              );
            })}
          </div>
        </Field>
        <Field label="4. 推廣時間"><Pills value={duration} onChange={setDuration} options={BUDGET_DURATIONS} /></Field>
        <Field label="5. 規模"><Pills value={scale} onChange={setScale} options={BUDGET_SCALES} /></Field>
        <Field label="6. 用咩帳號"><Pills value={accounts} onChange={setAccounts} options={BUDGET_ACCOUNTS} /></Field>
      </div>

      <div className="space-y-6" aria-live="polite">
        <section className="rounded-3xl bg-[#0f4c81] text-white p-6 md:p-8 shadow-lg">
          <p className="text-xs font-bold tracking-[0.18em] uppercase text-[#f5a623] mb-2">建議方案</p>
          <h2 className="text-2xl md:text-3xl font-bold leading-tight mb-5">{plan.title}</h2>
          <div className="grid grid-cols-3 gap-3 mb-5">
            {[
              { v: range(plan.topics), l: `${plan.perLabel}開 topic` },
              { v: range(plan.totalComments), l: "留言總數" },
              { v: range(plan.accounts), l: "參與真人帳號" },
            ].map((s) => (
              <div key={s.l} className="rounded-2xl bg-white/10 border border-white/15 p-3 md:p-4 text-center">
                <p className="text-xl md:text-2xl font-extrabold tabular-nums">{s.v}</p>
                <p className="text-xs md:text-sm text-blue-100 mt-1">{s.l}</p>
              </div>
            ))}
          </div>
          <p className="text-sm text-blue-100">每個 topic 約 {range(plan.commentsPerTopic)} 個留言，另配分享及回覆。數量係一般建議範圍，實際按報價單逐項列明。</p>
          <div className="mt-5 rounded-2xl bg-white text-gray-800 p-4 flex items-start gap-3">
            <Wallet size={22} className="text-[#f5a623] flex-shrink-0 mt-0.5" />
            <div>
              <p className="font-bold text-[#0f4c81]">預算：{plan.priceLine}</p>
              <ul className="mt-2 space-y-1 text-sm text-gray-700">
                {plan.priceDrivers.map((d) => <li key={d}>・{d}</li>)}
              </ul>
            </div>
          </div>
          <div className="flex flex-wrap gap-3 mt-6">
            <a href={getWhatsAppUrl(plan.whatsappText)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-[#f5a623] text-[#0f4c81] px-6 py-3 rounded-full font-bold hover:bg-[#ffb940] transition-colors">
              <MessageCircle size={18} /> 用呢個方案 WhatsApp 攞報價
            </a>
          </div>
          <p className="text-xs text-blue-200 mt-3">撳掣會自動帶埋你揀的選項，唔使再講一次。</p>
        </section>

        <section className="rounded-3xl bg-white border border-gray-200 p-6">
          <h3 className="text-xl font-bold text-[#0f4c81] mb-4 flex items-center gap-2"><CalendarClock size={20} /> Campaign 時間表</h3>
          <ol className="relative border-l-2 border-[#0f4c81]/15 ml-2 space-y-5">
            {plan.waves.map((w) => (
              <li key={w.title} className="pl-5 relative">
                <span className="absolute -left-[9px] top-1 w-4 h-4 rounded-full bg-[#f5a623] border-2 border-white" />
                <p className="text-xs font-bold text-[#f5a623]">{w.when}</p>
                <p className="font-bold text-gray-900">{w.title}</p>
                <p className="text-sm text-gray-600 leading-relaxed">{w.desc}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="rounded-3xl bg-white border border-gray-200 p-6">
          <h3 className="text-xl font-bold text-[#0f4c81] mb-4 flex items-center gap-2"><ClipboardList size={20} /> 開始前你要準備</h3>
          <ul className="space-y-2">
            {plan.prepare.map((p) => (
              <li key={p} className="flex items-start gap-2.5 text-sm text-gray-700"><CheckCircle2 size={16} className="text-[#f5a623] mt-0.5 flex-shrink-0" />{p}</li>
            ))}
          </ul>
          {plan.notes.length > 0 && (
            <div className="mt-5 rounded-2xl bg-[#f4f8fc] p-4 space-y-2">
              {plan.notes.map((n) => (
                <p key={n} className="flex items-start gap-2 text-sm text-gray-700"><Info size={16} className="text-[#0f4c81] mt-0.5 flex-shrink-0" />{n}</p>
              ))}
            </div>
          )}
        </section>

        <section className="rounded-3xl bg-white border border-gray-200 p-6">
          <h3 className="text-xl font-bold text-[#0f4c81] mb-4">過往 campaign 可以去到幾多？</h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {PAST_RESULTS.map((r) => (
              <div key={r.label} className="rounded-2xl bg-[#f4f8fc] p-4 text-center">
                <p className="text-xl font-extrabold text-[#0f4c81] tabular-nums">{r.value}</p>
                <p className="text-xs text-gray-600 mt-1">{r.label}</p>
              </div>
            ))}
          </div>
          <p className="text-xs text-gray-500 mt-3 leading-relaxed">{PAST_RESULTS_NOTE}</p>
        </section>

        <section className="rounded-3xl border border-[#0f4c81]/15 bg-[#f4f8fc] p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="font-bold text-[#0f4c81] flex items-center gap-2"><Sparkles size={18} /> 已經有草稿？</p>
            <p className="text-sm text-gray-600 mt-1">先用免費帖文健檢睇吓第一句夠唔夠吸引。</p>
          </div>
          <Link href="/threads-post-check/" className="inline-flex items-center gap-2 bg-[#0f4c81] text-white px-5 py-3 rounded-full font-bold hover:bg-[#0b3a63] transition-colors whitespace-nowrap">
            免費帖文健檢 <ArrowRight size={16} />
          </Link>
        </section>
      </div>
    </div>
  );
}
