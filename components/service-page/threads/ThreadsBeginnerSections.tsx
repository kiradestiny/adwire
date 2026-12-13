/**
 * Threads 服務頁「第一次做 Threads」專屬區塊（2026-12-13 新增）
 * 對象：從未做過 Threads 推廣的客人。只用已核實資料：
 * - OMG 調查（Marketing-Interactive 2025-07-03）：香港 Threads 使用率 10%→34%、認知度 36%→66%（2023 Q3→2025 Q1）
 * - Meta Transparency Center：Threads 排序會預測讚好、回覆等互動
 * - 過往成效數字：Willy 2026-12-13 提供（客戶名稱及報告不可公開）
 */
import Link from "next/link";
import { ArrowRight, Ban, CheckCircle2, FileBarChart, ShieldCheck } from "lucide-react";
import { PAST_RESULTS, PAST_RESULTS_NOTE } from "@/lib/threads-budget";

const NAVY = "#0f4c81";

function Head({ eyebrow, title, intro, light }: { eyebrow: string; title: string; intro?: string; light?: boolean }) {
  return (
    <div className="max-w-3xl mb-10">
      <p className="text-xs font-bold tracking-[0.18em] uppercase mb-3 text-[#f5a623]">{eyebrow}</p>
      <h2 className={`text-2xl md:text-4xl font-bold leading-tight mb-4 ${light ? "text-white" : "text-[#0f4c81]"}`}>{title}</h2>
      {intro && <p className={`leading-relaxed md:text-lg ${light ? "text-blue-100" : "text-gray-600"}`}>{intro}</p>}
    </div>
  );
}

/** 點解香港品牌要開始做 Threads（放喺「常見問題」之後） */
export function ThreadsWhySection() {
  const stats = [
    { from: "10%", to: "34%", label: "香港 Threads 使用率", sub: "2023 Q3 推出時 → 2025 Q1" },
    { from: "36%", to: "66%", label: "香港 Threads 認知度", sub: "同期" },
  ];
  return (
    <section className="py-16 md:py-24 bg-[#f4f8fc]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Head
          eyebrow="Why Threads"
          title="第一次做 Threads？先知道點解值得做"
          intro="Threads 喺香港用的人兩年內多咗幾倍，而且係一個靠對話推動的平台：多人回覆的帖，先會被推俾更多人睇。"
        />
        <div className="grid md:grid-cols-[1fr_1fr_1.2fr] gap-5">
          {stats.map((s) => (
            <div key={s.label} className="rounded-3xl bg-white border border-gray-200 p-6">
              <p className="text-sm font-bold text-gray-600">{s.label}</p>
              <p className="mt-3 flex items-baseline gap-2">
                <span className="text-2xl font-bold text-gray-400 tabular-nums">{s.from}</span>
                <ArrowRight size={18} className="text-[#f5a623]" />
                <span className="text-4xl font-extrabold tabular-nums" style={{ color: NAVY }}>{s.to}</span>
              </p>
              <p className="text-xs text-gray-500 mt-2">{s.sub}</p>
            </div>
          ))}
          <div className="rounded-3xl bg-white border border-gray-200 p-6">
            <p className="text-sm font-bold text-gray-600 mb-3">對品牌嘅意思</p>
            <ul className="space-y-2.5 text-sm text-gray-700 leading-relaxed">
              <li className="flex gap-2"><CheckCircle2 size={16} className="text-[#f5a623] mt-0.5 flex-shrink-0" />Threads 排序會預測一個帖會唔會有人讚好、回覆，冇人回應的帖好難擴散。</li>
              <li className="flex gap-2"><CheckCircle2 size={16} className="text-[#f5a623] mt-0.5 flex-shrink-0" />官方帳號自己講，主要得現有 followers 睇；用家之間的討論，先會去到未識你的人。</li>
              <li className="flex gap-2"><CheckCircle2 size={16} className="text-[#f5a623] mt-0.5 flex-shrink-0" />所以第一步唔係出幾多篇官方帖，而係令目標客群之間有人講起你。</li>
            </ul>
          </div>
        </div>
        <p className="text-xs text-gray-500 mt-5">
          來源：OMG 調查，見{" "}
          <a href="https://www.marketing-interactive.com/whats-fueling-threads-explosive-growth-in-hk" target="_blank" rel="noopener noreferrer" className="underline">Marketing-Interactive（2025 年 7 月）</a>；
          排序說明見{" "}
          <a href="https://transparency.meta.com/features/explaining-ranking/ig-threads-feed/" target="_blank" rel="noopener noreferrer" className="underline">Meta Transparency Center</a>。
        </p>
      </div>
    </section>
  );
}

/** 一個 campaign 實際點行（放喺「做法圖解」之後） */
export function ThreadsCampaignWaves() {
  const waves = [
    { tag: "準備", when: "開始前 3–7 日", title: "了解產品、定角度、揀人", desc: "我們先試用或試食產品，定 2–3 個討論角度，提供素人／KOC 資料俾你揀。" },
    { tag: "第一波", when: "第 1 星期", title: "開話題", desc: "少量較有影響力的真人帳號，以用家角度先出帖。" },
    { tag: "第二波", when: "第 2–3 星期", title: "多人跟進", desc: "唔同身份的素人分享自己經驗、留言、分享，令話題唔會得一篇帖。" },
    { tag: "第三波", when: "第 3–4 星期", title: "官方接話", desc: "官方帳號回應問題、補充資料，接住有興趣的人。" },
    { tag: "報告", when: "完結或每月", title: "對數同調整", desc: "觸及、留言、分享、讚好數字，附真人帳號記錄。" },
  ];
  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-6 items-center mb-8">
          <div>
            <Head
              eyebrow="Campaign Timeline"
              title="一個 1 個月 campaign 實際點行"
              intro="唔係一次過出晒，而係分波鋪排，似一個話題自然發酵。時間按你的開售或開幕日期倒數調整。"
            />
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/editorial/services/threads-seeding/campaign-planning.webp" width={960} height={540}
            alt="推廣團隊以產品相片同便條規劃 Threads 話題及發帖次序"
            loading="lazy" decoding="async" className="w-full h-auto rounded-3xl" />
        </div>
        <ol className="grid md:grid-cols-5 gap-4">
          {waves.map((w, i) => (
            <li key={w.tag} className="relative rounded-3xl bg-[#f4f8fc] border border-[#0f4c81]/10 p-5">
              <div className="flex items-center gap-2 mb-3">
                <span className="w-7 h-7 rounded-full bg-[#0f4c81] text-white text-sm font-bold flex items-center justify-center">{i + 1}</span>
                <span className="text-xs font-bold text-[#f5a623]">{w.tag}・{w.when}</span>
              </div>
              <p className="font-bold text-gray-900">{w.title}</p>
              <p className="text-sm text-gray-600 leading-relaxed mt-1.5">{w.desc}</p>
            </li>
          ))}
        </ol>
        <p className="mt-6 text-sm text-gray-600">
          想按自己的目標同時間睇建議規模？試吓{" "}
          <Link href="/threads-budget-calculator/" className="text-[#0f4c81] underline font-semibold">Threads 推廣預算計算器</Link>。
        </p>
      </div>
    </section>
  );
}

/** 過往成效、報告示意、我們做／唔做（放喺收費之後） */
export function ThreadsResultsAndSafety() {
  const reportCols = ["日期", "帳號", "帖文連結", "類型", "觸及", "留言", "分享", "讚好"];
  const doList = ["100% 真人帳號，有日常使用記錄", "每月或每個 campaign 列明帖數同留言數", "報告附真人帳號記錄，你可以逐條核對", "KOC／KOL 收費合作按平台規則用付費合作工具標示", "產品聲稱先核對根據先寫"];
  const dontList = ["唔用假帳號、機械人，唔買粉、唔刷讚", "唔攻擊對手、唔針對任何群體", "唔接講唔清楚公司同產品的單", "唔保證一定爆或者一定唔會被平台限制"];
  return (
    <>
      <section className="py-16 md:py-24 bg-[#0f4c81] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Head
            eyebrow="Past Results"
            title="過往 campaign 可以去到幾多？"
            intro="客人一般唔想公開做過 Seeding，所以我們唔列客戶名稱，亦唔公開真實報告。以下係單一 campaign 的例子："
            light
          />
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {PAST_RESULTS.map((r) => (
              <div key={r.label} className="rounded-3xl bg-white/10 border border-white/15 p-6 text-center">
                <p className="text-3xl md:text-4xl font-extrabold tabular-nums">{r.value}</p>
                <p className="text-sm text-blue-100 mt-2">{r.label}</p>
              </div>
            ))}
          </div>
          <p className="text-sm text-blue-100 mt-5">{PAST_RESULTS_NOTE}</p>

          <div className="mt-12 rounded-3xl bg-white text-gray-800 p-5 md:p-7">
            <div className="flex items-center gap-2 mb-1">
              <FileBarChart size={20} className="text-[#f5a623]" />
              <p className="font-bold text-[#0f4c81]">你會收到的報告格式（示意）</p>
            </div>
            <p className="text-sm text-gray-600 mb-4">真實報告因客戶保密唔會公開；每份報告逐條列出帖文同帳號，方便你核對。</p>
            <div className="overflow-x-auto">
              <table className="w-full text-sm min-w-[640px]">
                <thead>
                  <tr className="bg-[#0f4c81] text-white">
                    {reportCols.map((c) => <th key={c} className="px-3 py-2.5 text-left font-semibold">{c}</th>)}
                  </tr>
                </thead>
                <tbody>
                  {[0, 1, 2].map((r) => (
                    <tr key={r} className={r % 2 ? "bg-gray-50" : "bg-white"}>
                      {reportCols.map((c) => (
                        <td key={c} className="px-3 py-3">
                          <span className="block h-2.5 rounded-full bg-gray-200" style={{ width: `${40 + ((r * 7 + c.length * 13) % 50)}%` }} aria-hidden="true" />
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Head eyebrow="Our Rules" title="我們做乜、唔做乜" intro="第一次做最擔心被封或者出事。以下係我們每個 campaign 都守的底線：" />
          <div className="grid md:grid-cols-2 gap-6">
            <div className="rounded-3xl border border-emerald-200 bg-emerald-50/60 p-6">
              <p className="font-bold text-emerald-900 mb-4 flex items-center gap-2"><ShieldCheck size={20} /> 我們做</p>
              <ul className="space-y-2.5">
                {doList.map((t) => <li key={t} className="flex gap-2 text-sm text-gray-800"><CheckCircle2 size={16} className="text-emerald-600 mt-0.5 flex-shrink-0" />{t}</li>)}
              </ul>
            </div>
            <div className="rounded-3xl border border-red-200 bg-red-50/60 p-6">
              <p className="font-bold text-red-900 mb-4 flex items-center gap-2"><Ban size={20} /> 我們唔做</p>
              <ul className="space-y-2.5">
                {dontList.map((t) => <li key={t} className="flex gap-2 text-sm text-gray-800"><Ban size={16} className="text-red-500 mt-0.5 flex-shrink-0" />{t}</li>)}
              </ul>
            </div>
          </div>
          <p className="mt-6 text-sm text-gray-600">
            想知道平台規則同風險細節，可以睇{" "}
            <Link href="/blog/threads-dashou-account-ban-risk/" className="text-[#0f4c81] underline font-semibold">用 Threads 打手會唔會被封</Link>，或者先做{" "}
            <Link href="/threads-checklist/" className="text-[#0f4c81] underline font-semibold">開始前 20 項檢查</Link>。
          </p>
        </div>
      </section>
    </>
  );
}
