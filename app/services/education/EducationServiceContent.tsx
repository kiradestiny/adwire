"use client";

/**
 * 學校系統開發及資助申請支援（2026-12-08 由舊手寫頁轉為統一模板）
 * 文案見 lib/service-pages/education.ts。
 * 本頁獨有、必須保留的部分經模板插槽加入：
 *   afterPricing：優質教育基金資助卡（改為淺色以配合模板）＋「學校項目報價清單」下載表單
 *   deepDiveExtra：資助資料來源及查核日期
 */
import Link from "next/link";
import { useState } from "react";
import {
  Brain, ClipboardList, Landmark, Wallet, FileText, CheckCircle2, ArrowRight,
  CalendarCheck, MessageCircle, type LucideIcon,
} from "lucide-react";
import ServicePage from "@/components/service-page/ServicePage";
import type { ServiceExtras } from "@/lib/service-extras";
import { EDUCATION_PAGE } from "@/lib/service-pages/education";
import { getWhatsAppUrl } from "@/lib/site-config";

/* 下載表單送出端點：沿用全站既有設定（與 ContactSection 相同）。 */
const FORM_ENDPOINT =
  process.env.NEXT_PUBLIC_FORM_ENDPOINT || "/send-mail.php";

export default function EducationServiceContent({ extras }: { extras?: ServiceExtras }) {
  return (
    <ServicePage extras={extras}
      data={EDUCATION_PAGE}
      afterPricing={
        <>
          <FundingSection />
          <ChecklistSection />
        </>
      }
      deepDiveExtra={
        <div className="mt-6 text-sm text-gray-500 leading-relaxed">
          <p className="text-sm text-gray-500 leading-relaxed">
            資料來源：教育局通函第 96/2026 號及優質教育基金網頁（
            <a
              href="https://www.qef.org.hk/tc/application_guide/dfp_program.html"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#0f4c81] underline"
            >
              www.qef.org.hk
            </a>
            ）；政府新聞公報「教育局推出『智』啟學教撥款計劃」（2025 年 12 月 16 日）及教育局通函第 221/2025 號；教育局通告第 4/2013 號《資助學校採購程序》及《資助學校採購程序指引》（更新於 2025 年 10 月）。查核日期：2026 年 10 月 9 日。資助計劃的申請期及上限或不時更新，請以教育局及優質教育基金的最新公告為準。
          </p>
        </div>
      }
    />
  );
}

function FundingSection() {
  return (
    <section id="funding" className="py-20 bg-[#f4f8fc] scroll-mt-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#f5a623]/40 bg-[#f5a623]/10 text-[#b06f00] text-sm font-semibold mb-4">
            <Wallet size={14} />
            <span>資助計劃支援</span>
          </div>
          <h2 className="text-3xl font-bold text-[#0f4c81] mb-4">為學校的資助申請提供技術支援</h2>
          <p className="text-gray-600 max-w-3xl mx-auto leading-relaxed">
            不少供應商只做其中一半：要麼只做系統開發，要麼只做計劃書。ADWire
            同時兼顧資助申請的技術部分與系統開發，學校無須分別對接不同承辦商。
            以下為截至查核日期的公開資訊，最新安排請以教育局及優質教育基金的公告為準。
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
            <FundingCard
              icon={Landmark}
              badge="優質教育基金"
              title="公帑資助學校專項撥款計劃"
              amount="累計上限 300 萬元"
              rows={[
                "新階段涵蓋 2026/27 至 2028/29 學年。",
                "每所公帑資助學校的累計申請額上限，由 200 萬元提高至 300 萬元。",
                "每學年分兩期接受申請：第十七期為 2026 年 10 月至 2027 年 1 月；第十八期為 2027 年 4 月至 7 月。",
              ]}
            />
            <FundingCard
              icon={Brain}
              badge="優質教育基金"
              title="「智」啟學教撥款計劃"
              amount="一筆過 50 萬元"
              rows={[
                "教育局於優質教育基金預留 20 億元，撥出約 5 億元推行三年計劃。",
                "每所成功申請的公帑資助學校獲一筆過 50 萬元，用於推動人工智能輔助教學。",
                "款項一般於 2026 年 6 月 30 日或以前發放，可於 2025/26 至 2027/28 學年使用，至 2028 年 8 月 31 日為止。",
                "申請已於 2026 年 2 月 28 日截止。",
              ]}
            />
            <FundingCard
              icon={ClipboardList}
              badge="優質教育基金"
              title="「我的行動承諾」加強版撥款計劃（第二階段）"
              amount="上限 30 萬元"
              rows={[
                "每所公帑資助學校可提交一個不超過 30 萬元的撥款申請。",
                "全年接受申請，直至 2027/28 學年（截止申請日期：2028 年 8 月 31 日）。",
              ]}
            />
            {/* 2026-12-14 新增：CITG 屬每年經常性撥款，學校日常 IT 支援及軟件訂閱多數由此支付 */}
            <FundingCard
              icon={Wallet}
              badge="教育局"
              title="綜合資訊科技津貼（CITG）"
              amount="每年撥款，按學校類別及班數計"
              rows={[
                "屬學校每年的經常性撥款，2026/27 學年繼續發放。",
                "可用於技術支援服務、軟件及授權訂閱、網域、網絡保安，以及資訊科技設施保養及更新。",
                "適合支付學校網站保養、系統訂閱及技術支援合約等持續開支。",
              ]}
            />
        </div>

        <p className="text-sm text-gray-600 leading-relaxed mb-8 max-w-4xl mx-auto text-center">
          採購方面，按教育局《資助學校採購程序指引》（2024），5,000 元以上至 5 萬元須取得最少 2 個口頭報價，
          5 萬元以上至 20 萬元須最少 5 個書面報價，20 萬元以上須最少 5 份標書。我們的報價單按這類程序準備，
          並可按學校要求簽署廉潔條款。
        </p>

        <div className="bg-white border border-gray-100 rounded-2xl p-7 shadow-sm">
          <h3 className="text-lg font-bold text-[#0f4c81] mb-4 flex items-center gap-2">
            <FileText size={20} className="text-[#f5a623]" />
            我們在資助申請中負責什麼
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 text-sm">
            {[
              { t: "計劃書的技術部分", d: "整理系統功能、技術方案及推行時間表，配合學校提供的教學方向撰寫。" },
              { t: "預算及報價文件", d: "按計劃的資助範圍編製預算，並提供符合學校採購程序的報價單及所需文件。" },
              { t: "推行及結案支援", d: "按計劃要求記錄推行過程所需的技術文件，並協助整理結案報告的技術內容。" },
            ].map((x) => (
              <div key={x.t} className="rounded-xl p-5 bg-[#f4f8fc] border border-[#e3edf6]">
                <p className="font-semibold text-gray-900 mb-2">{x.t}</p>
                <p className="text-gray-600 leading-relaxed">{x.d}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function FundingCard({
  icon: Icon,
  badge,
  title,
  amount,
  rows,
}: {
  icon: LucideIcon;
  badge: string;
  title: string;
  amount: string;
  rows: string[];
}) {
  return (
    <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm">
      <div className="flex items-center gap-3 mb-4">
        <div className="w-11 h-11 rounded-xl bg-[#0f4c81] flex items-center justify-center text-white">
          <Icon size={22} />
        </div>
        <span className="text-xs font-bold tracking-wider text-[#0f4c81]/70">{badge}</span>
      </div>
      <h3 className="text-base font-bold text-gray-900 mb-1">{title}</h3>
      <div className="text-2xl font-extrabold text-[#f5a623] mb-4">{amount}</div>
      <ul className="space-y-2">
        {rows.map((row) => (
          <li key={row} className="flex items-start gap-2 text-sm text-gray-600 leading-relaxed">
            <span className="w-1.5 h-1.5 bg-[#f5a623] rounded-full mt-2 flex-shrink-0" />
            <span>{row}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function ChecklistSection() {
  return (
    <section id="checklist" className="py-20 bg-[#0f4c81] text-white scroll-mt-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/30 bg-white/10 text-white text-sm mb-5">
              <FileText size={14} />
              <span>免費下載</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-5 leading-tight">
              學校項目報價清單
              <br />
              <span className="text-[#f5a623]">索取報價前先準備好</span>
            </h2>
            <p className="text-blue-100 text-lg mb-6 leading-relaxed">
              這份清單整理學校索取報價時應預備的資料，以及報價單內應涵蓋的項目，
              方便學校比較不同供應商的方案，減少來回補交文件的時間。
            </p>
            <ul className="space-y-3 mb-8">
              {["項目範圍及功能清單的檢查要點", "報價單應列明的交付項目", "採購程序及所需文件的提示"].map((item) => (
                <li key={item} className="flex items-start gap-3 text-blue-50">
                  <CheckCircle2 size={20} className="text-[#f5a623] mt-0.5 flex-shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-white text-[#0f4c81] font-bold hover:bg-blue-50 transition-all"
              >
                <CalendarCheck size={18} />
                預約 30 分鐘需求會議
              </a>
              <a
                href={getWhatsAppUrl("你好 ADWire，我想查詢學校系統開發及資助申請支援。")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full border border-white/40 font-bold hover:bg-white/10 transition-all"
              >
                <MessageCircle size={18} />
                WhatsApp 即問
              </a>
            </div>
          </div>
          <LeadMagnetForm />
        </div>
      </div>
    </section>
  );
}

function LeadMagnetForm() {
  const [values, setValues] = useState({
    name: "",
    phone: "",
    email: "",
    orgType: "學校",
  });
  const [consent, setConsent] = useState(false);
  const [status, setStatus] = useState<"idle" | "submitting" | "done" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const update = (field: keyof typeof values, value: string) =>
    setValues((prev) => ({ ...prev, [field]: value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    if (!values.name.trim() || !values.phone.trim() || !values.email.trim()) {
      setErrorMsg("請填寫姓名、電話及 Email。");
      setStatus("error");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
      setErrorMsg("請輸入有效的 Email 地址。");
      setStatus("error");
      return;
    }
    if (!consent) {
      setErrorMsg("請勾選同意我們就此事與你聯絡。");
      setStatus("error");
      return;
    }

    setStatus("submitting");
    try {
      const response = await fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...values,
          consent: true,
          formType: "education-quote-checklist",
          source: "services/education",
        }),
      });
      const text = await response.text();
      let result: { success?: boolean; message?: string } = {};
      try {
        result = JSON.parse(text);
      } catch {
        throw new Error("伺服器回應格式錯誤，請稍後再試。");
      }
      if (response.ok && result.success) {
        setStatus("done");
      } else {
        throw new Error(result.message || "發送失敗，請稍後再試。");
      }
    } catch (error: unknown) {
      setErrorMsg(
        error instanceof Error ? error.message : "發送失敗，請稍後再試或直接 WhatsApp 我們。"
      );
      setStatus("error");
    }
  };

  if (status === "done") {
    return (
      <div className="bg-white text-gray-900 rounded-2xl p-8 shadow-xl">
        <div className="w-14 h-14 rounded-full bg-green-100 flex items-center justify-center text-green-600 mb-5">
          <CheckCircle2 size={28} />
        </div>
        <h3 className="text-xl font-bold mb-2">已收到你的資料</h3>
        <p className="text-gray-600 leading-relaxed">
          我們會盡快把「學校項目報價清單」以電郵發送給你，並可能就你的需要與你聯絡。
          如同時想預約會議，可直接 WhatsApp 我們。
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white text-gray-900 rounded-2xl p-8 shadow-xl"
    >
      <h3 className="text-xl font-bold mb-1">下載「學校項目報價清單」</h3>
      <p className="text-gray-500 text-sm mb-6">
        填寫以下資料，我們會把清單電郵給你。
      </p>

      <div className="space-y-4">
        <FormField label="姓名" required>
          <input
            type="text"
            value={values.name}
            onChange={(e) => update("name", e.target.value)}
            placeholder="例如：陳老師"
            className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm focus:border-[#0f4c81] focus:outline-none focus:ring-1 focus:ring-[#0f4c81]"
          />
        </FormField>

        <FormField label="聯絡電話" required>
          <input
            type="tel"
            value={values.phone}
            onChange={(e) => update("phone", e.target.value)}
            placeholder="例如：9123 4567"
            className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm focus:border-[#0f4c81] focus:outline-none focus:ring-1 focus:ring-[#0f4c81]"
          />
        </FormField>

        <FormField label="Email" required>
          <input
            type="email"
            value={values.email}
            onChange={(e) => update("email", e.target.value)}
            placeholder="例如：it@school.edu.hk"
            className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm focus:border-[#0f4c81] focus:outline-none focus:ring-1 focus:ring-[#0f4c81]"
          />
        </FormField>

        <FormField label="機構類型" required>
          <select
            value={values.orgType}
            onChange={(e) => update("orgType", e.target.value)}
            className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm bg-white focus:border-[#0f4c81] focus:outline-none focus:ring-1 focus:ring-[#0f4c81]"
          >
            <option value="學校">學校</option>
            <option value="政府／公營機構">政府／公營機構</option>
            <option value="NGO">NGO／社福機構</option>
            <option value="企業">企業</option>
            <option value="其他">其他</option>
          </select>
        </FormField>

        <label className="flex items-start gap-3 text-xs text-gray-600 leading-relaxed cursor-pointer">
          <input
            type="checkbox"
            checked={consent}
            onChange={(e) => setConsent(e.target.checked)}
            className="mt-0.5 h-4 w-4 rounded border-gray-300 text-[#0f4c81] focus:ring-[#0f4c81]"
          />
          <span>
            我同意 ADWire 就此事與我聯絡。我們會依《個人資料（私隱）條例》處理你的資料，
            詳見
            <Link href="/privacy/" prefetch={false} className="text-[#0f4c81] underline mx-1">
              私隱政策
            </Link>
            。
          </span>
        </label>
      </div>

      {status === "error" && errorMsg && (
        <p className="mt-4 text-sm text-red-600 bg-red-50 border border-red-100 rounded-xl px-4 py-3">
          {errorMsg}
        </p>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="mt-6 w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#0f4c81] text-white font-bold py-3.5 hover:bg-[#0d4170] transition-all active:scale-[0.98] disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {status === "submitting" ? "發送中…" : "下載報價清單"}
        {status !== "submitting" && <ArrowRight size={18} />}
      </button>
    </form>
  );
}

function FormField({
  label,
  required,
  children,
}: {
  label: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="block text-sm font-semibold text-gray-700 mb-1.5">
        {label}
        {required && <span className="text-[#f5a623] ml-1">*</span>}
      </span>
      {children}
    </label>
  );
}
