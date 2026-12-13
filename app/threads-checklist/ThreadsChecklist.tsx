"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Calculator, CheckSquare, MessageCircle, Printer, Sparkles, Square } from "lucide-react";
import { getWhatsAppUrl } from "@/lib/site-config";

/**
 * 第一次做 Threads 推廣：開始前 20 項檢查（2026-12-13）
 * 勾選狀態只存喺用戶瀏覽器 localStorage，唔會傳送。
 */
export const CHECKLIST_GROUPS: { title: string; items: { id: string; text: string; why: string }[] }[] = [
  {
    title: "目標同受眾",
    items: [
      { id: "g1", text: "一句講得出今次想人討論咩", why: "講唔出一句，素人亦唔知講咩，討論會好散。" },
      { id: "g2", text: "知道想邊類人講（身份、年齡、生活情境）", why: "決定揀咩人選同用咩語氣。" },
      { id: "g3", text: "有明確日期（開售、開幕、節日）", why: "Seeding 要按日期倒數排期。" },
      { id: "g4", text: "定好點樣算成功（觸及、留言、查詢）", why: "事前講清楚，報告先有得對數。" },
    ],
  },
  {
    title: "產品同賣點",
    items: [
      { id: "p1", text: "有一個人哋未聽過、但講得出的賣點", why: "「好食」「健康」人人都講，具體細節先有人回應。" },
      { id: "p2", text: "產品聲稱有根據（成分、測試、證書）", why: "功效或者「最」字冇根據，有法律同平台風險。" },
      { id: "p3", text: "可以安排試用或者試食", why: "用過先講得出真實細節，內容先唔會假。" },
      { id: "p4", text: "知道客人最常問的 3 條問題", why: "可以變成討論角度，亦方便官方帳號回覆。" },
    ],
  },
  {
    title: "帳號同內容",
    items: [
      { id: "a1", text: "官方帳號已開，簡介寫清楚做咩", why: "有興趣的人會撳入去睇。" },
      { id: "a2", text: "有人負責回覆官方帳號的留言", why: "回覆留言對 Threads 互動有幫助，冇人覆會浪費熱度。" },
      { id: "a3", text: "準備好 2–3 個討論角度，唔係淨係產品介紹", why: "唔同身份的人要有唔同講法。" },
      { id: "a4", text: "有真實相片，唔係淨係官方宣傳圖", why: "宣傳圖一睇就知係廣告。" },
    ],
  },
  {
    title: "合規同風險",
    items: [
      { id: "r1", text: "KOC／KOL 收費合作會用平台的付費合作標示", why: "平台規則要求，亦保障品牌。" },
      { id: "r2", text: "唔用假帳號、唔買粉、唔刷讚", why: "違反 Meta 政策，帳號同品牌都有風險。" },
      { id: "r3", text: "唔攻擊對手或者某一類人", why: "短期多留言，長期好易變負評甚至被罰。" },
      { id: "r4", text: "有負評應對方法（邊個覆、幾耐內覆）", why: "討論多，一定會有唔同意見。" },
    ],
  },
  {
    title: "量度同預算",
    items: [
      { id: "m1", text: "有追蹤方法（優惠碼、WhatsApp 查詢來源、UTM）", why: "先知道討論有冇帶來生意。" },
      { id: "m2", text: "預算夠做一個完整 campaign", why: "數量太少做唔起討論，試水都要有足夠帖數。" },
      { id: "m3", text: "知道會收到咩報告、幾時收", why: "觸及、留言、分享、讚好同帳號記錄。" },
      { id: "m4", text: "有人每星期睇數同調整", why: "邊個角度多人回應，就加多啲。" },
    ],
  },
];

const ALL = CHECKLIST_GROUPS.flatMap((g) => g.items);
const STORE_KEY = "adwire-threads-checklist-v1";

export default function ThreadsChecklist() {
  const [done, setDone] = useState<Record<string, boolean>>({});
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORE_KEY);
      // 靜態頁先用空白狀態 render，hydrate 後先讀返瀏覽器記錄，避免 hydration mismatch
      // eslint-disable-next-line react-hooks/set-state-in-effect
      if (raw) setDone(JSON.parse(raw) as Record<string, boolean>);
    } catch {
      // localStorage 唔可用就當未勾
    }
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (!loaded) return;
    try {
      localStorage.setItem(STORE_KEY, JSON.stringify(done));
    } catch {
      // ignore
    }
  }, [done, loaded]);

  const count = ALL.filter((i) => done[i.id]).length;
  const missing = useMemo(() => ALL.filter((i) => !done[i.id]), [done]);
  const level =
    count >= 16
      ? { title: "準備得好好", desc: "可以開始。下一步係定討論角度同排期。" }
      : count >= 10
        ? { title: "差少少", desc: "先補返未剔的項目，特別係產品聲稱同回覆安排。" }
        : { title: "先打好基礎", desc: "建議先搞清楚目標、賣點同負責回覆的人，再開始推廣。" };
  const waText = [
    `你好 ADWire，我做咗 Threads 開始前檢查，完成 ${count}/20。`,
    missing.length ? `未準備好：${missing.slice(0, 5).map((m) => m.text).join("；")}` : "全部準備好，想傾排期同報價。",
    "想了解你哋可以點幫手。",
  ].join("\n");

  return (
    <div className="space-y-8">
      <div className="rounded-3xl bg-white border border-gray-200 p-5 md:p-6 shadow-sm sticky top-24 z-10 print:static print:shadow-none">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-sm text-gray-600">完成度</p>
            <p className="text-2xl font-extrabold text-[#0f4c81] tabular-nums">{count} / 20・{level.title}</p>
          </div>
          <div className="flex gap-2 print:hidden">
            <button type="button" onClick={() => window.print()} className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-gray-300 text-sm font-semibold text-gray-700 hover:border-[#0f4c81]">
              <Printer size={16} /> 列印／存 PDF
            </button>
            <button type="button" onClick={() => setDone({})} className="px-4 py-2.5 rounded-full text-sm font-semibold text-gray-500 hover:text-[#0f4c81]">
              清除
            </button>
          </div>
        </div>
        <div className="h-2.5 rounded-full bg-gray-100 overflow-hidden mt-3">
          <div className="h-full rounded-full bg-[#f5a623] transition-all" style={{ width: `${(count / 20) * 100}%` }} />
        </div>
      </div>

      {CHECKLIST_GROUPS.map((g, gi) => (
        <section key={g.title} className="rounded-3xl bg-white border border-gray-200 p-6 md:p-7 print:break-inside-avoid">
          <h2 className="text-xl font-bold text-[#0f4c81] mb-4">{gi + 1}. {g.title}</h2>
          <ul className="space-y-2">
            {g.items.map((it) => {
              const on = Boolean(done[it.id]);
              return (
                <li key={it.id}>
                  <button
                    type="button"
                    onClick={() => setDone((d) => ({ ...d, [it.id]: !on }))}
                    aria-pressed={on}
                    className={`w-full text-left flex items-start gap-3 rounded-2xl p-3 transition-colors ${on ? "bg-emerald-50" : "hover:bg-gray-50"}`}
                  >
                    {on ? <CheckSquare size={22} className="text-emerald-600 flex-shrink-0" /> : <Square size={22} className="text-gray-400 flex-shrink-0" />}
                    <span>
                      <span className={`block font-semibold ${on ? "text-gray-500" : "text-gray-900"}`}>{it.text}</span>
                      <span className="block text-sm text-gray-600 mt-0.5">{it.why}</span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </section>
      ))}

      <section className="rounded-3xl bg-[#0f4c81] text-white p-6 md:p-8 print:hidden">
        <h2 className="text-2xl font-bold mb-2">{level.title}：{level.desc}</h2>
        <p className="text-blue-100 leading-relaxed">
          未剔的項目，我們做 Seeding 前都會同你逐項傾清楚。WhatsApp 會自動帶埋你的完成度同未準備好的項目。
        </p>
        <div className="flex flex-wrap gap-3 mt-5">
          <a href={getWhatsAppUrl(waText)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-[#f5a623] text-[#0f4c81] px-6 py-3 rounded-full font-bold hover:bg-[#ffb940] transition-colors">
            <MessageCircle size={18} /> WhatsApp 傾下一步
          </a>
          <Link href="/threads-budget-calculator/" className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-bold border border-white/40 hover:bg-white/10 transition-colors">
            <Calculator size={18} /> 計推廣預算
          </Link>
          <Link href="/threads-post-check/" className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-bold border border-white/40 hover:bg-white/10 transition-colors">
            <Sparkles size={18} /> 免費帖文健檢 <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </div>
  );
}
