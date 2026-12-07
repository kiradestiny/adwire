"use client";

// 免費 AI 可見度檢查表格：Turnstile 做法跟 components/ContactSection.tsx 一致
import { useEffect, useRef, useState } from "react";
import { getWhatsAppUrl } from "@/lib/site-config";

const TURNSTILE_SITE_KEY = "0x4AAAAAAFFvSQ_aR523_Eeq";

type TurnstileApi = {
  render: (el: HTMLElement, opts: Record<string, unknown>) => string;
  reset: (id?: string) => void;
};
// ContactSection 已宣告 window.turnstile 型別；呢度用本地型別讀取，避免重複宣告衝突
const ts = (): TurnstileApi | undefined => (window as unknown as { turnstile?: TurnstileApi }).turnstile;

interface QuestionReport {
  question: string;
  mentioned: boolean;
  citedOwnSite: boolean;
  excerpt: string;
  otherSites: string[];
  error?: boolean;
}

interface Report {
  company: string;
  host: string;
  service: string;
  createdAt: string;
  score: number;
  mentionedCount: number;
  answeredCount: number;
  questions: QuestionReport[];
  topOtherSites: string[];
  tips: string[];
}

const input =
  "w-full rounded-xl border border-gray-300 px-4 py-3 text-slate-800 focus:border-[#0f4c81] focus:outline-none focus:ring-2 focus:ring-[#0f4c81]/20";

export default function AiVisibilityForm() {
  const [values, setValues] = useState({ company: "", site: "", service: "", contact: "", website2: "" });
  const [status, setStatus] = useState<"idle" | "loading" | "done" | "error">("idle");
  const [message, setMessage] = useState("");
  const [report, setReport] = useState<Report | null>(null);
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

  const set = (k: keyof typeof values) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setValues((v) => ({ ...v, [k]: e.target.value }));

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (status === "loading") return;
    if (!tokenRef.current) {
      setStatus("error");
      setMessage("請先完成下面嘅人機驗證。");
      return;
    }
    setStatus("loading");
    setMessage("");
    try {
      const res = await fetch("/api/ai-visibility", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, formStartedAt: startedAt.current, turnstileToken: tokenRef.current }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.success) {
        setStatus("error");
        setMessage(data.message || "檢查暫時未能完成，請稍後再試。");
      } else {
        setReport(data.report);
        setCached(Boolean(data.cached));
        setStatus("done");
      }
    } catch {
      setStatus("error");
      setMessage("網絡連線出錯，請稍後再試。");
    } finally {
      // Turnstile token 只可以用一次
      tokenRef.current = "";
      const api = ts();
      if (widgetId.current && api) api.reset(widgetId.current);
    }
  }

  return (
    <div className="mx-auto max-w-3xl">
      {status !== "done" && (
        <form onSubmit={onSubmit} className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8">
          <div className="grid gap-5 sm:grid-cols-2">
            <label className="block">
              <span className="mb-1 block text-sm font-semibold text-[#0f4c81]">公司或品牌名稱 *</span>
              <input className={input} required maxLength={60} value={values.company} onChange={set("company")} placeholder="例如：ADWire" />
            </label>
            <label className="block">
              <span className="mb-1 block text-sm font-semibold text-[#0f4c81]">網站網址 *</span>
              <input className={input} required maxLength={120} value={values.site} onChange={set("site")} placeholder="例如：example.com.hk" />
            </label>
            <label className="block">
              <span className="mb-1 block text-sm font-semibold text-[#0f4c81]">主要服務或產品 *</span>
              <input className={input} required maxLength={40} value={values.service} onChange={set("service")} placeholder="例如：會計服務、室內設計" />
            </label>
            <label className="block">
              <span className="mb-1 block text-sm font-semibold text-[#0f4c81]">電郵或 WhatsApp *</span>
              <input className={input} required maxLength={120} value={values.contact} onChange={set("contact")} placeholder="方便我們跟進報告" />
            </label>
            {/* honeypot：真人睇唔到 */}
            <input type="text" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" value={values.website2} onChange={set("website2")} />
          </div>
          <div ref={boxRef} className="mt-5" />
          <p className="mt-4 text-xs leading-relaxed text-slate-500">
            提交即表示你同意 ADWire 使用以上資料進行檢查及就結果聯絡你，詳情見<a href="/privacy/" className="underline">私隱政策</a>。
            每個網址 7 日內只會檢查一次，再次提交會顯示上次結果。
          </p>
          <button
            type="submit"
            disabled={status === "loading"}
            className="mt-5 w-full rounded-full bg-[#f5a623] px-6 py-3.5 text-lg font-bold text-[#0f4c81] transition hover:brightness-105 disabled:opacity-60"
          >
            {status === "loading" ? "AI 搜尋緊，大約需要 30 至 60 秒…" : "免費檢查"}
          </button>
          {status === "error" && <p className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-700" role="alert">{message}</p>}
        </form>
      )}

      {status === "done" && report && (
        <div className="space-y-6" aria-live="polite">
          <div className="rounded-2xl bg-[#0f4c81] p-6 text-white sm:p-8">
            <p className="text-sm text-blue-100">{report.company}（{report.host}）・{report.service}{cached ? "・上次檢查結果" : ""}</p>
            <p className="mt-2 text-4xl font-bold">
              {report.mentionedCount} / {report.answeredCount}
              <span className="ml-2 text-lg font-semibold text-[#f5a623]">條問題有提到你</span>
            </p>
            <p className="mt-2 text-sm text-blue-100">檢查時間：{new Date(report.createdAt).toLocaleString("zh-HK")}・AI 搜尋模擬結果，只供參考</p>
          </div>

          <div className="rounded-2xl border border-[#f5a623]/40 bg-amber-50 p-6">
            <h2 className="mb-3 text-xl font-bold text-[#0f4c81]">改善建議</h2>
            <ul className="list-disc space-y-2 pl-5 text-slate-700">
              {report.tips.map((t) => <li key={t}>{t}</li>)}
            </ul>
          </div>

          <div className="space-y-4">
            {report.questions.map((q) => (
              <div key={q.question} className="rounded-xl border border-gray-200 bg-white p-5">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <p className="font-semibold text-[#0f4c81]">{q.question}</p>
                  <span className={`rounded-full px-3 py-1 text-xs font-bold ${q.error ? "bg-gray-100 text-gray-500" : q.mentioned ? "bg-green-100 text-green-700" : "bg-red-50 text-red-600"}`}>
                    {q.error ? "未能取得答案" : q.mentioned ? "有提到你" : "冇提到你"}
                  </span>
                </div>
                {!q.error && <p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-slate-600">{q.excerpt}{q.excerpt.length >= 400 ? "…" : ""}</p>}
                {q.otherSites.length > 0 && (
                  <p className="mt-3 text-xs text-slate-500">引用來源：{q.otherSites.join("、")}{q.citedOwnSite ? "（另外有引用你嘅網站）" : ""}</p>
                )}
              </div>
            ))}
          </div>

          <div className="rounded-2xl border border-gray-200 bg-white p-6 text-center">
            <p className="text-lg font-bold text-[#0f4c81]">想 AI 更常推薦你？</p>
            <p className="mt-2 text-slate-600">WhatsApp 我們傾吓結果，我們會講清楚要改咩內容、邊啲網站值得爭取出現。</p>
            <a
              href={getWhatsAppUrl(`Hello ADWire，我啱啱做咗免費 AI 可見度檢查（${report.host}），想了解點樣改善。`)}
              className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#f5a623] px-6 py-3 font-bold text-[#0f4c81]"
            >
              WhatsApp 傾結果 →
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
