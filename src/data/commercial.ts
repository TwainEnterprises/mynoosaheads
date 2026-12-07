/**
 * The commercial layer's data: the four label words, the per-block
 * disclosure sentences, the partner registry and the display slot registry.
 *
 * Three rules shape this file.
 *
 * 1. The label vocabulary is closed (research-commercial-model.md L-18).
 *    `Advertisement`, `Sponsored`, `Affiliate link` and `Paid content`
 *    each mean one thing and are used for nothing else.
 *
 * 2. A disclosure names the partner, names the fee and says the reader's
 *    price does not change (L-4). A generic footer string is a supplement,
 *    never a substitute (L-1).
 *
 * 3. A block with no commercial relationship never carries the affiliate
 *    sentence (L-19). `PARTNERS` is empty because no agreement is signed,
 *    so every rail built from it renders nothing and the site cannot tell a
 *    reader a commission exists when it does not.
 */

declare global {
  interface Window {
    /** AdSense's own command queue. We only ever push an empty request. */
    adsbygoogle?: unknown[];
  }
}

/* ────────────────────────────────────────────────────────────────
 * 1. The label vocabulary
 * ──────────────────────────────────────────────────────────────── */

export const LABELS = {
  /** A display advertisement. We do not choose the advertiser. */
  advertisement: "Advertisement",
  /** A placement an operator paid for. */
  sponsored: "Sponsored",
  /** A link that may earn us a commission. */
  affiliate: "Affiliate link",
  /** An article an operator paid for, written to their brief. */
  paidContent: "Paid content",
} as const;

export type CommercialLabel = (typeof LABELS)[keyof typeof LABELS];

/* ────────────────────────────────────────────────────────────────
 * 2. The per-block disclosure sentences (research-commercial-model §6.6)
 * ──────────────────────────────────────────────────────────────── */

/** A link that may earn a commission. Names the partner, states the price. */
export function affiliateDisclosure(partner: string): string {
  return `We may earn a commission from ${partner} if you book through this link. Your price is the same either way.`;
}

/** A booking tool supplied by a partner. */
export function bookingToolDisclosure(partner: string): string {
  return `${partner} provides this booking tool. We may earn a commission on bookings made here, and it does not change your price.`;
}

/** A listing an operator paid for. */
export function sponsoredDisclosure(operator: string): string {
  return `Sponsored. ${operator} paid for this listing to appear here. We still write our own description.`;
}

/** An article written to an operator's brief. */
export function paidContentDisclosure(operator: string): string {
  return `Paid content. ${operator} paid for this article. It is written to their brief, not ours.`;
}

/** A free stay, meal or tour. A commercial arrangement, and disclosed (L-7). */
export const GIFTED_DISCLOSURE =
  "We were given this experience free of charge. We were not paid to write about it.";

/** A newsletter slot. */
export function newsletterDisclosure(operator: string): string {
  return `Sponsored. ${operator} paid for this placement in our newsletter.`;
}

/**
 * The sentence for a block with no commercial relationship (L-19). It is
 * never the affiliate sentence: a reader must never be told a commission
 * exists when it does not.
 */
export const NO_AGREEMENT_DISCLOSURE =
  "We have no signed affiliate agreement with these operators, so nothing here earns us a commission and the price you pay is the price the operator shows you.";

/* ────────────────────────────────────────────────────────────────
 * 3. Where a disclosure leads
 * ──────────────────────────────────────────────────────────────── */

export const POLICY = {
  advertising: {
    label: "How this site makes money",
    href: "/terms#advertising-and-affiliate-links",
  },
  privacy: {
    label: "What advertising and affiliate partners do with your data",
    href: "/privacy#advertising",
  },
  corrections: {
    label: "Tell us about a commercial block that reads wrong",
    href: "/contact",
  },
} as const;

/* ────────────────────────────────────────────────────────────────
 * 4. Partners
 * ──────────────────────────────────────────────────────────────── */

export type PartnerCategory = "stay" | "experience" | "dining" | "transfer";

export type Partner = {
  slug: string;
  /** The operator's real trading name, never the network's. */
  name: string;
  category: PartnerCategory;
  /** Where the reader goes. */
  href: string;
  /** The fee, in the words the disclosure uses. */
  fee: string;
  /** One sentence a reader can check. No superlatives. */
  oneLine: string;
  /** The action word. "Book direct" for a signed operator. */
  action: "Book direct" | "Check availability";
  /** True only when an agreement is signed and the fee is real. */
  signed: boolean;
  /** A photograph key from ALL_PHOTOS. Never a partner logo. */
  photoKey?: string;
};

/**
 * The partner registry. Empty on purpose: no affiliate or referral agreement
 * is signed, so no link on this site earns a commission and no rail renders.
 * An operator is added here only when the agreement is signed and the fee
 * is known; the disclosure sentence is generated from the record, so a
 * partner cannot be listed without one.
 */
export const PARTNERS: Partner[] = [];

/** The partners a rail may show. Unsigned partners never reach a page. */
export function signedPartners(partners: Partner[] = PARTNERS): Partner[] {
  return partners.filter((partner) => partner.signed);
}

/* ────────────────────────────────────────────────────────────────
 * 5. Display slots
 * ──────────────────────────────────────────────────────────────── */

export type AdSlotName = "in-article" | "rail" | "footer";

export type AdSlotSpec = {
  name: AdSlotName;
  /** The only two words AdSense permits as a label (L-9). */
  label: "Advertisement" | "Sponsored Links";
  /** The largest size the slot can serve on a desktop viewport. */
  desktop: { width: number; height: number };
  /** The largest size the slot can serve on a phone. Null when the slot is desktop-only. */
  mobile: { width: number; height: number } | null;
};

/**
 * The five sizes Google's own guide lists as top performing are the only
 * sizes this site uses (C-12): 728×90, 300×250, 336×280, 300×600, 320×100.
 */
export const AD_SLOTS: Record<AdSlotName, AdSlotSpec> = {
  "in-article": {
    name: "in-article",
    label: "Advertisement",
    desktop: { width: 728, height: 90 },
    mobile: { width: 320, height: 100 },
  },
  rail: {
    name: "rail",
    label: "Advertisement",
    desktop: { width: 300, height: 600 },
    mobile: null,
  },
  footer: {
    name: "footer",
    label: "Advertisement",
    desktop: { width: 728, height: 90 },
    mobile: { width: 320, height: 100 },
  },
};

const CLIENT_ID_PATTERN = /^ca-pub-\d{6,}$/;
const SLOT_ID_PATTERN = /^\d{4,}$/;

/** The validated publisher id, or "" when advertising is off. */
export function getAdClientId(): string {
  const raw = (process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID ?? "").trim();
  return CLIENT_ID_PATTERN.test(raw) ? raw : "";
}

/**
 * Slot name → ad-unit id, read from NEXT_PUBLIC_ADSENSE_SLOTS. A slot with
 * no id renders nothing, so a half-configured rollout cannot leave empty
 * labelled boxes on a page.
 */
export function getAdSlotId(slot: AdSlotName): string {
  const raw = (process.env.NEXT_PUBLIC_ADSENSE_SLOTS ?? "").trim();
  if (!raw) return "";
  try {
    const value: unknown = JSON.parse(raw);
    if (!value || typeof value !== "object" || Array.isArray(value)) return "";
    const id = (value as Record<string, unknown>)[slot];
    if (typeof id !== "string" && typeof id !== "number") return "";
    const idString = String(id).trim();
    return SLOT_ID_PATTERN.test(idString) ? idString : "";
  } catch {
    return "";
  }
}

/**
 * True when the publisher id is configured. This is the single on/off switch
 * for the whole commercial layer, and the legal pages read the same function,
 * so the published policy can never disagree with what the site does.
 */
export function adsEnabled(): boolean {
  return getAdClientId() !== "";
}

/** True when this slot can actually be filled. */
export function isAdSlotLive(slot: AdSlotName): boolean {
  return adsEnabled() && getAdSlotId(slot) !== "";
}

/* ────────────────────────────────────────────────────────────────
 * 7. The ad request
 * ──────────────────────────────────────────────────────────────── */

/**
 * Queue one ad request for an <ins> that is already in the DOM. Browser-only
 * and fail-safe: an ad blocker, a content security policy or a script that has
 * not loaded must never throw into a page.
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
 * Run `onVisible` once, when `element` first comes within `rootMargin` of the
 * viewport, so a slot below the fold costs nothing until the reader scrolls
 * towards it. Returns a cleanup function.
 */
export function whenAdSlotNearViewport(
  element: Element,
  onVisible: () => void,
  rootMargin = "600px 0px",
): () => void {
  if (typeof window === "undefined" || typeof IntersectionObserver === "undefined") {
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

/* ────────────────────────────────────────────────────────────────
 * 6. The placement rules, as data
 * ──────────────────────────────────────────────────────────────── */

/**
 * The density rules from research-commercial-model.md §3.2, kept here so a
 * page can assert them rather than remember them. A build lane that cannot
 * satisfy one raises it instead of quietly dropping it.
 */
export const PLACEMENT = {
  /** Commercial units take no more than this share of page height (C-4). */
  maxHeightShare: 0.08,
  /** One in-article unit per this many words of body copy (C-5). */
  wordsPerInArticleUnit: { min: 1200, max: 1500 },
  /** Never closer than this to the previous unit at 1440px (C-5). */
  minGapPx: 2400,
  /** The first unit is never above this many words (C-7). */
  wordsBeforeFirstUnit: 300,
  /** Ranks 1–5 are built before any display advertising ships (C-16). */
  displayAfterRanks: 5,
} as const;

/**
 * Whether a page of this many words may carry an in-article display unit.
 * A page shorter than the minimum carries none: density is a ceiling, not a
 * target, and a short page with a unit is denser than the rule allows.
 */
export function allowsInArticleUnit(wordCount: number): boolean {
  return wordCount >= PLACEMENT.wordsPerInArticleUnit.min;
}
