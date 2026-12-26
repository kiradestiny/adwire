import { Fragment } from "react";
import BusinessGuideTool from "@/components/BusinessGuideTool";
import { getBlogPosts, getBlogPostBySlug } from "@/lib/data-resolver";
import type { BlogPost } from "@/lib/blogData";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ContactSection from "@/components/ContactSection";
import ReadingProgress from "@/components/ReadingProgress";
import Link from "next/link";
import { ArrowLeft, Calendar, Clock, User, Tag, ArrowRight, Home, ChevronRight } from "lucide-react";
import { notFound } from "next/navigation";
import ShareButton from "@/components/ShareButton";
import BlogServiceStrip from "@/components/BlogServiceStrip";
import type { Metadata } from "next";
import Image from "next/image";
import { articleEditorial } from "@/lib/threads-editorial";
import { buildSrcSet } from "@/lib/imageVariants";
import { isCanonicalSlug, resolveCanonicalSlug } from "@/lib/blog-canonical";
import { getWhatsAppUrl } from "@/lib/site-config";
import { topicOf, type BlogTopicId } from "@/lib/blog-topics";
import { getArticleServices } from "@/lib/article-service-owner";

// 文章側欄「熱門服務」：同文章主題最相關的服務排先（AI 及自動化為主力），全部用 trailing slash 避免轉址
const SIDEBAR_SERVICES = [
  { href: "/services/ai/", label: "企業 AI 應用開發", topic: "ai" },
  { href: "/services/automation/", label: "流程自動化及 RPA", topic: "ai" },
  { href: "/services/system/", label: "系統及 App 開發", topic: "system" },
  { href: "/services/seo/", label: "SEO / GEO 搜尋引擎優化", topic: "seo" },
  { href: "/services/web/", label: "高轉換網頁設計", topic: "web" },
  { href: "/services/ads/", label: "成效廣告投放代操", topic: "marketing" },
  { href: "/services/china-market/", label: "中國市場推廣", topic: "china" },
] as const;

function relatedServices(slug: string, category: string): { href: string; label: string }[] {
  const t: BlogTopicId = topicOf(category);
  const generic = [...SIDEBAR_SERVICES].sort((a, b) => Number(b.topic === t) - Number(a.topic === t));
  const owned = (getArticleServices(slug) ?? []).map(({ href, name }) => ({ href, label: name }));
  const seen = new Set(owned.map((o) => o.href));
  return [...owned, ...generic.filter((g) => !seen.has(g.href))].slice(0, SIDEBAR_SERVICES.length);
}
import {
  buildTocAndInjectIds,
  extractFaqs,
  getServiceLinks,
  getLastUpdated,
  isUpdated,
  formatHkDate,
  injectMidArticleCta,
  ADWIRE_AUTHOR,
  type TocItem,
  type FaqItem,
} from "@/lib/blog-enhance";

export async function generateStaticParams() {
  const posts = await getBlogPosts();
  return posts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const posts = await getBlogPosts();
  const post = posts.find((p) => p.slug === slug);

  if (!post) {
    return { title: "文章未找到 | ADWire Blog" };
  }

  return {
    // 品牌尾綴由 app/layout.tsx 的 title template 統一補上，避免重複
    title: post.title,
    description: post.excerpt,
    keywords: [...post.tags, post.category, "香港數碼營銷", "ADWire Agency"],
    authors: [{ name: "ADWire Team", url: "https://www.linkedin.com/company/adwirehk/" }],
    alternates: {
      // 同一主題若存在「帶年份／不帶年份」兩個 slug（後台 DB 舊 slug vs repo 新 slug），
      // 統一把 canonical 指向代表版本，避免兩個可索引頁面互相搶排名。
      // 只改 canonical，不改 URL、不刪頁，可逆。
      canonical: `/blog/${resolveCanonicalSlug(post.slug, posts.map((p) => p.slug))}/`,
    },
    openGraph: {
      title: post.title,
      description: post.excerpt,
      url: `https://adwire.com.hk/blog/${post.slug}/`,
      type: "article",
      publishedTime: `${post.date}T09:00:00+08:00`,
      modifiedTime: post.updatedAt || `${post.date}T09:00:00+08:00`,
      authors: ["ADWire Team"],
      section: post.category,
      tags: post.tags,
      images: post.image
        ? [{ url: post.image, width: 1200, height: 630, alt: articleEditorial[post.slug]?.alt ?? post.title }]
        : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.excerpt,
      images: post.image ? [post.image] : undefined,
    },
  };
}

// ─── Article + BreadcrumbList Schema ─────────────────────────────────────────
function ArticleSchema({ post }: { post: BlogPost }) {
  const editorial = articleEditorial[post.slug];
  const inlineImages = editorial?.legacyImage
    ? editorial.figures.filter(photo => post.content.includes(photo.src))
    : undefined;
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `https://adwire.com.hk/blog/${post.slug}/`,
    "headline": post.title,
    "description": post.excerpt,
    "image": {
      "@type": "ImageObject",
      "url": post.image
        ? `https://adwire.com.hk${post.image}`
        : "https://adwire.com.hk/og-image.png",
      "width": 1200,
      "height": 630,
    },
    ...(inlineImages?.length ? {
      associatedMedia: inlineImages.map(({ src, alt, caption }) => ({
        "@type": "ImageObject",
        contentUrl: `https://adwire.com.hk${src}`,
        name: alt,
        caption,
        encodingFormat: "image/webp",
      })),
    } : {}),
    "datePublished": `${post.date}T09:00:00+08:00`,
    "dateModified": post.updatedAt || `${post.date}T09:00:00+08:00`,
    "author": {
      // 只引用全站唯一的 Organization 節點（@id）。舊版在此重複宣告
      // author.name "ADWire Agency Limited" 及 author.url "/about/"，
      // 與 components/JsonLd.tsx 的權威節點（name "ADWire Agency"、
      // url https://adwire.com.hk）不符，會造成同一 @id 兩個版本。
      "@id": "https://adwire.com.hk/#organization",
    },
    "publisher": {
      // 同上：只引用 @id，不再重複 name／logo。
      "@id": "https://adwire.com.hk/#organization",
    },
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": `https://adwire.com.hk/blog/${post.slug}/`,
    },
    "url": `https://adwire.com.hk/blog/${post.slug}/`,
    "keywords": post.tags.join(", "),
    "articleSection": post.category,
    "inLanguage": "zh-HK",
    "isPartOf": {
      "@type": "Blog",
      "@id": "https://adwire.com.hk/blog/",
      "name": "ADWire Agency 增長洞察 Blog",
    },
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "首頁",
        "item": "https://adwire.com.hk",
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": "增長洞察 Blog",
        "item": "https://adwire.com.hk/blog/",
      },
      {
        "@type": "ListItem",
        "position": 3,
        "name": post.title,
        "item": `https://adwire.com.hk/blog/${post.slug}/`,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
    </>
  );
}

/* FAQPage Schema — 只由文章內已可見的 FAQ 區塊產生，不新增未顯示內容 */
function FaqSchema({ faqs }: { faqs: FaqItem[] }) {
  if (faqs.length === 0) return null;
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

/* 文章目錄 — 改善可爬性及 AI 可引用性（長文適用）
   只列主章節（H2），避免目錄過長（手機尤其重要）。
   手機版預設摺疊（<details>），避免佔滿第一屏、阻住「直接答案」；
   桌面版常駐展開。 */
function TocList({ toc }: { toc: TocItem[] }) {
  return (
    <ol className="space-y-0.5 text-[0.95rem] md:text-sm">
      {toc.map((item) => (
        <li key={item.id} className="toc-l2">
          <a href={`#${item.id}`}>{item.text}</a>
        </li>
      ))}
    </ol>
  );
}

function TableOfContents({ toc }: { toc: TocItem[] }) {
  const items = toc.filter((item) => item.level === 2);
  if (items.length < 3) return null;
  return (
    <>
      {/* 手機：摺疊式目錄 */}
      <details className="article-toc md:hidden bg-gray-50 border border-gray-100 rounded-2xl mb-10 overflow-hidden">
        <summary className="flex items-center justify-between px-5 py-4">
          <span className="text-sm font-bold text-[#0f4c81] tracking-wide">
            文章目錄（點擊展開）
          </span>
          <svg
            className="toc-chevron shrink-0"
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#0f4c81"
            strokeWidth="2"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <path d="m6 9 6 6 6-6" />
          </svg>
        </summary>
        <div className="px-5 pb-5 pt-3 border-t border-gray-100">
          <TocList toc={items} />
        </div>
      </details>

      {/* 桌面：常駐目錄 */}
      <nav
        aria-label="文章目錄"
        className="article-toc hidden md:block bg-gray-50 border border-gray-100 rounded-2xl p-6 mb-12"
      >
        <h2 className="text-sm font-bold text-[#0f4c81] uppercase tracking-wider mb-4">
          文章目錄
        </h2>
        <TocList toc={items} />
      </nav>
    </>
  );
}

/* 作者資料框 — 提升 E-E-A-T */
function AuthorBox() {
  return (
    <section className="bg-gray-50 border border-gray-100 rounded-2xl p-6 md:p-8 mb-12">
      <div className="flex items-start gap-4">
        <div className="w-12 h-12 rounded-full bg-[#0f4c81] text-white flex items-center justify-center font-bold shrink-0">
          AW
        </div>
        <div>
          <p className="font-bold text-[#0f4c81] mb-0.5">{ADWIRE_AUTHOR.name}</p>
          <p className="text-xs text-gray-500 mb-3">{ADWIRE_AUTHOR.role}</p>
          <p className="text-sm text-gray-600 leading-relaxed mb-4">
            {ADWIRE_AUTHOR.bio}
          </p>
          <ul className="flex flex-wrap gap-2">
            {ADWIRE_AUTHOR.expertise.map((item) => (
              <li
                key={item}
                className="text-xs bg-white border border-gray-200 text-gray-600 px-3 py-1 rounded-full"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* 相關服務內部連結 — 把資訊型流量導向服務頁 */
function RelatedServices({
  links,
}: {
  links: { name: string; href: string; reason: string }[];
}) {
  if (links.length === 0) return null;
  return (
    <section className="border-t border-gray-100 pt-10 mb-12">
      <h2 className="text-xl font-bold text-[#0f4c81] mb-6">相關服務</h2>
      <ul className="space-y-3">
        {links.map((link) => (
          <li key={link.name}>
            <Link
              href={link.href}
              prefetch={false}
              className="group flex items-start gap-3 border border-gray-100 rounded-xl p-4 hover:border-[#0f4c81]/30 hover:bg-gray-50 transition-colors"
            >
              <ArrowRight
                size={16}
                className="text-[#f5a623] mt-1 shrink-0 group-hover:translate-x-1 transition-transform"
              />
              <span>
                <span className="block font-semibold text-[#0f4c81]">
                  {link.name}
                </span>
                <span className="block text-sm text-gray-500 mt-0.5">
                  {link.reason}
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default async function BlogPost({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const allPosts = await getBlogPosts();
  const post = await getBlogPostBySlug(slug);

  if (!post) {
    return notFound();
  }

  // 取得相關文章：按「共同標籤數＋同分類」評分，同分時揀 id 最接近嘅文章。
  // 2026-12-08：原本只取同分類嘅頭 3 篇（即最新 3 篇），舊文章永遠冇內連指入去
  // （audit 見到約 20 篇只得 1–3 個站內連結）；改為按主題相關度分配。
  const postTags = new Set((post.tags || []).map((t) => t.toLowerCase()));
  const relatedScore = (p: { category: string; tags?: string[] }) =>
    (p.category === post.category ? 3 : 0) +
    (p.tags || []).filter((t) => postTags.has(t.toLowerCase())).length;
  // 已 301 去另一篇嘅舊文章唔好再推介，避免內鏈行多一次轉址
  const allSlugs = allPosts.map((p) => p.slug);
  const linkable = allPosts.filter((p) => p.id !== post.id && isCanonicalSlug(p.slug, allSlugs));
  const relatedPosts = linkable
    .filter((p) => relatedScore(p) > 0)
    .sort((a, b) => relatedScore(b) - relatedScore(a) || Math.abs(a.id - post.id) - Math.abs(b.id - post.id))
    .slice(0, 4);

  // 如果相關文章少於 3 篇，補上其他分類的最新文章
  if (relatedPosts.length < 4) {
    const otherPosts = linkable
      .filter((p) => !relatedPosts.find((rp) => rp.id === p.id))
      .slice(0, 4 - relatedPosts.length);
    relatedPosts.push(...otherPosts);
  }

  // ── 模板結構強化 ──────────────────────────────────────────────────────────
  // 1) 為 H2/H3 注入 anchor id 並同時產生目錄（提升可爬性及 AI 可引用性）
  const { html: contentWithIds, toc } = buildTocAndInjectIds(post.content);
  // 2) 由頁面上已可見的 FAQ 區塊抽取問答，用於 FAQPage Schema
  const faqs = extractFaqs(post.content);
  // 3) 依分類／標籤對應相關服務內部連結
  const serviceLinks = getServiceLinks(post);
  // 4) 中段上下文 CTA（在第 3 個 H2 之前插入，避免短文開頭即推銷）
  const midArticleCta = `
    <div class="article-cta">
      <p class="cta-title">想了解實際交付範圍及報價方式？</p>
      <p class="cta-desc">可以先把你的需求講清楚，我們會回覆可行的做法、範圍、時間及收費方式，不需要一開始就決定合作。</p>
      <a href="/contact/" class="cta-btn">提交項目需求</a>
    </div>
  `;
  const guide = post.slug === "google-ads-medical-aesthetics-policy-hong-kong-2027" ? "clinic" :
    post.slug === "meta-muse-hong-kong-small-business-ads-guide" ? "muse" :
    post.slug === "dtspp-2-25000-sme-ai-cybersecurity-funding" ? "funding" :
    post.slug === "enterprise-ai-agent-security-data-protection-hk" ? "security" : null;
  const contentHtml = guide ? contentWithIds : injectMidArticleCta(contentWithIds, midArticleCta, 2);
  const sections = guide ? contentHtml.split("<!--guide-tool-->") : [contentHtml];
  const enquiry = guide === "clinic"
    ? { title: "你的廣告卡在哪一步？", desc: "提供公開網址及政策名稱，與 ADWire 討論廣告、分站及 SEO／GEO 方案。請勿傳送病人或客戶資料。", message: "你好，我睇完 ADWire 的香港醫美廣告政策指南，想了解廣告審核、網站分流同 SEO／GEO 方案。公開網址是＿＿，最想先處理＿＿。" }
    : guide === "muse"
    ? { title: "廣告帶來查詢，最後有多少宗成交？", desc: "告訴我們你的行業、查詢渠道和目前最難追蹤的一步。ADWire 可協助你評估廣告、網站及客戶跟進流程。", message: "你好，我看過 Meta Muse 香港商戶指南，想預約免費諮詢。行業為＿＿，目前透過＿＿接收查詢，最想改善＿＿。" }
    : guide === "funding"
    ? { title: "哪項工序最值得先改？", desc: "預約 30 分鐘的免費諮詢，讓我們按每月工作量和現有工具，評估自費試點的範圍及成本。", message: "你好，我想了解 DTSPP 2.0 配套及自費 AI 試點。行業為＿＿，每月工作量約＿＿，希望改善＿＿。" }
    : guide === "security"
    ? { title: "準備讓 AI 接駁企業系統？", desc: "與 ADWire 討論權限、審批及驗收安排。首次聯絡只需說明系統類型及使用規模，請勿傳送機密資料。", message: "你好，我想了解企業 AI 保安及系統改善方案。我們使用＿＿，涉及約＿＿名員工，希望先評估＿＿。" }
    : null;
  // 5) 最後更新日以文章資料為準（不可用「今日」假裝更新）
  const lastUpdated = getLastUpdated(post);

  return (
    <div className="min-h-screen bg-white">
      {/* Article + BreadcrumbList JSON-LD Schemas */}
      <ArticleSchema post={post} />
      {/* FAQPage Schema（由文章內可見 FAQ 產生） */}
      <FaqSchema faqs={faqs} />

      {/* 動態閱讀進度條（客戶端元件） */}
      <ReadingProgress />

      <Navbar />

      <article className="pt-32 pb-20">
        {/* ── 麵包屑導航 (BreadcrumbNav) — 手機隱藏，避免佔用第一屏（SEO 由 JSON-LD 承擔）── */}
        <div className="hidden md:block max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-6">
          <nav aria-label="麵包屑導航" className="flex items-center gap-1.5 text-sm text-gray-500">
            <Link
              href="/"
              className="flex items-center gap-1 hover:text-[#0f4c81] transition-colors"
            >
              <Home size={14} />
              <span>首頁</span>
            </Link>
            <ChevronRight size={14} className="text-gray-300" />
            <Link
              href="/blog/"
              className="hover:text-[#0f4c81] transition-colors"
            >
              增長洞察 Blog
            </Link>
            <ChevronRight size={14} className="text-gray-300" />
            <span
              className="text-gray-700 font-medium truncate max-w-[200px] md:max-w-xs"
              aria-current="page"
            >
              {post.title}
            </span>
          </nav>
        </div>

        {/* ── 文章 Header ── */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
          <Link
            href="/blog/"
            className="inline-flex items-center gap-2 text-gray-400 hover:text-[#0f4c81] mb-6 transition-colors text-sm"
          >
            <ArrowLeft size={16} /> 返回所有文章
          </Link>

          {/* 標籤 — 手機隱藏（頁尾已有完整標籤），桌面保留 */}
          <div className="hidden md:flex flex-wrap gap-2 mb-6">
            <span className="bg-[#f5a623]/10 text-[#f5a623] px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
              {post.category}
            </span>
            {post.tags.map((tag) => (
              <span
                key={tag}
                className="bg-gray-100 text-gray-500 px-3 py-1 rounded-full text-xs font-medium"
              >
                #{tag}
              </span>
            ))}
          </div>

          <h1 className="text-[1.75rem] leading-[1.3] md:text-5xl md:leading-tight font-bold text-[#0f4c81] mb-5 md:mb-6 max-w-4xl">
            {post.title}
          </h1>

          {/* 文章摘要 — 方便 AI 引用的顯眼摘要區 */}
          <p className="text-[1rem] md:text-lg text-gray-600 max-w-3xl mb-7 md:mb-8 leading-relaxed bg-blue-50 border-l-4 border-[#0f4c81] px-4 py-4 md:px-5 rounded-r-xl">
            {post.excerpt}
          </p>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-gray-400 text-sm border-b border-gray-100 pb-8">
            <span className="flex items-center gap-2">
              <Calendar size={16} />
              發佈：<time dateTime={post.date}>{formatHkDate(post.date)}</time>
            </span>
            {isUpdated(post) ? (
              <span className="flex items-center gap-2">
                <Clock size={16} />
                最後更新：
                <time dateTime={lastUpdated}>{formatHkDate(lastUpdated)}</time>
              </span>
            ) : null}
            <span className="flex items-center gap-2">
              <Clock size={16} /> {post.readTime}
            </span>
            <span className="flex items-center gap-2">
              <User size={16} /> 作者：{ADWIRE_AUTHOR.name}
            </span>
          </div>
        </div>

        {/* ── 雙欄排版 ── */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* 左側：主要內容 */}
          <div className="lg:col-span-2">
            {/* 封面圖 — 用 aspect-video 完全對應 16:9 原圖比例，不再被裁切 */}
            <div
              className={`w-full aspect-video rounded-2xl md:rounded-3xl bg-gradient-to-br ${post.imageColor} shadow-lg mb-10 md:mb-12 relative overflow-hidden`}
            >
              {post.image ? (
                <>
                  {/* LCP 封面（2026-10-15）：
                      - next/image 在 `images.unoptimized` 靜態匯出下不產生 srcset，
                        亦不會在 preload link 上帶 fetchpriority。
                      - 改用原生 img：React 19 會為 eager 且 fetchPriority="high"
                        的 img 自動輸出 <link rel="preload" as="image">（已用控制組
                        實測，亦與 out/ 建置 HTML 一致）。因此這裡不再手動加 preload，
                        否則會出現兩個重複的 preload link。
                      - 變體由 scripts/generate-image-variants.py 產生；
                        無變體時 srcSet 為 undefined，退回單一 src。 */}
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={post.image}
                    alt={articleEditorial[post.slug]?.alt ?? post.title}
                    width={articleEditorial[post.slug] ? 1200 : undefined}
                    height={articleEditorial[post.slug] ? 630 : undefined}
                    fetchPriority="high"
                    decoding="async"
                    sizes="(max-width: 1024px) 100vw, 800px"
                    srcSet={buildSrcSet(post.image)}
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                </>
              ) : (
                <div data-mobile-glow="true" aria-hidden="true" className="absolute -bottom-10 -right-10 w-64 h-64 bg-white/10 rounded-full blur-3xl" />
              )}
            </div>

            {/* 文章目錄（H2/H3 anchor）*/}
                        <TableOfContents toc={toc} />

                        {/* 服務條：把 blog 流量接到對應服務頁（2026-11-14）*/}
                        <BlogServiceStrip slug={post.slug} topic={topicOf(post.category)} />

                        {/* 文章內容（已注入 heading id、目錄 anchor 及中段 CTA）*/}
            {sections.map((section,index) => (
              <Fragment key={index}>
                {index === 1 && guide && <BusinessGuideTool kind={guide} />}
                <div className="article-prose max-w-none mb-16" dangerouslySetInnerHTML={{ __html: section }} />
              </Fragment>
            ))}

            {/* 作者及專業背景（E-E-A-T）*/}
            <AuthorBox />

            {/* 相關服務內部連結 */}
            <RelatedServices links={serviceLinks} />

            {/* 文章尾部 Tags */}
            <div className="flex flex-wrap gap-2 mb-10 border-t border-gray-100 pt-8">
              <span className="text-sm text-gray-500 mr-2 flex items-center gap-1">
                <Tag size={14} /> 標籤：
              </span>
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="bg-blue-50 text-[#0f4c81] px-3 py-1 rounded-full text-xs font-medium border border-blue-100"
                >
                  #{tag}
                </span>
              ))}
            </div>

            {/* 分享按鈕行 */}
            <div className="flex items-center gap-3 mb-12">
              <span className="text-sm text-gray-500">分享文章：</span>
              <ShareButton title={post.title} />
            </div>

            {/* 文章底部 CTA */}
            <div className="bg-[#0f4c81] rounded-2xl p-8 text-white text-center mb-16 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
                <div data-mobile-glow="true" aria-hidden="true" className="absolute top-10 left-10 w-32 h-32 bg-white rounded-full blur-2xl" />
                <div data-mobile-glow="true" aria-hidden="true" className="absolute bottom-10 right-10 w-48 h-48 bg-[#f5a623] rounded-full blur-2xl" />
              </div>
              <div className="relative z-10">
                <h3 className="text-2xl font-bold mb-4">
                  {enquiry?.title ?? "遇到類似的增長瓶頸？"}
                </h3>
                <p className="text-blue-100 mb-8 max-w-xl mx-auto">
                  {enquiry?.desc ?? "別讓問題持續影響你的業績。預約 ADWire 的免費諮詢，讓我們為你診斷痛點，提供度身訂造解決方案。"}
                </p>
                <div className="flex flex-col sm:flex-row gap-3 justify-center">
                  <Link
                    href={getWhatsAppUrl(enquiry?.message ?? "Hello ADWire, 我睇完你哋嘅Blog想查詢更多")}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block bg-[#f5a623] text-white px-8 py-3 rounded-full font-bold hover:bg-[#e09612] transition-colors shadow-lg"
                  >
                    WhatsApp 免費諮詢
                  </Link>
                  <Link
                    href="/contact/"
                    className="inline-block bg-white/10 border border-white/30 text-white px-8 py-3 rounded-full font-bold hover:bg-white/20 transition-colors"
                  >
                    填寫聯絡表格
                  </Link>
                </div>
              </div>
            </div>

            {/* 相關文章 */}
            {relatedPosts.length > 0 && (
              <div className="border-t border-gray-100 pt-12">
                <h3 className="text-2xl font-bold text-[#0f4c81] mb-8">
                  相關文章推薦
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {relatedPosts.slice(0, 4).map((relatedPost) => (
                    <Link
                      key={relatedPost.id}
                      href={`/blog/${relatedPost.slug}`}
                      className="group block"
                    >
                      <div
                        className={`h-40 rounded-xl bg-gradient-to-br ${relatedPost.imageColor} mb-4 relative overflow-hidden`}
                      >
                        {relatedPost.image ? (
                          <Image
                            src={relatedPost.image}
                            alt={relatedPost.title}
                            fill
                            className="object-cover transition-transform duration-500 group-hover:scale-105"
                          />
                        ) : null}
                        <div className="absolute top-2 right-2 bg-white/20 backdrop-blur-md px-2 py-1 rounded text-white text-xs z-10">
                          {relatedPost.category}
                        </div>
                      </div>
                      <h4 className="font-bold text-lg text-gray-800 group-hover:text-[#f5a623] transition-colors mb-2 line-clamp-2">
                        {relatedPost.title}
                      </h4>
                      <p className="text-sm text-gray-500 line-clamp-2">
                        {relatedPost.excerpt}
                      </p>
                      <span className="inline-flex items-center gap-1 text-[#0f4c81] text-sm font-medium mt-3 group-hover:gap-2 transition-all">
                        閱讀全文 <ArrowRight size={14} />
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* 右側：Sidebar (Sticky) */}
          <aside className="hidden lg:block" aria-label="文章側邊欄">
            <div className="sticky top-32 space-y-8">
              {/* 作者/品牌簡介 */}
              <div className="bg-gray-50 rounded-2xl p-6 border border-gray-100">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 bg-[#0f4c81] rounded-full flex items-center justify-center text-white font-bold text-xl flex-shrink-0">
                    A
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-800">ADWire Team</h4>
                    <p className="text-xs text-gray-500">
                      Growth Marketing Experts
                    </p>
                  </div>
                </div>
                <p className="text-sm text-gray-600 mb-4 leading-relaxed">
                  香港軟件、AI 及數碼增長方案供應商，專注把業務需求轉化為可落實的系統與搜尋增長方案。已服務 52 個香港品牌，累積 16 個可公開查閱案例。
                </p>
                <div className="flex gap-2">
                  <ShareButton title={post.title} />
                </div>
              </div>

              {/* 文章資訊摘要 */}
              <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
                <h4 className="font-bold text-gray-800 mb-4 text-sm uppercase tracking-wider text-gray-400">
                  文章資訊
                </h4>
                <ul className="space-y-3 text-sm">
                  <li className="flex justify-between">
                    <span className="text-gray-500">發布日期</span>
                    <span className="font-medium text-gray-700">{post.date}</span>
                  </li>
                  <li className="flex justify-between">
                    <span className="text-gray-500">閱讀時間</span>
                    <span className="font-medium text-gray-700">{post.readTime}</span>
                  </li>
                  <li className="flex justify-between">
                    <span className="text-gray-500">分類</span>
                    <span className="font-medium text-[#f5a623]">{post.category}</span>
                  </li>
                </ul>
              </div>

              {/* 服務導航 */}
              <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
                <h4 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
                  <Tag size={18} className="text-[#f5a623]" /> 熱門服務
                </h4>
                <ul className="space-y-3">
                  {relatedServices(post.slug, post.category).map(({ href, label }) => (
                    <li key={href}>
                      <Link
                        href={href}
                        className="flex items-center justify-between text-gray-600 hover:text-[#0f4c81] group py-1"
                      >
                        <span className="text-sm">{label}</span>
                        <ArrowRight
                          size={14}
                          className="opacity-0 group-hover:opacity-100 transition-opacity text-[#f5a623]"
                        />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              {/* 側邊欄 CTA */}
              <div className="bg-gradient-to-br from-[#0f4c81] to-[#1a5f9a] rounded-2xl p-6 text-white text-center">
                <h4 className="font-bold text-xl mb-2">需要專業協助？</h4>
                <p className="text-sm text-blue-100 mb-6 leading-relaxed">
                  立即預約免費諮詢，讓我們為你的業務增長提供建議。
                </p>
                <Link
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full bg-[#f5a623] text-white py-3 rounded-xl font-bold hover:bg-[#e09612] transition-colors mb-3 text-sm"
                >
                  WhatsApp 即時咨詢
                </Link>
                <Link
                  href="/contact/"
                  className="block w-full bg-white/10 border border-white/20 text-white py-3 rounded-xl font-bold hover:bg-white/20 transition-colors text-sm"
                >
                  填寫查詢表格
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </article>

      <ContactSection />
      <Footer />
    </div>
  );
}
