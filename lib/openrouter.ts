/**
 * OpenRouter JSON 呼叫（SEO／GEO 檢測、Threads 帖文健檢共用）。
 * 主模型失敗、逾時或回傳壞 JSON，就按次序試後備模型；每次失敗都留低原因，方便查。
 */

export interface AuditModel {
  id: string;
  /** 省略即用模型預設；推理 token 會佔用 max_tokens，所以報告生成盡量關閉或調低 */
  reasoningEffort?: "none" | "low";
  /** 推理模型需要額外空間，否則可能用晒額度但冇正文 */
  extraTokens?: number;
  timeoutMs: number;
}

/** 2026-12-24 核實：三個模型來自不同開發商，避免同一間停用時全部失效。 */
export const AUDIT_MODELS: readonly AuditModel[] = [
  { id: "deepseek/deepseek-v4.1-flash-1214", reasoningEffort: "none", timeoutMs: 25_000 },
  { id: "z-ai/glm-5.3-flash", reasoningEffort: "low", extraTokens: 2_000, timeoutMs: 20_000 },
  { id: "qwen/qwen4-35b-a3b", reasoningEffort: "none", timeoutMs: 20_000 },
];

export interface ModelUsage {
  prompt_tokens?: number;
  completion_tokens?: number;
  cost?: number;
  total_cost?: number;
}

export interface ModelAttempt {
  model: string;
  /** ok／http_402／timeout／network／empty／bad_output */
  result: string;
}

export interface ModelChainResult<T> {
  value: T | null;
  model: string;
  microUsd: number;
  attempts: ModelAttempt[];
}

const OPENROUTER_URL = "https://openrouter.ai/api/v1/chat/completions";

/** 環境變數指定嘅模型排第一，其餘照預設次序做後備。 */
export function buildModelChain(override?: string): AuditModel[] {
  const id = (override || "").trim();
  if (!id) return [...AUDIT_MODELS];
  const known = AUDIT_MODELS.find((m) => m.id === id);
  return [known ?? { id, timeoutMs: 25_000 }, ...AUDIT_MODELS.filter((m) => m.id !== id)];
}

export async function runModelChain<T>(opts: {
  apiKey: string;
  models: AuditModel[];
  title: string;
  logTag: string;
  system: string;
  user: string;
  temperature: number;
  maxTokens: number;
  /** 解析正文；回傳 null 代表格式唔合格，會試下一個模型 */
  parse: (content: string, model: string) => T | null;
  estimateMicroUsd: (model: string, usage?: ModelUsage) => number;
}): Promise<ModelChainResult<T>> {
  const attempts: ModelAttempt[] = [];
  let microUsd = 0;

  for (const m of opts.models) {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), m.timeoutMs);
    let result = "ok";
    try {
      const res = await fetch(OPENROUTER_URL, {
        method: "POST",
        signal: ctrl.signal,
        headers: {
          Authorization: `Bearer ${opts.apiKey.trim()}`,
          "Content-Type": "application/json",
          "HTTP-Referer": "https://adwire.com.hk",
          "X-Title": opts.title,
        },
        body: JSON.stringify({
          model: m.id,
          temperature: opts.temperature,
          max_tokens: opts.maxTokens + (m.extraTokens ?? 0),
          response_format: { type: "json_object" },
          ...(m.reasoningEffort ? { reasoning: { effort: m.reasoningEffort } } : {}),
          messages: [
            { role: "system", content: opts.system },
            { role: "user", content: opts.user },
          ],
        }),
      });
      if (!res.ok) {
        result = `http_${res.status}`;
      } else {
        const data = (await res.json()) as {
          choices?: { message?: { content?: string | null } }[];
          usage?: ModelUsage;
        };
        // 冇正文都可能已收費（例如推理用晒 token），所以有 usage 就計
        const content = data.choices?.[0]?.message?.content || "";
        if (content || data.usage) microUsd += opts.estimateMicroUsd(m.id, data.usage);
        if (!content.trim()) {
          result = "empty";
        } else {
          const value = opts.parse(content, m.id);
          if (value !== null) {
            attempts.push({ model: m.id, result });
            return { value, model: m.id, microUsd, attempts };
          }
          result = "bad_output";
        }
      }
    } catch {
      result = ctrl.signal.aborted ? "timeout" : "network";
    } finally {
      clearTimeout(timer);
    }
    attempts.push({ model: m.id, result });
    console.error(`[${opts.logTag}] OpenRouter`, m.id, result);
  }
  return { value: null, model: "", microUsd, attempts };
}
