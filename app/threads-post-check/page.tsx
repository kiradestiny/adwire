import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ThreadsPostChecker from "./ThreadsPostChecker";

/**
 * 免費 Threads 帖文健檢 /threads-post-check/（2026-12-13 新增）
 * 對象：從未做過 Threads 推廣的香港品牌。規則檢查即時、唔使登記；AI 深入建議要留 WhatsApp／電郵。
 * 規則見 lib/threads-post-check.ts；AI 見 functions/api/threads-post-check.ts。
 */
const PATH = "/threads-post-check/";
const TITLE = "免費 Threads 帖文健檢｜貼草稿即知點改";
const DESCRIPTION =
  "貼上 Threads 草稿，即時按「鉤・料・位・接」四項評分，指出廣告感、engagement bait、誇大字眼同 500 字上限，再教你第一句點改。免費、唔使登記，香港廣東話適用。";

const IMAGE = "/editorial/threads-post-check/threads-post-check-hk-og.webp";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PATH },
  openGraph: { title: TITLE, description: DESCRIPTION, url: `https://adwire.com.hk${PATH}`, siteName: "ADWire Agency", type: "website", locale: "zh_HK",
    images: [{ url: IMAGE, width: 1200, height: 630, type: "image/webp", alt: "ADWire 免費 Threads 帖文健檢" }],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [IMAGE] },
};

const FAQS = [
  {
    q: "Threads 帖文健檢係點樣計分？",
    a: "分四項，每項 25 分：鉤（第一句會唔會令人停低）、料（有冇真實具體細節）、位（睇唔睇到邊個講、寫俾邊類人）、接（結尾有冇俾人回應的位）。另外會扣廣告字眼、誇大或功效聲稱、攻擊性字眼。分數係寫作參考，唔代表一定有幾多觸及。",
  },
  {
    q: "要唔要登記或者留電話？",
    a: "規則檢查唔使登記，草稿只喺你部機計，唔會傳送。想要 AI 逐句建議先需要留 WhatsApp 或電郵，草稿會交由 AI 服務分析，並傳送俾 ADWire 團隊跟進。",
  },
  {
    q: "工具會唔會幫我寫好成篇帖？",
    a: "唔會。AI 寫出來的成品帖通常好易睇得出，喺 Threads 反而扣分。工具只俾改法同方向，黃色位要你填返真實資料。",
  },
  {
    q: "點解叫人留言 +1 或者 tag 朋友會扣分？",
    a: "Meta 將明確要求讚好、留言、tag 或分享的帖列為 engagement bait，會減少分發。想多人回覆，可以問一條真係想知答案的問題，例如邀請大家分享經驗。",
  },
  {
    q: "Threads 一篇帖可以寫幾多字、用幾多個 hashtag？",
    a: "按 Meta 的 Threads 開發者文件，文字帖上限係 500 字元，每篇只可以有 1 個 topic tag。超過 500 字可以拆成主帖加回覆。",
  },
];

export default function ThreadsPostCheckPage() {
  return (
    <div className="min-h-screen bg-[#f6f9fc]">
      <Navbar />
      <main className="pt-28 md:pt-32 pb-20">
        <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mb-8 text-center">
          <span className="inline-block py-1.5 px-4 rounded-full bg-[#0f4c81]/10 text-[#0f4c81] text-xs md:text-sm font-bold tracking-[0.14em] mb-4">
            免費工具・唔使登記
          </span>
          <h1 className="text-3xl md:text-5xl font-bold text-[#0f4c81] leading-tight mb-4">免費 Threads 帖文健檢</h1>
          <p className="text-gray-600 md:text-lg max-w-3xl mx-auto leading-relaxed">
            第一次喺 Threads 出帖，最怕出完冇人理。貼上草稿，30 秒內知道第一句夠唔夠吸引、似唔似廣告、有冇犯平台規則，同埋每一項點改。
          </p>
        </section>

        <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <ThreadsPostChecker />
        </section>

        <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mt-16">
          <div className="grid gap-6 md:grid-cols-2 items-center mb-7">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-[#0f4c81] mb-4">準備開始做 Threads 推廣？</h2>
              <p className="text-gray-600 leading-relaxed">改好草稿，可以俾同事睇一次，問佢第一句令佢諗起咩、睇完又想點覆。再按目標揀合適嘅推廣方法。</p>
            </div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/editorial/threads-post-check/review-notes.webp" width={960} height={540}
              alt="編輯喺手提電腦旁用筆修改帖文草稿" loading="lazy" decoding="async" className="w-full h-auto rounded-2xl" />
          </div>
          <div className="grid md:grid-cols-3 gap-4">
            <Link href="/threads-checklist/" className="rounded-2xl bg-white border border-gray-200 p-5 hover:border-[#0f4c81] transition-colors">
              <p className="font-bold text-[#0f4c81]">開始前 20 項檢查</p>
              <p className="text-sm text-gray-600 mt-1">睇吓你仲欠咩先開始。</p>
            </Link>
            <Link href="/threads-budget-calculator/" className="rounded-2xl bg-white border border-gray-200 p-5 hover:border-[#0f4c81] transition-colors">
              <p className="font-bold text-[#0f4c81]">Threads 推廣預算計算器</p>
              <p className="text-sm text-gray-600 mt-1">揀目標同時間，睇建議規模。</p>
            </Link>
            <Link href="/blog/threads-algorithm-traffic-guide/" className="rounded-2xl bg-white border border-gray-200 p-5 hover:border-[#0f4c81] transition-colors">
              <p className="font-bold text-[#0f4c81]">Threads 演算法點運作</p>
              <p className="text-sm text-gray-600 mt-1">Meta 公開的排序訊號。</p>
            </Link>
          </div>
        </section>

        <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mt-16" itemScope itemType="https://schema.org/FAQPage">
          <h2 className="text-2xl md:text-3xl font-bold text-[#0f4c81] mb-6">常見問題</h2>
          <div className="space-y-3">
            {FAQS.map((f) => (
              <details key={f.q} className="rounded-2xl bg-white border border-gray-200 p-5" itemScope itemProp="mainEntity" itemType="https://schema.org/Question">
                <summary className="font-bold text-gray-900 cursor-pointer" itemProp="name">{f.q}</summary>
                <div itemScope itemProp="acceptedAnswer" itemType="https://schema.org/Answer">
                  <p className="text-gray-700 leading-relaxed mt-3" itemProp="text">{f.a}</p>
                </div>
              </details>
            ))}
          </div>
          <p className="text-xs text-gray-500 mt-6">
            來源：Meta Threads 開發者文件（Posts：500 字元、1 個 topic tag）；Meta Transparency Center（Engagement bait、Threads feed ranking）。
          </p>
        </section>
      </main>
      <Footer />
    </div>
  );
}
