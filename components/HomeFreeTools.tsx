import Link from "next/link";
import { ArrowRight, Calculator, ClipboardCheck, Gauge, Stethoscope } from "lucide-react";

/**
 * 首頁「免費工具」區（2026-12-13 新增）
 * 為何：Willy 想未準備好傾的客人都有一步可以行。工具全部免費、唔使先俾錢；
 * 只列已公開（index）的工具 — /ai-visibility-check/ 仍是 noindex，Willy 未定設計，暫不放首頁。
 */
const TOOLS = [
  {
    icon: Gauge,
    title: "SEO／GEO 網站檢測",
    desc: "輸入網址同 WhatsApp／電郵，即時睇速度、追蹤碼、Schema 同 AI 爬蟲權限，附改善建議。",
    time: "約 30 秒",
    href: "/seo-geo-check/",
    cta: "檢測我個網站",
    badge: "免費",
  },
  {
    icon: Stethoscope,
    title: "Threads 帖文健檢",
    desc: "貼上草稿，即時評分第一句、內容、立場同結尾，逐項教你點改。",
    time: "約 1 分鐘・唔使登記",
    href: "/threads-post-check/",
    cta: "檢查我份草稿",
    badge: "NEW",
  },
  {
    icon: Calculator,
    title: "Threads 推廣預算計算器",
    desc: "揀目標、平台同時間，睇要開幾多 topic、幾多個真人帳號同點排期。",
    time: "約 1 分鐘・唔使登記",
    href: "/threads-budget-calculator/",
    cta: "計推廣預算",
    badge: "NEW",
  },
  {
    icon: ClipboardCheck,
    title: "Threads 開始前 20 項檢查",
    desc: "目標、賣點、帳號、合規同量度，逐項剔，知道你準備好未。可列印。",
    time: "約 2 分鐘",
    href: "/threads-checklist/",
    cta: "開始檢查",
    badge: "NEW",
  },
];

export default function HomeFreeTools() {
  return (
    <section id="free-tools" className="py-20 md:py-24 bg-[#f6f9fc] border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4 mb-10">
          <div className="max-w-2xl">
            <p className="text-[#f5a623] font-bold tracking-wider uppercase text-sm mb-2">Free Tools</p>
            <h2 className="text-3xl md:text-4xl font-bold text-[#0f4c81] mb-3">未準備好傾？先用免費工具睇清楚</h2>
            <p className="text-gray-500 text-lg">全部免費，1 至 2 分鐘就知道網站同 Threads 內容卡喺邊，再決定下一步。</p>
          </div>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {TOOLS.map((t) => (
            <Link
              key={t.href}
              href={t.href}
              className="group flex flex-col rounded-3xl bg-white border border-gray-200 p-6 hover:border-[#0f4c81] hover:shadow-lg hover:-translate-y-1 transition-all"
            >
              <div className="flex items-start justify-between mb-5">
                <div className="w-12 h-12 rounded-2xl bg-[#0f4c81] text-white flex items-center justify-center">
                  <t.icon size={24} />
                </div>
                <span className={`text-[11px] font-bold rounded-full px-2.5 py-1 ${t.badge === "NEW" ? "bg-[#f5a623] text-white" : "bg-[#0f4c81]/10 text-[#0f4c81]"}`}>
                  {t.badge}
                </span>
              </div>
              <h3 className="text-lg font-bold text-gray-900 group-hover:text-[#0f4c81] transition-colors">{t.title}</h3>
              <p className="text-sm text-gray-600 leading-relaxed mt-2 flex-grow">{t.desc}</p>
              <div className="flex items-center justify-between mt-5 pt-4 border-t border-gray-100">
                <span className="text-xs text-gray-500">{t.time}</span>
                <span className="inline-flex items-center gap-1 text-sm font-bold text-[#0f4c81] group-hover:text-[#f5a623] transition-colors">
                  {t.cta} <ArrowRight size={16} />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
