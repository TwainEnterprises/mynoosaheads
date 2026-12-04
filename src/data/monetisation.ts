/**
 * MSN-3200 — Monetisation configuration and data (v3 "visitnoosa" rework).
 *
 * OWNER: dexter (monetisation lane). Other lanes import from here; they do NOT
 * edit it. Every exported name and every component prop signature in
 * src/components/monetisation/ is a frozen contract the other lanes compile
 * against — additive optional fields are allowed, removals are not.
 *
 * ── Commercial data policy ────────────────────────────────────────────────
 * Placeholder commercial relationships only. No invented prices, ratings,
 * phone numbers, addresses or partner names that could be mistaken for a real
 * booking quote. Every partner record carries `placeholder: true` until Tim
 * signs a real affiliate agreement; the UI reads that flag and tells the
 * reader plainly when a link carries no commission.
 *
 * ── Where the URLs come from (checked 2026-12-04) ─────────────────────────
 *   - The six Visit Noosa listing pages below returned HTTP 200 on
 *     2026-12-04 (HEAD, redirect-followed).
 *   - The Booking.com / Stayz / Airbnb / Expedia search URLs are the same ones
 *     already published on /accommodation, so the monetisation layer does not
 *     introduce a second, conflicting set of partner links.
 *   - No affiliate tag is appended anywhere in this file. Tags are added to
 *     `affiliateQuery` only when an agreement is signed.
 */

import { CATEGORY_PHOTOS } from "@/data/photos";

/* ──────────────────────────────────────────────────────────────────────────
 * Display advertising
 * ──────────────────────────────────────────────────────────────────────── */

export type AdFormat =
  | "leaderboard"
  | "rectangle"
  | "skyscraper"
  | "in-article"
  | "native";

export type AdSlotName =
  | "home-leaderboard"
  | "home-rail"
  | "section-leaderboard"
  | "article-inarticle"
  | "stay-rail"
  | "see-do-rail"
  | "footer-leaderboard"
  | "destinations-inline";

export interface AdSlotConfig {
  id: string;
  format: AdFormat;
  /**
   * Reserved height in px. The container is sized from this BEFORE any ad
   * request is made, so the page never shifts when (or if) an ad fills.
   */
  minHeight: number;
  label: string;
  /**
   * AdSense `data-ad-format` hint. Defaults to "auto" in <AdSlot /> when a
   * slot does not set one.
   */
  adsenseFormat?: "auto" | "rectangle" | "vertical" | "horizontal" | "fluid";
  /** Cap on the reserved container width (px). Omit for full width. */
  maxWidth?: number;
  /** Where the slot is designed to sit — documentation for the page lanes. */
  placement?: string;
}

/**
 * The slot registry. Slot NAMES are the contract; the numeric AdSense ad-unit
 * ids are supplied at build time via NEXT_PUBLIC_ADSENSE_SLOTS (see
 * src/lib/ads.ts) so no ad-unit id is hard-coded in the repository.
 */
export const AD_SLOTS: Record<AdSlotName, AdSlotConfig> = {
  "home-leaderboard": {
    id: "home-leaderboard",
    format: "leaderboard",
    minHeight: 120,
    label: "Advertisement",
    adsenseFormat: "horizontal",
    placement: "Homepage, below the hero — full width, 728×90 / responsive.",
  },
  "home-rail": {
    id: "home-rail",
    format: "rectangle",
    minHeight: 280,
    label: "Advertisement",
    adsenseFormat: "rectangle",
    maxWidth: 360,
    placement: "Homepage editorial rail — 300×250.",
  },
  "section-leaderboard": {
    id: "section-leaderboard",
    format: "leaderboard",
    minHeight: 120,
    label: "Advertisement",
    adsenseFormat: "horizontal",
    placement: "Top of a section page, under the hero.",
  },
  "article-inarticle": {
    id: "article-inarticle",
    format: "in-article",
    minHeight: 280,
    label: "Advertisement",
    adsenseFormat: "fluid",
    placement: "Between article body sections — fluid in-article unit.",
  },
  "stay-rail": {
    id: "stay-rail",
    format: "skyscraper",
    minHeight: 600,
    label: "Advertisement",
    adsenseFormat: "vertical",
    maxWidth: 320,
    placement: "Stay section rail — 300×600, desktop only.",
  },
  "see-do-rail": {
    id: "see-do-rail",
    format: "skyscraper",
    minHeight: 600,
    label: "Advertisement",
    adsenseFormat: "vertical",
    maxWidth: 320,
    placement: "See & Do section rail — 300×600, desktop only.",
  },
  "footer-leaderboard": {
    id: "footer-leaderboard",
    format: "leaderboard",
    minHeight: 120,
    label: "Advertisement",
    adsenseFormat: "horizontal",
    placement: "Above the site footer — full width.",
  },
  "destinations-inline": {
    id: "destinations-inline",
    format: "native",
    minHeight: 200,
    label: "Advertisement",
    adsenseFormat: "fluid",
    placement: "Inside a destinations grid — native in-feed unit.",
  },
};

/** Visible label on every ad container. Never hidden, never abbreviated. */
export const AD_LABEL = "Advertisement";

/** Visible label on every sponsored/native card. */
export const SPONSORED_LABEL = "Sponsored";

/**
 * rel value applied to every monetised outbound link. `sponsored` tells
 * search engines the link is paid/commercial; `nofollow` stops us passing
 * authority; `noopener` stops the destination reaching back into our window.
 */
export const AFFILIATE_LINK_REL = "sponsored nofollow noopener";

/* ──────────────────────────────────────────────────────────────────────────
 * Affiliate partners
 * ──────────────────────────────────────────────────────────────────────── */

export type AffiliateCategory = "stay" | "activities" | "transport" | "dining";

export interface AffiliatePartner {
  slug: string;
  name: string;
  blurb: string;
  url: string;
  category: AffiliateCategory;
  /**
   * true = no signed agreement yet, so the link carries no commission and the
   * rail says so. Flip to false only when an agreement is actually signed.
   */
  placeholder: boolean;
  image?: string;
  /** Only ever a real, checkable note — never a fabricated price. */
  priceNote?: string;
  /* ── additive, optional ─────────────────────────────────────────────── */
  imageAlt?: string;
  imageCredit?: string;
  /** Call-to-action text for the card button. */
  cta?: string;
  /** Affiliate programme name, shown once a real agreement exists. */
  programme?: string;
}

const ACCOMMODATION = CATEGORY_PHOTOS["accommodation"];
const NATIONAL_PARK = CATEGORY_PHOTOS["noosa-national-park"];
const SURF = CATEGORY_PHOTOS["surf-and-weather"];
const TRAVEL = CATEGORY_PHOTOS["travel-and-transport"];
const THINGS_TO_DO = CATEGORY_PHOTOS["things-to-do"];

function credit(photo: { author: string; licence: string }): string {
  return `${photo.author} / Wikimedia Commons · ${photo.licence}`;
}

export const AFFILIATE_PARTNERS: AffiliatePartner[] = [
  {
    slug: "stay-hotels",
    name: "Noosa hotel & resort partners",
    blurb:
      "Bookable rooms across Hastings Street, Noosa Junction and Noosaville.",
    url: "https://www.visitnoosa.com.au/stay/hotels-resorts",
    category: "stay",
    placeholder: true,
    image: ACCOMMODATION.hero.url,
    imageAlt: ACCOMMODATION.hero.caption,
    imageCredit: credit(ACCOMMODATION.hero),
    priceNote: "Rates are set by each operator — check the live listing.",
    cta: "See hotels & resorts",
  },
  {
    slug: "stay-apartments",
    name: "Self-contained apartment partners",
    blurb:
      "Apartments and holiday letting for longer stays across the shire.",
    url: "https://www.visitnoosa.com.au/stay/self-contained-apartments",
    category: "stay",
    placeholder: true,
    image: ACCOMMODATION.inline[3].url,
    imageAlt: ACCOMMODATION.inline[3].caption,
    imageCredit: credit(ACCOMMODATION.inline[3]),
    priceNote: "Rates are set by each operator — check the live listing.",
    cta: "See apartments",
  },
  {
    slug: "activities-tours",
    name: "Tours & activity partners",
    blurb:
      "Surf lessons, whale watching, hinterland tours and local cruises.",
    url: "https://www.visitnoosa.com.au/see-do/tours-sights-to-see",
    category: "activities",
    placeholder: true,
    image: NATIONAL_PARK.inline[1].url,
    imageAlt: NATIONAL_PARK.inline[1].caption,
    imageCredit: credit(NATIONAL_PARK.inline[1]),
    priceNote: "Tour prices are operator-set — check the live listing.",
    cta: "See tours",
  },
  {
    slug: "activities-water",
    name: "Water activity partners",
    blurb: "Kayaks, surfboards, SUPs and boat hire around the Noosa bar.",
    url: "https://www.visitnoosa.com.au/see-do/water-activities",
    category: "activities",
    placeholder: true,
    image: SURF.inline[2].url,
    imageAlt: SURF.inline[2].caption,
    imageCredit: credit(SURF.inline[2]),
    priceNote: "Hire rates are operator-set — check the live listing.",
    cta: "See water activities",
  },
  {
    slug: "transport-parking",
    name: "Parking & transport partners",
    blurb:
      "Secure parking, airport transfers and coach services on the Sunshine Coast.",
    url: "https://www.visitnoosa.com.au/getting-around",
    category: "transport",
    placeholder: true,
    image: TRAVEL.inline[2].url,
    imageAlt: TRAVEL.inline[2].caption,
    imageCredit: credit(TRAVEL.inline[2]),
    cta: "See getting around",
  },
  {
    slug: "dining-tables",
    name: "Restaurant booking partners",
    blurb: "Hastings Street dining and bookable long lunches.",
    url: "https://www.visitnoosa.com.au/see-do/eat-drink",
    category: "dining",
    placeholder: true,
    image: THINGS_TO_DO.inline[1].url,
    imageAlt: THINGS_TO_DO.inline[1].caption,
    imageCredit: credit(THINGS_TO_DO.inline[1]),
    cta: "See eat & drink",
  },
];

/**
 * The canonical affiliate disclosure. Rendered visibly wherever an affiliate
 * rail appears — never hidden behind a hover, a tooltip or a footer link.
 * Framed for the Competition and Consumer Act 2010 (Cth) Schedule 2
 * (Australian Consumer Law): the commercial connection is disclosed before
 * the reader clicks.
 */
export const AFFILIATE_DISCLOSURE =
  "Some links on this site are affiliate links. If you book or buy through them we may earn a small commission at no extra cost to you. It does not change the price you pay, and we only recommend things we would use ourselves.";

/**
 * Shown on a rail that still carries placeholder listings, so the reader is
 * never told a commercial relationship exists when it does not.
 */
export const PLACEHOLDER_DISCLOSURE =
  "Placeholder listings: we have not signed an agreement with these operators yet, so these links carry no commission. They open the operator’s own public listing.";

/* ──────────────────────────────────────────────────────────────────────────
 * Booking search (BookingBar)
 * ──────────────────────────────────────────────────────────────────────── */

export type BookingKind = "stay" | "activities";

/** Fields the BookingBar collects. */
export type BookingField = "destination" | "checkIn" | "checkOut" | "guests";

export interface BookingPartner {
  id: string;
  name: string;
  kind: BookingKind;
  /** Search page with NO query string. */
  baseUrl: string;
  /**
   * Which of our fields this partner's search page accepts, mapped to that
   * partner's own query-parameter name. A field we do not map is not sent —
   * we never invent a parameter a partner does not understand.
   */
  query: Partial<Record<BookingField, string>>;
  /** Query parameters we always send (e.g. a fixed room count). */
  fixedQuery?: Record<string, string>;
  /**
   * Extra query string appended when an affiliate agreement is signed, e.g.
   * "aid=123456". Empty until then.
   */
  affiliateQuery?: string;
  /** Honest note rendered under the bar when a field cannot be passed. */
  note?: string;
  placeholder: boolean;
  /** Date the base URL was last checked (HEAD, redirect-followed). */
  verified: string;
}

export const BOOKING_PARTNERS: BookingPartner[] = [
  {
    id: "booking-com",
    name: "Booking.com",
    kind: "stay",
    baseUrl: "https://www.booking.com/searchresults.html",
    query: {
      destination: "ss",
      checkIn: "checkin",
      checkOut: "checkout",
      guests: "group_adults",
    },
    fixedQuery: { no_rooms: "1" },
    placeholder: true,
    verified: "2026-12-04",
  },
  {
    id: "stayz",
    name: "Stayz",
    kind: "stay",
    baseUrl: "https://www.stayz.com.au/holiday-rental-search",
    query: { destination: "query" },
    note: "Stayz opens its search with your area only — set your dates and guest count on Stayz.",
    placeholder: true,
    verified: "2026-12-04",
  },
  {
    id: "airbnb",
    name: "Airbnb",
    kind: "stay",
    baseUrl: "https://www.airbnb.com.au/s/Noosa-Heads--Australia/homes",
    query: {},
    note: "Airbnb opens its Noosa Heads search — set your dates, guest count and exact area on Airbnb.",
    placeholder: true,
    verified: "2026-12-04",
  },
  {
    id: "expedia",
    name: "Expedia",
    kind: "stay",
    baseUrl: "https://www.expedia.com.au/Hotels",
    query: { destination: "destination" },
    note: "Expedia opens its hotel search with your area only — set your dates and guest count on Expedia.",
    placeholder: true,
    verified: "2026-12-04",
  },
  {
    id: "visit-noosa-tours",
    name: "Visit Noosa — tours & sights",
    kind: "activities",
    baseUrl: "https://www.visitnoosa.com.au/see-do/tours-sights-to-see",
    query: {},
    note: "This opens the official Noosa tourism listing. We do not book activities or take a booking fee.",
    placeholder: true,
    verified: "2026-12-04",
  },
  {
    id: "visit-noosa-water",
    name: "Visit Noosa — water activities",
    kind: "activities",
    baseUrl: "https://www.visitnoosa.com.au/see-do/water-activities",
    query: {},
    note: "This opens the official Noosa tourism listing. We do not book activities or take a booking fee.",
    placeholder: true,
    verified: "2026-12-04",
  },
];

/** Places offered in the BookingBar destination select. Real localities. */
export const BOOKING_DESTINATIONS: { value: string; label: string }[] = [
  { value: "Noosa Heads", label: "Noosa Heads & Hastings Street" },
  { value: "Noosaville", label: "Noosaville" },
  { value: "Sunshine Beach", label: "Sunshine Beach" },
  { value: "Tewantin", label: "Tewantin & Noosa North Shore" },
  { value: "Peregian Beach", label: "Peregian & Marcus Beach" },
];

export interface BookingSearchInput {
  destination: string;
  /** ISO date, YYYY-MM-DD. */
  checkIn?: string;
  checkOut?: string;
  guests?: number;
}

/**
 * Build the outbound search URL for a partner. Only parameters the partner
 * actually accepts are sent, and empty values are dropped rather than sent
 * blank. Pure function — no network, no availability, no price.
 */
export function buildBookingSearchUrl(
  partner: BookingPartner,
  input: BookingSearchInput,
): string {
  const params = new URLSearchParams();

  const valueFor = (field: BookingField): string => {
    switch (field) {
      case "destination":
        return input.destination.trim();
      case "guests":
        return input.guests && input.guests > 0 ? String(input.guests) : "";
      default:
        return input[field] ?? "";
    }
  };

  for (const field of Object.keys(partner.query) as BookingField[]) {
    const paramName = partner.query[field];
    const value = valueFor(field);
    if (paramName && value) params.set(paramName, value);
  }

  for (const [key, value] of Object.entries(partner.fixedQuery ?? {})) {
    params.set(key, value);
  }

  if (partner.affiliateQuery) {
    for (const pair of partner.affiliateQuery.split("&")) {
      const [key, value] = pair.split("=");
      if (key) params.set(key, value ?? "");
    }
  }

  const qs = params.toString();
  return qs ? `${partner.baseUrl}?${qs}` : partner.baseUrl;
}

/* ──────────────────────────────────────────────────────────────────────────
 * AdSense client id (kept for contract compatibility)
 * ──────────────────────────────────────────────────────────────────────── */

/**
 * Raw env value. Prefer `getAdClientId()` from src/lib/ads.ts, which
 * validates the format before anything is rendered or loaded.
 */
export const ADSENSE_CLIENT_ID = process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID ?? "";

/** Canonical statement of how the site makes money — used by /terms. */
export const MONETISATION_MODEL = {
  advertising:
    "Display advertising is served by Google AdSense when NEXT_PUBLIC_ADSENSE_CLIENT_ID and NEXT_PUBLIC_ADSENSE_SLOTS are configured. With no client id configured, no advertising script is loaded and no advertising cookie is set.",
  affiliate:
    "Affiliate links go to third-party booking and listing sites. Until an agreement is signed, every partner record is flagged placeholder: true and the link carries no commission.",
  editorialFirewall:
    "Advertisers and affiliate programmes cannot buy editorial coverage. Commercial relationships do not change what we publish, and we do not accept payment for a recommendation.",
} as const;
