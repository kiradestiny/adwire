/**
 * 共用香港日期工具（UTC+8）— 供 API 每日限額使用。
 */
export function hkDateKey(now = new Date()): string {
  return new Date(now.getTime() + 8 * 3600_000).toISOString().slice(0, 10);
}
