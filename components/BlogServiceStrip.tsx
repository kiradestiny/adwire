/**
 * BlogServiceStrip — 文章頂部服務條（2026-11-14）
 *
 * 為何要有：GSC 顯示「症狀字／問題字」嘅流量大量落在 blog（例如「企業影片製作」、
 * 「qef 申請」），而 blog 本身冇價錢、冇 CTA，客人睇完就跳走；對應嘅服務頁反而
 * 排 18–60 名。只加頁尾 CTA 冇用——撳唔到嘅人早就走咗。
 *
 * 做法：喺目錄之下、正文之前加一條服務條，寫清「服務名 + 起價 + WhatsApp」，
 * 並連去對應服務頁，令 blog 流量有路可行。全部數字都同服務頁公布嘅一致，不另設新價。
 *
 * 2026-12-23：服務改由 lib/article-service-owner.ts 逐篇指定（例如 CRM 文章連去
 * CRM／ERP 專頁，而唔係通用系統頁），服務名本身變成連結；未收錄嘅文章先用 BY_TOPIC。
 */
import Link from "next/link";
import { ArrowRight, FileText, MessageCircle, Sparkles } from "lucide-react";
import { getWhatsAppUrl } from "@/lib/site-config";
import type { BlogTopicId } from "@/lib/blog-topics";
import { getArticleServices, type ArticleService } from "@/lib/article-service-owner";

const BY_TOPIC: Record<BlogTopicId, ArticleService> = {
  ai: {
    href: "/services/ai/",
    name: "企業 AI 應用開發",
    price: "HK$50,000 起（支援 2 星期 POC 試點）",
    fit: "AI 客服、RAG 知識庫、文件 OCR、私隱隔離及內部流程自動化",
  },
  system: {
    href: "/services/system/",
    name: "系統及 App 開發",
    price: "HK$50,000 起（先睇 Prototype・分期驗收）",
    fit: "CRM、ERP、診所及會員系統、POS 整合，原始碼 100% 歸客戶",
  },
  seo: {
    href: "/services/seo/",
    name: "SEO／GEO 搜尋優化",
    price: "HK$6,000／月起（最短 3 個月・不綁長約）",
    fit: "合規白帽 SEO＋AI 搜尋引用，一般 3 個月見初步進展、6 個月明顯上升",
    toolHref: "/seo-geo-check/",
    toolLabel: "免費 SEO／GEO 自檢",
  },
  web: {
    href: "/services/web/",
    name: "網頁設計及電商網店",
    price: "官網 HK$8,000 起・電商 HK$30,000 起",
    fit: "度身企業官網、Shopify／自建網店（支援 FPS／PayMe／順豐／POS）",
  },
  marketing: {
    href: "/services/ads/",
    name: "成效廣告代操",
    price: "HK$4,000／月起（最短 3 個月・帳戶歸客戶）",
    fit: "Google、Meta、YouTube 廣告投放，支援與 SEO／社媒客製化組合",
  },
  china: {
    href: "/services/china-market/",
    name: "中國市場推廣",
    price: "按平台數目彈性組合報價",
    fit: "小紅書、微信、百度及跨境獲客策略",
  },
  other: {
    href: "/services/",
    name: "ADWire 全線數碼及開發服務",
    price: "支援跨服務客製化組合套餐",
    fit: "香港本地開發＋多年營銷團隊，服務初創、中小企以至上市公司",
  },
};

export default function BlogServiceStrip({ slug, topic }: { slug: string; topic: BlogTopicId }) {
  const s = getArticleServices(slug)?.[0] ?? BY_TOPIC[topic] ?? BY_TOPIC.other;
  const waMessage = `你好，我睇緊網站文章，想查詢「${s.name}」：`;

  return (
    <aside
      aria-label="相關服務"
      className="mb-12 rounded-2xl border border-[#0f4c81]/15 bg-[#f6f9fc] p-5 md:p-6 flex flex-col gap-4"
    >
      <div className="min-w-0">
        <div className="flex flex-wrap items-center gap-2 mb-1.5">
          <span className="text-xs font-bold tracking-[0.14em] uppercase text-[#f5a623]">
            對應服務與客製化方案
          </span>
          <span className="inline-block rounded-full bg-white border border-[#0f4c81]/15 px-2.5 py-0.5 text-xs font-semibold text-[#0f4c81]">
            {s.price}
          </span>
        </div>
        <p className="font-bold text-[#0f4c81] text-lg md:text-xl leading-snug">
          <Link href={s.href} className="hover:underline underline-offset-4">
            {s.name}
          </Link>
        </p>
        <p className="text-sm text-gray-600 leading-relaxed mt-1.5">{s.fit}</p>
      </div>
      <div className="flex flex-wrap items-center gap-2.5 pt-1 border-t border-[#0f4c81]/10">
        <Link
          href="/contact/"
          className="inline-flex items-center gap-1.5 bg-[#0f4c81] text-white px-4 py-2.5 rounded-full text-sm font-bold hover:bg-[#0d3f6b] transition-colors whitespace-nowrap"
        >
          <FileText size={15} /> 填表索取報價
        </Link>
        <a
          href={getWhatsAppUrl(waMessage)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 bg-[#f5a623] text-[#0f4c81] px-4 py-2.5 rounded-full text-sm font-bold hover:bg-[#ffb940] transition-colors whitespace-nowrap"
        >
          <MessageCircle size={15} /> WhatsApp
        </a>
        {s.toolHref && s.toolLabel && (
          <Link
            href={s.toolHref}
            className="inline-flex items-center gap-1.5 border border-[#f5a623] bg-amber-50 text-[#0f4c81] px-4 py-2.5 rounded-full text-sm font-bold hover:bg-amber-100 transition-colors whitespace-nowrap"
          >
            <Sparkles size={14} /> {s.toolLabel}
          </Link>
        )}
        <Link
          href={s.href}
          className="inline-flex items-center gap-1.5 border border-[#0f4c81]/30 text-[#0f4c81] px-4 py-2.5 rounded-full text-sm font-bold hover:bg-white transition-colors whitespace-nowrap"
        >
          服務詳情 <ArrowRight size={15} />
        </Link>
      </div>
    </aside>
  );
}