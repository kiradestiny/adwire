import { MetadataRoute } from 'next'
import { getBlogPosts, getSerializablePortfolioCases } from '@/lib/data-resolver'
import { isCanonicalSlug } from '@/lib/blog-canonical'
import { SERVICE_PAGE_LAST_UPDATED } from '@/lib/service-page-dates'

export const dynamic = 'force-static'

// [FIX #7] 提升至模組 scope，避免每次呼叫函數時重新定義
interface RouteConfig {
  url: string
  lastModified?: Date | string
  changeFrequency: 'always' | 'hourly' | 'daily' | 'weekly' | 'monthly' | 'yearly' | 'never'
  priority: number
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = 'https://adwire.com.hk'

  // ── 上次重大更新日期 ────────────────────────────────────────────
  const SITE_LAST_UPDATED     = '2026-09-20'  // 2026-09 網站定位及 SEO 優化批次
  const BLOG_LAST_UPDATED     = '2026-09-20'  // 文章模板及內容更新
  const SERVICE_LAST_UPDATED  = '2026-09-20'  // 服務頁面定位、交付內容及 Schema 更新
  const LEGAL_LAST_UPDATED    = '2025-01-01'  // 法律條款未變更（誠實值：內容確實未改）
  const PORTFOLIO_LAST_UPDATED = '2026-09-24' // 2026-09-24 見證資料匿名化（16 個案例）
  const ASSESSMENT_LAST_UPDATED = '2026-10-26' // 2026-10-26 /start/ 問卷改版（角色題、結果頁直接留資料）
  const PORTFOLIO_REVAMP       = '2026-10-25'   // 2026-10-25 成功案例改版（PR #3–#5）
  const HUB_REFRESH            = '2026-10-26'   // 2026-10-26 首頁、服務總覽、Blog 列表版面重整
  const TRUST_PAGES_ADDED      = '2026-10-24'   // 2026-10-24 新增技術棧／交付／安全／保固頁

  // 逐頁 lastmod 覆寫：只對「確實於該日改動過」的頁面設新日期。
  // 唔可以全站一齊推日期 —— Google 對 lastmod 的信任建基於準確性，
  // 造假日期會令整個 sitemap 的 lastmod 被忽略。

  // 1. 核心頁面 (Core Pages) — 最高優先級
  const coreRoutes: RouteConfig[] = [
    {
      // [FIX #6] 首頁改用 '/' → 生成 https://adwire.com.hk/（含 trailing slash）
      // 與 .htaccess 301 最終 canonical URL 一致，避免 GSC 將兩者視為不同頁面
      url: '/',                        // 首頁：新增 FAQ Section、ComparisonTable、Schema
      lastModified: HUB_REFRESH,
      changeFrequency: 'weekly',
      priority: 1.0,
    },
    {
      url: '/services/',
      lastModified: HUB_REFRESH,
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: '/portfolio/',
      lastModified: PORTFOLIO_REVAMP,
      changeFrequency: 'monthly',
      priority: 0.85,
    },
    {
      url: '/blog/',                    // Blog：新增 4 篇 2026 年深度文章
      lastModified: HUB_REFRESH,
      changeFrequency: 'weekly',
      priority: 0.85,
    },
    {
      url: '/about/',
      lastModified: SERVICE_LAST_UPDATED,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: '/contact/',
      lastModified: SITE_LAST_UPDATED,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: '/start/',                   // 需求評估短問卷：由首頁主 CTA 進入
      lastModified: ASSESSMENT_LAST_UPDATED,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: '/seo-geo-check/',           // 免費網站 SEO 及 GEO 快速自檢工具 v1
      lastModified: '2026-12-10',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: '/ai-visibility-check/',     // 免費 AI 品牌可見度實時檢查工具
      lastModified: '2026-12-10',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: '/threads-post-check/',      // 免費 Threads 帖文健檢（2026-12-13）
      lastModified: '2026-12-13',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: '/threads-budget-calculator/', // Threads 推廣預算計算器（2026-12-13）
      lastModified: '2026-12-13',
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: '/threads-checklist/',       // 第一次做 Threads 推廣 20 項檢查（2026-12-13）
      lastModified: '2026-12-13',
      changeFrequency: 'monthly',
      priority: 0.6,
    },
  ]

  // 2. 服務子頁面 (Service Pages) — 高優先級
  const serviceRoutes: RouteConfig[] = [
    { url: '/services/kol/',        lastModified: SERVICE_LAST_UPDATED },
    { url: '/services/threads-seeding/', lastModified: SERVICE_LAST_UPDATED },
    { url: '/services/video/',      lastModified: SERVICE_LAST_UPDATED },
    { url: '/services/production/', lastModified: SERVICE_LAST_UPDATED },
    { url: '/services/social/',     lastModified: SERVICE_LAST_UPDATED },
    { url: '/services/ads/',        lastModified: SERVICE_LAST_UPDATED },
    { url: '/services/seo/',        lastModified: SERVICE_LAST_UPDATED },
    { url: '/services/geo/',        lastModified: SERVICE_LAST_UPDATED },
    { url: '/services/web/',        lastModified: SERVICE_LAST_UPDATED },
    { url: '/services/ecommerce/',  lastModified: SERVICE_LAST_UPDATED },
    { url: '/services/system/',     lastModified: SERVICE_LAST_UPDATED },
    { url: '/services/automation/', lastModified: SERVICE_LAST_UPDATED },
    { url: '/services/ai/',         lastModified: SERVICE_LAST_UPDATED },
    { url: '/services/ai-agency/',  lastModified: SERVICE_LAST_UPDATED },
    { url: '/services/china-market/',      lastModified: SERVICE_LAST_UPDATED },
    { url: '/services/hong-kong-market/',  lastModified: SERVICE_LAST_UPDATED },
    { url: '/services/bud-fund/',          lastModified: SERVICE_LAST_UPDATED },
    { url: '/services/dtspp/',             lastModified: SERVICE_LAST_UPDATED },
    { url: '/services/ngo-system/',        lastModified: SERVICE_LAST_UPDATED },
    { url: '/services/ai-training/',       lastModified: SERVICE_LAST_UPDATED },
    { url: '/services/enterprise/',        lastModified: SERVICE_LAST_UPDATED },
    { url: '/services/ai-video/',          lastModified: SERVICE_LAST_UPDATED },
    { url: '/services/whatsapp-api/',      lastModified: SERVICE_LAST_UPDATED },
    { url: '/services/crm-erp/',           lastModified: SERVICE_LAST_UPDATED },
    { url: '/services/pos-system/',        lastModified: SERVICE_LAST_UPDATED },
    { url: '/services/membership-system/', lastModified: SERVICE_LAST_UPDATED },
    { url: '/services/property-management-system/', lastModified: SERVICE_LAST_UPDATED },
    { url: '/services/education/',         lastModified: SERVICE_LAST_UPDATED },
    { url: '/services/consulting/',        lastModified: SERVICE_LAST_UPDATED },
    { url: '/services/healthcare/',        lastModified: SERVICE_LAST_UPDATED },
  ].map((route) => ({
    ...route,
    lastModified: SERVICE_PAGE_LAST_UPDATED[route.url] ?? route.lastModified,
    changeFrequency: 'monthly' as RouteConfig['changeFrequency'],
    priority: 0.8,
  }))

  // 2b. 採購／技術評估頁（2026-10-24 新增，供企業 IT 與採購審閱）
  const trustRoutes: RouteConfig[] = [
    { url: '/tech-stack/', lastModified: TRUST_PAGES_ADDED },
    { url: '/delivery/',   lastModified: TRUST_PAGES_ADDED },
    { url: '/security/',   lastModified: TRUST_PAGES_ADDED },
    { url: '/warranty/',   lastModified: TRUST_PAGES_ADDED },
    { url: '/vendor-info/', lastModified: '2026-12-14' },
    { url: '/funding/',     lastModified: '2026-12-14' },
    { url: '/ai-governance/', lastModified: '2026-12-14' },
  ].map((route) => ({
    ...route,
    changeFrequency: 'monthly' as RouteConfig['changeFrequency'],
    priority: 0.7,
  }))

  // 3. 法律與其他頁面 (Legal & Misc Pages)
  const legalRoutes: RouteConfig[] = [
    { url: '/privacy/',    lastModified: LEGAL_LAST_UPDATED },
    { url: '/terms/',      lastModified: LEGAL_LAST_UPDATED },
    { url: '/disclaimer/', lastModified: LEGAL_LAST_UPDATED },
  ].map((route) => ({
    ...route,
    changeFrequency: 'yearly' as RouteConfig['changeFrequency'],
    priority: 0.5,
  }))

  // 合併所有靜態路由並格式化 URL
  const staticSitemap = [...coreRoutes, ...serviceRoutes, ...trustRoutes, ...legalRoutes].map((route) => ({
    url: `${baseUrl}${route.url}`,
    lastModified: route.lastModified ?? new Date().toISOString().split('T')[0],
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }))

  // 4. Blog 文章動態頁面 — 自動從 data-resolver 生成
  //    新文章（2026年）優先級提升至 0.8，舊文章保持 0.7
  const blogPosts = await getBlogPosts();
  const allBlogSlugs = blogPosts.map((post) => post.slug);
  // 同一主題若同時存在「帶年份／不帶年份」兩個 slug，非代表版本仍可瀏覽
  // （canonical 已指向代表版），但不應出現在 sitemap，避免信號分裂。
  const canonicalBlogPosts = blogPosts.filter((post) => isCanonicalSlug(post.slug, allBlogSlugs));
  const blogSitemap = canonicalBlogPosts.map((post) => {
    const postYear = new Date(post.date).getFullYear()
    const isRecent = postYear >= 2026
    // 以實際最後更新日為準（後台 updatedAt），無則用發佈日
    const lastUpdated = post.updatedAt ? post.updatedAt.slice(0, 10) : post.date
    return {
      url: `${baseUrl}/blog/${post.slug}/`,
      lastModified: new Date(lastUpdated),
      changeFrequency: 'monthly' as const,
      priority: isRecent ? 0.8 : 0.7,
    }
  })

  // 5. Portfolio 案例內頁 (Case Study Pages)
  const portfolioCases = await getSerializablePortfolioCases();
  const portfolioSitemap = portfolioCases.map((caseItem) => ({
    url: `${baseUrl}/portfolio/${caseItem.slug}/`,
    lastModified: PORTFOLIO_LAST_UPDATED,
    changeFrequency: 'monthly' as const,
    priority: 0.75,
  }))

  return [...staticSitemap, ...blogSitemap, ...portfolioSitemap]
}
