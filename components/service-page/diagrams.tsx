"use client";

/**
 * 服務頁「做法圖解」動畫（2026-10-25）
 *
 * 每個圖都接收 active（目前步驟 0–3），同左邊步驟清單同步高亮，
 * 令客人一路睇步驟、一路睇到概念點樣運作。全部係 HTML／SVG，
 * 唔靠圖片，所以清晰、快、文字可以被搜尋引擎讀到。
 */
import { motion, AnimatePresence } from "framer-motion";
import type { LucideIcon } from "lucide-react";
import {
  FileSpreadsheet, MessageCircle, Receipt, ShoppingCart, Database, Bell, Users,
  BarChart3, Package, FileText, BookOpen, Bot, Quote, UserCheck, Send, HelpCircle,
  Workflow, Search, Megaphone, ClipboardCheck, Rocket, TrendingUp, Star, Wrench,
  Sparkles, CheckCircle2, Store, Video, Languages, MapPin, Wallet, Scale,
  CreditCard, Building2, Smartphone, Gift, RefreshCcw, CalendarCheck,
  Stethoscope, GraduationCap, Camera, Scissors, Target, Image as ImageIcon, Map as MapIcon,
  ClipboardList, Film, Heart, PenTool,
} from "lucide-react";
import type { ServicePageKey } from "@/lib/service-pages/types";

const NAVY = "#0f4c81";
const GOLD = "#f5a623";

// ─── 通用流程圖：幾欄節點 + 流動中嘅連接線 ─────────────────────────────

interface FlowNode {
  icon: LucideIcon;
  label: string;
  sub?: string;
}
interface FlowColumn {
  title: string;
  nodes: FlowNode[];
}

function Connector({ live }: { live: boolean }) {
  return (
    <div className="relative flex-shrink-0 self-center md:w-8 md:h-0.5 w-0.5 h-6 bg-gray-200 rounded-full overflow-visible">
      {live && (
        <>
          <motion.span
            className="hidden md:block absolute top-1/2 -translate-y-1/2 w-2 h-2 rounded-full"
            style={{ background: GOLD }}
            initial={{ left: "0%" }}
            animate={{ left: ["0%", "100%"] }}
            transition={{ duration: 0.9, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.span
            className="md:hidden absolute left-1/2 -translate-x-1/2 w-2 h-2 rounded-full"
            style={{ background: GOLD }}
            initial={{ top: "0%" }}
            animate={{ top: ["0%", "100%"] }}
            transition={{ duration: 0.9, repeat: Infinity, ease: "easeInOut" }}
          />
        </>
      )}
    </div>
  );
}

function FlowDiagram({ columns, active }: { columns: FlowColumn[]; active: number }) {
  return (
    <div className="flex flex-col md:flex-row items-stretch gap-2 md:gap-1">
      {columns.map((col, ci) => {
        const isActive = ci === active;
        const isDone = ci < active;
        return (
          <div key={col.title} className="flex flex-col md:flex-row items-center gap-2 md:gap-1 flex-1 min-w-0">
            {ci > 0 && <Connector live={ci === active} />}
            <motion.div
              animate={{ scale: isActive ? 1.03 : 1, opacity: isActive || isDone ? 1 : 0.55 }}
              transition={{ duration: 0.35 }}
              className="w-full rounded-2xl border-2 bg-white p-3 md:p-2.5 lg:p-3"
              style={{
                borderColor: isActive ? GOLD : isDone ? "#cfe0ef" : "#eef2f6",
                boxShadow: isActive ? "0 10px 30px -12px rgba(245,166,35,.55)" : "none",
              }}
            >
              <p
                className="text-[11px] font-bold tracking-wide mb-2 text-center"
                style={{ color: isActive ? GOLD : NAVY }}
              >
                {col.title}
              </p>
              <div className="flex md:flex-col flex-wrap justify-center gap-1.5">
                {col.nodes.map((n, ni) => (
                  <motion.div
                    key={n.label}
                    initial={false}
                    animate={isActive ? { y: [0, -3, 0] } : { y: 0 }}
                    transition={{ duration: 1.2, delay: ni * 0.15, repeat: isActive ? Infinity : 0 }}
                    className="flex items-center gap-1.5 rounded-lg bg-gray-50 px-2 py-1.5 min-w-0"
                  >
                    <n.icon size={14} style={{ color: isActive ? GOLD : NAVY }} className="flex-shrink-0" />
                    <span className="text-xs text-gray-700 leading-tight">
                      {n.label}
                      {n.sub && <span className="block text-[10px] text-gray-400">{n.sub}</span>}
                    </span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        );
      })}
    </div>
  );
}

const SYSTEM_COLUMNS: FlowColumn[] = [
  { title: "散落資料", nodes: [
    { icon: FileSpreadsheet, label: "Excel" },
    { icon: MessageCircle, label: "WhatsApp" },
    { icon: Receipt, label: "紙本單據" },
    { icon: ShoppingCart, label: "網店訂單" },
  ]},
  { title: "一套系統", nodes: [
    { icon: Database, label: "單一資料庫" },
    { icon: Users, label: "一客一紀錄" },
  ]},
  { title: "自動跟進", nodes: [
    { icon: Bell, label: "到期提醒" },
    { icon: UserCheck, label: "分派同事" },
  ]},
  { title: "即時報表", nodes: [
    { icon: BarChart3, label: "銷售" },
    { icon: Package, label: "庫存" },
  ]},
];

const AI_COLUMNS: FlowColumn[] = [
  { title: "你的資料", nodes: [
    { icon: FileText, label: "FAQ" },
    { icon: BookOpen, label: "SOP" },
    { icon: Package, label: "產品資料" },
  ]},
  { title: "知識庫", nodes: [
    { icon: Database, label: "RAG 知識庫", sub: "按權限存取" },
  ]},
  { title: "AI 起草", nodes: [
    { icon: Bot, label: "答案草稿" },
    { icon: Quote, label: "附引用來源" },
  ]},
  { title: "人工覆核", nodes: [
    { icon: UserCheck, label: "同事確認" },
    { icon: Send, label: "回覆客人" },
  ]},
];

const AGENCY_COLUMNS: FlowColumn[] = [
  { title: "業務問題", nodes: [
    { icon: HelpCircle, label: "最想改善咩？" },
  ]},
  { title: "判斷方向", nodes: [
    { icon: Workflow, label: "流程問題", sub: "→ AI／自動化" },
    { icon: Search, label: "冇人搵到", sub: "→ SEO／GEO" },
    { icon: Megaphone, label: "查詢不足", sub: "→ 廣告／內容" },
  ]},
  { title: "可行性", nodes: [
    { icon: ClipboardCheck, label: "資料、權限", sub: "第三方限制" },
  ]},
  { title: "試點擴大", nodes: [
    { icon: Rocket, label: "小範圍試點" },
    { icon: TrendingUp, label: "有效先擴大" },
  ]},
];

// 中國市場：香港品牌 → 內地平台 → 客人搜到、信到、買到
const CHINA_COLUMNS: FlowColumn[] = [
  { title: "揀平台", nodes: [
    { icon: Package, label: "你的產品" },
    { icon: Users, label: "目標客群" },
  ]},
  { title: "帳號基建", nodes: [
    { icon: BookOpen, label: "小紅書專業號", sub: "藍 V 認證" },
    { icon: Video, label: "抖音企業號" },
  ]},
  { title: "內容種草", nodes: [
    { icon: FileText, label: "筆記／短片" },
    { icon: Star, label: "KOC 口碑" },
  ]},
  { title: "轉化", nodes: [
    { icon: MessageCircle, label: "私信查詢" },
    { icon: Store, label: "到店／成交" },
  ]},
];

// BUD 專項基金：揀項目 → 寫範圍及報價 → 秘書處審批 → 執行及交報告
const BUD_COLUMNS: FlowColumn[] = [
  { title: "定項目", nodes: [
    { icon: Search, label: "目標市場" },
    { icon: ClipboardCheck, label: "營銷／技術措施" },
  ]},
  { title: "範圍及報價", nodes: [
    { icon: FileText, label: "工作範圍", sub: "可交付、可量度" },
    { icon: Receipt, label: "供應商報價" },
  ]},
  { title: "企業提交申請", nodes: [
    { icon: Send, label: "向秘書處遞交", sub: "由政府審批" },
  ]},
  { title: "執行及報告", nodes: [
    { icon: Rocket, label: "按批核範圍執行" },
    { icon: CheckCircle2, label: "成果及單據" },
  ]},
];

// 2026-12-14：DTSPP 2.0、NGO 系統、AI 培訓
const DTSPP_COLUMNS: FlowColumn[] = [
  { title: "揀方案", nodes: [
    { icon: Search, label: "業務痛點" },
    { icon: Bot, label: "現成 AI 方案" },
  ]},
  { title: "核對資格", nodes: [
    { icon: ClipboardCheck, label: "企業資格" },
    { icon: FileText, label: "方案及價錢", sub: "以數碼港公布為準" },
  ]},
  { title: "導入", nodes: [
    { icon: Wrench, label: "設定及整合" },
    { icon: Users, label: "同事培訓" },
  ]},
  { title: "持續使用", nodes: [
    { icon: BarChart3, label: "使用數據" },
    { icon: RefreshCcw, label: "調整及支援" },
  ]},
];

const NGO_COLUMNS: FlowColumn[] = [
  { title: "需求及計劃書", nodes: [
    { icon: ClipboardList, label: "服務流程" },
    { icon: FileText, label: "技術部分及預算" },
  ]},
  { title: "資助及審批", nodes: [
    { icon: Send, label: "機構提交申請", sub: "由社署審批" },
    { icon: Users, label: "督導委員會" },
  ]},
  { title: "開發及評估", nodes: [
    { icon: Database, label: "系統開發" },
    { icon: CheckCircle2, label: "SRAA／PIA", sub: "上線前完成" },
  ]},
  { title: "上線及報告", nodes: [
    { icon: Rocket, label: "培訓及上線" },
    { icon: BarChart3, label: "中期及評估報告" },
  ]},
];

const AI_TRAINING_COLUMNS: FlowColumn[] = [
  { title: "了解", nodes: [
    { icon: Users, label: "部門及崗位" },
    { icon: ClipboardList, label: "日常工作流程" },
  ]},
  { title: "設計課程", nodes: [
    { icon: PenTool, label: "按崗位設計例子" },
    { icon: FileText, label: "公司 AI 使用守則" },
  ]},
  { title: "工作坊", nodes: [
    { icon: GraduationCap, label: "實際操作" },
    { icon: Bot, label: "Copilot／AI 工具" },
  ]},
  { title: "落地", nodes: [
    { icon: Workflow, label: "SOP 轉 AI 助手" },
    { icon: TrendingUp, label: "跟進使用情況" },
  ]},
];

const ENTERPRISE_COLUMNS: FlowColumn[] = [
  { title: "盤點", nodes: [
    { icon: Database, label: "現有 ERP／CRM" },
    { icon: ClipboardList, label: "最花人手的工序" },
  ]},
  { title: "方案及報價", nodes: [
    { icon: FileText, label: "三個方案", sub: "基本／建議／完整" },
    { icon: Receipt, label: "分項報價及 SOW" },
  ]},
  { title: "分階段交付", nodes: [
    { icon: Workflow, label: "整合及自動化" },
    { icon: CheckCircle2, label: "逐階段 UAT" },
  ]},
  { title: "上線及優化", nodes: [
    { icon: Rocket, label: "交接及培訓" },
    { icon: TrendingUp, label: "保養及營銷配套" },
  ]},
];

// AI 影片：素材 → 腳本 → AI 剪輯／配音 → 人手審核 → 多版本出街
const AI_VIDEO_COLUMNS: FlowColumn[] = [
  { title: "素材", nodes: [
    { icon: Video, label: "現有片段／相片" },
    { icon: FileText, label: "產品資料" },
  ]},
  { title: "腳本", nodes: [
    { icon: Quote, label: "首 3 秒 Hook" },
    { icon: Languages, label: "廣東話／英文" },
  ]},
  { title: "AI 製作", nodes: [
    { icon: Sparkles, label: "AI 剪片・字幕" },
    { icon: MessageCircle, label: "AI 配音" },
  ]},
  { title: "審核及出街", nodes: [
    { icon: UserCheck, label: "人手審核" },
    { icon: BarChart3, label: "多版本測試" },
  ]},
];

// WhatsApp API：入口 → 自動回覆／分流 → 人手接手 → CRM 記錄
const CRM_ERP_COLUMNS: FlowColumn[] = [
  { title: "而家", nodes: [
    { icon: FileSpreadsheet, label: "幾份 Excel" },
    { icon: MessageCircle, label: "WhatsApp 查詢" },
  ]},
  { title: "梳理及選型", nodes: [
    { icon: Workflow, label: "流程圖" },
    { icon: Scale, label: "現成／訂造" },
  ]},
  { title: "一套系統", nodes: [
    { icon: Users, label: "CRM 客戶跟進" },
    { icon: Database, label: "ERP 訂單庫存" },
  ]},
  { title: "結果", nodes: [
    { icon: BarChart3, label: "即時報表" },
    { icon: Bell, label: "自動提醒" },
  ]},
];

const WHATSAPP_COLUMNS: FlowColumn[] = [
  { title: "入口", nodes: [
    { icon: Megaphone, label: "廣告／網站按鈕" },
    { icon: MessageCircle, label: "客人 WhatsApp" },
  ]},
  { title: "自動處理", nodes: [
    { icon: Bot, label: "自動回覆・FAQ" },
    { icon: Workflow, label: "按需要分流" },
  ]},
  { title: "人手接手", nodes: [
    { icon: Users, label: "多人共用收件箱" },
    { icon: Bell, label: "預約提醒" },
  ]},
  { title: "記錄及跟進", nodes: [
    { icon: Database, label: "CRM／Sheets" },
    { icon: BarChart3, label: "廣告轉換追蹤" },
  ]},
];

// 香港市場：同一個品牌 → 香港用語 → 香港渠道 → 查詢
const HK_COLUMNS: FlowColumn[] = [
  { title: "品牌診斷", nodes: [
    { icon: ClipboardCheck, label: "文案、價錢", sub: "合規事項" },
  ]},
  { title: "香港用語", nodes: [
    { icon: Languages, label: "繁體＋廣東話" },
    { icon: Wallet, label: "FPS／信用卡" },
  ]},
  { title: "香港渠道", nodes: [
    { icon: Search, label: "Google" },
    { icon: MapPin, label: "Google 地圖" },
    { icon: Megaphone, label: "IG／FB 廣告" },
  ]},
  { title: "客人查詢", nodes: [
    { icon: MessageCircle, label: "WhatsApp" },
    { icon: TrendingUp, label: "每月報告" },
  ]},
];

// ─── 網頁設計：手機版網站逐段高亮 ─────────────────────────────────────

function WebDiagram({ active }: { active: number }) {
  const blocks = [
    { label: "首屏：一句講清你做咩", h: "h-20" },
    { label: "信任：案例、客戶、評價", h: "h-14" },
    { label: "疑慮：收費、流程、FAQ", h: "h-14" },
  ];
  return (
    <div className="flex items-center justify-center gap-6 py-2">
      <div className="relative w-[200px] rounded-[28px] bg-gray-900 p-2 shadow-2xl">
        <div className="rounded-[22px] bg-white overflow-hidden">
          <div className="h-5 bg-gray-100 flex items-center justify-center">
            <div className="w-12 h-1.5 rounded-full bg-gray-300" />
          </div>
          <div className="p-2.5 space-y-2">
            {blocks.map((b, i) => (
              <motion.div
                key={b.label}
                animate={{
                  borderColor: active === i ? GOLD : "rgba(0,0,0,0)",
                  backgroundColor: active === i ? "#fff8eb" : "#f3f6fa",
                }}
                className={`${b.h} rounded-lg border-2 p-2 flex flex-col justify-between`}
              >
                <div className="space-y-1">
                  <div className="h-1.5 w-3/4 rounded bg-[#0f4c81]/70" />
                  <div className="h-1.5 w-1/2 rounded bg-gray-300" />
                </div>
                <p className="text-[9px] leading-tight text-gray-500">{b.label}</p>
              </motion.div>
            ))}
            <motion.div
              animate={active === 3 ? { scale: [1, 1.06, 1] } : { scale: 1 }}
              transition={{ duration: 0.9, repeat: active === 3 ? Infinity : 0 }}
              className="h-9 rounded-lg flex items-center justify-center text-[10px] font-bold text-white"
              style={{ background: active === 3 ? "#25D366" : NAVY }}
            >
              WhatsApp 查詢
            </motion.div>
          </div>
        </div>
        <AnimatePresence>
          {active === 3 && (
            <motion.div
              initial={{ opacity: 0, y: 10, x: 20 }}
              animate={{ opacity: 1, y: -6, x: 40 }}
              exit={{ opacity: 0 }}
              className="absolute -top-2 right-0 translate-x-full rounded-xl bg-white shadow-lg border border-gray-100 px-3 py-2 text-xs font-semibold text-gray-800 flex items-center gap-1.5 whitespace-nowrap"
            >
              <CheckCircle2 size={14} className="text-green-600" /> 新查詢
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      <div className="hidden sm:flex flex-col gap-2 text-xs">
        {["3 秒內知道你做咩", "相信你做得到", "冇疑問", "一按就聯絡"].map((t, i) => (
          <motion.div
            key={t}
            animate={{ opacity: active === i ? 1 : 0.4, x: active === i ? 4 : 0 }}
            className="flex items-center gap-2 font-medium"
            style={{ color: active === i ? NAVY : "#6b7280" }}
          >
            <span
              className="w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold text-white"
              style={{ background: active === i ? GOLD : "#cbd5e1" }}
            >
              {i + 1}
            </span>
            {t}
          </motion.div>
        ))}
      </div>
    </div>
  );
}

// ─── SEO + GEO：搜尋結果排名上升 + AI 回答引用 ───────────────────────

function SeoDiagram({ active }: { active: number }) {
  // 「你的網站」喺唔同步驟嘅位置（示意）
  const positions = [4, 3, 1, 0];
  const pos = positions[active] ?? 4;
  const others = ["對手 A", "對手 B", "對手 C", "對手 D"];
  const list: { id: string; mine: boolean }[] = others.map((o) => ({ id: o, mine: false }));
  list.splice(pos, 0, { id: "你的網站", mine: true });

  return (
    <div className="grid gap-4 sm:grid-cols-[1.15fr_1fr] items-start">
      <div className="rounded-2xl border border-gray-200 bg-white p-3">
        <div className="flex items-center gap-2 rounded-full border border-gray-200 px-3 py-1.5 mb-3">
          <Search size={13} className="text-gray-400" />
          <span className="text-xs text-gray-500">香港 + 你的服務</span>
        </div>
        <ul className="space-y-1.5">
          {list.map((r) => (
            <motion.li
              layout
              key={r.id}
              transition={{ type: "spring", stiffness: 320, damping: 30 }}
              className="rounded-lg px-2.5 py-2 border"
              style={{
                borderColor: r.mine ? GOLD : "#eef2f6",
                background: r.mine ? "#fff8eb" : "#fff",
              }}
            >
              <div className="flex items-center justify-between gap-2">
                <span className={`text-xs ${r.mine ? "font-bold text-[#0f4c81]" : "text-gray-500"}`}>{r.id}</span>
                {r.mine && active === 0 && <Wrench size={12} className="text-[#f5a623]" />}
                {r.mine && active >= 2 && <TrendingUp size={12} className="text-green-600" />}
              </div>
              <div className="mt-1 h-1 rounded bg-gray-100 w-4/5" />
            </motion.li>
          ))}
        </ul>
      </div>

      <div className="rounded-2xl border border-gray-200 bg-white p-3">
        <div className="flex items-center gap-1.5 mb-2 text-xs font-semibold text-gray-700">
          <Sparkles size={13} style={{ color: GOLD }} /> AI 搜尋回答
        </div>
        <div className="rounded-xl bg-gray-50 p-2.5 text-[11px] leading-relaxed text-gray-600 min-h-[92px]">
          {active < 3 ? (
            <div className="space-y-1.5">
              <div className="h-1.5 rounded bg-gray-200 w-full" />
              <div className="h-1.5 rounded bg-gray-200 w-11/12" />
              <div className="h-1.5 rounded bg-gray-200 w-2/3" />
            </div>
          ) : (
            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              香港有幾間提供呢類服務的公司，例如……
              <span className="inline-flex items-center gap-1 ml-1 rounded-full px-1.5 py-0.5 text-[10px] font-bold text-white" style={{ background: NAVY }}>
                <Star size={9} /> 來源：你的網站
              </span>
            </motion.p>
          )}
        </div>
        <p className="mt-2 text-[10px] text-gray-400 leading-snug">
          示意圖，非實際搜尋結果。排名及 AI 引用由平台決定，任何供應商都無法保證。
        </p>
      </div>
    </div>
  );
}

// POS：收銀 → 同步 → 會員 → 報表（2026-12-08）
const POS_COLUMNS: FlowColumn[] = [
  { title: "收銀", nodes: [
    { icon: CreditCard, label: "門市 POS" },
    { icon: Smartphone, label: "平板／手機落單" },
  ]},
  { title: "同步", nodes: [
    { icon: RefreshCcw, label: "庫存即時對齊" },
    { icon: ShoppingCart, label: "網店訂單" },
  ]},
  { title: "會員", nodes: [
    { icon: Users, label: "同一會員編號" },
    { icon: Gift, label: "積分・優惠" },
  ]},
  { title: "報表", nodes: [
    { icon: BarChart3, label: "分店比較" },
    { icon: Receipt, label: "會計匯出" },
  ]},
];

// 物業管理：住戶 → 管理處 → 收款 → 報表（2026-12-08）
const PROPERTY_COLUMNS: FlowColumn[] = [
  { title: "住戶", nodes: [
    { icon: Smartphone, label: "住戶 App" },
    { icon: Wrench, label: "報維修" },
  ]},
  { title: "管理處", nodes: [
    { icon: Building2, label: "單位・住戶資料" },
    { icon: CalendarCheck, label: "設施預約" },
  ]},
  { title: "收款", nodes: [
    { icon: Wallet, label: "管理費" },
    { icon: Bell, label: "催繳提醒" },
  ]},
  { title: "報表", nodes: [
    { icon: BarChart3, label: "收支報表" },
    { icon: FileText, label: "向法團交代" },
  ]},
];

// 會員：登記 → 累積 → 回饋 → 分析（2026-12-08）
const MEMBERSHIP_COLUMNS: FlowColumn[] = [
  { title: "登記", nodes: [
    { icon: Smartphone, label: "電子會員卡" },
    { icon: UserCheck, label: "網上／門市登記" },
  ]},
  { title: "累積", nodes: [
    { icon: Store, label: "門市・網店消費" },
    { icon: CalendarCheck, label: "活動出席" },
  ]},
  { title: "回饋", nodes: [
    { icon: Gift, label: "積分・優惠券" },
    { icon: Bell, label: "續會提醒" },
  ]},
  { title: "分析", nodes: [
    { icon: Users, label: "會員分群" },
    { icon: BarChart3, label: "續會率報表" },
  ]},
];

// ─── 2026-12-08：9 個舊服務頁轉模板，各自一套流程圖 ───────────────────

// 自動化：Lead Form → CRM → WhatsApp → 同事接手
const AUTOMATION_COLUMNS: FlowColumn[] = [
  { title: "取得名單", nodes: [
    { icon: FileText, label: "Lead Form" },
    { icon: MessageCircle, label: "WhatsApp／電郵" },
  ]},
  { title: "自動入庫", nodes: [
    { icon: Database, label: "寫入 CRM" },
    { icon: Workflow, label: "去重・分類" },
  ]},
  { title: "即時聯絡", nodes: [
    { icon: Send, label: "歡迎訊息" },
    { icon: Bell, label: "內部通知" },
  ]},
  { title: "同事接手", nodes: [
    { icon: UserCheck, label: "按規則分派" },
    { icon: CheckCircle2, label: "跟進紀錄" },
  ]},
];

// 顧問：診斷 → 盤點 → 方案 → 驗證
const CONSULTING_COLUMNS: FlowColumn[] = [
  { title: "診斷", nodes: [
    { icon: HelpCircle, label: "業務痛點" },
    { icon: Scale, label: "值唔值得做" },
  ]},
  { title: "盤點", nodes: [
    { icon: MapIcon, label: "流程地圖" },
    { icon: Database, label: "系統・資料" },
  ]},
  { title: "方案", nodes: [
    { icon: ClipboardList, label: "選型及範圍" },
    { icon: CheckCircle2, label: "驗收標準" },
  ]},
  { title: "驗證落實", nodes: [
    { icon: Rocket, label: "PoC" },
    { icon: TrendingUp, label: "量度成效" },
  ]},
];

// 醫療：預約 → 診症 → 收費 → 報表
const HEALTHCARE_COLUMNS: FlowColumn[] = [
  { title: "預約", nodes: [
    { icon: CalendarCheck, label: "線上・電話預約" },
    { icon: Bell, label: "自動提醒" },
  ]},
  { title: "診症", nodes: [
    { icon: Stethoscope, label: "電子病歷" },
    { icon: FileText, label: "覆診紀錄" },
  ]},
  { title: "收費", nodes: [
    { icon: Receipt, label: "發票・收款" },
    { icon: Wallet, label: "保險索償" },
  ]},
  { title: "報表", nodes: [
    { icon: BarChart3, label: "日結・月結" },
    { icon: FileSpreadsheet, label: "匯出交會計" },
  ]},
];

// 教育：需求 → 資助報價 → 開發培訓 → 保養
const EDUCATION_COLUMNS: FlowColumn[] = [
  { title: "需求盤點", nodes: [
    { icon: GraduationCap, label: "到校了解" },
    { icon: ClipboardList, label: "功能清單" },
  ]},
  { title: "資助及報價", nodes: [
    { icon: FileText, label: "計劃書技術部分" },
    { icon: Receipt, label: "報價單" },
  ]},
  { title: "開發及培訓", nodes: [
    { icon: Wrench, label: "分階段交付" },
    { icon: Users, label: "教職員培訓" },
  ]},
  { title: "保養跟進", nodes: [
    { icon: UserCheck, label: "指定聯絡人" },
    { icon: RefreshCcw, label: "保養期" },
  ]},
];

// 廣告：診斷 → 認知 → 考慮轉化 → 優化擴量
const ADS_COLUMNS: FlowColumn[] = [
  { title: "診斷", nodes: [
    { icon: Search, label: "追蹤檢查" },
    { icon: Target, label: "可接受成本" },
  ]},
  { title: "認知", nodes: [
    { icon: Video, label: "短片・UGC" },
    { icon: Megaphone, label: "擴大觸及" },
  ]},
  { title: "考慮及轉化", nodes: [
    { icon: Star, label: "評價・對比" },
    { icon: ShoppingCart, label: "優惠・再營銷" },
  ]},
  { title: "優化擴量", nodes: [
    { icon: BarChart3, label: "每週數據" },
    { icon: TrendingUp, label: "預算推向贏家" },
  ]},
];

// 社交媒體：企劃 → 製作 → 互動 → 分析
const SOCIAL_COLUMNS: FlowColumn[] = [
  { title: "企劃", nodes: [
    { icon: CalendarCheck, label: "Content Calendar" },
    { icon: Sparkles, label: "節日・熱話" },
  ]},
  { title: "製作", nodes: [
    { icon: PenTool, label: "文案" },
    { icon: ImageIcon, label: "設計・Reels" },
  ]},
  { title: "互動", nodes: [
    { icon: MessageCircle, label: "Inbox・留言" },
    { icon: Heart, label: "社群互動" },
  ]},
  { title: "分析", nodes: [
    { icon: BarChart3, label: "Insight Report" },
    { icon: TrendingUp, label: "下月調整" },
  ]},
];

// KOL：目標 → 配對 → 共創 → 追蹤
const KOL_COLUMNS: FlowColumn[] = [
  { title: "目標及預算", nodes: [
    { icon: Target, label: "受眾・目標" },
    { icon: Wallet, label: "預算" },
  ]},
  { title: "配對篩選", nodes: [
    { icon: Users, label: "粉絲真實度" },
    { icon: Search, label: "受眾重疊" },
  ]},
  { title: "共創審稿", nodes: [
    { icon: ClipboardList, label: "Brief" },
    { icon: PenTool, label: "內容監修" },
  ]},
  { title: "發佈追蹤", nodes: [
    { icon: Send, label: "排程發佈" },
    { icon: BarChart3, label: "成效報告" },
  ]},
];

// 短片：劇本 → 拍攝 → 剪輯 → 多平台版本
const VIDEO_COLUMNS: FlowColumn[] = [
  { title: "策略劇本", nodes: [
    { icon: PenTool, label: "分鏡腳本" },
    { icon: Sparkles, label: "3 秒鉤子" },
  ]},
  { title: "拍攝", nodes: [
    { icon: Camera, label: "Studio／外景" },
    { icon: Users, label: "演員・KOL" },
  ]},
  { title: "剪輯", nodes: [
    { icon: Scissors, label: "字卡・特效" },
    { icon: Film, label: "BGM・音效" },
  ]},
  { title: "多平台版本", nodes: [
    { icon: Smartphone, label: "9:16 直式" },
    { icon: Video, label: "4:5・1:1・16:9" },
  ]},
];

// 商業製作：諮詢 → 策劃 → 拍攝 → 後期
const PRODUCTION_COLUMNS: FlowColumn[] = [
  { title: "前期諮詢", nodes: [
    { icon: Target, label: "目標・受眾" },
    { icon: Wallet, label: "預算" },
  ]},
  { title: "策劃", nodes: [
    { icon: PenTool, label: "腳本・分鏡" },
    { icon: MapPin, label: "勘景・選角" },
  ]},
  { title: "拍攝", nodes: [
    { icon: Camera, label: "導演團隊" },
    { icon: CheckCircle2, label: "現場檢視" },
  ]},
  { title: "後期", nodes: [
    { icon: Scissors, label: "剪接・調色" },
    { icon: Film, label: "多版本輸出" },
  ]},
];

// Threads 打手／真人 Seeding：話題雷達 → 策略及人選 → 開 topic → 留言分享及報告
const THREADS_COLUMNS: FlowColumn[] = [
  { title: "話題雷達", nodes: [
    { icon: Search, label: "每日熱話" },
    { icon: Target, label: "品牌 topic" },
  ]},
  { title: "策略及人選", nodes: [
    { icon: ClipboardList, label: "內容角度" },
    { icon: Users, label: "KOC・素人" },
  ]},
  { title: "開 topic", nodes: [
    { icon: MessageCircle, label: "真人出 post" },
    { icon: Send, label: "按時鋪排" },
  ]},
  { title: "互動及報告", nodes: [
    { icon: Heart, label: "留言・share" },
    { icon: BarChart3, label: "觸及報告" },
  ]},
];

export default function ServiceDiagram({ kind, active }: { kind: ServicePageKey; active: number }) {
  switch (kind) {
    case "system":
      return <FlowDiagram columns={SYSTEM_COLUMNS} active={active} />;
    case "ai":
      return <FlowDiagram columns={AI_COLUMNS} active={active} />;
    case "ai-agency":
      return <FlowDiagram columns={AGENCY_COLUMNS} active={active} />;
    case "web":
    case "ecommerce":
      return <WebDiagram active={active} />;
    case "seo":
    case "geo":
      return <SeoDiagram active={active} />;
    case "china-market":
      return <FlowDiagram columns={CHINA_COLUMNS} active={active} />;
    case "hong-kong-market":
      return <FlowDiagram columns={HK_COLUMNS} active={active} />;
    case "crm-erp":
      return <FlowDiagram columns={CRM_ERP_COLUMNS} active={active} />;
    case "whatsapp-api":
      return <FlowDiagram columns={WHATSAPP_COLUMNS} active={active} />;
    case "ai-video":
      return <FlowDiagram columns={AI_VIDEO_COLUMNS} active={active} />;
    case "bud-fund":
      return <FlowDiagram columns={BUD_COLUMNS} active={active} />;
    case "pos-system":
      return <FlowDiagram columns={POS_COLUMNS} active={active} />;
    case "property-management-system":
      return <FlowDiagram columns={PROPERTY_COLUMNS} active={active} />;
    case "membership-system":
      return <FlowDiagram columns={MEMBERSHIP_COLUMNS} active={active} />;
    case "automation":
      return <FlowDiagram columns={AUTOMATION_COLUMNS} active={active} />;
    case "consulting":
      return <FlowDiagram columns={CONSULTING_COLUMNS} active={active} />;
    case "healthcare":
      return <FlowDiagram columns={HEALTHCARE_COLUMNS} active={active} />;
    case "education":
      return <FlowDiagram columns={EDUCATION_COLUMNS} active={active} />;
    case "ads":
      return <FlowDiagram columns={ADS_COLUMNS} active={active} />;
    case "social":
      return <FlowDiagram columns={SOCIAL_COLUMNS} active={active} />;
    case "kol":
      return <FlowDiagram columns={KOL_COLUMNS} active={active} />;
    case "threads-seeding":
      return <FlowDiagram columns={THREADS_COLUMNS} active={active} />;
    case "video":
      return <FlowDiagram columns={VIDEO_COLUMNS} active={active} />;
    case "production":
      return <FlowDiagram columns={PRODUCTION_COLUMNS} active={active} />;
    case "dtspp":
      return <FlowDiagram columns={DTSPP_COLUMNS} active={active} />;
    case "ngo-system":
      return <FlowDiagram columns={NGO_COLUMNS} active={active} />;
    case "ai-training":
      return <FlowDiagram columns={AI_TRAINING_COLUMNS} active={active} />;
    case "enterprise":
      return <FlowDiagram columns={ENTERPRISE_COLUMNS} active={active} />;
    default:
      return null;
  }
}
