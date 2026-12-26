/**
 * Data Resolver — API 增補 + 本地 Fallback（MERGE 模式）
 *
 * 此模組在 Next.js Build Time 運行：
 * 1. 嘗試從 Admin API 拉取最新數據
 * 2. 將 API 數據【合併】落本地硬編碼數據之上（而非取代）
 *
 * 合併規則（重要）：
 * - 同 slug → API（後台）版本覆蓋本地版本，並保留原本位置
 * - API 獨有（後台新增）→ blog 會置頂（新文章自然成為 featured），
 *   品牌／作品集附加於尾
 * - 本地獨有 → 一律保留
 *
 * 為何要合併而唔係取代：
 * 舊版邏輯係「API 有嘢就完全用 API」。一旦後台只有一篇新文章，
 * 其餘本地文章就會由網站消失。合併模式令後台內容永遠只會【增加】，
 * 唔會令現有內容「被消失」。
 */

import { businessGuides } from "./business-guides";
import { withEditorialPhotos } from "./threads-editorial";
import { fetchBrands, fetchBlogPosts, fetchPortfolioCases } from './api-client';
import { blogPosts as existingBlogPosts, type BlogPost } from './blogData';
import { portfolioCases as fallbackPortfolioCases, RETIRED_PORTFOLIO_SLUGS, type PortfolioCase } from './portfolioData';
import { portfolioExtendedData as fallbackExtendedData, type CaseExtendedData } from './portfolioExtendedData';
import { ICON_MAP, DEFAULT_ICON } from './icon-map';
import { normalizeSeoTitle } from './seo-title';
import type { SerializablePortfolioCase } from './admin-types';

// ── 品牌列表 ─────────────────────────────────────────────────────────────
const fallbackBlogPosts = [...businessGuides, ...existingBlogPosts];
let cachedBrands: string[] | null = null;

const FALLBACK_BRANDS: string[] = [
  "AURA TRESS 髮研", "FineNutri 斐萃", "HON'S Chinese Medicine Centre",
  "彤肌研 Jasper Beauty", "康倫中醫診所", "Time Universe",
  "YOROKOBI 天之悅", "HEYAMI", "NovaLend",
  "Deep Blue CPA 深藍會計師", "南田貿易 South Field", "OneOne HK", "通渠家",
  "Morning Global", "Wellness Service", "寵之花園",
  "雲峰信貸", "千輝財務", "東京財務",
  "HERFACE", "ToLove", "PEKO Beauty",
  "MEDSKIN PLUS+ 美學中心", "My Cash Credit", "AllAboutBeaut",
  "The Ritz-Carlton", "Kirin Ichiban",
  "7-Eleven", "Mister Donut", "Matsuya",
  "Miki House", "Kerry Hotel", "Hotel ICON",
  "義務工作發展局（AVS）", "HKWS", "Organicmom",
  "隨傳隨借", "Nuva", "SurrFACE",
  "WISDOM", "Global32", "Envirosafe",
  "Skinpro", "Meta Beauty Lab", "Wonder Lens",
  "Barebooby", "永記渠務工程", "N Creative",
  "effect.", "Eco Pro", "H$ Credit",
  "Quantum Matrix", "KM. Fiber", "千葉願",
  "Sometimes lab",
];

/** 後台 brands 表未改名前嘅舊名 → 現行對外名稱（負責人 2026-10-25 指示 NovaLend 唔再加「智本信貸」） */
const BRAND_RENAMES: Record<string, string> = {
  "novalend 智本信貸": "NovaLend",
};

/** 負責人指示不可對外顯示之品牌（同時阻擋後台 brands.php 回流） */
const EXCLUDED_BRANDS = new Set(["rakuten", "rakuten 樂天", "樂天"]);

export async function getBrands(): Promise<string[]> {
  if (cachedBrands) return cachedBrands;

  const baseBrands = FALLBACK_BRANDS.filter(
    (b) => !EXCLUDED_BRANDS.has(b.trim().toLowerCase())
  );
  const apiBrands = await fetchBrands();

  if (!apiBrands || apiBrands.length === 0) {
    cachedBrands = baseBrands;
    return cachedBrands;
  }

  // 合併：本地次序為底，後台新增嘅附加於尾（去除重複及不可公開品牌）
  const seen = new Set(baseBrands.map((b) => b.trim().toLowerCase()));
  const merged = [...baseBrands];
  for (const b of apiBrands) {
    const raw = (b ?? '').trim();
    if (!raw) continue;
    const rawLower = raw.toLowerCase();
    if (EXCLUDED_BRANDS.has(rawLower)) continue;
    const name = BRAND_RENAMES[rawLower] ?? raw;
    const key = name.toLowerCase();
    if (EXCLUDED_BRANDS.has(key) || seen.has(key)) continue;
    seen.add(key);
    merged.push(name);
  }
  cachedBrands = merged;
  return cachedBrands;
}

// ── Blog 文章 ────────────────────────────────────────────────────────────
let cachedBlogPosts: BlogPost[] | null = null;

/** 文章摘要：列表頁／卡片只需要這些欄位，唔含完整內容（避免整套文章 HTML 進入客戶端 bundle） */
export type BlogPostSummary = Omit<BlogPost, "content">;

function toSummary(p: BlogPost): BlogPostSummary {
  const { content: _omit, ...rest } = p;
  return rest;
}

/**
 * 文章摘要列表（不含 content）
 * ⚠️ 唔可以改成回傳完整文章：BlogSection / BlogContent 係 client component，
 *    完整 content 會被打包入 JS chunk，令全站每頁多下載約 660 KB。
 */
export async function getBlogPosts(): Promise<BlogPostSummary[]> {
  const full = await getAllBlogPosts();
  return full.map(toSummary);
}

/** 完整文章列表（含 content）— 只可在 server component 使用 */
export async function getAllBlogPosts(): Promise<BlogPost[]> {
  if (cachedBlogPosts) return cachedBlogPosts;

  const apiPosts = await fetchBlogPosts();

  if (!apiPosts || apiPosts.length === 0) {
    cachedBlogPosts = fallbackBlogPosts.map(withEditorialPhotos);
    return cachedBlogPosts;
  }

  const mapped: BlogPost[] = apiPosts.map((post) => ({
    id: post.id,
    slug: post.slug,
    // 後台標題可能已含品牌尾綴，而 layout template 會再加一次 → 先移除
    title: normalizeSeoTitle(post.title),
    excerpt: post.excerpt,
    date: post.date,
    category: post.category,
    readTime: post.readTime,
    imageColor: post.imageColor,
    image: post.image || undefined,
    content: post.content,
    tags: post.tags,
    updatedAt: post.updatedAt || undefined,
  }));

  const apiBySlug = new Map(mapped.map((p) => [p.slug, p]));
  const repoSlugs = new Set(fallbackBlogPosts.map((p) => p.slug));

  // 1) 本地文章：保留原位置，後台有同 slug 就覆蓋
  const merged = fallbackBlogPosts.map((p) => apiBySlug.get(p.slug) ?? p);

  // 2) 後台獨有嘅新文章：置頂（新文章自然成為 featured），日期新→舊
  const added = mapped
    .filter((p) => !repoSlugs.has(p.slug))
    .sort((a, b) => String(b.date ?? '').localeCompare(String(a.date ?? '')));

  cachedBlogPosts = [...added, ...merged].map(withEditorialPhotos);
  return cachedBlogPosts;
}

/** 單篇文章（含 content）— 供文章頁 server component 使用 */
export async function getBlogPostBySlug(slug: string): Promise<BlogPost | undefined> {
  const all = await getAllBlogPosts();
  return all.find((p) => p.slug === slug);
}

// ── Portfolio 案例（可序列化版本，用於 Server→Client Props 傳遞）──────────
let cachedSerializableCases: SerializablePortfolioCase[] | null = null;

export async function getSerializablePortfolioCases(): Promise<SerializablePortfolioCase[]> {
  if (cachedSerializableCases) return cachedSerializableCases;

  // 本地版本先轉換（icon → iconName）
  const fallbackSerializable: SerializablePortfolioCase[] = fallbackPortfolioCases.map((c) => {
    let iconName = 'Users';
    for (const [name, component] of Object.entries(ICON_MAP)) {
      if (component === c.icon) {
        iconName = name;
        break;
      }
    }
    const { icon, ...rest } = c;
    return {
      ...rest,
      iconName,
    };
  });

  const apiCases = await fetchPortfolioCases();

  if (!apiCases || apiCases.length === 0) {
    cachedSerializableCases = fallbackSerializable;
    return cachedSerializableCases;
  }

  const mapped: SerializablePortfolioCase[] = apiCases
    .filter((c) => !RETIRED_PORTFOLIO_SLUGS.has(c.slug))
    .map((c) => ({
    id: c.id,
    slug: c.slug,
    title: c.title,
    category: c.category,
    displayCategory: c.displayCategory,
    industry: c.industry,
    duration: c.duration,
    services: c.services,
    shortDescription: c.shortDescription,
    fullDescription: c.fullDescription,
    challenge: c.challenge,
    solution: c.solution,
    outcome: c.outcome,
    stats: c.stats,
    statLabel: c.statLabel,
    resultMetrics: c.resultMetrics,
    processSteps: c.processSteps,
    testimonial: c.testimonial,
    iconName: c.iconName, // 字串，可序列化
    color: c.color,
    accentColor: c.accentColor,
    tags: c.tags,
    image: c.image,
    alt: c.alt,
    // 同上：後台 seoTitle 可能已含品牌尾綴（曾見 16 頁重複），先移除
    seoTitle: normalizeSeoTitle(c.seoTitle),
    seoDescription: c.seoDescription,
  }));

  const apiBySlug = new Map(mapped.map((c) => [c.slug, c]));
  const repoSlugs = new Set(fallbackSerializable.map((c) => c.slug));

  // 本地次序為底（後台同 slug 覆蓋），後台新增嘅附加於尾
  const merged = fallbackSerializable.map((c) => apiBySlug.get(c.slug) ?? c);
  const added = mapped.filter((c) => !repoSlugs.has(c.slug));

  cachedSerializableCases = [...merged, ...added];
  return cachedSerializableCases;
}

// ── Portfolio 案例（含 LucideIcon，僅供 Client Component 內部使用）────────
let cachedPortfolioCases: PortfolioCase[] | null = null;

export async function getPortfolioCases(): Promise<PortfolioCase[]> {
  if (cachedPortfolioCases) return cachedPortfolioCases;

  const serializableCases = await getSerializablePortfolioCases();
  cachedPortfolioCases = serializableCases.map((c) => ({
    ...c,
    icon: ICON_MAP[c.iconName] || DEFAULT_ICON,
  })) as PortfolioCase[];
  return cachedPortfolioCases;
}

// ── Portfolio 擴展數據（FAQ + Before/After）─────────────────────────────────
let cachedExtendedData: Record<string, CaseExtendedData> | null = null;

export async function getPortfolioExtendedData(): Promise<Record<string, CaseExtendedData>> {
  if (cachedExtendedData) return cachedExtendedData;

  const apiCases = await fetchPortfolioCases();

  if (!apiCases || apiCases.length === 0) {
    cachedExtendedData = fallbackExtendedData;
    return cachedExtendedData;
  }

  // 合併：本地擴展數據為底，後台有同 slug 就覆蓋（忽略已退場舊案例），後台獨有嘅新增
  const merged: Record<string, CaseExtendedData> = { ...fallbackExtendedData };
  for (const c of apiCases) {
    if (RETIRED_PORTFOLIO_SLUGS.has(c.slug)) continue;
    if (c.faqs && c.faqs.length > 0) {
      merged[c.slug] = {
        geoSummary: c.geoSummary,
        faqs: c.faqs,
        beforeAfter: c.beforeAfter,
      };
    }
  }
  cachedExtendedData = merged;
  return cachedExtendedData;
}

// ── 清除快取（用於 Build Time 重新拉取）───────────────────────────────────
export function clearCache(): void {
  cachedBrands = null;
  cachedBlogPosts = null;
  cachedPortfolioCases = null;
  cachedSerializableCases = null;
  cachedExtendedData = null;
}
