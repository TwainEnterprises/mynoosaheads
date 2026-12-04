/**
 * MSN-3200 — ad-network loader helpers (v3 rework).
 *
 * OWNER: dexter (monetisation lane).
 *
 * ── ENVIRONMENT VARIABLES ──────────────────────────────────────────────────
 * Both are optional. With neither set, the site loads NO advertising script,
 * sets NO advertising cookie and renders NO ad container — the monetisation
 * layer is inert and the published privacy policy stays true.
 *
 *   NEXT_PUBLIC_ADSENSE_CLIENT_ID
 *     Your Google AdSense publisher id, e.g. "ca-pub-1234567890123456".
 *     Must match /^ca-pub-\d+$/ or it is ignored (a typo can never ship a
 *     broken script tag). Presence of this value is what switches the
 *     advertising layer on, including <AdProviderScript /> and the cookie
 *     language on /privacy.
 *
 *   NEXT_PUBLIC_ADSENSE_SLOTS
 *     A JSON object mapping our slot names (see AD_SLOTS in
 *     src/data/monetisation.ts) to the numeric AdSense ad-unit ids you
 *     created in the AdSense console. A slot with no id renders nothing, so a
 *     half-configured rollout cannot leave empty labelled boxes on the site.
 *     Example:
 *       NEXT_PUBLIC_ADSENSE_SLOTS={"home-leaderboard":"1234567890","home-rail":"2345678901"}
 *     Unknown keys are ignored; non-numeric ids are ignored.
 *
 * Set them in .env.local for development and in the Vercel project
 * environment for preview/production. They are NEXT_PUBLIC_* so they are
 * inlined at build time — changing them requires a redeploy.
 *
 * ── WHY NOTHING HERE TOUCHES window DURING RENDER ─────────────────────────
 * Every helper is safe to call during server rendering. Browser-only work
 * (queueing an ad request, observing an element) is guarded and never throws.
 */

import { AD_SLOTS, type AdSlotName } from "@/data/monetisation";

declare global {
  interface Window {
    /** AdSense's own command queue. We only ever push an empty request. */
    adsbygoogle?: unknown[];
  }
}

/** AdSense publisher ids look like ca-pub-1234567890123456. */
const CLIENT_ID_PATTERN = /^ca-pub-\d{6,}$/;

/** AdSense ad-unit ids are numeric strings. */
const SLOT_ID_PATTERN = /^\d{4,}$/;

let cachedClientId: string | null = null;
let cachedSlotIds: Partial<Record<AdSlotName, string>> | null = null;

/**
 * The validated AdSense publisher id, or "" when advertising is off.
 * Reads process.env.NEXT_PUBLIC_* with a static member access so Next.js can
 * inline the value at build time.
 */
export function getAdClientId(): string {
  if (cachedClientId !== null) return cachedClientId;
  const raw = (process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID ?? "").trim();
  cachedClientId = CLIENT_ID_PATTERN.test(raw) ? raw : "";
  return cachedClientId;
}

/**
 * Slot name → AdSense ad-unit id, parsed once from
 * NEXT_PUBLIC_ADSENSE_SLOTS. Never throws: malformed JSON, a non-object, or
 * unknown keys all degrade to "no ids configured".
 */
export function getAdSlotIds(): Partial<Record<AdSlotName, string>> {
  if (cachedSlotIds !== null) return cachedSlotIds;
  const raw = (process.env.NEXT_PUBLIC_ADSENSE_SLOTS ?? "").trim();
  const parsed: Partial<Record<AdSlotName, string>> = {};

  if (raw) {
    try {
      const value: unknown = JSON.parse(raw);
      if (value && typeof value === "object" && !Array.isArray(value)) {
        for (const [key, id] of Object.entries(value as Record<string, unknown>)) {
          if (!(key in AD_SLOTS)) continue;
          if (typeof id !== "string" && typeof id !== "number") continue;
          const idString = String(id).trim();
          if (SLOT_ID_PATTERN.test(idString)) {
            parsed[key as AdSlotName] = idString;
          }
        }
      }
    } catch {
      // Malformed JSON must never break a page render. No ids = no ad units.
    }
  }

  cachedSlotIds = parsed;
  return parsed;
}

/** The AdSense ad-unit id for one slot, or "" when it is not configured. */
export function getAdSlotId(slot: AdSlotName): string {
  return getAdSlotIds()[slot] ?? "";
}

/** True when this slot can actually be filled by AdSense. */
export function isAdSlotLive(slot: AdSlotName): boolean {
  return getAdClientId() !== "" && getAdSlotId(slot) !== "";
}

/** True when the publisher id is configured (advertising layer switched on). */
export function areAdsEnabled(): boolean {
  return getAdClientId() !== "";
}

/** The adsbygoogle.js URL for a publisher id, or null when ads are off. */
export function getAdsenseScriptSrc(clientId = getAdClientId()): string | null {
  if (!clientId || !CLIENT_ID_PATTERN.test(clientId)) return null;
  return `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${clientId}`;
}

/**
 * Queue one ad request for an <ins> that is already in the DOM.
 * Browser-only and fail-safe: an ad blocker, a CSP rule or a not-yet-loaded
 * script must never throw into the page.
 */
export function pushAdSlot(): void {
  if (typeof window === "undefined") return;
  try {
    window.adsbygoogle = window.adsbygoogle || [];
    window.adsbygoogle.push({});
  } catch {
    // Intentionally swallowed — advertising is never load-bearing.
  }
}

/**
 * Lazy init: run `onVisible` once, when `element` first comes within
 * `rootMargin` of the viewport. Slots below the fold therefore cost nothing
 * until the reader scrolls towards them. Returns a cleanup function.
 */
export function whenAdSlotNearViewport(
  element: Element,
  onVisible: () => void,
  rootMargin = "600px 0px",
): () => void {
  if (
    typeof window === "undefined" ||
    typeof IntersectionObserver === "undefined"
  ) {
    onVisible();
    return () => {};
  }

  let fired = false;
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting && !fired) {
          fired = true;
          observer.disconnect();
          onVisible();
          return;
        }
      }
    },
    { rootMargin },
  );

  observer.observe(element);
  return () => observer.disconnect();
}

/** Test seam — lets a unit test re-read the environment. */
export function __resetAdEnvCacheForTests(): void {
  cachedClientId = null;
  cachedSlotIds = null;
}
