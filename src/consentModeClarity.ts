/**
 * Synchronized Google Consent Mode v2 + Microsoft Clarity Consent API v2 helper.
 * Reference: https://akod.tech/en/blog/server-side-tracking-consent-mode-v2-meta-capi-guide
 */
export function buildConsentBootstrap(storageKey = "site_consent"): string {
  return `
window.dataLayer = window.dataLayer || [];
function gtag(){window.dataLayer.push(arguments);}
window.gtag = window.gtag || gtag;
var __raw = null;
try { __raw = localStorage.getItem(${JSON.stringify(storageKey)}); } catch (e) {}
var __parsed = { analytics: false, marketing: false };
try {
  var o = __raw ? JSON.parse(__raw) : null;
  if (o && typeof o === "object") {
    __parsed.analytics = o.analytics === true;
    __parsed.marketing = o.marketing === true;
  }
} catch (e) {}
window.__consentState = __parsed;
gtag("consent", "default", {
  analytics_storage: __parsed.analytics ? "granted" : "denied",
  ad_storage: __parsed.marketing ? "granted" : "denied",
  ad_user_data: __parsed.marketing ? "granted" : "denied",
  ad_personalization: __parsed.marketing ? "granted" : "denied",
  wait_for_update: 500
});
`.trim();
}

export function syncConsentUpdate(analytics: boolean, marketing: boolean, storageKey = "site_consent"): void {
  if (typeof window === "undefined") return;
  const state = { analytics: analytics === true, marketing: marketing === true, timestamp: Date.now() };
  try {
    localStorage.setItem(storageKey, JSON.stringify(state));
  } catch {}
  const w = window as unknown as {
    gtag?: (...args: unknown[]) => void;
    clarity?: (...args: unknown[]) => void;
  };
  if (typeof w.gtag === "function") {
    w.gtag("consent", "update", {
      analytics_storage: state.analytics ? "granted" : "denied",
      ad_storage: state.marketing ? "granted" : "denied",
      ad_user_data: state.marketing ? "granted" : "denied",
      ad_personalization: state.marketing ? "granted" : "denied",
    });
  }
  if (typeof w.clarity === "function") {
    w.clarity("consentv2", {
      ad_Storage: state.marketing ? "granted" : "denied",
      analytics_Storage: state.analytics ? "granted" : "denied",
    });
  }
}
