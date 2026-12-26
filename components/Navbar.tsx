"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useEffect, useRef, useId } from "react";
import { usePathname } from "next/navigation";
import {
  Menu, X, ChevronDown, ChevronRight, ArrowLeft,
  Facebook, Instagram, Linkedin, Send, Zap,
  Cpu, Database, Receipt, Gift, Building, MonitorSmartphone, ShoppingCart,
  Sparkles, Handshake, Workflow, MessageCircle, GraduationCap,
  Search, BrainCircuit, TrendingUp, Smartphone, AtSign, Star, Clapperboard, Film, Camera, Globe, MapPin,
  Building2, School, Stethoscope, HeartHandshake, Landmark, Banknote, Puzzle, Compass,
  ScanSearch, ClipboardCheck, Calculator, Layers, Bot, Megaphone,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { getWhatsAppUrl } from "@/lib/site-config";

/* ─────────────────────────────────────────────
   靜態資料（模組作用域，避免每次 render 重建）
───────────────────────────────────────────── */
/* 服務選單分組（2026-12-14 重整）
   以客人「想解決咩問題」分 6 組，中文組名 + 一句說明；每項服務有一句描述，
   令客人唔使逐個撳入去先知係咩。所有服務 URL 保留（/services/web/#pricing 由網頁設計頁進入）。 */
type NavService = { name: string; href: string; desc: string; icon: LucideIcon };
type NavGroup = { id: string; label: string; desc: string; icon: LucideIcon; links: NavService[] };

const serviceGroups: NavGroup[] = [
  {
    id: "system", label: "系統及網站開發", desc: "系統、App、網站、網店", icon: Layers,
    links: [
      { name: "系統及 App 開發",   href: "/services/system/",     desc: "訂造內部系統及手機 App", icon: Cpu },
      { name: "CRM 及 ERP 系統", href: "/services/crm-erp/",    desc: "Odoo、HubSpot、Dynamics 365", icon: Database },
      { name: "POS 系統對接",       href: "/services/pos-system/", desc: "收銀、庫存及網店同步", icon: Receipt },
      { name: "會員系統",           href: "/services/membership-system/", desc: "積分、優惠券、會員分級", icon: Gift },
      { name: "物業管理系統",       href: "/services/property-management-system/", desc: "管理費、維修、住戶通知", icon: Building },
      { name: "網頁設計及開發",     href: "/services/web/",        desc: "企業官網及收費方案", icon: MonitorSmartphone },
      { name: "網店及電商開發",     href: "/services/ecommerce/",  desc: "Shopify 及訂造網店", icon: ShoppingCart },
    ],
  },
  {
    id: "ai", label: "AI 及自動化", desc: "AI 工具、自動化、培訓", icon: Bot,
    links: [
      { name: "AI 解決方案",        href: "/services/ai/",           desc: "AI 助手、知識庫、文件處理", icon: Sparkles },
      { name: "AI Agency 服務",     href: "/services/ai-agency/",    desc: "長期 AI 導入夥伴", icon: Handshake },
      { name: "企業流程自動化",     href: "/services/automation/",   desc: "n8n、Make、減少重複工序", icon: Workflow },
      { name: "WhatsApp Business API", href: "/services/whatsapp-api/", desc: "自動回覆、分流、接 CRM", icon: MessageCircle },
      { name: "企業 AI 培訓",       href: "/services/ai-training/",  desc: "Copilot 及 AI 工作坊", icon: GraduationCap },
    ],
  },
  {
    id: "search", label: "SEO 及 GEO", desc: "Google 及 AI 搜尋曝光", icon: Search,
    links: [
      { name: "SEO 搜尋引擎優化",   href: "/services/seo/", desc: "Google 自然排名及流量", icon: Search },
      { name: "GEO 優化服務", href: "/services/geo/", desc: "令 ChatGPT、Gemini 提到你", icon: BrainCircuit },
    ],
  },
  {
    id: "marketing", label: "營銷及內容製作", desc: "廣告、社交、KOL、影片", icon: Megaphone,
    links: [
      { name: "Google 及 Meta 廣告",       href: "/services/ads/",             desc: "Meta、Google 廣告代操", icon: TrendingUp },
      { name: "社交媒體管理",       href: "/services/social/",          desc: "IG、Facebook 內容經營", icon: Smartphone },
      { name: "Threads 打手及 Seeding", href: "/services/threads-seeding/", desc: "真人帳號話題推廣", icon: AtSign },
      { name: "KOL 推廣",       href: "/services/kol/",             desc: "KOL／KOC 招募及合作", icon: Star },
      { name: "短片製作",           href: "/services/video/",           desc: "Reels、TikTok、廣告短片", icon: Clapperboard },
      { name: "AI 影片製作",        href: "/services/ai-video/",        desc: "AI 廣告片及微電影", icon: Film },
      { name: "影片製作及商業攝影",           href: "/services/production/",      desc: "企業影片、產品及活動拍攝", icon: Camera },
      { name: "小紅書及中國市場",   href: "/services/china-market/",    desc: "小紅書專業號及推廣", icon: Globe },
      { name: "香港市場在地化推廣", href: "/services/hong-kong-market/", desc: "外地品牌進入香港", icon: MapPin },
    ],
  },
  {
    id: "industry", label: "行業及機構方案", desc: "企業、學校、診所、NGO", icon: Building2,
    links: [
      { name: "企業及集團",     href: "/services/enterprise/", desc: "系統整合、SSO、採購文件", icon: Building2 },
      { name: "學校及教育機構", href: "/services/education/",  desc: "QEF 及校務系統", icon: School },
      { name: "診所及醫療機構", href: "/services/healthcare/", desc: "預約、病歷及推廣", icon: Stethoscope },
      { name: "NGO 及社福機構", href: "/services/ngo-system/", desc: "會員、義工系統，社署專項基金", icon: HeartHandshake },
    ],
  },
  {
    id: "funding", label: "資助及顧問", desc: "政府資助及企業顧問", icon: Landmark,
    links: [
      { name: "機構資助總覽",       href: "/funding/",             desc: "BUD、QEF、社署基金等一覽", icon: Landmark },
      { name: "BUD 專項基金供應商", href: "/services/bud-fund/",   desc: "按 BUD 要求分項報價", icon: Banknote },
      { name: "數碼轉型支援先導計劃 2.0", href: "/services/dtspp/", desc: "DTSPP 2.0 最新進度", icon: Puzzle },
      { name: "企業顧問服務",       href: "/services/consulting/", desc: "數碼轉型及增長策略", icon: Compass },
    ],
  },
];

/* 免費工具（選單底部一行，唔佔服務分組位置） */
const freeTools: { name: string; href: string; icon: LucideIcon }[] = [
  { name: "SEO／GEO 免費自檢",  href: "/seo-geo-check/",             icon: ScanSearch },
  { name: "Threads 帖文健檢",   href: "/threads-post-check/",        icon: ClipboardCheck },
  { name: "Threads 預算計算器", href: "/threads-budget-calculator/", icon: Calculator },
];

const waLink = getWhatsAppUrl("Hello ADWire, 我想查詢增長方案");

/* ⚠️ LinkedIn 必須用公開公司頁。曾誤用 /admin/dashboard/（管理後台），
   客人點擊會撞登入牆 —— 2026-09-21 修正（Footer 同樣已修）。 */
const socialLinks = [
  { href: "https://www.facebook.com/profile.php?id=61575126092859", label: "Facebook",  Icon: Facebook  },
  { href: "https://www.instagram.com/adwire_official/",             label: "Instagram", Icon: Instagram },
  { href: "https://www.linkedin.com/company/adwirehk/", label: "LinkedIn", Icon: Linkedin },
];

/* ─────────────────────────────────────────────
   型別
───────────────────────────────────────────── */
type Variant = "light" | "dark";

interface NavContentProps {
  variant: Variant;
  onMobileOpen: () => void;
}

/* ─────────────────────────────────────────────
   共用子元件
───────────────────────────────────────────── */
function NavLink({
  href,
  dark,
  children,
}: {
  href: string;
  dark: boolean;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      prefetch={false}
      className={`relative group font-medium transition-colors duration-200 py-2 ${
        dark
          ? "text-white/80 hover:text-white"
          : "text-gray-600 hover:text-[#0f4c81]"
      }`}
    >
      {children}
      {/* 底部滑入線 */}
      <span
        className={`absolute bottom-0 left-0 w-full h-0.5 scale-x-0 group-hover:scale-x-100
          transition-transform duration-300 origin-left
          ${dark ? "bg-white/60" : "bg-[#0f4c81]"}`}
      />
    </Link>
  );
}

function SocialBtn({
  href,
  label,
  dark,
  children,
}: {
  href: string;
  label: string;
  dark: boolean;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      aria-label={label}
      target="_blank"
      rel="noopener noreferrer"
      className={`p-2 rounded-full transition-all duration-200 ${
        dark
          ? "text-white/60 hover:text-white hover:bg-white/10"
          : "text-gray-400 hover:text-[#0f4c81] hover:bg-gray-100"
      }`}
    >
      {children}
    </a>
  );
}

function MobileNavLink({
  href,
  onClick,
  children,
}: {
  href: string;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      onClick={onClick}
      prefetch={false}
      className="group flex items-center justify-between text-2xl font-bold
        text-[#0f4c81] hover:text-[#f5a623] transition-colors duration-200 py-2"
    >
      <span className="group-hover:translate-x-2 transition-transform duration-200">
        {children}
      </span>
      <ChevronRight
        size={20}
        className="opacity-0 -translate-x-3 group-hover:opacity-100 group-hover:translate-x-0
          transition-all duration-200 text-[#f5a623]"
      />
    </Link>
  );
}

/* ─────────────────────────────────────────────
   桌面服務 mega menu：左邊 6 個分類，右邊顯示該分類服務
   - 滑鼠停留 80ms 先切換分類，避免斜向移去右邊時誤切
   - 鍵盤：Tab 到分類即切換
───────────────────────────────────────────── */
function DesktopServicesPanel({ dark }: { dark: boolean }) {
  const [active, setActive] = useState(serviceGroups[0].id);
  const timer = useRef<number | null>(null);
  const group = serviceGroups.find((g) => g.id === active) ?? serviceGroups[0];
  const tabBase = useId();

  const hoverTo = (id: string) => {
    if (timer.current) window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setActive(id), 80);
  };
  const cancelHover = () => {
    if (timer.current) window.clearTimeout(timer.current);
  };
  useEffect(() => () => { if (timer.current) window.clearTimeout(timer.current); }, []);

  const muted = dark ? "text-white/55" : "text-gray-500";
  return (
    <div>
      <div className="grid grid-cols-[250px_1fr]">
        {/* 左：分類 */}
        <div
          role="tablist"
          aria-orientation="vertical"
          aria-label="服務分類"
          className={`p-3 flex flex-col gap-1 border-r rounded-tl-2xl ${dark ? "border-white/10 bg-white/[0.03]" : "border-[#0f4c81]/10 bg-[#0f4c81]/[0.03]"}`}
          onMouseLeave={cancelHover}
        >
          {serviceGroups.map((g) => {
            const on = g.id === group.id;
            const Icon = g.icon;
            return (
              <button
                key={g.id}
                type="button"
                role="tab"
                id={`${tabBase}-tab-${g.id}`}
                aria-selected={on}
                aria-controls={`${tabBase}-panel`}
                onMouseEnter={() => hoverTo(g.id)}
                onFocus={() => setActive(g.id)}
                onClick={() => setActive(g.id)}
                className={`flex items-center gap-3 w-full text-left px-3 py-2.5 rounded-xl transition-colors duration-150 ${
                  on
                    ? dark ? "bg-white/12 text-white" : "bg-white text-[#0f4c81] shadow-sm"
                    : dark ? "text-white/75 hover:bg-white/[0.06]" : "text-gray-600 hover:bg-white/70"
                }`}
              >
                <span className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${
                  on ? "bg-[#f5a623]/15 text-[#f5a623]" : dark ? "bg-white/10 text-white/70" : "bg-[#0f4c81]/[0.07] text-[#0f4c81]"
                }`}>
                  <Icon size={16} />
                </span>
                <span className="flex-1 min-w-0">
                  <span className="block text-sm font-semibold leading-tight">{g.label}</span>
                  <span className={`block text-[11px] leading-tight mt-0.5 ${muted}`}>{g.desc}</span>
                </span>
                <ChevronRight size={14} className={on ? "text-[#f5a623]" : "opacity-0"} />
              </button>
            );
          })}
        </div>

        {/* 右：該分類服務 */}
        <div
          role="tabpanel"
          id={`${tabBase}-panel`}
          aria-labelledby={`${tabBase}-tab-${group.id}`}
          className="p-4"
        >
          <p className={`px-2 pb-2 text-xs font-bold tracking-wide ${dark ? "text-white/50" : "text-gray-400"}`}>
            {group.label}・{group.links.length} 項服務
          </p>
          <div className="grid grid-cols-2 gap-1">
            {group.links.map((link) => {
              const Icon = link.icon;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  prefetch={false}
                  className={`group/item flex items-start gap-3 px-2.5 py-2.5 rounded-xl transition-colors duration-150 ${
                    dark ? "hover:bg-white/10" : "hover:bg-[#0f4c81]/[0.06]"
                  }`}
                >
                  <span className={`mt-0.5 w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${
                    dark ? "bg-white/10 text-white/80" : "bg-[#0f4c81]/[0.07] text-[#0f4c81]"
                  }`}>
                    <Icon size={16} />
                  </span>
                  <span className="min-w-0">
                    <span className={`block text-sm font-semibold leading-snug ${
                      dark ? "text-white group-hover/item:text-[#f5a623]" : "text-gray-800 group-hover/item:text-[#0f4c81]"
                    }`}>{link.name}</span>
                    <span className={`block text-xs leading-snug mt-0.5 ${muted}`}>{link.desc}</span>
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </div>

      {/* 底部：免費工具 + 唔知揀邊項 + 全部服務 */}
      <div className={`flex items-center gap-2 px-4 py-3 border-t ${dark ? "border-white/10" : "border-[#0f4c81]/10"}`}>
        <span className={`text-[11px] font-bold mr-1 ${dark ? "text-white/50" : "text-gray-400"}`}>免費工具</span>
        {freeTools.map(({ name, href, icon: Icon }) => (
          <Link
            key={href}
            href={href}
            prefetch={false}
            className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-full text-xs font-medium transition-colors ${
              dark ? "bg-white/10 text-white/80 hover:bg-white/15 hover:text-white" : "bg-[#0f4c81]/[0.06] text-[#0f4c81] hover:bg-[#0f4c81]/[0.12]"
            }`}
          >
            <Icon size={13} />{name}
          </Link>
        ))}
        <span className="flex-1" />
        <Link
          href="/start/"
          prefetch={false}
          className={`text-xs font-semibold ${dark ? "text-[#f5a623] hover:text-white" : "text-[#0f4c81] hover:text-[#f5a623]"}`}
        >
          唔知揀邊項？幫你配對方案
        </Link>
        <Link
          href="/services/"
          prefetch={false}
          className={`ml-2 flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-semibold border transition-colors ${
            dark ? "border-white/25 text-white/80 hover:bg-white/10" : "border-[#0f4c81]/25 text-[#0f4c81] hover:bg-[#0f4c81]/[0.06]"
          }`}
        >
          全部服務<ChevronRight size={12} />
        </Link>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────
   桌面 Nav 內容（light / dark 共用）
───────────────────────────────────────────── */
function NavContent({ variant, onMobileOpen }: NavContentProps) {
  const dark = variant === "dark";
  const pathname = usePathname();

  /* ── 桌面服務下拉：由 React state 控制開關（唔再單靠 CSS :hover）──
     原本只用 group-hover，關閉時子連結仍可被 Tab 到（opacity-0 不阻止焦點）。
     改為 state 驅動：
       - hover / focus 進入時開啟
       - 焦點離開整個下拉區或按 Escape 時關閉，並把焦點還原到觸發連結
       - 關閉時以 inert 令 17 條子連結完全不可聚焦（沿用 Nav A/B 的 inert 模式） */
  const [servicesOpen, setServicesOpen] = useState(false);
  const servicesPanelRef = useRef<HTMLDivElement>(null);
  const servicesTriggerRef = useRef<HTMLAnchorElement>(null);
  const servicesPanelId = useId();
  const closeTimer = useRef<number | null>(null);
  useEffect(() => () => { if (closeTimer.current) window.clearTimeout(closeTimer.current); }, []);

  useEffect(() => {
    if (servicesPanelRef.current) {
      (servicesPanelRef.current as HTMLDivElement & { inert: boolean }).inert = !servicesOpen;
    }
  }, [servicesOpen]);

  /* ── 手機「免費諮詢」按鈕（Navbar.tsx CTA bug）──
     部分頁面（privacy／terms／disclaimer／thank-you／404）沒有 #contact，
     按下去只加 hash、唔會去任何地方。
     SSR 一律輸出 href="/contact/#contact"（無 JS 時本身已經有用）；
     JS 掛載後以 DOM 反映實際情況：
       - 當頁有 #contact → href="#contact"（平滑捲動）
       - 當頁冇 #contact → href="/contact/#contact"（真正去查詢頁）
     用 DOM 直接改屬性（唔用 setState），避免 effect 內同步 setState。 */
  const contactCtaRef = useRef<HTMLAnchorElement>(null);
  useEffect(() => {
    const el = contactCtaRef.current;
    if (!el) return;
    el.setAttribute("href", document.getElementById("contact") ? "#contact" : "/contact/#contact");
  }, [pathname]);

  return (
    <div className="flex justify-between items-center w-full">

      {/* ── Logo ── */}
      <div className="flex-shrink-0">
        <Link href="/" prefetch={false} className="flex items-center">
          <Image
            src="/adwire-logo.webp"
            alt="ADWire"
            width={180}
            height={60}
            className={`h-10 w-auto md:h-12 object-contain
              transition-[filter] duration-300
              ${dark ? "brightness-0 invert" : ""}`}
            priority
          />
        </Link>
      </div>

      {/* ── 桌面選單 ── */}
      <div className="hidden lg:flex items-center gap-6 xl:gap-8">

        {/* 服務下拉 */}
        <div
          className="relative group h-full flex items-center"
          onMouseEnter={() => {
            if (closeTimer.current) window.clearTimeout(closeTimer.current);
            setServicesOpen(true);
          }}
          onMouseLeave={() => {
            // 延遲 200ms 先收起：滑鼠稍為行出面板邊界都唔會即刻消失
            if (closeTimer.current) window.clearTimeout(closeTimer.current);
            closeTimer.current = window.setTimeout(() => setServicesOpen(false), 200);
          }}
          onFocusCapture={() => setServicesOpen(true)}
          onBlurCapture={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setServicesOpen(false);
          }}
          onKeyDown={(e) => {
            if (e.key === "Escape" && servicesOpen) {
              setServicesOpen(false);
              servicesTriggerRef.current?.focus();
            }
          }}
        >
          <Link
            ref={servicesTriggerRef}
            href="/services/"
            prefetch={false}
            aria-haspopup="true"
            aria-expanded={servicesOpen}
            aria-controls={servicesPanelId}
            className={`relative flex items-center gap-1 font-medium transition-colors duration-200 py-2 ${
              dark ? "text-white/80 hover:text-white" : "text-gray-600 hover:text-[#0f4c81]"
            }`}
          >
            服務範疇
            <ChevronDown
              size={14}
              className={`group-hover:rotate-180 transition-transform duration-300 text-[#f5a623] ${
                servicesOpen ? "rotate-180" : ""
              }`}
            />
            <span
              className={`absolute bottom-0 left-0 w-full h-0.5 scale-x-0 group-hover:scale-x-100
                transition-transform duration-300 origin-left
                ${dark ? "bg-white/60" : "bg-[#0f4c81]"}`}
            />
          </Link>

          {/* Dropdown 面板（2026-12-14 改為左分類、右服務嘅 mega menu）
              ✅ 開關由 React state 控制（hover／focus／Escape 皆可）
              ✅ 關閉時 inert：子連結不可聚焦
              ✅ 只用 opacity + translateY（compositor only） */}
          <div
            ref={servicesPanelRef}
            id={servicesPanelId}
            inert={!servicesOpen}
            className={`absolute top-full left-1/2 -translate-x-1/2 w-[min(880px,calc(100vw-48px))] rounded-2xl mt-2
              ${
                servicesOpen
                  ? "opacity-100 pointer-events-auto translate-y-0"
                  : "opacity-0 pointer-events-none translate-y-2"
              }
              transition-[opacity,transform] duration-200 ease-out
              ${dark ? "navbar-dropdown-dark" : "navbar-dropdown-light"}`}
            /* 面板喺 header（有 will-change: opacity）入面，瀏覽器會將 header 當 backdrop root，
               backdrop-filter 模糊唔到背後頁面，背景字會透出嚟。所以底色用接近實色，
               玻璃感由邊框高光、內陰影同漸層負責。 */
            style={{
              background: dark
                ? "linear-gradient(160deg, rgba(10, 20, 46, 0.985) 0%, rgba(6, 12, 30, 0.985) 100%)"
                : "linear-gradient(180deg, rgba(255, 255, 255, 0.99) 0%, rgba(244, 248, 252, 0.99) 100%)",
            }}
          >
            {/* 橋接區：覆蓋觸發連結同面板之間嘅空隙，滑鼠向下移時唔會觸發 mouseleave。
                面板唔可以 overflow-hidden，否則呢個橋接區會被裁走（2026-12-14 hover bug 成因）。 */}
            <div className="absolute -top-4 left-0 w-full h-4 bg-transparent" aria-hidden="true" />
            <DesktopServicesPanel dark={dark} />
          </div>
        </div>

        <NavLink href="/portfolio/" dark={dark}>成功案例</NavLink>
        <NavLink href="/about/"     dark={dark}>關於我們</NavLink>
        <NavLink href="/blog/"      dark={dark}>增長洞察 Blog</NavLink>
        <NavLink href="/contact/"   dark={dark}>聯絡我們</NavLink>

        {/* 分隔線（裝飾性） */}
        <div className={`h-5 w-px mx-1 ${dark ? "bg-white/15" : "bg-gray-200"}`} aria-hidden="true" />

        {/* 社交媒體 */}
        <div className="flex gap-0.5">
          {socialLinks.map(({ href, label, Icon }) => (
            <SocialBtn key={label} href={href} label={label} dark={dark}>
              <Icon size={17} />
            </SocialBtn>
          ))}
        </div>

        {/* WhatsApp CTA */}
        <a
          href={waLink}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="WhatsApp 諮詢"
          className={`ml-1 px-5 py-2 rounded-full font-bold text-sm flex items-center gap-2
            shadow-md hover:shadow-lg hover:-translate-y-0.5 active:scale-95
            transition-all duration-200 ${
            dark
              ? "bg-white text-gray-900 hover:bg-gray-50"
              : "bg-[#25D366] text-white hover:bg-[#20bd5a]"
          }`}
        >
          WhatsApp 諮詢
          <Send size={14} />
        </a>
      </div>

      {/* ── 手機端按鈕 ── */}
      <div className="lg:hidden flex items-center gap-2">
        <a
          ref={contactCtaRef}
          href="/contact/#contact"
          onClick={(e) => {
            // 當頁有 #contact 才即場平滑捲動；否則交由瀏覽器前往 /contact/#contact
            const s = document.getElementById("contact");
            if (s) { e.preventDefault(); s.scrollIntoView({ behavior: "smooth" }); }
          }}
          className={`px-4 py-2 rounded-full text-sm font-bold shadow-md
            flex items-center gap-1.5 active:scale-95 transition-transform duration-150 ${
            dark ? "bg-white text-gray-900" : "bg-[#0f4c81] text-white"
          }`}
        >
          <Send size={13} />
          免費諮詢
        </a>
        <button
          onClick={onMobileOpen}
          aria-label="打開選單"
          className={`p-2 rounded-full transition-colors duration-200 ${
            dark
              ? "text-white hover:bg-white/10"
              : "text-[#0f4c81] hover:bg-gray-100"
          }`}
        >
          <Menu size={26} />
        </button>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────
   主元件
───────────────────────────────────────────── */
export default function Navbar() {
  const [isOpen,             setIsOpen]             = useState(false);
  const [scrolled,           setScrolled]           = useState(false);
  const [mobileGroupId,      setMobileGroupId]      = useState<string | null>(null);
  const mobileGroup = serviceGroups.find((g) => g.id === mobileGroupId) ?? null;
  const mobileScrollRef = useRef<HTMLDivElement>(null);
  const mobileBackRef = useRef<HTMLButtonElement>(null);
  /** 返回第一層時，把焦點還原到剛才撳嘅分類 */
  const lastGroupRef = useRef<string | null>(null);
  const openMobileGroup = (id: string) => {
    lastGroupRef.current = id;
    setMobileGroupId(id);
    mobileScrollRef.current?.scrollTo({ top: 0 });
    window.requestAnimationFrame(() => mobileBackRef.current?.focus());
  };
  const closeMobileGroup = () => {
    setMobileGroupId(null);
    window.requestAnimationFrame(() => {
      const id = lastGroupRef.current;
      if (id) drawerRef.current?.querySelector<HTMLButtonElement>(`[data-group="${id}"]`)?.focus();
    });
  };

  /* ── inert refs：取代 aria-hidden，同時阻止焦點進入隱藏的 nav ──
     aria-hidden 只從 AT 樹隱藏元素，但不阻止鍵盤 focus，
     導致瀏覽器警告 "Blocked aria-hidden on a focused element"。
     inert 屬性同時做到：阻止子元素獲得焦點 + 阻止指針事件 + 從 AT 樹隱藏。  */
  const navARef = useRef<HTMLElement>(null);
  const navBRef = useRef<HTMLDivElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  /** 開啟 Drawer 前的焦點所在元素（通常係漢堡按鈕），關閉時還原焦點 */
  const lastFocusedRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    // 正在淡出（0.32s）的 navbar 延後 360ms 才設 inert：
    // 提早設 inert 會令「仍然見到但撳落去冇反應」的死點擊。
    // 顯示中的 navbar 則立即解除 inert。
    const delay = scrolled ? 360 : 0;
    const t = window.setTimeout(() => {
      if (navARef.current) {
        (navARef.current as HTMLElement & { inert: boolean }).inert = scrolled;
      }
      if (navBRef.current) {
        (navBRef.current as HTMLDivElement & { inert: boolean }).inert = !scrolled;
      }
    }, delay);
    return () => window.clearTimeout(t);
  }, [scrolled]);

  /* ── Drawer 關閉時 inert ──
     原本只用 translate-x-full 移出畫面，29 個內部元素仍可被 Tab 到。
     inert 令關閉的 Drawer 完全不可聚焦、不接收指針、從 AT 樹隱藏。 */
  useEffect(() => {
    if (drawerRef.current) {
      (drawerRef.current as HTMLDivElement & { inert: boolean }).inert = !isOpen;
    }
  }, [isOpen]);

  /* 關閉 Drawer 時重設返第一層（下次打開唔會停喺某個分類） */
  useEffect(() => {
    if (isOpen) return;
    const t = window.setTimeout(() => setMobileGroupId(null), 350);
    return () => window.clearTimeout(t);
  }, [isOpen]);

  /* Scroll 監聽 — passive 旗標確保不阻塞主執行緒 */
  useEffect(() => {
    // hysteresis：>24px 才切到膠囊 navbar、<8px 才切回；
    // 避免 iOS 網址欄伸縮／rubber-band 令狀態來回抖動（撳唔到 menu 的主因之一）。
    const onScroll = () => setScrolled(prev => (prev ? window.scrollY > 8 : window.scrollY > 24));
    onScroll(); // 初始化，避免 hydration 狀態不一致
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* Mobile 選單開啟時，鎖定 body scroll */
  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [isOpen]);

  /* ── Focus Trap：Mobile 選單開啟時，Tab 鍵無法逃出 Drawer ──
      · 開啟時記住焦點來源，關閉時還原（focus return）
      · 焦點序列排除 inert／disabled 元素（例如收合的手風琴、隱藏的 Nav A/B） */
  useEffect(() => {
    if (!isOpen) return;

    // 記錄開啟前的焦點元素（通常係漢堡按鈕），關閉後還原
    lastFocusedRef.current = document.activeElement as HTMLElement | null;

    // 聚焦到關閉按鈕
    closeButtonRef.current?.focus();

    const drawer = drawerRef.current;
    if (!drawer) return;

    const getFocusableElements = () =>
      Array.from(
        drawer.querySelectorAll<HTMLElement>(
          'a[href], button, input, select, textarea, [tabindex]:not([tabindex="-1"])'
        )
      ).filter(el => !el.hasAttribute("disabled") && !el.closest("[inert]"));

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key !== "Tab") return;

      const focusable = getFocusableElements();
      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (e.shiftKey) {
        // Shift+Tab：若在第一個元素，跳到最後一個
        if (document.activeElement === first) {
          e.preventDefault();
          last.focus();
        }
      } else {
        // Tab：若在最後一個元素，跳到第一個
        if (document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    // Escape 鍵關閉選單
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsOpen(false);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("keydown", handleEscape);
      // 關閉後把焦點還原到開啟選單的元素（focus return）
      lastFocusedRef.current?.focus?.();
      lastFocusedRef.current = null;
    };
  }, [isOpen]);

  return (
    <>
      {/* ══════════════════════════════════════════
          【Nav A】全寬頂部 Navbar（未捲動狀態）
          opacity + pointer-events 實現交叉淡化
          不改變 width / margin → 零 reflow
         ══════════════════════════════════════════ */}
      <header
        ref={navARef}
        className="fixed top-0 left-0 right-0 z-50 navbar-glass border-b border-white/40"
        style={{
          opacity:       scrolled ? 0 : 1,
          pointerEvents: scrolled ? "none" : "auto",
          /* ✅ transition 只列出 opacity — compositor only，零 reflow */
          transition:    "opacity 0.32s ease",
          willChange:    "opacity",
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="h-[72px] md:h-20 flex items-center">
            <NavContent variant="light" onMobileOpen={() => setIsOpen(true)} />
          </div>
        </div>
      </header>

      {/* ══════════════════════════════════════════
          【Nav B】膠囊式 Pill Navbar（捲動後狀態）
          外層 div 透明，只做定位容器
          內層 header 承載所有視覺效果
         ══════════════════════════════════════════ */}
      <div
        ref={navBRef}
        className="fixed top-0 left-0 right-0 z-50 flex justify-center px-4 pt-[14px]"
        style={{
          opacity:       scrolled ? 1 : 0,
          pointerEvents: scrolled ? "auto" : "none",
          transition:    "opacity 0.32s ease",
          willChange:    "opacity",
        }}
      >
        <header
          className="navbar-pill-glass rounded-full w-full"
          style={{ maxWidth: "1312px" }}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="h-[56px] flex items-center">
              <NavContent variant="dark" onMobileOpen={() => setIsOpen(true)} />
            </div>
          </div>
        </header>
      </div>

      {/* ══════════════════════════════════════════
          【Mobile 選單背景遮罩】
          先 fade-in overlay，再 slide-in drawer
         ══════════════════════════════════════════ */}
      <div
        className={`fixed inset-0 z-[99] lg:hidden bg-black/50 backdrop-blur-sm
          transition-opacity duration-300
          ${isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}`}
        onClick={() => setIsOpen(false)}
      />

      {/* ══════════════════════════════════════════
          【Mobile 全屏選單 Drawer】
          translateX — GPU-accelerated transform
         ══════════════════════════════════════════ */}
      <div
        ref={drawerRef}
        role="dialog"
        aria-modal={isOpen ? "true" : undefined}
        aria-label="導航選單"
        inert={!isOpen}
        className={`fixed top-0 right-0 bottom-0 z-[100] w-full max-w-sm lg:hidden flex flex-col
          bg-white shadow-2xl
          transition-transform duration-[350ms] ease-[cubic-bezier(0.32,0.72,0,1)]
          ${isOpen ? "translate-x-0" : "translate-x-full"}`}
        style={{ willChange: "transform" }}
      >
        {/* ── Drawer Header ── */}
        <div className="flex justify-between items-center px-5 h-[68px] border-b border-gray-100 flex-shrink-0">
          <Link href="/" onClick={() => setIsOpen(false)}>
            <Image
              src="/adwire-logo.webp"
              alt="ADWire"
              width={180}
              height={60}
              className="h-9 w-auto object-contain"
            />
          </Link>
          <button
            ref={closeButtonRef}
            onClick={() => setIsOpen(false)}
            aria-label="關閉選單"
            className="w-9 h-9 flex items-center justify-center rounded-full
              bg-gray-100 hover:bg-gray-200 text-gray-600
              transition-all duration-200 active:scale-90"
          >
            <X size={18} />
          </button>
        </div>

        {/* ── 免費諮詢橫幅 (轉換利器) ── */}
        <div className="mx-4 mt-4 rounded-2xl bg-gradient-to-r from-[#0f4c81] to-[#1a6cbf]
          px-4 py-3 flex items-center gap-3 flex-shrink-0">
          <div className="w-9 h-9 rounded-xl bg-white/20 flex items-center justify-center flex-shrink-0">
            <Zap size={18} className="text-[#f5a623]" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-white font-bold text-sm leading-tight">免費業務診斷</p>
            <p className="text-white/70 text-xs mt-0.5 leading-tight">專家分析你的增長潛力</p>
          </div>
          <a
            href={waLink}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setIsOpen(false)}
            className="flex-shrink-0 px-3 py-1.5 bg-[#f5a623] text-white rounded-lg
              text-xs font-bold active:scale-90 transition-transform duration-150"
          >
            立即領取
          </a>
        </div>

        {/* ── 可捲動導航區（min-h-0 防止 flex 子項在 iOS/Android 鎖死捲動）──
            2026-12-14：服務改為兩層。第一層 6 個分類，撳入去先見該分類服務（有返回掣），
            避免一開就見到三十幾格。 */}
        <div
          ref={mobileScrollRef}
          className="flex-1 min-h-0 overflow-y-auto overscroll-contain touch-pan-y"
          style={{ WebkitOverflowScrolling: "touch" }}
        >
          {mobileGroup ? (
            <div key={mobileGroup.id} className="px-4 pt-3 pb-8 animate-nav-slide-in">
              <button
                ref={mobileBackRef}
                type="button"
                onClick={() => closeMobileGroup()}
                className="flex items-center gap-1.5 text-sm font-semibold text-[#0f4c81] py-2 px-1
                  active:opacity-70"
              >
                <ArrowLeft size={16} />全部服務分類
              </button>
              <div className="flex items-center gap-3 px-1 pt-2 pb-3">
                <span className="w-10 h-10 rounded-xl bg-[#f5a623]/15 text-[#f5a623] flex items-center justify-center">
                  <mobileGroup.icon size={20} />
                </span>
                <div>
                  <p className="font-bold text-[#0f4c81] text-lg leading-tight">{mobileGroup.label}</p>
                  <p className="text-xs text-gray-500 mt-0.5">{mobileGroup.desc}</p>
                </div>
              </div>
              <ul className="rounded-2xl border border-gray-100 divide-y divide-gray-100 overflow-hidden">
                {mobileGroup.links.map((link) => {
                  const Icon = link.icon;
                  return (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        onClick={() => setIsOpen(false)}
                        className="flex items-center gap-3 px-3.5 py-3 bg-white active:bg-gray-50"
                      >
                        <span className="w-9 h-9 rounded-lg bg-[#0f4c81]/[0.07] text-[#0f4c81] flex items-center justify-center flex-shrink-0">
                          <Icon size={17} />
                        </span>
                        <span className="flex-1 min-w-0">
                          <span className="block text-[15px] font-semibold text-gray-800 leading-snug">{link.name}</span>
                          <span className="block text-xs text-gray-500 leading-snug mt-0.5">{link.desc}</span>
                        </span>
                        <ChevronRight size={16} className="text-gray-300 flex-shrink-0" />
                      </Link>
                    </li>
                  );
                })}
              </ul>
              <Link
                href="/services/"
                onClick={() => setIsOpen(false)}
                className="mt-3 flex items-center justify-center gap-1.5 py-2.5 rounded-xl border border-dashed
                  border-[#0f4c81]/30 text-[#0f4c81] text-sm font-semibold active:bg-[#0f4c81]/[0.06]"
              >
                查看全部服務<ChevronRight size={14} />
              </Link>
            </div>
          ) : (
          <div className="px-4 pt-4 pb-8 space-y-1">

            {/* ── 服務分類（第一層）── */}
            <p className="px-1 pb-1 text-xs font-bold tracking-wide text-gray-400">服務範疇</p>
            <ul className="rounded-2xl border border-gray-100 divide-y divide-gray-100 overflow-hidden">
              {serviceGroups.map((g) => {
                const Icon = g.icon;
                return (
                  <li key={g.id}>
                    <button
                      type="button"
                      data-group={g.id}
                      onClick={() => openMobileGroup(g.id)}
                      className="flex items-center gap-3 w-full text-left px-3.5 py-3 bg-white active:bg-gray-50"
                    >
                      <span className="w-9 h-9 rounded-lg bg-[#0f4c81]/[0.07] text-[#0f4c81] flex items-center justify-center flex-shrink-0">
                        <Icon size={17} />
                      </span>
                      <span className="flex-1 min-w-0">
                        <span className="block text-[15px] font-bold text-[#0f4c81] leading-snug">{g.label}</span>
                        <span className="block text-xs text-gray-500 leading-snug mt-0.5">{g.desc}</span>
                      </span>
                      <span className="text-[11px] font-semibold text-gray-400 flex-shrink-0">{g.links.length} 項</span>
                      <ChevronRight size={16} className="text-gray-300 flex-shrink-0" />
                    </button>
                  </li>
                );
              })}
            </ul>

            {/* ── 唔知揀邊項 + 免費工具 ── */}
            <Link
              href="/start/"
              onClick={() => setIsOpen(false)}
              className="mt-2 flex items-center justify-between px-4 py-3 rounded-2xl bg-[#f5a623]/10 active:bg-[#f5a623]/20"
            >
              <span className="text-sm font-bold text-[#0f4c81]">唔知揀邊項？幫你配對方案</span>
              <ChevronRight size={16} className="text-[#f5a623]" />
            </Link>
            <div className="pt-3 pb-2">
              <p className="px-1 pb-2 text-xs font-bold tracking-wide text-gray-400">免費工具</p>
              <div className="flex flex-wrap gap-2">
                {freeTools.map(({ name, href, icon: Icon }) => (
                  <Link
                    key={href}
                    href={href}
                    onClick={() => setIsOpen(false)}
                    className="flex items-center gap-1.5 px-3 py-2 rounded-full bg-[#0f4c81]/[0.06] text-[#0f4c81] text-xs font-semibold active:bg-[#0f4c81]/[0.12]"
                  >
                    <Icon size={13} />{name}
                  </Link>
                ))}
              </div>
            </div>

            <p className="px-1 pt-3 pb-1 text-xs font-bold tracking-wide text-gray-400">了解 ADWire</p>
            {/* ── 主導航項目 ── */}
            {[
              { href: "/portfolio/", label: "成功案例",    emoji: "🏆" },
              { href: "/about/",     label: "關於我們",    emoji: "👥" },
              { href: "/blog/",      label: "增長洞察 Blog", emoji: "💡" },
              { href: "/contact/",   label: "聯絡我們",    emoji: "📩" },
            ].map(({ href, label, emoji }) => (
              <Link
                key={href}
                href={href}
                onClick={() => setIsOpen(false)}
                className="flex items-center justify-between px-3 py-3
                  rounded-2xl hover:bg-gray-50 active:bg-gray-100 active:scale-[0.98]
                  transition-all duration-150 group"
              >
                <div className="flex items-center gap-3">
                  <span className="text-xl">{emoji}</span>
                  <span className="font-bold text-[#0f4c81] text-base tracking-tight">{label}</span>
                </div>
                <ChevronRight
                  size={16}
                  className="text-gray-300 group-hover:text-[#f5a623]
                    group-hover:translate-x-0.5 transition-all duration-200"
                />
              </Link>
            ))}
          </div>
          )}
        </div>

        {/* ── 底部固定 CTA 區 ── */}
        <div className="flex-shrink-0 px-4 pt-3 pb-5 border-t border-gray-100 bg-white space-y-2.5">
          {/* WhatsApp 主 CTA — 帶 glow pulse 動畫 */}
          <a
            href={waLink}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setIsOpen(false)}
            className="relative w-full bg-[#25D366] text-white py-4 rounded-2xl font-extrabold
              flex items-center justify-center gap-2.5 text-base
              shadow-[0_4px_24px_rgba(37,211,102,0.45)]
              hover:shadow-[0_6px_32px_rgba(37,211,102,0.60)]
              active:scale-[0.97] transition-all duration-200 overflow-hidden
              animate-wa-glow"
          >
            {/* 光暈掃過效果 */}
            <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/15 to-transparent
              -translate-x-full animate-shimmer" style={{ backgroundSize: "200% 100%" }} />
            <Send size={17} className="relative z-10 flex-shrink-0" />
            <span className="relative z-10">立即 WhatsApp 免費諮詢</span>
          </a>

          {/* 社交媒體 */}
          <div className="flex items-center justify-center gap-3">
            <span className="text-xs text-gray-400">追蹤我們</span>
            {socialLinks.map(({ href, label, Icon }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-gray-100 flex items-center justify-center
                  text-gray-500 hover:text-[#0f4c81] hover:bg-gray-200
                  active:scale-90 transition-all duration-200"
              >
                <Icon size={17} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
