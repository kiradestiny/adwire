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

function AdComparison() {
  return <section className={area} aria-label="廣告到店成本試算器">
    <p className="text-xl font-bold text-[#0f4c81]">比較兩則廣告的每組到店成本</p>
    <p className="my-3 text-sm">已填入餐廳例子。請用同一批查詢的最終到店組數，每宗查詢最多計一次。試算數字不會加入 WhatsApp 訊息。</p>
    <div className="grid gap-4 sm:grid-cols-2">
      <CampaignCosts name="廣告 A" initial={["3000","60","6"]} />
      <CampaignCosts name="廣告 B" initial={["3000","30","12"]} />
    </div>
    <p className="my-4 text-sm">每組到店成本等於廣告開支除以實際到店組數。比較盈利時，還要考慮每組客人的消費額和毛利。</p>
    <a className={button} href={getWhatsAppUrl("你好，我看過 Meta Muse 廣告分析指南，想了解如何追蹤由廣告查詢至成交的成效。行業為＿＿，目前透過＿＿接收查詢。")} target="_blank" rel="noopener noreferrer">向 ADWire 查詢廣告成效追蹤</a>
  </section>;
}

function CampaignCosts({name, initial}: {name: string; initial: string[]}) {
  const [values, setValues] = useState(initial);
  const [spend, leads, visits] = values.map(Number);
  const valid = /^\d{1,9}(?:\.\d{1,2})?$/.test(values[0]) &&
    values.slice(1).every(v => /^\d{1,8}$/.test(v));
  return <div className="min-w-0 rounded-xl bg-white p-4" role="group" aria-label={name}>
    <p className="font-bold text-[#0f4c81]">{name}</p>
    {["廣告開支（港元）","不重複查詢（宗）","實際到店（組）"].map((label,i) => (
      <label className="mt-3 block text-sm" key={label}>{label}
        <input className={input} aria-label={name + " " + label} inputMode={i === 0 ? "decimal" : "numeric"} value={values[i]}
          onChange={e => {
            const value = e.target.value.trim().replace(/,/g, "");
            setValues(prev => prev.map((v,j) => i === j ? value : v));
          }} />
      </label>
    ))}
    <div className="mt-4 border-t border-slate-200 pt-3 text-sm leading-7" aria-live="polite">
      {!valid ? <p className="text-red-800">請輸入非負金額及整數宗數。金額最多兩位小數。</p> :
        visits > leads ? <p className="text-red-800">到店組數不可多於查詢宗數。</p> :
        <>
          <p>每宗查詢成本　{leads ? money(spend/leads) : "未能計算"}</p>
          <p>查詢到店率　{leads ? Number((visits/leads*100).toFixed(1)) + "%" : "未能計算"}</p>
          <p className="font-bold text-[#0f4c81]">每組到店成本<br/><span className="text-xl">{visits ? money(spend/visits) : "尚未有客人到店"}</span></p>
        </>}
    </div>
  </div>;
}

const clinicChecks = [
  ["分店及服務", "逐間核實營辦者、執業資格、牌照或豁免書進度。", "請營運主管先核對實際服務地點、提供者及申請文件。"],
  ["產品及紀錄", "核對藥物、器械型號、採購文件及跨期預約。", "請負責醫生與採購同事先核實產品分類及適用要求。"],
  ["宣傳內容", "已由合適人員審核中英文文案、聲稱及專業資料。", "先暫停未經確認的宣傳，找出需要專業覆核的頁面。"],
  ["廣告去向", "查過實際到達網頁、自動擴展、預約及 WhatsApp 連結。", "用手機逐一測試廣告素材的連結，再對照到達網頁報告。"],
  ["受眾及追蹤", "已查清名單同步、再營銷、增強型轉換及追蹤標籤。", "暫停用途未明的資料同步，用測試資料檢查實際傳送內容。"],
  ["查詢及成效", "已分開預約和推廣同意，並按渠道匯總查詢及到店數。", "先核對收集聲明和拒收安排，再由前台統一記錄有效查詢。"],
] as const;

function ClinicChecklist() {
  const [done, setDone] = useState<boolean[]>(() => clinicChecks.map(() => false));
  const first = done.indexOf(false);
  return <section id="clinic-review" className={area + " scroll-mt-28"} aria-label="香港醫美推廣自查">
    <p className="text-xl font-bold text-[#0f4c81]">醫美推廣六項自查</p>
    {clinicChecks.map(([name, task], i) => <label key={name} className="flex items-start gap-3 py-2 cursor-pointer">
      <input type="checkbox" className="mt-1 h-5 w-5 shrink-0 accent-[#0f4c81]" checked={done[i]}
        onChange={() => setDone(prev => prev.map((v,j) => i === j ? !v : v))} />
      <span><strong>{name}</strong>　{task}</span>
    </label>)}
    <div aria-live="polite" className="my-4 rounded-xl bg-white p-4">
      <strong>已核對 {done.filter(Boolean).length} / {clinicChecks.length} 項</strong>
      <p>{first < 0 ? "已完成自查。請記錄覆核日期，政策或服務有變時再檢查。自查結果不代表已獲批准。" : clinicChecks[first][2]}</p>
    </div>
    <button type="button" className="underline text-[#0f4c81] font-semibold" onClick={() => setDone(clinicChecks.map(() => false))}>重新檢查</button>
  </section>;
}

export default function BusinessGuideTool({kind}: {kind: "funding" | "security" | "muse" | "clinic"}) {
  const [cost, setCost] = useState("60000");
  const [extra, setExtra] = useState("40000");
  if (kind === "clinic") return <ClinicChecklist />;
  if (kind === "muse") return <AdComparison />;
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
