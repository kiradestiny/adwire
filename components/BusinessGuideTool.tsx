"use client";

import { useState } from "react";
import { getWhatsAppUrl } from "@/lib/site-config";

const checks = [
  "可列出 AI 能讀取的資料來源和每個連接器的負責人",
  "已驗證員工調職後，舊文件和摘要均無法查閱",
  "匯出、寄送或退款前，系統會獨立核對權限及審批",
  "已指定可暫停 AI 操作的人員，並完成還原演練",
];
const money = (n: number) => "HK$" + n.toLocaleString("en-US", { maximumFractionDigits: 2 });
const button = "inline-block rounded-xl bg-[#0f4c81] px-5 py-3 font-bold text-white hover:bg-slate-900";
const area = "my-9 rounded-2xl border border-blue-200 bg-blue-50 p-5 sm:p-7 text-slate-800";
const input = "mt-2 block w-full min-w-0 rounded-lg border border-slate-300 bg-white px-3 py-3 text-base text-slate-900";

function SecurityChecklist() {
  const [done, setDone] = useState<boolean[]>(checks.map(() => false));
  const count = done.filter(Boolean).length;
  return <section className={area} aria-label="AI 保安自查">
    <p className="mb-2 font-bold text-xl text-[#0f4c81]">會議前，先確認四件事</p>
    <p className="mb-4 text-sm">只勾選已有紀錄佐證的項目。結果只供內部討論，並非保安評級。</p>
    {checks.map((label, i) => <label key={label} className="flex gap-3 py-2 cursor-pointer">
      <input className="shrink-0 mt-1 h-5 w-5 accent-[#0f4c81]" type="checkbox" checked={done[i]}
        onChange={() => setDone(prev => prev.map((value,j) => j === i ? !value : value))} />
      <span>{label}</span>
    </label>)}
    <p className="my-4 font-bold" aria-live="polite">已確認 {count} / 4 項。{count === 4 ? "可繼續核對下方六項驗收證據。" : "請將未確認的項目交由負責人跟進。"}</p>
    <a className={button} href={getWhatsAppUrl("你好，我想預約企業 AI 保安及系統整合諮詢。現有平台類型為＿＿，使用人數約＿＿，希望討論的流程是＿＿。")} target="_blank" rel="noopener noreferrer">預約企業 AI 保安諮詢</a>
    <p className="mt-3 text-sm">勾選結果不會加入訊息。請勿傳送密碼、密鑰或客戶資料。</p>
  </section>;
}

export default function BusinessGuideTool({kind}: {kind: "funding" | "security"}) {
  const [cost, setCost] = useState("60000");
  const [extra, setExtra] = useState("40000");
  if (kind === "security") return <SecurityChecklist />;
  const valid = [cost, extra].every(v => /^\d{1,9}$/.test(v));
  const grant = Math.min(25000, Number(cost) / 4);
  const net = Number(cost) + Number(extra) - grant;
  return <section className={area} aria-label="DTSPP 2.0 資助試算">
    <p className="text-xl font-bold text-[#0f4c81]">DTSPP 2.0 資助試算器</p>
    <p className="my-3 text-sm">已填入上文的批發商例子。請按報價更改金額，未確認合資格的費用可先列入自費部分。</p>
    <div className="grid gap-4 sm:grid-cols-2">
      <label className="min-w-0 font-medium">假設合資格開支（港元）<input inputMode="numeric" className={input} value={cost} onChange={e=>setCost(e.target.value.replace(/[, ]/g,""))} /></label>
      <label className="min-w-0 font-medium">另計自費項目（港元）<input inputMode="numeric" className={input} value={extra} onChange={e=>setExtra(e.target.value.replace(/[, ]/g,""))} /></label>
    </div>
    <div className="my-5 grid gap-3 sm:grid-cols-2" aria-live="polite">
      {valid ? <><div>預計資助<strong className="block text-xl text-[#0f4c81]">{money(grant)}</strong></div>
        <div>企業合共負擔<strong className="block text-xl text-[#0f4c81]">{money(net)}</strong></div></> :
        <p className="text-red-800 sm:col-span-2">兩欄請輸入 0 至 999,999,999 的整數金額。沒有額外開支請填 0。</p>}
    </div>
    <p className="mb-4 text-sm">按合資格開支的 25% 估算，上限 HK$25,000。實際以數碼港審批為準。ADWire 提供的自費服務另行報價。</p>
    <a className={button} href={getWhatsAppUrl("你好，我想預約 30 分鐘免費諮詢，了解數碼轉型及自費 AI 試點。行業為＿＿，每月約處理＿＿宗，最花時間的工序是＿＿。")} target="_blank" rel="noopener noreferrer">預約 30 分鐘免費工序諮詢</a>
  </section>;
}
