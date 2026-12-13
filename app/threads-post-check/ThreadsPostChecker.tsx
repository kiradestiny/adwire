"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  AlertTriangle, ArrowRight, Calculator, CheckCircle2, ClipboardList, Lightbulb, Loader2,
  MessageCircle, RotateCcw, Sparkles, Users, XCircle,
} from "lucide-react";
import { getWhatsAppUrl } from "@/lib/site-config";
import {
  AUTHOR_LABELS, GOAL_LABELS, INDUSTRIES, POST_CHECK_LIMITS, analysePost, countChars,
  type PostAiAdvice, type PostAuthor, type PostCheckReport, type PostFinding, type PostGoal,
} from "@/lib/threads-post-check";

const TURNSTILE_SITE_KEY = "0x4AAAAAAFFvSQ_aR523_Eeq";
type TurnstileApi = { render: (el: HTMLElement, opts: Record<string, unknown>) => string; reset: (id?: string) => void };
const ts = (): TurnstileApi | undefined => (window as unknown as { turnstile?: TurnstileApi }).turnstile;

// 示範草稿：一般品牌第一次出 Threads 最常見的寫法（虛構品牌）
const SAMPLE =
  "【全新上市】XX 蛋白茶限時 85 折！🔥🔥🔥\n高蛋白、零糖，係你健康生活的最佳之選。即刻去官網購買啦！\n留言 +1 抽 3 位送一箱 #蛋白茶 #健康 #新品";

const inputCls =
  "w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-base text-gray-800 focus:border-[#0f4c81] focus:outline-none focus:ring-2 focus:ring-[#0f4c81]/15";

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

function Template({ text }: { text: string }) {
  // 將 [ ] 位高亮，提示要自己填真實資料
  const parts = text.split(/(\[[^\]]+\])/g);
  return (
    <span>
      {parts.map((p, i) =>
        p.startsWith("[") ? (
          <span key={i} className="px-1 mx-0.5 rounded bg-[#f5a623]/20 text-[#8a5a00] font-semibold">{p}</span>
        ) : (
          <span key={i}>{p}</span>
        )
      )}
    </span>
  );
}

function FindingCard({ f }: { f: PostFinding }) {
  const Icon = f.level === "bad" ? XCircle : f.level === "warn" ? AlertTriangle : CheckCircle2;
  const tone =
    f.level === "bad" ? "border-red-200 bg-red-50/60" : f.level === "warn" ? "border-amber-200 bg-amber-50/60" : "border-emerald-200 bg-emerald-50/50";
  const iconCls = f.level === "bad" ? "text-red-600" : f.level === "warn" ? "text-amber-600" : "text-emerald-600";
  return (
    <div className={`rounded-2xl border p-4 md:p-5 ${tone}`}>
      <div className="flex items-start gap-3">
        <Icon size={20} className={`${iconCls} mt-0.5 flex-shrink-0`} />
        <div className="min-w-0">
          <p className="font-bold text-gray-900">{f.title}</p>
          <p className="text-sm text-gray-700 leading-relaxed mt-1">{f.detail}</p>
          {f.fix && (
            <p className="text-sm text-gray-800 leading-relaxed mt-2">
              <span className="font-bold text-[#0f4c81]">點改：</span>
              {f.fix}
            </p>
          )}
          {f.example && (
            <p className="text-sm text-gray-800 leading-relaxed mt-2 rounded-xl bg-white/80 border border-gray-200 px-3 py-2">
              <span className="font-bold text-[#0f4c81]">方向：</span>
              <Template text={f.example} />
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

function ScoreRing({ score, grade, verdict }: { score: number; grade: string; verdict: string }) {
  const r = 52;
  const circ = 2 * Math.PI * r;
  const offset = circ - (score / 100) * circ;
  const stroke = score >= 80 ? "#059669" : score >= 60 ? "#0f4c81" : score >= 40 ? "#f5a623" : "#dc2626";
  return (
    <div className="flex flex-col items-center text-center">
      <div className="relative w-36 h-36">
        <svg viewBox="0 0 132 132" className="w-full h-full -rotate-90" aria-hidden="true">
          <circle cx="66" cy="66" r={r} fill="none" stroke="#e2e8f0" strokeWidth="12" />
          <circle cx="66" cy="66" r={r} fill="none" stroke={stroke} strokeWidth="12" strokeLinecap="round" strokeDasharray={circ} strokeDashoffset={offset} />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-4xl font-extrabold text-[#0f4c81] tabular-nums">{score}</span>
          <span className="text-sm font-semibold text-gray-500">/ 100</span>
        </div>
      </div>
      <p className="mt-3 text-lg font-bold text-[#0f4c81]">等級 {grade}</p>
      <p className="text-sm text-gray-600 mt-1">{verdict}</p>
    </div>
  );
}

function AiAdviceView({ a }: { a: PostAiAdvice }) {
  return (
    <div className="space-y-6">
      {a.summary && <p className="text-gray-800 leading-relaxed text-base">{a.summary}</p>}
      {a.lineFixes.length > 0 && (
        <div>
          <h4 className="font-bold text-[#0f4c81] mb-3">逐句改法</h4>
          <div className="space-y-3">
            {a.lineFixes.map((f, i) => (
              <div key={i} className="rounded-2xl border border-gray-200 bg-white p-4">
                {f.original && <p className="text-sm text-gray-500 line-through decoration-red-300">{f.original}</p>}
                <p className="text-sm text-gray-800 mt-1"><span className="font-bold">問題：</span>{f.problem}</p>
                <p className="text-sm text-gray-800 mt-1"><span className="font-bold text-[#0f4c81]">改法：</span><Template text={f.direction} /></p>
              </div>
            ))}
          </div>
        </div>
      )}
      {a.hookDirections.length > 0 && (
        <div>
          <h4 className="font-bold text-[#0f4c81] mb-3">第一句可以試嘅方向</h4>
          <ul className="space-y-2">
            {a.hookDirections.map((h, i) => (
              <li key={i} className="rounded-xl bg-[#f4f8fc] border border-[#0f4c81]/10 px-4 py-2.5 text-sm text-gray-800"><Template text={h} /></li>
            ))}
          </ul>
        </div>
      )}
      {a.seedingAngles.length > 0 && (
        <div>
          <h4 className="font-bold text-[#0f4c81] mb-1">如果由唔同真人用家講，可以點切入</h4>
          <p className="text-sm text-gray-600 mb-3">以下係角度，唔係成品。要由真人用自己經驗寫，先會自然。</p>
          <div className="grid md:grid-cols-3 gap-3">
            {a.seedingAngles.map((s, i) => (
              <div key={i} className="rounded-2xl border border-gray-200 bg-white p-4">
                <p className="text-xs font-bold tracking-wide text-[#f5a623]">{s.persona}</p>
                <p className="text-sm text-gray-800 mt-1.5 leading-relaxed">{s.angle}</p>
                {s.opener && <p className="text-sm text-gray-600 mt-2 italic"><Template text={s.opener} /></p>}
              </div>
            ))}
          </div>
        </div>
      )}
      {a.commentForecast.length > 0 && (
        <div>
          <h4 className="font-bold text-[#0f4c81] mb-2">讀者可能會咁回應</h4>
          <ul className="list-disc pl-5 space-y-1 text-sm text-gray-700">{a.commentForecast.map((c, i) => <li key={i}>{c}</li>)}</ul>
        </div>
      )}
      {a.cautions.length > 0 && (
        <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4">
          <h4 className="font-bold text-amber-900 mb-2">要留意</h4>
          <ul className="list-disc pl-5 space-y-1 text-sm text-amber-900">{a.cautions.map((c, i) => <li key={i}>{c}</li>)}</ul>
        </div>
      )}
    </div>
  );
}

export default function ThreadsPostChecker() {
  const [text, setText] = useState("");
  const [industry, setIndustry] = useState<string>("fmcg");
  const [author, setAuthor] = useState<PostAuthor>("brand");
  const [goal, setGoal] = useState<PostGoal>("discussion");
  const [report, setReport] = useState<PostCheckReport | null>(null);
  const [checkedText, setCheckedText] = useState("");
  const [inputError, setInputError] = useState("");

  const [name, setName] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [email, setEmail] = useState("");
  const [website2, setWebsite2] = useState("");
  const [aiStatus, setAiStatus] = useState<"idle" | "loading" | "done" | "error">("idle");
  const [aiError, setAiError] = useState("");
  const [advice, setAdvice] = useState<PostAiAdvice | null>(null);

  const startedAt = useRef<number>(Date.now());
  const boxRef = useRef<HTMLDivElement | null>(null);
  const tokenRef = useRef("");
  const widgetId = useRef<string | null>(null);
  const resultRef = useRef<HTMLDivElement | null>(null);

  const chars = useMemo(() => countChars(text), [text]);

  // 有結果先載 Turnstile（AI 表格喺結果下面）
  useEffect(() => {
    if (!report) return;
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
  }, [report]);

  function runCheck(e?: React.FormEvent) {
    e?.preventDefault();
    if (chars < POST_CHECK_LIMITS.minChars) {
      setInputError("請貼上最少 10 個字的草稿，或者撳「用示範草稿試吓」。");
      return;
    }
    setInputError("");
    const r = analysePost(text, { industry, author, goal });
    setReport(r);
    setCheckedText(text);
    setAdvice(null);
    setAiStatus("idle");
    setTimeout(() => resultRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 50);
  }

  async function runAi(e: React.FormEvent) {
    e.preventDefault();
    if (aiStatus === "loading" || !report) return;
    if (!whatsapp.trim() && !email.trim()) {
      setAiStatus("error");
      setAiError("請填寫 WhatsApp 電話或電郵（最少一項）。");
      return;
    }
    setAiStatus("loading");
    setAiError("");
    try {
      const res = await fetch("/api/threads-post-check", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          text: checkedText, industry, author, goal,
          name: name.trim(), whatsapp: whatsapp.trim(), email: email.trim(),
          website2, formStartedAt: startedAt.current, turnstileToken: tokenRef.current,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.success) {
        setAiStatus("error");
        setAiError(data.message || "AI 建議暫時未能生成，請稍後再試，或者直接 WhatsApp 我們。");
      } else {
        setAdvice(data.advice as PostAiAdvice);
        setAiStatus("done");
      }
    } catch {
      setAiStatus("error");
      setAiError("網絡連線異常，請稍後再試。");
    } finally {
      tokenRef.current = "";
      const api = ts();
      if (widgetId.current && api) api.reset(widgetId.current);
    }
  }

  const problems = report?.findings.filter((f) => f.level !== "good") ?? [];
  const goods = report?.findings.filter((f) => f.level === "good") ?? [];
  const indLabel = INDUSTRIES.find((i) => i.id === industry)?.label ?? "其他";
  const waText = report
    ? `你好 ADWire，我用咗 Threads 帖文健檢（${report.total} 分，${indLabel}），想了解點樣安排真人用家一齊討論，同埋大概報價。`
    : "你好 ADWire，我想了解 Threads 推廣。";

  return (
    <div className="space-y-8">
      <form onSubmit={runCheck} className="rounded-3xl bg-white border border-gray-200 p-6 md:p-8 shadow-sm space-y-5">
        <div>
          <div className="flex items-end justify-between gap-3 mb-1.5">
            <label htmlFor="tpc-text" className="block text-base font-bold text-[#0f4c81]">貼上你的 Threads 草稿 *</label>
            <span className={`text-sm tabular-nums ${chars > POST_CHECK_LIMITS.threadsTextLimit ? "text-red-600 font-bold" : "text-gray-500"}`}>
              {chars} / {POST_CHECK_LIMITS.threadsTextLimit}
            </span>
          </div>
          <textarea
            id="tpc-text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            rows={7}
            maxLength={POST_CHECK_LIMITS.maxChars}
            placeholder="例如你準備喺 Threads 出的新品帖、IG caption，或者想叫人幫手講的內容…"
            className={`${inputCls} leading-relaxed`}
          />
          <button type="button" onClick={() => setText(SAMPLE)} className="mt-2 text-sm font-semibold text-[#0f4c81] underline underline-offset-2 hover:text-[#f5a623]">
            未有草稿？用示範草稿試吓
          </button>
        </div>

        <div className="grid md:grid-cols-3 gap-5">
          <div>
            <p className="text-sm font-bold text-gray-700 mb-2">行業</p>
            <select value={industry} onChange={(e) => setIndustry(e.target.value)} className={inputCls}>
              {INDUSTRIES.map((i) => <option key={i.id} value={i.id}>{i.label}</option>)}
            </select>
          </div>
          <div className="md:col-span-2">
            <p className="text-sm font-bold text-gray-700 mb-2">邊個帳號出呢篇帖？</p>
            <Pills value={author} onChange={setAuthor} options={Object.entries(AUTHOR_LABELS) as [PostAuthor, string][]} />
          </div>
          <div className="md:col-span-3">
            <p className="text-sm font-bold text-gray-700 mb-2">想達到咩效果？</p>
            <Pills value={goal} onChange={setGoal} options={Object.entries(GOAL_LABELS) as [PostGoal, string][]} />
          </div>
        </div>

        {inputError && <p className="text-sm font-semibold text-red-600">{inputError}</p>}

        <div className="flex flex-wrap items-center gap-3">
          <button type="submit" className="inline-flex items-center gap-2 bg-[#f5a623] text-[#0f4c81] px-7 py-3.5 rounded-full font-bold hover:bg-[#ffb940] transition-colors">
            <Sparkles size={18} /> 即時免費健檢
          </button>
          <span className="text-sm text-gray-500">唔使登記，結果即刻出；草稿只喺你部機計，唔會傳送。</span>
        </div>
      </form>

      {report && (
        <div ref={resultRef} className="scroll-mt-28 space-y-8">
          <section className="rounded-3xl bg-white border border-gray-200 p-6 md:p-8 shadow-sm">
            <div className="grid md:grid-cols-[220px_1fr] gap-8 items-center">
              <ScoreRing score={report.total} grade={report.grade} verdict={report.verdict} />
              <div className="space-y-4">
                {report.dims.map((d) => (
                  <div key={d.key}>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="font-bold text-gray-800">{d.label}</span>
                      <span className="tabular-nums text-gray-600">{d.score} / 25</span>
                    </div>
                    <div className="h-2.5 rounded-full bg-gray-100 overflow-hidden">
                      <div
                        className={`h-full rounded-full ${d.score >= 20 ? "bg-emerald-500" : d.score >= 13 ? "bg-[#0f4c81]" : "bg-[#f5a623]"}`}
                        style={{ width: `${(d.score / 25) * 100}%` }}
                      />
                    </div>
                    <p className="text-xs text-gray-500 mt-1">{d.note}</p>
                  </div>
                ))}
              </div>
            </div>
            <p className="text-xs text-gray-500 mt-6">
              分數按 ADWire 的「鉤・料・位・接」寫作框架同 Meta 公開的 Threads 規則計算，屬寫作參考，唔代表一定會有幾多觸及。
            </p>
          </section>

          {problems.length > 0 && (
            <section>
              <h2 className="text-2xl font-bold text-[#0f4c81] mb-4">要改的地方（{problems.length} 項）</h2>
              <div className="space-y-3">{problems.map((f) => <FindingCard key={f.id} f={f} />)}</div>
            </section>
          )}

          <section className="grid lg:grid-cols-2 gap-6">
            <div className="rounded-3xl bg-white border border-gray-200 p-6">
              <h3 className="text-xl font-bold text-[#0f4c81] mb-4 flex items-center gap-2"><ClipboardList size={20} /> 改稿 5 步</h3>
              <ol className="space-y-3">
                {report.rewriteSteps.map((s, i) => (
                  <li key={i} className="flex gap-3 text-sm text-gray-800 leading-relaxed">
                    <span className="flex-shrink-0 w-6 h-6 rounded-full bg-[#0f4c81] text-white text-xs font-bold flex items-center justify-center">{i + 1}</span>
                    <span>{s}</span>
                  </li>
                ))}
              </ol>
            </div>
            <div className="rounded-3xl bg-white border border-gray-200 p-6">
              <h3 className="text-xl font-bold text-[#0f4c81] mb-1 flex items-center gap-2"><Lightbulb size={20} /> 第一句可以試呢 4 種寫法</h3>
              <p className="text-sm text-gray-600 mb-4">黃色位填返你真實的資料，唔好照抄。</p>
              <ul className="space-y-3">
                {report.hookIdeas.map((h) => (
                  <li key={h.type} className="rounded-xl bg-[#f4f8fc] border border-[#0f4c81]/10 px-4 py-3 text-sm text-gray-800">
                    <span className="font-bold text-[#0f4c81] mr-2">{h.type}</span>
                    <Template text={h.template} />
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {goods.length > 0 && (
            <section>
              <h2 className="text-xl font-bold text-[#0f4c81] mb-3">做得好的地方</h2>
              <div className="grid md:grid-cols-2 gap-3">{goods.map((f) => <FindingCard key={f.id} f={f} />)}</div>
            </section>
          )}

          <section className="rounded-3xl bg-[#0f4c81] text-white p-6 md:p-8">
            <div className="flex items-start gap-3">
              <Users size={26} className="text-[#f5a623] flex-shrink-0 mt-1" />
              <div>
                <h2 className="text-xl md:text-2xl font-bold mb-2">一篇好帖，未必等於有討論</h2>
                <p className="text-blue-100 leading-relaxed">{report.seedingNote}</p>
                <div className="flex flex-wrap gap-3 mt-5">
                  <a href={getWhatsAppUrl(waText)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-[#f5a623] text-[#0f4c81] px-6 py-3 rounded-full font-bold hover:bg-[#ffb940] transition-colors">
                    <MessageCircle size={18} /> WhatsApp 問點安排同報價
                  </a>
                  <Link href="/threads-budget-calculator/" className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-bold border border-white/40 hover:bg-white/10 transition-colors">
                    <Calculator size={18} /> 先計推廣預算
                  </Link>
                  <Link href="/services/threads-seeding/" className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-bold border border-white/40 hover:bg-white/10 transition-colors">
                    了解真人 Seeding <ArrowRight size={18} />
                  </Link>
                </div>
              </div>
            </div>
          </section>

          <section className="rounded-3xl bg-white border-2 border-[#f5a623]/60 p-6 md:p-8 shadow-sm">
            <p className="text-xs font-bold tracking-[0.18em] uppercase text-[#f5a623] mb-2">AI 深入建議（免費）</p>
            <h2 className="text-2xl font-bold text-[#0f4c81] mb-2">想 AI 逐句睇、再俾你 3 個真人用家角度？</h2>
            <p className="text-gray-600 leading-relaxed mb-5">
              留低 WhatsApp 或電郵，AI 會逐句指出問題、俾第一句方向，同埋 3 個唔同身份用家可以點講。我們會收到你的草稿同結果，有需要時跟進。
            </p>
            {aiStatus !== "done" && (
              <form onSubmit={runAi} className="space-y-4">
                <div className="grid sm:grid-cols-3 gap-4">
                  <label className="block">
                    <span className="block text-sm font-bold text-gray-700 mb-1.5">稱呼</span>
                    <input value={name} onChange={(e) => setName(e.target.value)} maxLength={60} placeholder="例如：陳生" className={inputCls} />
                  </label>
                  <label className="block">
                    <span className="block text-sm font-bold text-gray-700 mb-1.5">WhatsApp 電話</span>
                    <input type="tel" value={whatsapp} onChange={(e) => setWhatsapp(e.target.value)} maxLength={40} placeholder="例如：9123 4567" className={inputCls} />
                  </label>
                  <label className="block">
                    <span className="block text-sm font-bold text-gray-700 mb-1.5">電郵</span>
                    <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} maxLength={120} placeholder="name@company.com.hk" className={inputCls} />
                  </label>
                </div>
                <input type="text" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" value={website2} onChange={(e) => setWebsite2(e.target.value)} />
                <div className="flex flex-wrap items-center gap-4">
                  <div ref={boxRef} />
                  <button type="submit" disabled={aiStatus === "loading"} className="inline-flex items-center gap-2 bg-[#0f4c81] text-white px-7 py-3.5 rounded-full font-bold hover:bg-[#0b3a63] disabled:opacity-60 transition-colors">
                    {aiStatus === "loading" ? <Loader2 size={18} className="animate-spin" /> : <Sparkles size={18} />}
                    {aiStatus === "loading" ? "AI 分析緊，大約 15 秒…" : "攞 AI 深入建議"}
                  </button>
                </div>
                {aiStatus === "error" && <p className="text-sm font-semibold text-red-600">{aiError}</p>}
                <p className="text-xs text-gray-500 leading-relaxed">
                  WhatsApp 或電郵最少填一項。草稿會交由 AI 服務分析，並傳送俾 ADWire 團隊跟進；請唔好貼上其他人的個人資料。詳見<Link href="/privacy/" className="underline">私隱政策</Link>。
                </p>
              </form>
            )}
            {aiStatus === "done" && advice && <AiAdviceView a={advice} />}
          </section>

          <div className="text-center">
            <button type="button" onClick={() => { setReport(null); window.scrollTo({ top: 0, behavior: "smooth" }); }} className="inline-flex items-center gap-2 text-sm font-semibold text-[#0f4c81] hover:text-[#f5a623]">
              <RotateCcw size={16} /> 改完再檢查多次
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
