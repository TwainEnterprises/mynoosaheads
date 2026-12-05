/**
 * Content for the /destinations hub.
 *
 * House rules for this file:
 *   - No distances we cannot source, no opening hours, no prices, no
 *     invented businesses. Where a detail moves, the entry links the
 *     authority that publishes it.
 *   - Photographs come from src/data/photo-library.ts only. Where we hold
 *     no honest image of a place, the entry carries no photograph rather
 *     than a picture of somewhere else.
 *   - One line per place. The page is photographs, captions and links.
 */

import { PHOTOS, type LibraryPhoto } from "@/data/photo-library";

export type SourceLink = { label: string; href: string };

export type Destination = {
  id: string;
  /** The kind of place it is, in a couple of words. */
  eyebrow: string;
  name: string;
  standfirst: string;
  check: SourceLink;
};

export const DESTINATIONS_HERO: LibraryPhoto = PHOTOS.headlandView;
export const DESTINATIONS_BAY_PHOTO: LibraryPhoto = PHOTOS.riverTown;
export const DESTINATIONS_DUSK_PHOTO: LibraryPhoto = PHOTOS.parkSunset;

/** Where the sea is. */
export const DESTINATIONS_COAST_PHOTOS: LibraryPhoto[] = [
  PHOTOS.noosaBeachWide,
  PHOTOS.coastCliffs,
  PHOTOS.noosa2008,
];

/** Behind the beach. */
export const DESTINATIONS_RIVER_PHOTOS: LibraryPhoto[] = [
  PHOTOS.riverBoats,
  PHOTOS.tewantinMain,
  PHOTOS.hastings2,
];

/** Half an hour inland. */
export const DESTINATIONS_COUNTRY_PHOTOS: LibraryPhoto[] = [
  PHOTOS.tinbeerwah,
  PHOTOS.cooroy,
  PHOTOS.cooroyTown,
];

export const DESTINATIONS_STANDFIRST =
  "The common mistake is treating the shire as one place.";

export const DESTINATIONS_COAST_NOTE =
  "The only part of the shire where the car can stay parked.";

export const DESTINATIONS_RIVER_NOTE =
  "Two different towns, twenty minutes apart on the same river.";

export const DESTINATIONS_COUNTRY_NOTE =
  "The half of the shire most visitors never see.";

export const DESTINATIONS_DUSK_NOTE =
  "The park wraps the headland, so the last light lands on the trees.";

export const DESTINATIONS: Destination[] = [
  {
    id: "noosa-heads",
    eyebrow: "The headland",
    name: "Noosa Heads",
    standfirst: "Bay, beach, park and river within walking distance.",
    check: {
      label: "Official page",
      href: "https://www.visitnoosa.com.au/destinations/noosa-heads",
    },
  },
  {
    id: "hastings-street",
    eyebrow: "The strip",
    name: "Hastings Street",
    standfirst: "Beachfront dining, boutiques and the ferry jetty.",
    check: {
      label: "Official page",
      href: "https://www.visitnoosa.com.au/destinations/hastings-street",
    },
  },
  {
    id: "noosa-junction",
    eyebrow: "The village heart",
    name: "Noosa Junction",
    standfirst: "Bars, coffee and the bus hub, without the beachfront price.",
    check: {
      label: "Official page",
      href: "https://www.visitnoosa.com.au/destinations/noosa-junction",
    },
  },
  {
    id: "noosaville",
    eyebrow: "The river",
    name: "Noosaville",
    standfirst: "Gympie Terrace on the water, and the shire’s apartments.",
    check: {
      label: "Official page",
      href: "https://www.visitnoosa.com.au/destinations/noosaville",
    },
  },
  {
    id: "peregian-beach",
    eyebrow: "South of the headland",
    name: "Peregian Beach",
    standfirst: "A patrolled beach and a market twice a month.",
    check: {
      label: "Official page",
      href: "https://www.visitnoosa.com.au/destinations/peregian-beach",
    },
  },
  {
    id: "sunshine-beach",
    eyebrow: "South of the headland",
    name: "Sunshine Beach",
    standfirst: "A surf beach, with the national park at one end.",
    check: {
      label: "Official page",
      href: "https://www.visitnoosa.com.au/destinations/sunshine-beach",
    },
  },
  {
    id: "other-beaches",
    eyebrow: "The rest of the coast",
    name: "Other beaches",
    standfirst: "The bays you can only walk to, and the Spit.",
    check: {
      label: "Official page",
      href: "https://www.visitnoosa.com.au/destinations/other-beaches",
    },
  },
  {
    id: "tewantin",
    eyebrow: "Up the river",
    name: "Tewantin",
    standfirst: "The marina, the markets and the road to the North Shore.",
    check: {
      label: "Official page",
      href: "https://www.visitnoosa.com.au/destinations/tewantin",
    },
  },
  {
    id: "noosa-country",
    eyebrow: "The hinterland",
    name: "Noosa Country",
    standfirst: "Hills, country towns and the Noosa Everglades.",
    check: {
      label: "Official page",
      href: "https://www.visitnoosa.com.au/destinations/noosa-country",
    },
  },
  {
    id: "noosa-surrounds",
    eyebrow: "Beyond the shire",
    name: "Noosa Surrounds",
    standfirst: "K’Gari, the Cooloola coast and the Eumundi markets.",
    check: {
      label: "Official page",
      href: "https://www.visitnoosa.com.au/noosa-surrounds",
    },
  },
];

export const DESTINATIONS_SOURCES: SourceLink[] = [
  {
    label: "Visit Noosa — destinations",
    href: "https://www.visitnoosa.com.au/destinations",
  },
  {
    label: "Noosa Council — beaches",
    href: "https://www.noosa.qld.gov.au/Community/About-Noosa/Noosa-Beaches-Beach-Safety",
  },
  { label: "QPWS — Noosa National Park", href: "https://parks.qld.gov.au/parks/noosa" },
];

export const DESTINATIONS_RELATED: { label: string; href: string }[] = [
  { label: "Stay", href: "/stay" },
  { label: "See & do", href: "/see-do" },
  { label: "Plan", href: "/plan" },
  { label: "What’s on", href: "/whats-on" },
  { label: "Surf & weather", href: "/surf-and-weather" },
];
