"use client";

import { motion } from "framer-motion";
import {
  Megaphone, Smartphone, BarChart3, Bot, Globe,
  Search, Code, Camera, Share2, ArrowRight, ChevronDown,
  Cpu, MapPin, Building2, Sparkles, MessagesSquare, Clapperboard,
  Database, CreditCard, Building, Users, MessageCircle, ShoppingCart,
  Landmark, Compass
} from "lucide-react";
import Link from "next/link";
import { useState } from "react";

/* 主要服務線（按新定位排序：SEO & GEO → AI & Automation → Software）
   為何 SEO 行先：負責人指示「主要都係想做返 SEO、AI 搜尋等等嘅工作為主」，
   與 /services/ 服務總覽的排序保持一致。 */
const coreServices = [
  {
    icon: Search,
    title: "SEO & GEO",
    desc: "技術 SEO、關鍵字及搜尋意圖規劃、內容優化，並將搜尋曝光延伸到 AI 問答搜尋。以曝光、點擊、索引健康及查詢轉換作為量度指標。",
    link: "/services/seo",
    points: ["Technical SEO", "AI 搜尋可見度", "每月成效報告"],
    offer: "HK$6,000／月起",
    main: false,
    color: "bg-cyan-500",
    textColor: "text-cyan-500",
    bgLight: "bg-cyan-50",
    border: "border-cyan-100"
  },
  {
    icon: Cpu,
    title: "AI & Automation",
    desc: "AI 應用、企業知識庫（RAG）、AI Agent 及工作流程自動化，並與 CRM／ERP 或現有系統整合。包含人工覆核、失敗重試及監控日誌。",
    link: "/services/ai",
    points: ["AI 客服輔助", "RAG 知識庫", "流程自動化"],
    offer: "免費流程盤點",
    main: true,
    color: "bg-indigo-500",
    textColor: "text-indigo-500",
    bgLight: "bg-indigo-50",
    border: "border-indigo-100"
  },
  {
    icon: Code,
    title: "Software Development",
    desc: "企業網站、Web App、CRM／ERP 相關系統、手機 App、MVP 及 API 整合。由需求分析、Prototype、開發、測試到部署、文件及上線後維護。",
    link: "/services/system",
    points: ["CRM／內部系統", "Web App／手機 App", "API 整合"],
    offer: "網站 HK$8,000 起",
    main: false,
    color: "bg-blue-500",
    textColor: "text-blue-500",
    bgLight: "bg-blue-50",
    border: "border-blue-100"
  },
  {
    icon: Sparkles,
    title: "AI Agency",
    desc: "把 AI 應用開發與數碼營銷放在同一隊：由業務問題出發，決定應該用 AI 解決流程問題，還是用營銷手段帶來查詢。說明交付範圍、收費方式、風險及人工覆核安排。",
    link: "/services/ai-agency",
    points: ["業務診斷", "AI＋營銷同一隊", "交付範圍寫明"],
    offer: "免費業務診斷",
    main: false,
    color: "bg-fuchsia-500",
    textColor: "text-fuchsia-500",
    bgLight: "bg-fuchsia-50",
    border: "border-fuchsia-100"
  }
];

/* 配套服務（2026-12-13 更新：補返 Threads、AI 影片、CRM／ERP、POS、物管、會員、
   WhatsApp API、網店、BUD 及顧問；四組按客人會點揀排）。
   badge 只標 2026-11 之後新開的服務頁。 */
type OtherService = {
  icon: typeof Search;
  title: string;
  desc: string;
  link: string;
  group: "marketing" | "system" | "web" | "cross";
  color: string;
  bg: string;
  badge?: string;
};

const otherServices: OtherService[] = [
  // 數碼營銷
  { icon: MessagesSquare, title: "Threads 打手及真人 Seeding", desc: "真人帳號及 KOC 喺 Threads、IG、小紅書開 topic、留言同分享，每月列明帖數及留言數。", link: "/services/threads-seeding", group: "marketing", color: "text-gray-900", bg: "bg-gray-100", badge: "NEW" },
  { icon: Megaphone, title: "KOL 網紅營銷", desc: "按品牌定位及預算配對 KOL 層級，由篩選、內容監修到成效追蹤。", link: "/services/kol", group: "marketing", color: "text-orange-600", bg: "bg-orange-100" },
  { icon: BarChart3, title: "成效廣告投放", desc: "Google、Meta、YouTube 及 LinkedIn 廣告策略與持續優化，服務費與媒體預算分開計算。", link: "/services/ads", group: "marketing", color: "text-green-600", bg: "bg-green-100" },
  { icon: Share2, title: "社交媒體管理", desc: "IG／FB 專頁代營運，內容創作、排程發佈、粉絲互動一站式管理。", link: "/services/social", group: "marketing", color: "text-pink-600", bg: "bg-pink-100" },
  { icon: Clapperboard, title: "AI 影片製作", desc: "AI 剪片、廣東話 AI 配音、字幕及動態圖解，將現有素材變成 Reels 同廣告片。", link: "/services/ai-video", group: "marketing", color: "text-violet-600", bg: "bg-violet-100", badge: "NEW" },
  { icon: Smartphone, title: "短片製作", desc: "劇本、拍攝及剪輯；列明腳本、拍攝日數、剪輯版本、字幕及交片時間。", link: "/services/video", group: "marketing", color: "text-blue-600", bg: "bg-blue-100" },
  { icon: Camera, title: "商業攝影", desc: "企業宣傳片、活動錄影及產品攝影，列明拍攝時數、成品數量及使用權。", link: "/services/production", group: "marketing", color: "text-rose-600", bg: "bg-rose-100" },
  // 系統及自動化
  { icon: Database, title: "CRM／ERP 導入及整合", desc: "Odoo、HubSpot、Zoho 等現成系統設定，或者訂造，再同現有軟件 API 對接。", link: "/services/crm-erp", group: "system", color: "text-sky-700", bg: "bg-sky-100", badge: "NEW" },
  { icon: CreditCard, title: "POS 收銀系統", desc: "揀合適 POS，再同網店、會員、庫存及會計接通；做唔到的流程可以訂造。", link: "/services/pos-system", group: "system", color: "text-emerald-700", bg: "bg-emerald-100", badge: "NEW" },
  { icon: Building, title: "物業管理系統", desc: "住戶資料、管理費收款、維修報告、通告、訪客及設施預約集中管理。", link: "/services/property-management-system", group: "system", color: "text-amber-700", bg: "bg-amber-100", badge: "NEW" },
  { icon: Users, title: "會員系統", desc: "會員資料、積分、儲值、續期及活動報名，門市、網店同手機用同一個會員編號。", link: "/services/membership-system", group: "system", color: "text-fuchsia-700", bg: "bg-fuchsia-100", badge: "NEW" },
  { icon: MessageCircle, title: "WhatsApp Business API", desc: "多人共用一個號碼、自動回覆及分流、預約提醒，同 CRM 或網店對接。", link: "/services/whatsapp-api", group: "system", color: "text-green-700", bg: "bg-green-100", badge: "NEW" },
  { icon: Bot, title: "企業流程自動化", desc: "將重複工序自動化並連接現有系統，包含人工覆核、失敗重試及錯誤通知。", link: "/services/automation", group: "system", color: "text-purple-600", bg: "bg-purple-100" },
  // 網站及電商
  { icon: Globe, title: "網頁設計及開發", desc: "企業官網及 Landing Page，按項目評估 WordPress、Astro 或 Next.js。", link: "/services/web", group: "web", color: "text-indigo-600", bg: "bg-indigo-100" },
  { icon: ShoppingCart, title: "網店及電商開發", desc: "Shopify 或自建網店，支援 FPS／PayMe／信用卡收款、順豐物流及 GA4 轉換追蹤。", link: "/services/ecommerce", group: "web", color: "text-cyan-700", bg: "bg-cyan-100" },
  // 跨境、資助及顧問
  { icon: MapPin, title: "中國市場推廣", desc: "香港品牌進入內地：小紅書專業號、抖音、微信、百度及內地 AI 平台可見度。", link: "/services/china-market", group: "cross", color: "text-red-600", bg: "bg-red-100" },
  { icon: Building2, title: "香港市場在地化推廣", desc: "內地及海外品牌來港：用語轉換、內容重寫到媒體與 KOL 選擇。", link: "/services/hong-kong-market", group: "cross", color: "text-teal-600", bg: "bg-teal-100" },
  { icon: Landmark, title: "BUD 專項基金供應商", desc: "用 BUD 或「申請易」拓展內地及海外市場，可做營銷或技術供應商。", link: "/services/bud-fund", group: "cross", color: "text-yellow-700", bg: "bg-yellow-100" },
  { icon: Compass, title: "企業顧問服務", desc: "工序盤點、選型比較、需求文件到 PoC，幫你決定做 AI 定系統先。", link: "/services/consulting", group: "cross", color: "text-slate-700", bg: "bg-slate-100" },
];

const groups = [
  { key: "marketing", title: "數碼營銷", desc: "Threads、KOL、廣告、內容及社交媒體，帶來曝光同查詢。" },
  { key: "system", title: "系統及自動化", desc: "CRM、POS、物管、會員同 WhatsApp，令數據同流程接通。" },
  { key: "web", title: "網站及電商", desc: "官網做門面，網店負責收款同訂單。" },
  { key: "cross", title: "跨境、資助及顧問", desc: "北上、來港、BUD 資助，或者未決定做咩先傾。" },
];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 }
};

export default function Services() {
  // 2026-09-24：初始 true —— 手機預設展開「其他服務」，令內容喺 SSR HTML
  // 就可見（唔再係 opacity:0;height:0）。用戶仍可撳掣收起。
  const [showAll, setShowAll] = useState(true);

  return (
    <section className="py-24 bg-white" id="services">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-16">
          <motion.span 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-[#f5a623] font-bold tracking-wider uppercase text-sm block mb-2" data-mobile-visible="true"
          >
            Our Expertise
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-4xl font-bold text-[#0f4c81] mb-4" data-mobile-visible="true"
          >
            全方位數碼營銷解決方案
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-gray-500 text-lg max-w-2xl mx-auto" data-mobile-visible="true"
          >
            以 SEO 及 AI 搜尋可見度為核心，配合網站開發、AI 應用、內容製作與跨境市場推廣，助你在客戶搜尋的那一刻出現。
          </motion.p>
        </div>

        {/* 1. 核心業務：2×2 大卡，附重點交付及入門優惠／起步價 */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 mb-14" data-mobile-visible="true"
        >
          {coreServices.map((service, index) => (
            <motion.div
              key={index}
              variants={item} data-mobile-visible="true"
              whileHover={{ y: -8 }}
              className={`relative group rounded-3xl p-7 lg:p-9 border-2 ${service.border} ${service.bgLight} overflow-hidden transition-all duration-300 hover:shadow-xl`}
            >
              {/* 裝飾背景 */}
              <div className={`absolute top-0 right-0 w-48 h-48 rounded-full opacity-10 -mr-12 -mt-12 transition-transform duration-500 group-hover:scale-150 ${service.color}`} />

              <div className="relative z-10 flex flex-col h-full">
                <div className="flex items-start justify-between gap-4 mb-6">
                  <div className={`w-16 h-16 rounded-2xl flex items-center justify-center text-white shadow-lg ${service.color} group-hover:scale-110 transition-transform duration-300`}>
                    <service.icon size={32} />
                  </div>
                  <div className="flex flex-col items-end gap-2">
                    {service.main && (
                      <span className="text-[11px] font-bold tracking-wide rounded-full bg-[#0f4c81] text-white px-3 py-1">主力服務</span>
                    )}
                    <span className="text-xs font-bold rounded-full bg-[#f5a623] text-white px-3 py-1 shadow-sm">{service.offer}</span>
                  </div>
                </div>

                <h3 className={`text-2xl font-bold mb-3 ${service.textColor}`}>
                  {service.title}
                </h3>

                <p className="text-gray-600 leading-relaxed mb-5 flex-grow">
                  {service.desc}
                </p>

                <ul className="flex flex-wrap gap-2 mb-7">
                  {service.points.map((p) => (
                    <li key={p} className="text-xs font-semibold rounded-full bg-white/80 border border-white px-3 py-1.5 text-gray-700 shadow-sm">
                      {p}
                    </li>
                  ))}
                </ul>

                <Link
                  href={service.link}
                  className={`inline-flex items-center font-bold ${service.textColor} group-hover:gap-2 transition-all`}
                >
                  了解更多 <ArrowRight size={20} className="ml-1" />
                </Link>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* 2. 其他服務：按類別分組（全部保留）
            2026-09-24：手機預設展開（showAll 初始 true）+ initial={false}，
            避免 SSR HTML 寫死 opacity:0;height:0 令手機及 AI crawler 睇唔到。 */}
        <div className="flex items-center gap-4 mb-6">
          <h3 className="text-lg font-bold text-gray-900 shrink-0">配套服務</h3>
          <div className="h-px flex-1 bg-gray-200" />
        </div>
        <motion.div
          initial={false}
          animate={{
            opacity: showAll ? 1 : 0,
            height: showAll ? "auto" : 0
          }}
          // Desktop 永遠顯示，Mobile 根據 showAll 狀態
          className="grid grid-cols-1 lg:grid-cols-2 gap-6 overflow-hidden md:!h-auto md:!opacity-100"
        >
          {[[groups[0], groups[2]], [groups[1], groups[3]]].map((col, ci) => (
            <div key={ci} className="flex flex-col gap-6">
              {col.map((g) => (
                <div key={g.key} className="rounded-3xl bg-gray-50 border border-gray-100 p-5 md:p-6">
                  <div className="mb-3 px-1">
                    <p className="font-bold text-[#0f4c81]">{g.title}</p>
                    <p className="text-sm text-gray-500">{g.desc}</p>
                  </div>
                  <ul className="divide-y divide-gray-100 rounded-2xl bg-white border border-gray-100">
                    {otherServices.filter((sv) => sv.group === g.key).map((service) => (
                      <li key={service.title}>
                        <Link href={service.link} className="group flex items-start gap-4 p-4 hover:bg-[#f6f9fc] transition-colors">
                          <div className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${service.bg} ${service.color}`}>
                            <service.icon size={22} />
                          </div>
                          <div className="flex-1 min-w-0">
                            <h4 className="font-bold text-gray-800 group-hover:text-[#0f4c81] transition-colors">
                              {service.title}
                              {service.badge && (
                                <span className="ml-2 align-middle text-[10px] font-bold tracking-wide rounded-full bg-[#f5a623] text-white px-2 py-0.5">{service.badge}</span>
                              )}
                            </h4>
                            <p className="text-sm text-gray-500 leading-relaxed">{service.desc}</p>
                          </div>
                          <ArrowRight size={16} className="mt-1 shrink-0 text-gray-300 group-hover:text-[#f5a623] group-hover:translate-x-0.5 transition-all" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          ))}
        </motion.div>

        {/* Mobile Show More Button */}
        <div className="mt-8 text-center md:hidden">
          <button 
            onClick={() => setShowAll(!showAll)}
            className="inline-flex items-center gap-2 text-[#0f4c81] font-semibold text-sm px-6 py-3 rounded-full border border-gray-200 hover:bg-gray-50 transition-all"
          >
            {showAll ? "收起其他服務" : "查看更多服務"}
            <ChevronDown size={16} className={`transition-transform duration-300 ${showAll ? "rotate-180" : ""}`} />
          </button>
        </div>

        <div className="mt-16 text-center hidden md:block">
          <Link 
            href="#contact" 
            className="inline-flex items-center justify-center px-8 py-4 bg-[#0f4c81] text-white font-bold rounded-full hover:bg-[#0a355c] transition-all shadow-lg hover:shadow-xl hover:-translate-y-1"
          >
            預約免費諮詢
          </Link>
        </div>

      </div>
    </section>
  );
}
