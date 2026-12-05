/**
 * Content for the /see-do hub.
 *
 * House rules for this file:
 *   - No prices, no ratings, no invented operator names, no phone numbers,
 *     no opening hours. Where a figure would normally sit, we point at the
 *     authority that publishes it.
 *   - Photographs come from src/data/photo-library.ts only.
 *   - One line per entry. The page is photographs, captions and lists.
 */

import { PHOTOS, type LibraryPhoto } from "@/data/photo-library";

export type SourceLink = { label: string; href: string };

export type DayShape = {
  name: string;
  body: string;
};

export type BeachMood = {
  name: string;
  body: string;
};

export const SEE_DO_HERO: LibraryPhoto = PHOTOS.surfers;

/** The three shapes of a day, as pictures. */
export const SEE_DO_DAY_PHOTOS: LibraryPhoto[] = [
  PHOTOS.mainBeach,
  PHOTOS.parkWalk,
  PHOTOS.laguna,
  PHOTOS.riverBoats,
];

/** The bays inside the headland: foot access only. */
export const SEE_DO_BAY_PHOTOS: LibraryPhoto[] = [
  PHOTOS.hellsGate,
  PHOTOS.alexandriaBay,
  PHOTOS.graniteBay,
  PHOTOS.coastCliffs,
];

/** The sand, south to north. */
export const SEE_DO_BEACH_PHOTOS: LibraryPhoto[] = [
  PHOTOS.noosaBeachWide,
  PHOTOS.sunshine,
  PHOTOS.peregian,
];

export const SEE_DO_STANDFIRST =
  "Swim between the flags, and check the QPWS alerts before you walk into the park.";

export const SEE_DO_DAYS: DayShape[] = [
  {
    name: "The beach day",
    body: "Main Beach is the patrolled one, with the boardwalk behind it.",
  },
  {
    name: "The headland day",
    body: "The coastal walk is 10.8 kilometres return and about four hours.",
  },
  {
    name: "The river day",
    body: "Flat water, and a ferry that pretends to be public transport. The river runs brown after rain — that is normal, not a warning.",
  },
];

export const SEE_DO_DAY_NOTE = {
  text: "When the surf is not cooperating, the river is flat and the headland is shaded.",
  by: "The editors",
};

export const SEE_DO_BAY_NOTE = "Foot access only — no road, no car park.";

export const SEE_DO_BEACHES: BeachMood[] = [
  {
    name: "Main Beach",
    body: "Patrolled all year, with Hastings Street behind it.",
  },
  {
    name: "Sunshine Beach",
    body: "More surf than swim, with the park at the northern end.",
  },
  {
    name: "Peregian Beach",
    body: "The last Noosa village before the coast changes hands.",
  },
  {
    name: "The park bays",
    body: "Alexandria Bay and the coves inside the headland.",
  },
  {
    name: "The Spit and the North Shore",
    body: "Four-wheel-drive country; beach driving needs a permit.",
  },
];

export const SEE_DO_BEACH_NOTE =
  "The flags move with the conditions. The answer is on the beach.";

export const SEE_DO_ASK: string[] = [
  "What is actually running on the day you want.",
  "What happens if the weather turns, and who decides.",
  "The cancellation terms, before you pay.",
  "For a lesson or a tour, the group size and the level.",
];

export const SEE_DO_CHECKS: SourceLink[] = [
  { label: "QPWS — park alerts", href: "https://parks.qld.gov.au/park-alerts" },
  {
    label: "Noosa Council — beaches",
    href: "https://www.noosa.qld.gov.au/Community/About-Noosa/Noosa-Beaches-Beach-Safety",
  },
  { label: "Surf Life Saving Queensland", href: "https://www.lifesaving.com.au/" },
];

export const SEE_DO_RELATED: { label: string; href: string }[] = [
  { label: "Destinations", href: "/destinations" },
  { label: "Stay", href: "/stay" },
  { label: "What’s on", href: "/whats-on" },
  { label: "Plan", href: "/plan" },
  { label: "National Park", href: "/noosa-national-park" },
];
