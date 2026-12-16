/** GA4：記錄 Wati 連結點擊（按位置分），未同意 cookie 時 gtag 只會按 consent 模式處理 */
export function trackWatiClick(placement: string) {
  if (typeof window === "undefined") return;
  const w = window as unknown as { gtag?: (...args: unknown[]) => void };
  if (typeof w.gtag === "function") {
    w.gtag("event", "wati_click", { placement, link_url: "/go/wati" });
  }
}
