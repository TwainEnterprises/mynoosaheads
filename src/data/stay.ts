/**
 * Content for the /stay hub.
 *
 * House rules for this file:
 *   - No prices, no star ratings, no availability, no invented operator
 *     names, no phone numbers, no opening hours.
 *   - Where a figure would normally sit, the entry carries a link to the
 *     authority that publishes it instead.
 *   - Every photograph is a verified Wikimedia Commons image from
 *     src/data/photo-library.ts. Nothing else is hot-linked.
 *   - One line per entry. The page is photographs, captions and links.
 */

import { PHOTOS, type LibraryPhoto } from "@/data/photo-library";

export type SourceLink = { label: string; href: string };

/** One way of sleeping in the shire, with the official listing that holds it. */
export type StayStyle = {
  name: string;
  href: string;
};

export type StayBase = {
  name: string;
  body: string;
};

export const STAY_HERO: LibraryPhoto = PHOTOS.hastings;
export const STAY_RIVER_PHOTO: LibraryPhoto = PHOTOS.tewahant;

/** The five bases, as pictures: one line each in the index below. */
export const STAY_BASE_PHOTOS: LibraryPhoto[] = [
  PHOTOS.hastings2,
  PHOTOS.sunshine,
  PHOTOS.peregian,
  PHOTOS.tewantinMain,
];

export const STAY_BASES: StayBase[] = [
  {
    name: "Hastings Street and the beach frontage",
    body: "Walk to Main Beach and dinner. Parking is scarce and time-limited.",
  },
  {
    name: "Noosa Junction",
    body: "Bars, coffee and a bus interchange, without the beachfront price.",
  },
  {
    name: "Noosaville",
    body: "Gympie Terrace on the water, and most of the shire’s apartments.",
  },
  {
    name: "Sunshine Beach and Peregian",
    body: "Residential streets, a surf beach and a quieter week.",
  },
  {
    name: "Tewantin and the river towns",
    body: "The marina and the markets. Easier to park, further from the sand.",
  },
];

export const STAY_BASE_NOTE = {
  text: "If you are here for a week, park the car on the first day and leave it.",
  by: "The editors",
};

export const STAY_RIVER_NOTE = "Where the shire lives when it is not on the beach.";

export const STAY_STYLES: StayStyle[] = [
  {
    name: "Hotels & resorts",
    href: "https://www.visitnoosa.com.au/stay/hotels-resorts",
  },
  {
    name: "Self-contained apartments",
    href: "https://www.visitnoosa.com.au/stay/self-contained-apartments",
  },
  {
    name: "Houses & holiday letting",
    href: "https://www.visitnoosa.com.au/stay/holiday-letting-agents",
  },
  {
    name: "Caravan & camping",
    href: "https://www.visitnoosa.com.au/stay/caravan-camping",
  },
  {
    name: "Youth hostels & budget",
    href: "https://www.visitnoosa.com.au/stay/youth-hostels-budget",
  },
  {
    name: "Retreats & bed and breakfast",
    href: "https://www.visitnoosa.com.au/stay/retreats-bed-breakfast",
  },
  {
    name: "Accessible accommodation",
    href: "https://www.visitnoosa.com.au/stay/accessible",
  },
  {
    name: "Pet-friendly",
    href: "https://www.visitnoosa.com.au/stay/pet-friendly",
  },
  {
    name: "Unique stays",
    href: "https://www.visitnoosa.com.au/stay/unique-stays",
  },
];

export const STAY_CHECKS: string[] = [
  "Whether parking is on site, charged and bookable.",
  "The minimum stay over school holidays and Easter.",
  "The cancellation window, in writing, before the deposit.",
  "What is included: linen, the cleaning fee and the bond.",
];

export const STAY_SOURCES: SourceLink[] = [
  { label: "Visit Noosa — Stay", href: "https://www.visitnoosa.com.au/stay" },
  {
    label: "Noosa Council — beaches",
    href: "https://www.noosa.qld.gov.au/Community/About-Noosa/Noosa-Beaches-Beach-Safety",
  },
  { label: "QPWS — park alerts", href: "https://parks.qld.gov.au/park-alerts" },
];

export const STAY_RELATED: { label: string; href: string }[] = [
  { label: "Destinations", href: "/destinations" },
  { label: "See & do", href: "/see-do" },
  { label: "Plan", href: "/plan" },
  { label: "What’s on", href: "/whats-on" },
  { label: "Surf & weather", href: "/surf-and-weather" },
];
