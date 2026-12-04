/**
 * Commercial configuration and data for the site.
 *
 * Every exported name here, and every component prop signature in
 * src/components/monetisation/, is a contract other pages compile against:
 * additive optional fields are allowed, removals are not.
 *
 * ── Commercial data policy ────────────────────────────────────────────────
 * No invented prices, ratings, phone numbers, addresses or partner names
 * that could be mistaken for a real booking quote. Every partner record
 * carries `placeholder: true` until an agreement is signed; the interface
 * reads that flag and tells the reader plainly when a link carries no
 * commission.
 *
 * ── Where the URLs come from (checked 2026-12-04) ─────────────────────────
 *   - The six Visit Noosa listing pages below returned HTTP 200 on
 *     2026-12-04 (HEAD, redirect-followed).
 *   - The Booking.com / Stayz / Airbnb / Expedia search URLs are the same ones
 *     already published on /accommodation, so there is only one set of partner
 *     links on the site.
 *   - No affiliate tag is appended anywhere in this file. Tags are added to
 *     `affiliateQuery` only when an agreement is signed.
 *   - Photographs come from src/data/photo-library.ts. Nothing else is
 *     hotlinked.
 */

import { PHOTOS } from "@/data/photo-library";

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
  /** Where the slot is designed to sit — documentation for the page files. */
  placement?: string;
}

/**
 * The slot registry. Slot NAMES are the contract; the numeric AdSense ad-unit
 * ids are supplied through NEXT_PUBLIC_ADSENSE_SLOTS (see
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
   * column says so. Flip to false only when an agreement is actually signed.
   */
  placeholder: boolean;
  image?: string;
  /** Only ever a real, checkable note — never a fabricated price. */
  priceNote?: string;
  /* ── additive, optional ─────────────────────────────────────────────── */
  imageAlt?: string;
  imageCredit?: string;
  /**
   * The photograph's Wikimedia Commons file page, so the credit can link to
   * the source the way every other credit on the site does.
   */
  imageCommonsPage?: string;
  /** Link text for the entry. */
  cta?: string;
  /** Affiliate programme name, shown once a real agreement exists. */
  programme?: string;
}

function credit(photo: { author: string; licence: string }): string {
  return `${photo.author} / Wikimedia Commons · ${photo.licence}`;
}

export const AFFILIATE_PARTNERS: AffiliatePartner[] = [
  {
    slug: "stay-hotels",
    name: "Hotels and resorts",
    blurb:
      "The official Noosa listing of hotels and resorts, from Hastings Street down to Noosaville.",
    url: "https://www.visitnoosa.com.au/stay/hotels-resorts",
    category: "stay",
    placeholder: true,
    image: PHOTOS.hastings.url,
    imageAlt: PHOTOS.hastings.caption,
    imageCredit: credit(PHOTOS.hastings),
    imageCommonsPage: PHOTOS.hastings.commonsPage,
    cta: "Open the hotels and resorts listing",
  },
  {
    slug: "stay-apartments",
    name: "Self-contained apartments",
    blurb:
      "Apartments and holiday lets for a longer stay, anywhere from Sunshine Beach to the river.",
    url: "https://www.visitnoosa.com.au/stay/self-contained-apartments",
    category: "stay",
    placeholder: true,
    image: PHOTOS.sunshine.url,
    imageAlt: PHOTOS.sunshine.caption,
    imageCredit: credit(PHOTOS.sunshine),
    imageCommonsPage: PHOTOS.sunshine.commonsPage,
    cta: "Open the apartments listing",
  },
  {
    slug: "activities-tours",
    name: "Tours and sights",
    blurb:
      "The official listing of tours and sights, from a surf lesson on the point to a run out through the hinterland.",
    url: "https://www.visitnoosa.com.au/see-do/tours-sights-to-see",
    category: "activities",
    placeholder: true,
    image: PHOTOS.laguna.url,
    imageAlt: PHOTOS.laguna.caption,
    imageCredit: credit(PHOTOS.laguna),
    imageCommonsPage: PHOTOS.laguna.commonsPage,
    cta: "Open the tours listing",
  },
  {
    slug: "activities-water",
    name: "On the water",
    blurb:
      "Kayaks, boards and boat hire around the Noosa bar and up the river.",
    url: "https://www.visitnoosa.com.au/see-do/water-activities",
    category: "activities",
    placeholder: true,
    image: PHOTOS.riverBoats.url,
    imageAlt: PHOTOS.riverBoats.caption,
    imageCredit: credit(PHOTOS.riverBoats),
    imageCommonsPage: PHOTOS.riverBoats.commonsPage,
    cta: "Open the water activities listing",
  },
  {
    slug: "transport-parking",
    name: "Getting around",
    blurb:
      "Parking, airport transfers and coach services on the Sunshine Coast.",
    url: "https://www.visitnoosa.com.au/getting-around",
    category: "transport",
    placeholder: true,
    image: PHOTOS.headlandView.url,
    imageAlt: PHOTOS.headlandView.caption,
    imageCredit: credit(PHOTOS.headlandView),
    imageCommonsPage: PHOTOS.headlandView.commonsPage,
    cta: "Open the getting around guide",
  },
  {
    slug: "dining-tables",
    name: "Eat and drink",
    blurb:
      "Hastings Street dining, and the long lunches worth booking ahead for.",
    url: "https://www.visitnoosa.com.au/see-do/eat-drink",
    category: "dining",
    placeholder: true,
    image: PHOTOS.market.url,
    imageAlt: PHOTOS.market.caption,
    imageCredit: credit(PHOTOS.market),
    imageCommonsPage: PHOTOS.market.commonsPage,
    cta: "Open the eat and drink listing",
  },
];

/**
 * The canonical affiliate disclosure. Rendered visibly wherever an affiliate
 * column appears — never hidden behind a hover, a tooltip or a footer link.
 * Framed for the Competition and Consumer Act 2010 (Cth) Schedule 2
 * (Australian Consumer Law): the commercial connection is disclosed before
 * the reader clicks.
 */
export const AFFILIATE_DISCLOSURE =
  "Some links on this site point to operators we list for your convenience. We have no signed affiliate agreement with any of them yet, so no link on this site earns us a commission today and the price you pay is the price the operator shows you. If we sign one, this statement changes before the link does. We only recommend things we would use ourselves.";

/**
 * Shown on a column that still carries listings we have no agreement with, so
 * the reader is never told a commercial relationship exists when it does not.
 */
export const PLACEHOLDER_DISCLOSURE =
  "We have no agreement with these operators yet, so nothing here earns us a commission. Each link opens the operator’s own public listing, and the price and availability you see there are theirs.";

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
 * Assemble the outbound search URL for a partner. Only parameters the partner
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
    "Display advertising is served by Google AdSense when advertising is switched on for this site. While advertising is off, no advertising script is loaded and no advertising cookie is set.",
  affiliate:
    "Links to booking and listing sites can earn us a commission once an agreement is signed. Until then, every partner link carries no commission and the page says so.",
  editorialFirewall:
    "Advertisers and affiliate programmes cannot buy editorial coverage. Commercial relationships do not change what we publish, and we do not accept payment for a recommendation.",
} as const;
