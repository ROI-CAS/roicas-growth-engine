const GTM_CONTAINER_ID = "GTM-M759MBXT";

type AnalyticsWindow = Window & {
  dataLayer?: unknown[];
  gtag?: (...args: unknown[]) => void;
  requestIdleCallback?: (callback: () => void, options?: { timeout: number }) => number;
};

let scheduled = false;

/** Load the GTM container only after cookie consent, then let the browser schedule this non-critical script. */
export function initializeGoogleAnalytics(): void {
  if (typeof window === "undefined" || scheduled) return;

  const analyticsWindow = window as AnalyticsWindow;
  if (window.localStorage.getItem("cookie-consent") !== "accepted") return;

  scheduled = true;
  analyticsWindow.dataLayer = analyticsWindow.dataLayer || [];
  analyticsWindow.gtag = analyticsWindow.gtag || ((...args: unknown[]) => analyticsWindow.dataLayer?.push(args));
  analyticsWindow.gtag("js", new Date());
  analyticsWindow.dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" });

  const loadScript = () => {
    if (window.localStorage.getItem("cookie-consent") !== "accepted") return;
    if (document.querySelector('script[data-roicas-gtm="true"]')) return;

    const script = document.createElement("script");
    script.async = true;
    script.fetchPriority = "low";
    script.dataset.roicasGtm = "true";
    script.src = "https://www.googletagmanager.com/gtm.js?id=" + GTM_CONTAINER_ID;
    document.head.appendChild(script);
  };

  if (analyticsWindow.requestIdleCallback) analyticsWindow.requestIdleCallback(loadScript, { timeout: 2500 });
  else window.setTimeout(loadScript, 1500);
}
