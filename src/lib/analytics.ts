// Minimal analytics helper. If VITE_GA_MEASUREMENT_ID is set we load gtag.js
// lazily and forward events. Otherwise this is a no-op — the site works fine
// without analytics configured.

type GtagEventParams = Record<string, string | number | boolean | undefined>;

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

let initialized = false;

function gaId(): string | undefined {
  const id = import.meta.env.VITE_GA_MEASUREMENT_ID;
  return id && id.trim().length > 0 ? id.trim() : undefined;
}

export function initAnalytics(): void {
  if (initialized || typeof window === 'undefined') return;
  const id = gaId();
  if (!id) return;

  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${id}`;
  document.head.appendChild(script);

  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag(...args: unknown[]) {
    window.dataLayer!.push(args);
  };
  window.gtag('js', new Date());
  window.gtag('config', id, { send_page_view: true });

  initialized = true;
}

export function trackEvent(name: string, params: GtagEventParams = {}): void {
  if (typeof window === 'undefined') return;
  // Fire a custom DOM event as well so Clarity / Plausible / anything else
  // can pick it up without us adding new SDKs.
  window.dispatchEvent(new CustomEvent('fixwise:event', { detail: { name, params } }));
  if (window.gtag && gaId()) {
    window.gtag('event', name, params);
  }
}
