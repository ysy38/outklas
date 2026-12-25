export type AnalyticsEventName =
  | "diagnostic_start"
  | "diagnostic_complete"
  | "simulator_start"
  | "simulator_complete"
  | "practice_start"
  | "practice_complete"
  | "score_calculate"
  | "sign_up"
  | "login"
  | "begin_checkout"
  | "purchase"
  | "pdf_download";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

export function isAnalyticsEnabled(): boolean {
  if (typeof window === "undefined") return false;
  return window.location.hostname === "outklas.com" && !window.location.pathname.startsWith("/admin");
}

export function trackEvent(name: AnalyticsEventName, params?: Record<string, string | number | boolean>): void {
  if (!isAnalyticsEnabled()) return;
  window.gtag?.("event", name, params ?? {});
}
