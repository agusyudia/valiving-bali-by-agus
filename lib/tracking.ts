// All events go through one place: dataLayer (GTM/GA4) + Meta Pixel.
type DL = Record<string, unknown>;
declare global {
  interface Window {
    dataLayer?: DL[];
    fbq?: (...args: unknown[]) => void;
  }
}

export function track(event: string, params: DL = {}) {
  if (typeof window === "undefined") return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event, ...params });
}

/** Meta Pixel standard event; eventID is used to dedupe with the Conversions API. */
export function pixel(event: string, params: DL = {}, eventID?: string) {
  if (typeof window === "undefined" || !window.fbq) return;
  window.fbq("track", event, params, eventID ? { eventID } : undefined);
}

const KEYS = ["utm_source", "utm_medium", "utm_campaign"] as const;
export type Utm = Record<(typeof KEYS)[number], string>;

/** Read UTM params from the URL and keep them in sessionStorage so they survive scrolling and reloads. */
export function readUtm(): Utm {
  const out = { utm_source: "", utm_medium: "", utm_campaign: "" } as Utm;
  if (typeof window === "undefined") return out;
  const q = new URLSearchParams(window.location.search);
  for (const k of KEYS) {
    const fromUrl = q.get(k);
    if (fromUrl) sessionStorage.setItem(k, fromUrl.slice(0, 100));
    out[k] = sessionStorage.getItem(k) ?? "";
  }
  return out;
}
