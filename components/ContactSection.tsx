"use client";

import { motion, AnimatePresence } from "framer-motion";
import {
  Mail, MapPin, Phone, AlertCircle, Loader2,
  CheckCircle2, MessageCircle, Shield, Zap, Gift, Star,
} from "lucide-react";
import { useState, useEffect, useCallback, useRef } from "react";
import { useRouter, usePathname } from "next/navigation";

// ─── Service Options ──────────────────────────────────────────────────────────
// 服務選項統一由 public/config/services.json 管理（Single Source of Truth）
// 前端和後端（send-mail.php）都從同一份 JSON 讀取，無需手動同步
import { SERVICE_OPTIONS } from "@/lib/service-options";
import { WHATSAPP_DISPLAY, getWhatsAppUrl } from "@/lib/site-config";
import {
  browserLocalStorage,
  isConfirmedSubmission,
  markFormSubmitted,
  safeStorageRead,
  safeStorageRemove,
  safeStorageWrite,
} from "@/lib/form-submission";
import { formatSubmitFailure } from "@/lib/mail-error";
import { resetTurnstileAfterFailure } from "@/lib/turnstile-retry";

/**
 * 表單送出端點。
 *
 * 預設為網域根目錄的 /send-mail.php（正式站行為不變）。
 * Staging 建置時會設定 NEXT_PUBLIC_FORM_ENDPOINT=/staging/send-mail.php，
 * 避免 staging 的測試提交誤送到正式站的收件流程及 CRM。
 */
const FORM_ENDPOINT = process.env.NEXT_PUBLIC_FORM_ENDPOINT || "/send-mail.php";

// ─── Cloudflare Turnstile ─────────────────────────────────────────────────────
/** 網站金鑰（Site Key）—— 公開值，只作呼叫 widget 用；密鑰只存放於伺服器端。 */
const TURNSTILE_SITE_KEY = "0x4AAAAAAFFvSQ_aR523_Eeq";

/**
 * Turnstile widget 以 explicit 模式 render，所以要自行宣告全域型別。
 * 用 explicit（而唔係自動掃描）係為咗控制 render 時機同容器。
 */
declare global {
  interface Window {
    turnstile?: {
      render: (el: HTMLElement, options: Record<string, unknown>) => string;
      reset: (widgetId?: string) => void;
    };
  }
}

const PHONE_DIGITS_REGEX = /^\d{8,15}$/;
const CLIENT_SUBMIT_COOLDOWN_MS = 60_000;
const MIN_FORM_FILL_MS = 4_000;
const SUBMIT_COOLDOWN_STORAGE_KEY = "adwire_contact_submit_cooldown_until";

/**
 * 問卷（/start/）交接用的 sessionStorage key。
 * 只放非個人的答案摘要，不含姓名／電話／電郵；讀取後即刪除。
 */
const PREFILL_STORAGE_KEY = "adwire_assessment_prefill_v1";
/** 預填訊息上限，與訊息欄位 maxLength 一致，避免超長內容。 */
const PREFILL_MESSAGE_MAX_LENGTH = 2000;

/** 送出前以固定次序驗證的欄位，用作「聚焦第一個錯誤欄位」。 */
const VALIDATED_FIELD_ORDER = ["name", "phone", "email", "company", "companySite"] as const;

/** 可見欄位 → 實際 input id（用於聚焦錯誤欄位）。 */
const VISIBLE_FIELD_IDS: Record<string, string> = {
  name: "contact-name",
  phone: "contact-phone",
  email: "contact-email",
  company: "contact-company",
  companySite: "contact-companysite",
};

const sanitizePhoneInput = (value: string) => value.replace(/\D/g, "").slice(0, 15);

// ─── 項目分流選項（用於預審，不影響現有服務白名單）────────────────────────────
/** 預算區間 — 必須包含「尚未確定」，避免未定預算的查詢被排除 */
const BUDGET_OPTIONS = [
  "尚未確定",
  "HK$10,000 以下",
  "HK$10,000 – 30,000",
  "HK$30,000 – 80,000",
  "HK$80,000 – 200,000",
  "HK$200,000 以上",
] as const;

/** 預計開始時間 */
const TIMELINE_OPTIONS = [
  "尚未確定",
  "一個月內",
  "一至三個月內",
  "三個月以上",
  "先了解，未決定時間",
] as const;

// ─── Per-field validators ─────────────────────────────────────────────────────
/**
 * 只用「數字、空白、標點、符號」組成的字串（即完全冇文字）。
 * 刻意避開 Unicode property escapes（\p{L}）以免受 tsconfig target 限制；
 * 客戶端只負責即時提示，最終把關在 send-mail.php。
 */
const NON_LETTER_ONLY = /^[\d\s\-._,:;/\\|()\[\]{}@#*"'+=~`^$%&!?<>]*$/;

/** 有數字但完全冇文字 → 亂填（例如公司欄填 03669835）。"-"、"無"、"N/A" 不會觸發。 */
const isNumericGibberish = (value: string): boolean => {
  const s = value.trim();
  return s !== "" && /\d/.test(s) && NON_LETTER_ONLY.test(s);
};

const VALIDATORS: Record<string, (v: string) => string> = {
  name: v => {
    const s = v.trim();
    if (s.length < 2) return "請輸入姓名（最少 2 字）";
    if (NON_LETTER_ONLY.test(s)) return "姓名不可只填數字或符號";
    return "";
  },
  phone: v => PHONE_DIGITS_REGEX.test(v.trim()) ? "" : "請輸入 8 至 15 位數字，不能包含空格或符號",
  email: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) ? "" : "請輸入有效電郵地址",
  // 公司／品牌名稱與公司網站「不可能」是純數字（負責人指出）；留空仍可通過
  company:     v => isNumericGibberish(v) ? "公司／品牌名稱不可只填數字（可留空）" : "",
  companySite: v => isNumericGibberish(v) ? "公司網站不可只填數字（可留空）" : "",
};

type FormValues = {
  name: string; phone: string; email: string;
  service: string; message: string;
  /** 項目預審欄位（全部選填，用於加快分流及回覆） */
  company: string;
  companySite: string;
  budget: string;
  timeline: string;
  systemInfo: string;
  website: string; formStartedAt: string;
};

type VisibleFormField =
  | "name" | "phone" | "email" | "service" | "message"
  | "company" | "companySite" | "budget" | "timeline" | "systemInfo";

const OPTIONAL_VISIBLE_FIELDS: VisibleFormField[] = [
  "company", "companySite", "budget", "timeline", "systemInfo",
];

const REQUIRED_VISIBLE_FIELDS: VisibleFormField[] = ["name", "phone", "email"];

const INITIAL_TOUCHED_STATE: Record<VisibleFormField, boolean> = {
  name: false,
  phone: false,
  email: false,
  service: false,
  message: false,
  company: false,
  companySite: false,
  budget: false,
  timeline: false,
  systemInfo: false,
};

const SUBMITTED_TOUCHED_STATE: Record<VisibleFormField, boolean> = {
  name: true,
  phone: true,
  email: true,
  service: true,
  message: true,
  company: true,
  companySite: true,
  budget: true,
  timeline: true,
  systemInfo: true,
};

const isVisibleField = (name: keyof FormValues): name is VisibleFormField =>
  (REQUIRED_VISIBLE_FIELDS as string[]).includes(name) ||
  (OPTIONAL_VISIBLE_FIELDS as string[]).includes(name);

// ─── FloatingInput ─────────────────────────────────────────────────────────────
// Animated floating label + real-time validation feedback per field
function FloatingInput({
  id, name, type = "text", label, required, maxLength, autoComplete, inputMode, pattern,
  value, onChange, onBlur, touched, error,
}: {
  id: string; name: keyof FormValues; type?: string; label: string;
  required?: boolean; maxLength?: number; autoComplete?: string;
  inputMode?: React.HTMLAttributes<HTMLInputElement>["inputMode"]; pattern?: string;
  value: string; touched: boolean; error: string;
  onChange: (name: keyof FormValues, value: string) => void;
  onBlur:   (name: keyof FormValues, value: string) => void;
}) {
  const hasValue = value.length > 0;
  const isValid  = touched && !error && hasValue;
  const isError  = touched && !!error;

  const ringCls = isError
    ? "border-red-400 ring-2 ring-red-100"
    : isValid
    ? "border-green-400 ring-2 ring-green-50"
    : "border-gray-200 focus-within:border-[#f5a623] focus-within:ring-2 focus-within:ring-[#f5a623]/20";

  return (
    <div className="space-y-1">
      <div className={`relative rounded-lg border bg-gray-50 transition-all duration-200 ${ringCls}`}>
        <input
          id={id}
          name={name}
          type={type}
          required={required}
          maxLength={maxLength}
          autoComplete={autoComplete}
          inputMode={inputMode}
          pattern={pattern}
          value={value}
          placeholder=" "
          aria-required={required}
          aria-invalid={isError || undefined}
          aria-describedby={isError ? `${id}-error` : undefined}
          onChange={e => onChange(name, e.target.value)}
          onBlur={e  => onBlur(name, e.target.value)}
          className="peer w-full px-4 pb-2 pt-6 bg-transparent outline-none text-sm text-gray-800"
        />

        {/* Floating label — CSS peer handles focus; React handles "has value" */}
        <label
          htmlFor={id}
          className={[
            "pointer-events-none absolute left-4 transition-all duration-200 select-none",
            hasValue
              ? "top-1.5 text-[10px] font-semibold text-gray-400"
              : "top-1/2 -translate-y-1/2 text-sm text-gray-400",
            "peer-focus:!top-1.5 peer-focus:!translate-y-0",
            "peer-focus:!text-[10px] peer-focus:!font-semibold peer-focus:!text-[#f5a623]",
          ].join(" ")}
        >
          {label}
          {required && <span className="text-red-400 ml-0.5">*</span>}
        </label>

        {/* Success checkmark */}
        {isValid && (
          <CheckCircle2
            size={15}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-green-500 pointer-events-none"
          />
        )}
      </div>

      {/* Animated error message */}
      <AnimatePresence>
        {isError && (
          <motion.p
            id={`${id}-error`}
            role="alert"
            initial={{ opacity: 0, height: 0, marginTop: 0 }}
            animate={{ opacity: 1, height: "auto", marginTop: 4 }}
            exit={{ opacity: 0, height: 0, marginTop: 0 }}
            transition={{ duration: 0.2 }}
            className="text-xs text-red-500 flex items-center gap-1 pl-1"
          >
            <AlertCircle size={12} />
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}


// ─── ContactSection ────────────────────────────────────────────────────────────
/** 聯絡頁用：換走「準備好開始你的項目了嗎？」呢類首頁式標題，其他頁面唔傳就維持原樣 */
type ContactHeading = { eyebrow: string; title: string; accent: string; intro?: string };

export default function ContactSection({
  defaultService,
  heading,
}: {
  defaultService?: string;
  heading?: ContactHeading;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const [mounted, setMounted]           = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  // ─── Cloudflare Turnstile（2026-09-28）─────────────────────────────────────
  // 模式用 non-interactive：真客只會見到短暫「載入中」，唔需要撳任何嘢。
  // 刻意唔用 managed —— 佢喺 IG／FB App 內置瀏覽器有相容問題，會令真客送唔到表單。
  // 若 script 載入失敗（例如被 ad-blocker 擋），會照樣提交，交由後端評分決定，
  // 唔會因為第三方驗證而白白走客。
  const turnstileBoxRef = useRef<HTMLDivElement | null>(null);
  const turnstileTokenRef = useRef<string>("");
  const turnstileFailedRef = useRef(false);
  /** render() 回傳嘅 Turnstile widget id，用於失敗後「精準 reset」呢一個 widget */
  const turnstileWidgetIdRef = useRef<string | null>(null);
  /** 只初始化一次 Turnstile（按需求才載入，避免每個訪客一入站就下載第三方腳本） */
  const turnstileStartedRef = useRef(false);
  /** 整個查詢區，用於 IntersectionObserver 判斷表單是否接近視口 */
  const sectionRef = useRef<HTMLElement | null>(null);

  /**
   * 按需初始化 Turnstile（2026-10-15）。
   *
   * 原本在 mount 時立即注入 Cloudflare 腳本並 render widget，等於每個訪客
   * 一入首頁就下載約 600KB challenge 資源。現在改為「表單接近視口時才初始化」，
   * 並在送出時再呼叫一次（快速提交路徑亦可用）。
   *
   * 防濫用設計完全不變：
   *   - widget 仍為 non-interactive，真客唔需要撳任何嘢
   *   - script 載入失敗／widget 出錯 → 照樣提交，交由後端評分決定，永不擋真客
   *   - token 過期 → 清空 token，重試時重新等待，逾時後照樣提交
   */
  const initTurnstile = useCallback(() => {
    if (!TURNSTILE_SITE_KEY || turnstileStartedRef.current) return;
    if (!turnstileBoxRef.current) return;

    const renderWidget = () => {
      if (!turnstileBoxRef.current || !window.turnstile) return;
      try {
        turnstileWidgetIdRef.current = window.turnstile.render(turnstileBoxRef.current, {
          sitekey: TURNSTILE_SITE_KEY,
          theme: "light",
          callback: (token: string) => {
            turnstileTokenRef.current = token;
            // 新 token 一到 = widget 已恢復可用 → 清走之前嘅失敗標記
            turnstileFailedRef.current = false;
          },
          "expired-callback": () => { turnstileTokenRef.current = ""; },
          "error-callback": () => {
            turnstileFailedRef.current = true;
            // widget 出錯 → token 已失效，唔可以留低被下一次提交重用
            turnstileTokenRef.current = "";
          },
        });
      } catch {
        turnstileFailedRef.current = true;
      }
    };

    turnstileStartedRef.current = true;

    if (window.turnstile) { renderWidget(); return; }

    const existing = document.querySelector<HTMLScriptElement>("script[data-adwire-turnstile]");
    if (existing) {
      existing.addEventListener("load", renderWidget);
      return;
    }

    const script = document.createElement("script");
    script.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
    script.async = true;
    script.defer = true;
    script.setAttribute("data-adwire-turnstile", "1");
    script.addEventListener("load", renderWidget);
    script.addEventListener("error", () => { turnstileFailedRef.current = true; });
    document.head.appendChild(script);
  }, []);

  /* 查詢區接近視口（預留 200px）時才按需載入 Turnstile */
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") { initTurnstile(); return; }

    const observer = new IntersectionObserver(
      entries => {
        if (entries.some(entry => entry.isIntersecting)) {
          initTurnstile();
          observer.disconnect();
        }
      },
      { rootMargin: "200px 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [initTurnstile]);


  /** 等 Turnstile 產生 token（最多 5 秒）。失敗或被擋則回空字串，照樣提交。 */
  const waitForTurnstileToken = async (maxMs = 5000): Promise<string> => {
    const started = Date.now();
    while (!turnstileTokenRef.current && !turnstileFailedRef.current && Date.now() - started < maxMs) {
      await new Promise(resolve => setTimeout(resolve, 150));
    }
    return turnstileTokenRef.current;
  };
  const [submitError, setSubmitError]   = useState<string | null>(null);
  const [shake, setShake]               = useState(false);
  const [cooldownUntil, setCooldownUntil] = useState<number | null>(null);
  const [cooldownRemaining, setCooldownRemaining] = useState(0);

  // ── 服務選項（含 fallback）──────────────────────────────────────────────
  // 若 defaultService 不在 services.json 白名單（例如新增服務頁未同步 JSON），
  // 就把它注入選項首位。否則會出現兩個靜默錯誤：
  //   1) <select> 找不到對應 option，瀏覽器會顯示第一項（錯的服務）
  //   2) send-mail.php 的白名單檢查會把它改成「未指定」，客人真正想查的服務消失
  const serviceOptions: readonly string[] =
    defaultService && !SERVICE_OPTIONS.includes(defaultService)
      ? [defaultService, ...SERVICE_OPTIONS]
      : SERVICE_OPTIONS;

  const [values, setValues] = useState<FormValues>({
    name: "", phone: "", email: "",
    service: serviceOptions[0],
    message: "",
    company: "",
    companySite: "",
    budget: BUDGET_OPTIONS[0],
    timeline: TIMELINE_OPTIONS[0],
    systemInfo: "",
    website: "",
    formStartedAt: "",
  });
  const [touched, setTouched] = useState<Record<VisibleFormField, boolean>>(INITIAL_TOUCHED_STATE);
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    setMounted(true);
    setValues(prev => ({ ...prev, formStartedAt: new Date().toISOString() }));

    // localStorage 同樣可能被封鎖（讀都可以 throw）→ 用 safeStorageRead 包住，
    // 否則整個 mount effect 會爆，表單連帶受影響。
    const storedCooldownUntil = Number(
      safeStorageRead(browserLocalStorage(), SUBMIT_COOLDOWN_STORAGE_KEY) ?? "0"
    );
    if (Number.isFinite(storedCooldownUntil) && storedCooldownUntil > Date.now()) {
      setCooldownUntil(storedCooldownUntil);
    }

    // 服務頁方案／組合 CTA 點擊時預填訊息（同頁事件，不讀 URL、不自動送出）
    const onPrefillPlan = (ev: Event) => {
      const detail = (ev as CustomEvent<{ message?: unknown }>).detail;
      if (!detail || typeof detail.message !== "string") return;
      const clamped = detail.message.trim().slice(0, 400);
      if (!clamped) return;
      setValues(prev => ({ ...prev, message: clamped }));
      setTimeout(() => {
        const nameEl = document.getElementById("contact-name");
        if (nameEl) nameEl.focus({ preventScroll: true });
      }, 450);
    };
    window.addEventListener("adwire:prefill-plan", onPrefillPlan);
    return () => window.removeEventListener("adwire:prefill-plan", onPrefillPlan);
  }, []);

  /* ── 問卷（/start/）交接：預填表單 ─────────────────────────────────────────
     只在 /contact/ 掛載時讀取 sessionStorage 的 adwire_assessment_prefill_v1。
     規則：
       · 只接受白名單內的 service，budget／timeline 亦需符合既有選項
       · message 會 clamp 長度；不含任何個人資料（問卷只寫非敏感答案）
       · JSON 無效／storage 被封鎖 → 靜默略過，表單保持可用
       · 讀取後即刪除 key；永不讀取 URL query string；永不自動送出 */
  useEffect(() => {
    if (pathname !== "/contact/" && pathname !== "/contact") return;

    let raw: string | null = null;
    try {
      raw = window.sessionStorage.getItem(PREFILL_STORAGE_KEY);
    } catch {
      return; // storage 被封鎖 → 靜默略過
    }
    if (!raw) return;

    try {
      const parsed: unknown = JSON.parse(raw);
      if (parsed && typeof parsed === "object") {
        const data = parsed as Record<string, unknown>;

        const service =
          typeof data.service === "string" && SERVICE_OPTIONS.includes(data.service)
            ? data.service
            : "";
        const message =
          typeof data.message === "string"
            ? data.message.slice(0, PREFILL_MESSAGE_MAX_LENGTH)
            : "";
        const budget =
          typeof data.budget === "string" &&
          (BUDGET_OPTIONS as readonly string[]).includes(data.budget)
            ? data.budget
            : "";
        const timeline =
          typeof data.timeline === "string" &&
          (TIMELINE_OPTIONS as readonly string[]).includes(data.timeline)
            ? data.timeline
            : "";

        if (service || message || budget || timeline) {
          setValues(prev => ({
            ...prev,
            ...(service ? { service } : {}),
            ...(message ? { message } : {}),
            ...(budget ? { budget } : {}),
            ...(timeline ? { timeline } : {}),
          }));
        }
      }
    } catch {
      // 無效 JSON → 靜默略過，保持表單可用
    } finally {
      try {
        window.sessionStorage.removeItem(PREFILL_STORAGE_KEY);
      } catch {
        /* 略過 */
      }
    }
  }, [pathname]);

  useEffect(() => {
    if (!cooldownUntil) {
      setCooldownRemaining(0);
      return;
    }

    const syncCooldown = () => {
      const remainingMs = Math.max(0, cooldownUntil - Date.now());

      if (remainingMs <= 0) {
        setCooldownUntil(null);
        setCooldownRemaining(0);
        safeStorageRemove(browserLocalStorage(), SUBMIT_COOLDOWN_STORAGE_KEY);
        return;
      }

      setCooldownRemaining(Math.ceil(remainingMs / 1000));
    };

    syncCooldown();
    const intervalId = window.setInterval(syncCooldown, 1000);

    return () => window.clearInterval(intervalId);
  }, [cooldownUntil]);

  const startClientCooldown = useCallback((durationMs = CLIENT_SUBMIT_COOLDOWN_MS) => {
    const nextCooldownUntil = Date.now() + durationMs;
    setCooldownUntil(nextCooldownUntil);
    // best-effort：storage 被封鎖都只係冇咗冷卻記憶，唔可以因此拋錯。
    safeStorageWrite(browserLocalStorage(), SUBMIT_COOLDOWN_STORAGE_KEY, String(nextCooldownUntil));
  }, []);

  const triggerShake = () => {
    setShake(true);
    setTimeout(() => setShake(false), 600);
  };

  const handleChange = useCallback((name: keyof FormValues, value: string) => {
    const nextValue = name === "phone" ? sanitizePhoneInput(value) : value;

    setValues(prev => ({ ...prev, [name]: nextValue }));

    if (submitError) {
      setSubmitError(null);
    }

    if (isVisibleField(name) && touched[name]) {
      const validate = VALIDATORS[name];
      if (validate) setErrors(prev => ({ ...prev, [name]: validate(nextValue) }));
    }
  }, [submitError, touched]);

  const handleBlur = useCallback((name: keyof FormValues, value: string) => {
    const nextValue = name === "phone" ? sanitizePhoneInput(value) : value;

    if (isVisibleField(name)) {
      setTouched(prev => ({ ...prev, [name]: true }));
    }

    if (nextValue !== value) {
      setValues(prev => ({ ...prev, [name]: nextValue }));
    }

    const validate = VALIDATORS[name];
    if (validate) setErrors(prev => ({ ...prev, [name]: validate(nextValue) }));
  }, []);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (cooldownRemaining > 0) {
      setSubmitError(`提交過於頻繁，請於 ${cooldownRemaining} 秒後再試。`);
      triggerShake();
      return;
    }

    if (values.website.trim()) {
      setSubmitError("提交驗證失敗，請稍後再試。");
      triggerShake();
      return;
    }

    // ── 先驗證欄位（required／格式），再檢查時間閘 ──
    // 修正：原本時間閘行先，令「填完即刻送」的真客只見到「提交過快」，
    // 而唔係真正嘅欄位錯誤。時間閘保留（防濫用），但移到欄位驗證之後。
    const newErrors: Record<string, string> = {};
    VALIDATED_FIELD_ORDER.forEach(field => {
      const err = VALIDATORS[field]?.(values[field]) ?? "";
      if (err) newErrors[field] = err;
    });
    setTouched(SUBMITTED_TOUCHED_STATE);
    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) {
      // 聚焦第一個錯誤欄位，方便鍵盤／螢幕閱讀器用戶
      const firstErrorField = VALIDATED_FIELD_ORDER.find(f => newErrors[f]);
      if (firstErrorField) {
        document.getElementById(VISIBLE_FIELD_IDS[firstErrorField])?.focus();
      }
      triggerShake();
      return;
    }

    const formStartedTimestamp = Date.parse(values.formStartedAt);
    if (!Number.isFinite(formStartedTimestamp) || Date.now() - formStartedTimestamp < MIN_FORM_FILL_MS) {
      setSubmitError("提交過快，請檢查資料後稍候幾秒再試。");
      triggerShake();
      return;
    }

    setIsSubmitting(true);
    setSubmitError(null);

    // 成功確認旗標：只有真正收到 lead 才為 true，用嚟確保「成功路徑永不 reset Turnstile」。
    let submissionConfirmed = false;

    try {
      // 快速提交時亦要確保 Turnstile 已按需初始化（正常情況接近視口已載入）。
      initTurnstile();

      // 先等 Turnstile token（最多 5 秒）再送出。
      // 若 Turnstile 被擋／出錯 → token 為空字串，照樣送出，由後端評分決定。
      const turnstileToken = await waitForTurnstileToken();

      const response = await fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, turnstileToken }),
      });

      const text = await response.text();
      let result: { success: boolean; message: string; code?: string; requestId?: string };
      try {
        result = JSON.parse(text);
      } catch {
        throw new Error("伺服器回應格式錯誤，請稍後再試。");
      }

      // 只有「HTTP 成功」而且 body `success:true` 才算真正收到 lead
      //（httpOk 但 success:false = 後端評分拒收／429 冷卻，唔可以當成功）。
      if (isConfirmedSubmission({ httpOk: response.ok, success: result.success })) {
        submissionConfirmed = true;
        startClientCooldown();
        // ✅ 先記錄「已確認成功」再跳轉。
        // 直接寫 sessionStorage 嘅話，一旦 storage 被封鎖（無痕／封 cookie）就會 throw，
        // 落入下面 catch → 客人明明成功送出卻見到「發送失敗」。
        // markFormSubmitted() 以記憶體 receipt 為權威、storage 只作 best-effort，
        // 所以跳轉前唔會再有任何可以 throw 嘅步驟。
        markFormSubmitted();
        router.push("/thank-you/");
      } else {
        if (response.status === 429) {
          startClientCooldown();
        }

        // 失敗：保留後端 message；只有 allowlist code ＋ 合法 UUID requestId 才附參考編號。
        throw new Error(formatSubmitFailure(result, "發送失敗，請稍後再試。"));
      }
    } catch (error: unknown) {
      // 只有「未確認成功」嘅失敗（伺服器／網絡／回應格式）才 reset。
      // Turnstile token 一次性、300 秒壽命；重用已消耗 token 會令重試必敗，
      // 所以喺呢度用捕獲嘅精準 widget id reset 返對應 widget，
      // 令下一次提交可以攞到全新 token。成功路徑（上面 submissionConfirmed = true）
      // 唔會行到呢一步。
      if (!submissionConfirmed) {
        resetTurnstileAfterFailure(
          { token: turnstileTokenRef, failed: turnstileFailedRef },
          turnstileWidgetIdRef.current,
          window.turnstile
        );
      }

      const message =
        error instanceof Error
          ? error.message
          : "發生未知錯誤，請直接電郵至 info@adwire.com.hk";
      setSubmitError(message);
      triggerShake();
    } finally {
      setIsSubmitting(false);
    }
  };

  const msgLen = values.message.length;

  return (
    <section ref={sectionRef} className="py-24 bg-[#0f4c81] text-white relative overflow-hidden" id="contact">
      {/* Background blobs（裝飾性） */}
      <div data-mobile-glow="true" className="absolute top-0 left-0 w-64 h-64 bg-[#f5a623] rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-blob" aria-hidden="true" />
      <div data-mobile-glow="true" className="absolute bottom-0 right-0 w-64 h-64 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-blob animation-delay-2000" aria-hidden="true" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">

          {/* ── Left: CTA + Contact Info ── */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            data-mobile-visible="true"
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex flex-col justify-center"
          >
            <span className="text-[#f5a623] font-bold tracking-wider uppercase mb-4">
              {heading?.eyebrow ?? "Ready to Grow?"}
            </span>
            <h2 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
              {heading ? heading.title : "準備好開始"}<br />
              <span className="text-[#f5a623]">{heading ? heading.accent : "你的項目了嗎？"}</span>
            </h2>
            <p className="text-gray-300 text-lg mb-6">
              {heading?.intro ??
                "講清楚你的需求，我們會安排合適的同事回覆可行的做法、範圍及報價方式。無論是軟件開發、AI 應用、流程自動化還是搜尋增長，都歡迎先談清楚再決定。"}
            </p>

            {/* Social proof badge */}
            <div className="flex items-center gap-2.5 mb-8 bg-white/10 border border-white/20 rounded-xl px-4 py-3 w-fit backdrop-blur-sm">
              <div className="flex">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} size={15} className="fill-[#f5a623] text-[#f5a623]" />
                ))}
              </div>
              <span className="text-sm text-white font-medium">
                已服務{" "}
                <span className="text-[#f5a623] font-bold">52</span> 個香港品牌 · {" "}
                <span className="text-[#f5a623] font-bold">16</span> 個公開案例
              </span>
            </div>

            <div className="space-y-5">
              <div className="flex items-center gap-4">
                <div className="h-11 w-11 bg-white/10 rounded-full flex items-center justify-center text-[#f5a623] flex-shrink-0">
                  <Phone size={20} />
                </div>
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#f5a623] transition-colors"
                >
                  <p className="text-xs text-gray-400 uppercase tracking-wider">WhatsApp / Phone</p>
                  <p className="font-semibold text-lg">{WHATSAPP_DISPLAY}</p>
                </a>
              </div>

              <div className="flex items-center gap-4">
                <div className="h-11 w-11 bg-white/10 rounded-full flex items-center justify-center text-[#f5a623] flex-shrink-0">
                  <Mail size={20} />
                </div>
                <a
                  href="mailto:info@adwire.com.hk"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#f5a623] transition-colors"
                >
                  <p className="text-xs text-gray-400 uppercase tracking-wider">Email</p>
                  <p className="font-semibold text-lg">info@adwire.com.hk</p>
                </a>
              </div>

              <div className="flex items-center gap-4">
                <div className="h-11 w-11 bg-white/10 rounded-full flex items-center justify-center text-[#f5a623] flex-shrink-0">
                  <MapPin size={20} />
                </div>
                <div>
                  <p className="text-xs text-gray-400 uppercase tracking-wider">Office</p>
                  <p className="font-medium">葵芳新都會廣場 2 座 45 樓 4510 室</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* ── Right: Form Card ── */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            data-mobile-visible="true"
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-white text-gray-900 rounded-3xl p-8 md:p-10 shadow-2xl relative"
          >
            {/* Corner badge（裝飾性） */}
            <div className="absolute -top-4 -right-4 bg-[#f5a623] text-white px-4 py-2 rounded-lg font-bold shadow-lg transform rotate-3 hidden md:block text-sm" aria-hidden="true">
              首次諮詢免費
            </div>

            <h3 className="text-2xl font-bold text-[#0f4c81] mb-1">
              告訴我們你的項目需求
            </h3>
            <p className="text-gray-500 text-sm mb-5">
              填寫後我們會按服務類別安排合適同事跟進。
            </p>

            {/* Trust badges */}
            <div className="flex flex-wrap gap-2 mb-5 pb-5 border-b border-gray-100">
              {[
                { Icon: Shield, label: "資料保密處理",   cls: "text-green-500" },
                { Icon: Zap,    label: "營業時間內回覆", cls: "text-amber-500" },
                { Icon: Gift,   label: "首次諮詢免費",  cls: "text-blue-500"  },
              ].map(({ Icon, label, cls }) => (
                <span
                  key={label}
                  className="inline-flex items-center gap-1.5 text-xs text-gray-500 bg-gray-50 border border-gray-100 px-3 py-1.5 rounded-full hover:border-gray-200 transition-colors"
                >
                  <Icon size={12} className={cls} />
                  {label}
                </span>
              ))}
            </div>

            {/* aria-live 區域：表單驗證錯誤摘要，供螢幕閱讀器即時播報 */}
            <div aria-live="polite" aria-atomic="true" className="sr-only">
              {submitError ? `表單錯誤：${submitError}` : ""}
            </div>

            {/* Form */}
            <form
              onSubmit={handleSubmit}
              className="space-y-4"
              suppressHydrationWarning
              noValidate
              data-hydrated={mounted ? "true" : "false"}
            >
              <>
                {/* 2026-09-24：原本用 `!mounted` gate 顯示 skeleton，令表單
                    （服務選項、預算區間、私隱說明）只喺 JS 執行後才存在，
                    AI crawler 同無 JS 環境完全讀唔到。已改為直接 SSR 輸出。
                    安全性：所有 useState 初始值都係確定性字串，冇 Date.now()／
                    Math.random()／window，所以 SSR 與 client 首渲染一致。 */}
                  <input
                    type="text"
                    name="website"
                    autoComplete="off"
                    tabIndex={-1}
                    aria-hidden="true"
                    value={values.website}
                    onChange={e => handleChange("website", e.target.value)}
                    className="absolute left-[-9999px] top-auto h-px w-px overflow-hidden opacity-0 pointer-events-none"
                  />
                  <input type="hidden" name="formStartedAt" value={values.formStartedAt} />

                  {/* Shake container — triggers on validation error or submit failure */}
                  <motion.div
                    animate={shake ? { x: [0, -7, 7, -5, 5, -3, 3, 0] } : { x: 0 }}
                    transition={{ duration: 0.5, ease: "easeInOut" }}
                    className="space-y-4"
                  >
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <FloatingInput
                        id="contact-name" name="name" label="姓名 Name"
                        required maxLength={100} autoComplete="name"
                        value={values.name} touched={touched.name} error={errors.name ?? ""}
                        onChange={handleChange} onBlur={handleBlur}
                      />
                      <div className="space-y-1">
                        <FloatingInput
                          id="contact-phone" name="phone" type="tel" label="電話 Phone"
                          required maxLength={15} autoComplete="tel-national" inputMode="numeric" pattern="[0-9]{8,15}"
                          value={values.phone} touched={touched.phone} error={errors.phone ?? ""}
                          onChange={handleChange} onBlur={handleBlur}
                        />
                        <p className="text-xs text-gray-400 pl-1">請只輸入數字，不要加入空格、hyphen 或其他符號</p>
                      </div>
                    </div>

                    <FloatingInput
                      id="contact-email" name="email" type="email" label="電郵 Email"
                      required autoComplete="email"
                      value={values.email} touched={touched.email} error={errors.email ?? ""}
                      onChange={handleChange} onBlur={handleBlur}
                    />

                    {/* 選填區 A：公司資料（預設收起，減少視覺負擔）*/}
                    <details className="group rounded-xl border border-gray-200 bg-gray-50/60">
                      <summary className="cursor-pointer select-none px-4 py-3 text-sm font-medium text-gray-600 hover:text-[#0f4c81] flex items-center justify-between">
                        <span>想加快回覆？補充公司資料（選填）</span>
                        <span className="text-xs text-gray-400 group-open:hidden">展開 ▾</span>
                        <span className="text-xs text-gray-400 hidden group-open:inline">收起 ▴</span>
                      </summary>
                      <div className="px-4 pb-4 pt-1 space-y-4">

                    {/* 公司／品牌（選填）*/}
                    <FloatingInput
                      id="contact-company" name="company" label="公司／品牌名稱 Company（選填）"
                      maxLength={120} autoComplete="organization"
                      value={values.company} touched={touched.company} error={errors.company ?? ""}
                      onChange={handleChange} onBlur={handleBlur}
                    />

                    {/* 公司網站（選填）— 注意：honeypot 欄位名稱為 website，此欄位不同名 */}
                    <FloatingInput
                      id="contact-companysite" name="companySite" label="公司網站 Website（選填）"
                      maxLength={200} autoComplete="url"
                      value={values.companySite} touched={touched.companySite} error={errors.companySite ?? ""}
                      onChange={handleChange} onBlur={handleBlur}
                    />

                      </div>
                    </details>

                    {/* Service select */}
                    <div className="space-y-1">
                      <label
                        htmlFor="contact-service"
                        className="block text-[10px] font-semibold text-gray-400 pl-1"
                      >
                        感興趣的服務
                      </label>
                      <select
                        id="contact-service"
                        name="service"
                        value={values.service}
                        onChange={e => handleChange("service", e.target.value)}
                        className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-[#f5a623] focus:ring-2 focus:ring-[#f5a623]/20 outline-none transition-all bg-gray-50 text-sm text-gray-700"
                      >
                        {serviceOptions.map(opt => (
                          <option key={opt} value={opt}>{opt}</option>
                        ))}
                      </select>
                    </div>

                    {/* 選填區 B：項目預審（預設收起）*/}
                    <details className="group rounded-xl border border-gray-200 bg-gray-50/60">
                      <summary className="cursor-pointer select-none px-4 py-3 text-sm font-medium text-gray-600 hover:text-[#0f4c81] flex items-center justify-between">
                        <span>有預算或時間表？填咗可以報得更準（選填）</span>
                        <span className="text-xs text-gray-400 group-open:hidden">展開 ▾</span>
                        <span className="text-xs text-gray-400 hidden group-open:inline">收起 ▴</span>
                      </summary>
                      <div className="px-4 pb-4 pt-1 space-y-4">

                    {/* 預算區間 + 預計開始時間（項目預審）*/}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label
                          htmlFor="contact-budget"
                          className="block text-[10px] font-semibold text-gray-400 pl-1"
                        >
                          預算區間 Budget
                          <span className="text-gray-300 font-normal ml-1">（未確定也可以）</span>
                        </label>
                        <select
                          id="contact-budget"
                          name="budget"
                          value={values.budget}
                          onChange={e => handleChange("budget", e.target.value)}
                          className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-[#f5a623] focus:ring-2 focus:ring-[#f5a623]/20 outline-none transition-all bg-gray-50 text-sm text-gray-700"
                        >
                          {BUDGET_OPTIONS.map(opt => (
                            <option key={opt} value={opt}>{opt}</option>
                          ))}
                        </select>
                      </div>

                      <div className="space-y-1">
                        <label
                          htmlFor="contact-timeline"
                          className="block text-[10px] font-semibold text-gray-400 pl-1"
                        >
                          預計開始時間 Timeline
                          <span className="text-gray-300 font-normal ml-1">（選填）</span>
                        </label>
                        <select
                          id="contact-timeline"
                          name="timeline"
                          value={values.timeline}
                          onChange={e => handleChange("timeline", e.target.value)}
                          className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-[#f5a623] focus:ring-2 focus:ring-[#f5a623]/20 outline-none transition-all bg-gray-50 text-sm text-gray-700"
                        >
                          {TIMELINE_OPTIONS.map(opt => (
                            <option key={opt} value={opt}>{opt}</option>
                          ))}
                        </select>
                      </div>
                    </div>

                    {/* 現有系統或技術（選填）*/}
                    <FloatingInput
                      id="contact-system" name="systemInfo" label="現有系統或技術 Existing System（選填）"
                      maxLength={200}
                      value={values.systemInfo} touched={touched.systemInfo} error={errors.systemInfo ?? ""}
                      onChange={handleChange} onBlur={handleBlur}
                    />

                      </div>
                    </details>

                    {/* Message textarea + character counter */}
                    <div className="space-y-1">
                      <label
                        htmlFor="contact-message"
                        className="block text-[10px] font-semibold text-gray-400 pl-1"
                      >
                        訊息 Message
                        <span className="text-gray-300 font-normal ml-1">（選填）</span>
                      </label>
                      <div className="relative">
                        <textarea
                          id="contact-message"
                          name="message"
                          rows={4}
                          maxLength={2000}
                          value={values.message}
                          onChange={e => handleChange("message", e.target.value)}
                          className="w-full px-4 py-3 pb-7 rounded-lg border border-gray-200 focus:border-[#f5a623] focus:ring-2 focus:ring-[#f5a623]/20 outline-none transition-all bg-gray-50 text-sm resize-none"
                          placeholder="請簡單描述你的需求（如：推廣預算、目標市場、期望效果...）"
                        />
                        {/* Colour-coded character counter */}
                        <span
                          className={[
                            "absolute bottom-2.5 right-3 text-xs tabular-nums transition-colors pointer-events-none",
                            msgLen > 1800 ? "text-red-400 font-semibold" :
                            msgLen > 1200 ? "text-amber-400" :
                            "text-gray-300",
                          ].join(" ")}
                        >
                          {msgLen} / 2000
                        </span>
                      </div>
                    </div>
                  </motion.div>

                  {/* Inline submit error */}
                  <AnimatePresence>
                    {submitError && (
                      <motion.div
                        role="alert"
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.2 }}
                        className="flex items-start gap-3 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm"
                      >
                        <AlertCircle size={18} className="flex-shrink-0 mt-0.5" />
                        <span>{submitError}</span>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Cloudflare Turnstile（non-interactive）
                      — 真客只需短暫等候，唔需要撳任何嘢。
                      — 若 script 被擋，會照樣提交，不影響真客。 */}
                  <div ref={turnstileBoxRef} className="flex justify-center pt-1" />

                  {/* 降低提交焦慮：回覆時間承諾 + 私隱保證（CRO） */}
                  <p className="text-xs text-gray-500 text-center leading-relaxed">
                    1 個工作天內由真人同事回覆 · 資料只用於回覆這次查詢，不會加入推銷名單
                  </p>

                  {/* CTA Button */}
                  <button
                    type="submit"
                    disabled={isSubmitting || cooldownRemaining > 0}
                    className="w-full bg-[#f5a623] text-white font-bold py-4 rounded-xl
                      hover:bg-[#e09210] active:scale-[0.98] transition-all duration-200
                      flex items-center justify-center gap-2
                      shadow-lg shadow-[#f5a623]/30
                      disabled:opacity-70 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 size={18} className="animate-spin" />
                        發送中...
                      </>
                    ) : cooldownRemaining > 0 ? (
                      <>
                        <Loader2 size={18} />
                        請稍候 {cooldownRemaining} 秒
                      </>
                    ) : (
                      <>
                        <MessageCircle size={18} />
                        提交項目需求 →
                      </>
                    )}
                  </button>

                  {/* 次要 CTA：唔想填表嘅人可以即刻 WhatsApp。
                      手機用戶喺長表單嘅放棄率明顯較高，提供零摩擦出口。 */}
                  <div className="flex items-center gap-3 pt-1" aria-hidden="true">
                    <span className="h-px flex-1 bg-gray-200" />
                    <span className="text-[11px] text-gray-400">或</span>
                    <span className="h-px flex-1 bg-gray-200" />
                  </div>
                  <a
                    href={getWhatsAppUrl("你好，我想了解 ADWire 的服務同報價。")}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cta="contact-whatsapp"
                    className="w-full flex items-center justify-center gap-2 border-2 border-[#25D366]
                      text-[#128C7E] font-bold py-3.5 rounded-xl hover:bg-[#25D366]/10
                      active:scale-[0.99] transition-all duration-200"
                  >
                    <MessageCircle size={18} />
                    WhatsApp 直接問（{WHATSAPP_DISPLAY}）
                  </a>

                  {/* Privacy micro-copy */}
                  <p className="text-center text-xs text-gray-400 pt-1 leading-relaxed">
                    你提供的資料只用於回覆本次查詢，不會轉發或出售。
                    請勿在此表格輸入密碼、API Key 或其他高度敏感資料；
                    如需提交項目文件，我們回覆時會提供安全的提交方式。
                  </p>
                </>
            </form>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
