/**
 * Content for the /see-do hub.
 *
 * House rules for this file:
 *   - No prices, no ratings, no invented operator names, no phone numbers,
 *     no opening hours. Where a figure would normally sit, we point at the
 *     authority that publishes it.
 *   - Photographs come from src/data/photo-library.ts only.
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
export const SEE_DO_HEADLAND_PHOTO: LibraryPhoto = PHOTOS.laguna;
export const SEE_DO_BAY_PHOTOS: [LibraryPhoto, LibraryPhoto] = [
  PHOTOS.hellsGate,
  PHOTOS.alexandriaBay,
];
export const SEE_DO_BEACH_PHOTO: LibraryPhoto = PHOTOS.mainBeach;

export const SEE_DO_STANDFIRST: string[] = [
  "The headland, the bay and the river all fit inside one day here, and none of them needs a ticket. What does need a ticket is the operator layer — the lessons, the cruises, the hire — and that is where the questions are worth asking.",
  "Two rules cover most of the rest. Swim between the flags on a patrolled beach, and check the Queensland Parks and Wildlife Service alerts before you walk into the park, because tracks close for weather and for maintenance.",
];

export const SEE_DO_DAYS: DayShape[] = [
  {
    name: "The beach day",
    body: "Main Beach is the patrolled one, with the boardwalk behind it and the flags in front. Take a towel, take water, and let the tide decide the rest. There is nothing else to plan.",
  },
  {
    name: "The headland day",
    body: "The coastal walk starts where the boardwalk ends. The parks service lists the full walk at 10.8 kilometres return and about four hours, so treat it as the whole outing rather than the warm-up. The lookouts and the shorter loops are the alternative if four hours is more than you want.",
  },
  {
    name: "The river day",
    body: "Flat water, a sandy bottom in the shallows, and a ferry that is a sightseeing trip pretending to be public transport. The river runs brown after rain — that is normal, not a warning.",
  },
];

export const SEE_DO_DAY_NOTE = {
  text: "When the surf is not cooperating, the river is flat and the headland is shaded. That is the whole trick to a week here.",
  by: "The editors",
};

export const SEE_DO_HEADLAND_NOTE =
  "Laguna Lookout, where the coastal walk crosses the creek. If you are not walking the whole headland, the lookouts are the short version of it.";

export const SEE_DO_BAY_NOTE =
  "The bays inside the headland are foot access only. Hell's Gate is the high bluff on the wild coast walk; Alexandria Bay sits below it, between the gate and the Devil's Kitchen.";

export const SEE_DO_BEACHES: BeachMood[] = [
  {
    name: "Main Beach",
    body: "The patrolled, year-round swimming beach, with the boardwalk and Hastings Street behind it. Flags, lifeguards and a shallow entry.",
  },
  {
    name: "Sunshine Beach",
    body: "South of the headland, more surf than swim, with the national park at the northern end and a village strip behind the sand.",
  },
  {
    name: "Peregian Beach",
    body: "The last of the Noosa beach villages before the coast changes hands. A village square, a patrolled beach and a market twice a month.",
  },
  {
    name: "The park bays",
    body: "Alexandria Bay and the coves inside the headland. No road, no car park, and on a quiet day nobody else.",
  },
  {
    name: "The Spit and the North Shore",
    body: "The river mouth at one end and the long sand north of the river at the other. The North Shore is four-wheel-drive country, and the beach driving needs a permit.",
  },
];

export const SEE_DO_BEACH_NOTE =
  "Main Beach in the middle of the day. The flags move with the conditions, so the answer to whether it is safe to swim is on the beach, not in a brochure.";

export const SEE_DO_ASK: string[] = [
  "What is actually running on the day you want, rather than what the brochure lists.",
  "What happens if the weather turns, and who decides.",
  "The cancellation terms, before you pay.",
  "For a lesson or a tour, the group size and the level it is aimed at.",
  "What you are expected to bring, and what is provided.",
];

export const SEE_DO_QUOTE = {
  text: "Swim at Noosa Main Beach, surf the Noosa World Surfing Reserve, walk the Noosa National Park's stunning forest and coastal trails.",
  source: "Visit Noosa — Noosa Heads",
};

export const SEE_DO_CHECKS: SourceLink[] = [
  { label: "QPWS — park alerts", href: "https://parks.qld.gov.au/park-alerts" },
  {
    label: "QPWS — Noosa National Park",
    href: "https://parks.qld.gov.au/parks/noosa",
  },
  {
    label: "Noosa Shire Council — Beaches & beach safety",
    href: "https://www.noosa.qld.gov.au/Community/About-Noosa/Noosa-Beaches-Beach-Safety",
  },
  {
    label: "Noosa Shire Council — Walking & cycling",
    href: "https://www.noosa.qld.gov.au/Community/Transport-and-roads/Walking-and-Cycling",
  },
  { label: "Surf Life Saving Queensland", href: "https://www.lifesaving.com.au/" },
  {
    label: "Marine Safety Queensland — bar crossings",
    href: "https://www.msq.qld.gov.au/Safety/Bar-crossings-and-coastal-conditions",
  },
  {
    label: "Bureau of Meteorology — coastal waters",
    href: "https://www.bom.gov.au/qld/forecasts/coastal.shtml",
  },
];

export const SEE_DO_RELATED: { label: string; href: string; description: string }[] = [
  {
    label: "Destinations",
    href: "/destinations",
    description: "Where each village is, and what it suits.",
  },
  {
    label: "Stay",
    href: "/stay",
    description: "Where to sleep, and what to ask before you book.",
  },
  {
    label: "What's on",
    href: "/whats-on",
    description: "The calendar, and the organisers who hold the real dates.",
  },
  {
    label: "Plan",
    href: "/plan",
    description: "Getting here, getting around and the practical questions.",
  },
  {
    label: "National Park",
    href: "/noosa-national-park",
    description: "Tracks, wildlife and the current alerts.",
  },
];
