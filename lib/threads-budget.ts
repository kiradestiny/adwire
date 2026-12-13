/**
 * Threads 推廣預算計算器（2026-12-13 新增）— /threads-budget-calculator/
 *
 * 公開價只寫「HK$15,000 起」（Willy 2026-12-13：內部最低價唔可以公開）。
 * 帖數／留言數／帳號數係一般建議範圍，按 SOP v3 的 4 波 campaign 結構推算，
 * 未經逐個客戶核實，頁面寫明「實際按報價單列明」。Willy 確認後可直接改 SCALE_BASE。
 */
// 同 lib/threads-post-check.ts 的 INDUSTRIES 一致（唔 import，方便 node 直接跑測試）
export const BUDGET_INDUSTRIES: [string, string][] = [
  ["food", "餐飲／餐廳"],
  ["fmcg", "食品／飲品／零食"],
  ["beauty", "美容／護膚"],
  ["health", "健康／保健"],
  ["retail", "零售／電商"],
  ["education", "教育／課程"],
  ["service", "專業服務"],
  ["other", "其他"],
];

export type BudgetGoal = "launch" | "buzz" | "event" | "reputation";
export type BudgetDuration = "2w" | "1m" | "3m";
export type BudgetScale = "trial" | "standard" | "large";
export type BudgetPlatform = "threads" | "ig" | "xhs";
export type BudgetAccounts = "ordinary" | "koc" | "kol";

export const BUDGET_GOALS: [BudgetGoal, string][] = [
  ["launch", "新品上市／新店開張"],
  ["buzz", "提升品牌討論度"],
  ["event", "配合節日或活動"],
  ["reputation", "長期建立口碑"],
];
export const BUDGET_DURATIONS: [BudgetDuration, string][] = [
  ["2w", "2 星期"],
  ["1m", "1 個月"],
  ["3m", "3 個月"],
];
export const BUDGET_SCALES: [BudgetScale, string][] = [
  ["trial", "先試水"],
  ["standard", "標準"],
  ["large", "大規模"],
];
export const BUDGET_PLATFORMS: [BudgetPlatform, string][] = [
  ["threads", "Threads"],
  ["ig", "Instagram"],
  ["xhs", "小紅書"],
];
export const BUDGET_ACCOUNTS: [BudgetAccounts, string][] = [
  ["ordinary", "真人素人"],
  ["koc", "素人＋KOC"],
  ["kol", "素人＋KOC＋KOL"],
];

/** 每月建議範圍（Threads 單一平台） */
const SCALE_BASE: Record<BudgetScale, { topics: [number, number]; comments: [number, number]; accounts: [number, number] }> = {
  trial: { topics: [4, 6], comments: [10, 20], accounts: [10, 20] },
  standard: { topics: [8, 12], comments: [20, 30], accounts: [25, 40] },
  large: { topics: [15, 25], comments: [30, 50], accounts: [50, 80] },
};

export const PUBLIC_START_PRICE = "HK$15,000 起";

/** 過往 campaign 例子（Willy 2026-12-13 提供；客戶名稱及報告保密） */
export const PAST_RESULTS = [
  { value: "2,000+", label: "分享" },
  { value: "300+", label: "留言" },
  { value: "約 3,000", label: "讚好" },
  { value: "5–6 萬", label: "觸及人數" },
];
export const PAST_RESULTS_NOTE = "單一 campaign 例子；有 campaign 觸及超過 10 萬人。客戶名稱及報告保密，結果按產品、題材及規模而異，唔構成保證。";

export interface BudgetInput {
  goal: BudgetGoal;
  industry: string;
  duration: BudgetDuration;
  scale: BudgetScale;
  platforms: BudgetPlatform[];
  accounts: BudgetAccounts;
}

export interface BudgetPlan {
  title: string;
  perLabel: string;
  topics: [number, number];
  commentsPerTopic: [number, number];
  totalComments: [number, number];
  accounts: [number, number];
  priceLine: string;
  priceDrivers: string[];
  waves: { when: string; title: string; desc: string }[];
  prepare: string[];
  notes: string[];
  whatsappText: string;
}

function labelOf<T extends string>(list: [T, string][], v: T): string {
  return list.find(([k]) => k === v)?.[1] ?? v;
}

export function buildBudgetPlan(input: BudgetInput): BudgetPlan {
  const base = SCALE_BASE[input.scale];
  const short = input.duration === "2w";
  const topics: [number, number] = short
    ? [Math.max(3, Math.ceil(base.topics[0] * 0.6)), Math.ceil(base.topics[1] * 0.6)]
    : base.topics;
  const accounts: [number, number] = short
    ? [Math.max(8, Math.ceil(base.accounts[0] * 0.8)), Math.ceil(base.accounts[1] * 0.8)]
    : base.accounts;
  const commentsPerTopic = base.comments;
  const totalComments: [number, number] = [topics[0] * commentsPerTopic[0], topics[1] * commentsPerTopic[1]];
  const perLabel = input.duration === "3m" ? "每月" : input.duration === "2w" ? "2 星期內" : "1 個月內";
  const ind = { label: BUDGET_INDUSTRIES.find(([k]) => k === input.industry)?.[1] ?? "其他" };
  const platforms = input.platforms.length ? input.platforms : (["threads"] as BudgetPlatform[]);

  const title = `${labelOf(BUDGET_SCALES, input.scale)}・${labelOf(BUDGET_DURATIONS, input.duration)}・${labelOf(BUDGET_GOALS, input.goal)}`;

  const priceLine =
    input.scale === "trial"
      ? `${PUBLIC_START_PRICE}，第一次做可以先揀一個產品試水`
      : input.scale === "standard"
        ? `${PUBLIC_START_PRICE}，按帖數同留言數報價`
        : `${PUBLIC_START_PRICE}，按帖數、平台數量及合作帳號報價`;

  const priceDrivers: string[] = [];
  if (platforms.length > 1) priceDrivers.push(`${platforms.length} 個平台：每個平台分開列明帖數同留言數`);
  if (input.accounts === "koc") priceDrivers.push("加 KOC：按人選及帖數計");
  if (input.accounts === "kol") priceDrivers.push("加 KOL：KOL 費用以 KOL 報價為準，另計");
  if (input.duration === "3m") priceDrivers.push("3 個月：以月費計，每月列明數量");
  if (input.industry === "health" || input.industry === "beauty") priceDrivers.push("健康／美容題材：要預留時間核實產品聲稱");
  if (input.scale === "large") priceDrivers.push("大規模：帳號同留言數量較多");
  if (!priceDrivers.length) priceDrivers.push("單一平台、真人素人：最簡單的組合");

  const span = input.duration === "2w" ? ["第 1–2 日", "第 3–7 日", "第 8–12 日", "第 13–14 日"] : input.duration === "1m" ? ["第 1 星期", "第 2 星期", "第 3 星期", "第 4 星期"] : ["每月第 1 星期", "每月第 2 星期", "每月第 3 星期", "每月第 4 星期"];
  const waves = [
    { when: "開始前 3–7 日", title: "準備", desc: "了解產品、定 2–3 個討論角度、揀人選；可以嘅話先安排試用或者試食。" },
    { when: span[0], title: "第一波：開話題", desc: "少量較有影響力的真人帳號先以用家角度出帖。" },
    { when: span[1], title: "第二波：多人跟進", desc: "唔同身份的素人分享自己經驗、留言同分享，令話題唔會得一篇帖。" },
    { when: span[2], title: "第三波：官方接話", desc: "官方帳號回應問題、補充資料，接住有興趣的人。" },
    { when: span[3], title: "報告同調整", desc: "交觸及、留言、分享、讚好數字同帳號記錄，決定下一輪點做。" },
  ];

  const prepare = [
    "公司同產品資料，講得出一個人哋未聽過的賣點",
    "產品聲稱的根據（成分、測試、證書）",
    "重要日期：開售、開幕、節日或者活動",
  ];
  if (input.industry === "food" || input.industry === "fmcg") prepare.push("試食或者樣本安排，等素人講得出真實口感");
  if (input.industry === "beauty" || input.industry === "health") prepare.push("試用裝，以及唔可以講的功效字眼清單");
  if (input.goal === "event") prepare.push("活動細節同截止日期");
  prepare.push("官方帳號有人負責回覆留言");

  const notes: string[] = [];
  if (input.goal === "reputation" && input.duration === "2w") notes.push(`長期口碑通常要按月做，2 星期比較適合試水或者配合 ${ind.label} 的單一活動。`);
  if (input.scale === "large" && input.duration === "2w") notes.push("2 星期內做大規模，帖文會比較密，要預留足夠角度避免內容重複。");
  if (platforms.includes("xhs")) notes.push("小紅書適合種草筆記同搜尋，寫法同 Threads 唔同，會分開處理。");
  notes.push("全部用真人帳號；KOC／KOL 收費合作按平台規則用付費合作工具標示。");

  const whatsappText = [
    "你好 ADWire，我用咗 Threads 推廣預算計算器，想攞報價：",
    `目標：${labelOf(BUDGET_GOALS, input.goal)}`,
    `行業：${ind.label}`,
    `平台：${platforms.map((p) => labelOf(BUDGET_PLATFORMS, p)).join("、")}`,
    `時間：${labelOf(BUDGET_DURATIONS, input.duration)}`,
    `規模：${labelOf(BUDGET_SCALES, input.scale)}`,
    `帳號：${labelOf(BUDGET_ACCOUNTS, input.accounts)}`,
  ].join("\n");

  return { title, perLabel, topics, commentsPerTopic, totalComments, accounts, priceLine, priceDrivers, waves, prepare, notes, whatsappText };
}
