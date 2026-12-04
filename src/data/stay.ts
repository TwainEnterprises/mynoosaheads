/**
 * MSN-3200 v3 rework — /stay content module.
 *
 * OWNER: victor (content-pages lane). Pages import from here; nothing else
 * edits it.
 *
 * Editorial policy for this file:
 *   - No prices, no star ratings, no availability, no invented operator
 *     names, no phone numbers. Where a figure would normally sit, the
 *     section carries a `check` link to the authoritative source instead.
 *   - Every factual claim is traceable to one of SOURCES below
 *     (Visit Noosa, Noosa Shire Council, QPWS, Marine Safety Queensland,
 *     Noosa Holiday Parks, Translink) and was verified on 2026-12-04.
 *   - Photographs are reused from src/data/photos.ts (Wikimedia Commons,
 *     CC BY / CC BY-SA) — never hot-linked from anywhere else.
 */

import { CATEGORY_PHOTOS, type WikimediaPhoto } from "@/data/photos";

export type SourceLink = { label: string; href: string };

/** One accommodation style, rendered as an editorial rail on /stay. */
export type StaySection = {
  /** Anchor id — also the jump-link target. */
  id: string;
  /** Short category label above the title. */
  eyebrow: string;
  title: string;
  /** One sentence that does the work of a headline. */
  standfirst: string;
  /** Editorial body — two or three short paragraphs. */
  body: string[];
  /** "Before you book" checks — never a price, always a question to ask. */
  checks: string[];
  /** Optional photograph from src/data/photos.ts. Omitted where we hold no
   * honest image of the subject rather than reusing an unrelated one. */
  photo?: WikimediaPhoto;
  /** Where to verify the thing this section talks about. */
  check: SourceLink;
};

const accommodation = CATEGORY_PHOTOS["accommodation"];
const travel = CATEGORY_PHOTOS["travel-and-transport"];
const park = CATEGORY_PHOTOS["noosa-national-park"];
const fishing = CATEGORY_PHOTOS["fishing-reports"];
const surf = CATEGORY_PHOTOS["surf-and-weather"];

/**
 * Hero — a resort above Main Beach. The Hastings Street shopfront photo that
 * used to carry the accommodation hero now does honest duty on /destinations
 * (Hastings Street) and /see-do (shopping), so nothing is duplicated here.
 */
export const STAY_HERO: WikimediaPhoto = accommodation.inline[2];

export const STAY_INTRO = {
  eyebrow: "Stay · Noosa",
  title: "Where to sleep in Noosa",
  standfirst:
    "Eight ways to stay, from a Hastings Street resort with a reception desk to a houseboat on the river and a tent on the Cooloola sand. No prices, no star ratings, no fake availability — just what each style suits and what to ask before you pay.",
  paragraphs: [
    "Noosa’s accommodation is not one market. Hastings Street and the Main Beach frontage hold the full-service resorts; Noosaville’s river terraces hold most of the self-contained apartments; the villages south of the headland and the streets behind them hold the holiday houses. Out past the river mouth, the Cooloola coast has beach campgrounds you can only reach properly in a four-wheel-drive.",
    "We don’t take inventory, we don’t hold rooms and we don’t publish rates. Everything below tells you what kind of stay you are looking at, and links you to the place that can actually confirm the price, the minimum stay and the cancellation terms.",
  ],
  jumpLabel: "Jump to a style of stay",
} as const;

export const STAY_SECTIONS: StaySection[] = [
  {
    id: "hotels-resorts",
    eyebrow: "Full service",
    title: "Hotels & resorts",
    standfirst:
      "A reception desk, a pool, and somebody to sort out the car — the full-service end of Noosa, concentrated around Hastings Street and the Main Beach frontage.",
    body: [
      "This is the style most people picture first: a resort on or near Hastings Street, a short walk to the beach and the cafés, with staff on the desk and a pool in the courtyard. The trade-off is the one locals will tell you about — Hastings Street parking is scarce and time-limited, so a resort that charges for parking is not being unusual, it is being normal.",
      "The same stretch also holds smaller hotels and serviced properties that are not resorts in the resort sense but still run a front desk. Ask what is actually included rather than assuming: breakfast, beach towels, parking and late checkout are all the kind of thing that varies property to property.",
    ],
    checks: [
      "Whether parking is on-site, whether it is charged, and whether you need to book it",
      "Minimum-night rules over school holidays and the Easter long weekend",
      "What the cancellation window is, in writing, before you pay a deposit",
      "Whether the pool is heated, and in which months",
    ],
    photo: accommodation.inline[0],
    check: {
      label: "Visit Noosa — Hotels & Resorts",
      href: "https://www.visitnoosa.com.au/stay/hotels-resorts",
    },
  },
  {
    id: "apartments",
    eyebrow: "Self-contained",
    title: "Self-contained apartments",
    standfirst:
      "A kitchen, a laundry and a balcony you can sit on at six in the morning — the backbone of a Noosa stay, and the reason families and longer stays gravitate to the river.",
    body: [
      "Most of Noosa’s accommodation stock is apartment-style rather than hotel-style, and the biggest concentration sits along the Noosa River at Noosaville, where Gympie Terrace’s restaurants and the ferry are the neighbourhood. Hastings Street and the streets behind it hold the beachside equivalents, usually in smaller walk-up or resort blocks.",
      "Self-contained means you are running your own household for a week, so the details matter more than the brochure photograph: whether linen and towels are supplied, whether there is a full kitchen or a kitchenette, whether the laundry is in the apartment or shared, and whether the tariff is a nightly rate or a weekly one.",
    ],
    checks: [
      "Linen, towels and the cleaning fee — all three, itemised",
      "Whether the kitchen is a full kitchen or a kitchenette",
      "The bond, and how and when it is released",
      "Minimum stay, and whether a mid-stay clean is available",
    ],
    photo: accommodation.inline[1],
    check: {
      label: "Visit Noosa — Self Contained Apartments",
      href: "https://www.visitnoosa.com.au/stay/self-contained-apartments",
    },
  },
  {
    id: "holiday-letting",
    eyebrow: "Whole houses",
    title: "Houses & holiday letting",
    standfirst:
      "A whole house or townhouse, usually through a letting agent or a booking platform — the option that gives a family or a group room to spread out.",
    body: [
      "The villages south of the headland, the streets behind Hastings Street, Noosa Junction, Noosaville and Tewantin all carry holiday houses, and they are let both by local agents and by the big platforms. A house suits a group that wants a kitchen and a laundry and does not need anyone to make the bed.",
      "Two things catch people out. First, the letting route changes the terms you get: an agent’s lease and a platform’s instant book are not the same contract. Second, the quiet residential streets that make these houses pleasant are exactly the places where noise, parties and parking spill over become a problem for the neighbours — read the house rules before you book.",
    ],
    checks: [
      "Who you are contracting with — a licensed letting agent or a platform",
      "The cancellation terms, the bond, and the damage policy",
      "Whether linen, towels and beach gear are included",
      "The house rules on noise, parties, pets and extra guests",
    ],
    check: {
      label: "Visit Noosa — Houses & Holiday Letting",
      href: "https://www.visitnoosa.com.au/stay/holiday-letting-agents",
    },
  },
  {
    id: "caravan-camping",
    eyebrow: "Under canvas",
    title: "Caravan & camping",
    standfirst:
      "Riverside holiday parks in town, beachfront campgrounds on the Cooloola coast, and a vehicle access permit if you plan to drive on the sand.",
    body: [
      "There are caravan parks on the river in central Noosa and beach campgrounds on the Noosa North Shore, on the Cooloola coast, where the access is genuinely four-wheel-drive territory. That combination is unusual: you can be in a tent ten minutes from Hastings Street, or out on a beach frontage with nothing between you and the Coral Sea.",
      "The North Shore and Cooloola side comes with conditions rather than conveniences. Beach driving needs a high-clearance four-wheel-drive and a vehicle access permit, and the sand is soft. Treat the permit and the tide as part of the booking, not an afterthought.",
    ],
    checks: [
      "Site size and whether powered sites are available for your rig",
      "Whether pets are permitted, and on what terms",
      "Vehicle access permit requirements for Cooloola beach driving (QPWS)",
      "How far ahead the park books out for school holidays",
    ],
    photo: travel.inline[2],
    check: {
      label: "Visit Noosa — Caravan & Camping",
      href: "https://www.visitnoosa.com.au/stay/caravan-camping",
    },
  },
  {
    id: "budget",
    eyebrow: "Low cost",
    title: "Youth hostels & budget beds",
    standfirst:
      "The smallest and fastest-moving slice of the market: a handful of budget beds, and almost none of them left in a school-holiday week.",
    body: [
      "Noosa is not a budget destination in the way a backpacker hub is, and the supply of low-cost beds is thin. That is not a judgement, it is just the shape of the town — the same scarcity that makes the beach quiet in the off-season makes the cheap rooms disappear first in the peak weeks.",
      "If budget is the constraint, the useful move is timing rather than geography: the low season runs from April to September outside school holidays, and the shoulder is October to early December and February to March. Check the current listings directly, because budget properties open, close and change hands more often than the resorts do.",
    ],
    checks: [
      "Whether the property is still operating — budget stock changes often",
      "Whether a bed or a room is being sold, and what is shared",
      "Minimum nights in school-holiday weeks",
      "What is included: linen, lockers, breakfast, parking",
    ],
    check: {
      label: "Visit Noosa — Youth Hostels & Budget",
      href: "https://www.visitnoosa.com.au/stay/youth-hostels-budget",
    },
  },
  {
    id: "pet-friendly",
    eyebrow: "With the dog",
    title: "Pet-friendly stays",
    standfirst:
      "Ask the operator first, then read the council’s beach rules — because where your dog may run is a separate question from where your dog may sleep.",
    body: [
      "Pet-friendly accommodation in Noosa is a request, not a category: some properties accept dogs, some accept small dogs only, some accept them outside and not inside, and some charge a fee. Ask before you book, and ask about the fence as well as the sofa.",
      "The beach rules are Noosa Shire Council’s, and they are specific. Dogs are not permitted in the official bathing areas. Castaways Beach and Marcus Beach, from beach entry 38 to 47, are off-leash at all times; the northern end of Sunshine Beach from beach entry 27 north is off-leash; the southern end of Peregian Beach, from beach entry 59 to 67, is on-lead; and the Noosa Spit has a dog beach on the river side. On the Cooloola side there is a dog-friendly stretch of beach, but it needs a high-clearance four-wheel-drive and a vehicle access permit.",
    ],
    checks: [
      "The operator’s own pet terms — size, number, indoors, fee, bond",
      "Whether the property is fenced, and to what height",
      "The current council rules for the beach you plan to use",
      "Whether a vehicle access permit applies to the Cooloola stretch",
    ],
    photo: park.inline[3],
    check: {
      label: "Noosa Shire Council — Dogs",
      href: "https://www.noosa.qld.gov.au/Community/Animals-and-Pets/Dogs",
    },
  },
  {
    id: "accessible",
    eyebrow: "Step-free",
    title: "Accessible accommodation",
    standfirst:
      "Book the room on the operator’s own description of access, not the photograph — and know that the beach has its own access story.",
    body: [
      "The honest way to book accessible accommodation anywhere is to ask for the specifics: step-free entry from the car park, door and bathroom clearances, a roll-in shower, grab rails, whether the lift reaches the floor you are on, and whether the pool has a hoist. Photographs of a bright room tell you nothing about a threshold.",
      "Noosa’s public realm has been worked on too. Noosa Shire Council installed a beach access mat at Noosa Main Beach, and a beach wheelchair is available for hire through the Visitor Information Centre. Confirm both before you rely on them — equipment is hired out and mats can be moved for maintenance.",
    ],
    checks: [
      "Step-free route from the car park to the room, described by the operator",
      "Bathroom: roll-in shower, grab rails, clearances, shower chair",
      "Lift access to the specific floor, and the pool hoist if it matters",
      "Beach mat and beach wheelchair availability — book the chair ahead",
    ],
    photo: surf.inline[3],
    check: {
      label: "Visit Noosa — Accessible Noosa",
      href: "https://www.visitnoosa.com.au/accessible-noosa-holiday",
    },
  },
  {
    id: "unique-stays",
    eyebrow: "Not a room",
    title: "Unique stays: houseboats, farm stays, glamping",
    standfirst:
      "A boat on the Noosa River, a bed in the hinterland, a canvas tent with a proper mattress — the stays that are a destination in themselves.",
    body: [
      "The river gives Noosa one accommodation type most beach towns do not have: you can sleep on the water. Houseboat and river-cruise stays operate on the Noosa River, and the river is also where the ferry runs and where the fishing is. The bar at the river mouth is a separate matter entirely — crossing it is a forecast-driven decision and Marine Safety Queensland publishes the guidance.",
      "Inland, the hinterland villages and the Noosa Country drives support farm stays, retreats, bed-and-breakfasts and glamping, and the Cooloola side of the shire has wilderness stays for people who want the bush rather than the beach. These are small operators, so the useful question is not the price but the season: ask what is open, what is walkable from the door, and what you are expected to bring.",
    ],
    checks: [
      "For a houseboat: the operator’s licence, the route, and whether the bar is in scope",
      "For a farm stay or retreat: what is included, and what is closed out of season",
      "For glamping: whether it is a bed or a tent, and what the amenities block looks like",
      "Access — some of these places are on unsealed roads",
    ],
    photo: fishing.hero,
    check: {
      label: "Visit Noosa — Unique Noosa Accommodation",
      href: "https://www.visitnoosa.com.au/stay/unique-stays",
    },
  },
];

/** Grouped for the jump links and the band headings on the page. */
export const STAY_BANDS = [
  {
    id: "stay-rooms",
    title: "A room of your own",
    standfirst: "The three styles that make up most of Noosa’s bed stock.",
    sectionIds: ["hotels-resorts", "apartments", "holiday-letting"],
  },
  {
    id: "stay-budget",
    title: "Under canvas, on a budget",
    standfirst: "Parks, campgrounds and the thin end of the market.",
    sectionIds: ["caravan-camping", "budget"],
  },
  {
    id: "stay-your-way",
    title: "Staying your way",
    standfirst: "Travelling with a dog, travelling step-free, or travelling somewhere unusual.",
    sectionIds: ["pet-friendly", "accessible", "unique-stays"],
  },
] as const;

/**
 * Every claim on the page traces back to one of these. Kept as a flat list so
 * the "Sources" rail on the page and this file cannot drift apart.
 */
export const STAY_SOURCES: SourceLink[] = [
  { label: "Visit Noosa — Stay (all categories)", href: "https://www.visitnoosa.com.au/stay" },
  { label: "Noosa Shire Council — Dogs", href: "https://www.noosa.qld.gov.au/Community/Animals-and-Pets/Dogs" },
  { label: "Noosa Shire Council — Beaches & beach safety", href: "https://www.noosa.qld.gov.au/Community/About-Noosa/Noosa-Beaches-Beach-Safety" },
  { label: "Noosa Shire Council — Beach access mat media release", href: "https://www.noosa.qld.gov.au/About-Council/News-and-publications/Media-releases/2022/Access-mat-ensures-everyone-can-enjoy-a-trip-to-the-beach" },
  { label: "Noosa Holiday Parks", href: "https://www.noosaholidayparks.com.au/" },
  { label: "QPWS — park alerts (Cooloola / Great Sandy)", href: "https://parks.qld.gov.au/park-alerts" },
  { label: "Marine Safety Queensland — bar crossings", href: "https://www.msq.qld.gov.au/Safety/Bar-crossings-and-coastal-conditions" },
  { label: "Visit Noosa — Accessible Noosa", href: "https://www.visitnoosa.com.au/accessible-noosa-holiday" },
];

/** Cross-links to the rest of the guide. Internal routes only. */
export const STAY_RELATED: { label: string; href: string; description: string }[] = [
  { label: "Destinations", href: "/destinations", description: "Which village to base yourself in — Noosa Heads to the hinterland." },
  { label: "See & do", href: "/see-do", description: "What to fill the days with, from surfing to the Everglades." },
  { label: "Plan", href: "/plan", description: "Getting here, getting around, maps, accessibility and FAQs." },
  { label: "Surf & weather", href: "/surf-and-weather", description: "Live swell, wind, tide and UV before you head for the beach." },
  { label: "National Park", href: "/noosa-national-park", description: "Tracks, wildlife and the current QPWS alerts." },
  { label: "Accommodation (booking links)", href: "/accommodation", description: "The booking engines we link out to, with full disclosure." },
];
