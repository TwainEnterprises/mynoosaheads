/**
 * MSN-3200 v3 rework — /see-do content module.
 *
 * OWNER: victor (content-pages lane). Pages import from here; nothing else
 * edits it.
 *
 * Same editorial policy as src/data/stay.ts: no prices, no ratings, no
 * invented operator names, no phone numbers, no opening hours. Every claim
 * traces to one of SEE_DO_SOURCES and was verified on 2026-12-04. Photographs
 * come from src/data/photos.ts only.
 */

import { CATEGORY_PHOTOS, type WikimediaPhoto } from "@/data/photos";

export type SourceLink = { label: string; href: string };

export type SeeDoSection = {
  id: string;
  eyebrow: string;
  title: string;
  standfirst: string;
  body: string[];
  /** Things worth doing / knowing — editorial, not promotional. */
  notes: string[];
  photo?: WikimediaPhoto;
  check: SourceLink;
};

const thingsToDo = CATEGORY_PHOTOS["things-to-do"];
const surf = CATEGORY_PHOTOS["surf-and-weather"];
const park = CATEGORY_PHOTOS["noosa-national-park"];
const fishing = CATEGORY_PHOTOS["fishing-reports"];
const boats = CATEGORY_PHOTOS["boats-and-watercraft"];
const accommodation = CATEGORY_PHOTOS["accommodation"];

export const SEE_DO_HERO: WikimediaPhoto = thingsToDo.hero;

export const SEE_DO_INTRO = {
  eyebrow: "See & do · Noosa",
  title: "What to do with the days",
  standfirst:
    "Ten ways to spend a Noosa day — surf, paddle, walk the headland, eat, shop, and get out into the biosphere. We describe what each one actually is and point you at the authority that can tell you what is open today.",
  paragraphs: [
    "Noosa is small enough that the beach, the river, the headland and the hinterland are all inside one day, and big enough that you can spend a week and still not have walked the whole coast. The headland track, the river and the beaches are free; almost everything else is an operator, which is why the sections below tell you what to ask rather than what it costs.",
    "Two ground rules apply to everything on this page. Swim between the red and yellow flags on a patrolled beach, and check the Queensland Parks and Wildlife Service alerts before you walk into the national park — tracks close for weather and maintenance.",
  ],
  jumpLabel: "Jump to a kind of day",
} as const;

export const SEE_DO_SECTIONS: SeeDoSection[] = [
  {
    id: "water-activities",
    eyebrow: "On the water",
    title: "Water activities",
    standfirst:
      "The river is the calm-water half of Noosa and the bay is the other — paddle, swim, cruise, or hire something with a motor.",
    body: [
      "The Noosa River and its bays are where you go when the surf is not cooperating: flat water, a sandy bottom in the shallows, and miles of shoreline with nobody on it. Stand-up paddleboards and kayaks are the standard way to see it, and hire operators work out of the Noosaville and Tewantin ends of the river as well as off the beach.",
      "Swimming is the other half. Noosa Main Beach is the patrolled, year-round swimming beach; the bays inside the headland are calmer again. Anywhere you swim, the flags are the answer to ‘is this safe today’, not the view from the car park.",
    ],
    notes: [
      "Paddle and kayak hire is operator-run — ask about tide, wind and where you are allowed to go",
      "The river mouth bar is a forecast-driven crossing; Marine Safety Queensland publishes the guidance",
      "Swim between the red and yellow flags; Surf Life Saving Queensland patrols the flagged areas",
      "Check the live surf and tide tiles before you launch",
    ],
    photo: surf.inline[2],
    check: {
      label: "Visit Noosa — Water Activities",
      href: "https://www.visitnoosa.com.au/see-do/water-activities",
    },
  },
  {
    id: "adventure",
    eyebrow: "Adrenaline",
    title: "Adventure",
    standfirst:
      "Learn to surf in the bay, take the headland track at pace, or get on the water with something louder than a paddleboard.",
    body: [
      "Noosa Main Beach is one of the gentlest places on the east coast to learn to surf — a long, sandy, forgiving wave with a surf school or two operating off the beach and the boardwalk behind it. The same bay that suits a first-timer on a soft board suits a longboard on a small day, which is why the town has a surf festival rather than a surf competition.",
      "Away from the beach, the adventure is the headland: the coastal walk out to the bays and lookouts is the single best thing you can do on foot here. Anything with an engine — jet skis, wake boats, river cruises — is an operator, and the operator is the one who knows the conditions.",
    ],
    notes: [
      "Surf lessons run off Main Beach; ask the school about ratios, boards and the tide they teach on",
      "The coastal walk is a Queensland Parks track — check the alerts before you go",
      "River and bay conditions change with the tide and the wind; check them, do not guess",
      "Anything that crosses the river bar needs Marine Safety Queensland’s bar guidance",
    ],
    photo: surf.inline[0],
    check: {
      label: "Visit Noosa — Adventure",
      href: "https://www.visitnoosa.com.au/see-do/adventure",
    },
  },
  {
    id: "family",
    eyebrow: "With the kids",
    title: "Family experiences",
    standfirst:
      "Shallow water, a sandcastle, a ferry ride and a boardwalk — the family day in Noosa does not need a ticket.",
    body: [
      "The reason families come back to Noosa is that the default day works: a patrolled beach with a shallow entry, a grassy foreshore, a boardwalk you can push a pram along, and a river ferry that is an attraction in itself. None of it needs booking, and none of it needs a plan beyond the flags.",
      "When the weather turns or the kids need a change, the hinterland and the river fill the gap — a farm stay, a market, a cruise up to the Everglades. The school-holiday weeks are when the town is busiest, so if you are travelling in one, book the accommodation and the operators early and let the beach absorb the rest.",
    ],
    notes: [
      "Patrolled beaches and the red-and-yellow flags are the family’s best friend",
      "The Noosa Ferry is a river ride with stops — check the operator’s current timetable",
      "School-holiday weeks are the peak: book accommodation and operators ahead",
      "The boardwalk along Main Beach is flat and short — easy with a pram",
    ],
    photo: fishing.inline[2],
    check: {
      label: "Visit Noosa — Family Experiences",
      href: "https://www.visitnoosa.com.au/see-do/family-experiences",
    },
  },
  {
    id: "nature-wildlife",
    eyebrow: "Biosphere",
    title: "Nature & wildlife",
    standfirst:
      "A national park wrapped around the headland, an everglades system, and a shire that is a UNESCO Biosphere Reserve.",
    body: [
      "Noosa National Park starts where Hastings Street ends. The coastal walk along the headland is the signature experience — the Queensland Parks and Wildlife Service lists the full coastal walk as 10.8 km return with about four hours of walking time, so treat that as the whole outing and not the warm-up. Shorter loops and the lookouts are the alternative if four hours is more than you want.",
      "The wider picture is bigger than the park. Noosa Shire was designated a UNESCO Biosphere Reserve under the Man and the Biosphere programme on 20 September 2007, and the recognition was reconfirmed in 2018. North of the river, the Noosa Everglades are described by Queensland’s tourism authorities as one of only two everglades systems on Earth. Both of those are reasons to slow down and look, not to tick a list.",
    ],
    notes: [
      "Check the QPWS park alerts before any walk — tracks close for weather and maintenance",
      "The coastal walk is 10.8 km return (QPWS) — allow about four hours and carry water",
      "Noosa has been a UNESCO Biosphere Reserve since 2007; the designation was reconfirmed in 2018",
      "The Noosa Everglades are reached by boat or kayak — ask the operator what is in season",
    ],
    photo: park.inline[0],
    check: {
      label: "QPWS — Noosa National Park",
      href: "https://parks.qld.gov.au/parks/noosa",
    },
  },
  {
    id: "trails-road-trips",
    eyebrow: "On foot and on the road",
    title: "Trails & road trips",
    standfirst:
      "The headland walk, the Noosa Country drive through the hinterland villages, and the sand tracks of the Cooloola coast.",
    body: [
      "On foot, the coastal walk is the one to do. It runs from the headland down past the bays toward Peregian, with lookouts and side tracks throughout, and the northern end sits a few minutes from Hastings Street. On a bike, the shire has a network of paths and Noosa Council publishes the walking and cycling maps.",
      "By car, the Noosa Country drive is the hinterland loop — arts, craft and local produce through the villages behind the coast, with Pomona at the foot of Mt Cooroora and Kin Kin and Cooran in the hills. Further out, the Cooloola coast and the Great Sandy National Park are four-wheel-drive country, and K’Gari (Fraser Island) is the big day trip if you have a whole day and a booking.",
    ],
    notes: [
      "The coastal walk and the lookouts are QPWS-managed — check the alerts",
      "Noosa Council publishes the walking and cycling maps for the shire",
      "The hinterland villages (Pomona, Cooran, Kin Kin) are the Noosa Country drive",
      "Cooloola beach driving needs a high-clearance 4WD and a vehicle access permit",
    ],
    photo: park.hero,
    check: {
      label: "Visit Noosa — Trails & Road Trips",
      href: "https://www.visitnoosa.com.au/see-do/trails-road-trips",
    },
  },
  {
    id: "health-wellbeing",
    eyebrow: "Slow down",
    title: "Health, wellbeing & sport",
    standfirst:
      "The cheapest wellbeing in Noosa is the walk itself — the rest is a menu of day spas, yoga and sport.",
    body: [
      "You do not have to book anything to feel better here: the boardwalk along Main Beach, the headland track at sunrise and the river paths will do it. That is the honest core of a Noosa wellbeing day, and it is free.",
      "Around it sits the operator layer — day spas, yoga and pilates studios, surf and paddle coaching, and the golf and racquet clubs on the edges of town. Ask what a session actually involves, what to bring and whether it suits your level, because the range is wide and the marketing is uniformly calm.",
    ],
    notes: [
      "Sunrise on the boardwalk or the headland is the free version of all of this",
      "Studios and spas are operator-run — ask about the session, the level and what to bring",
      "The shire’s walking and cycling maps are published by Noosa Council",
      "Slip, slop, slap: the UV index is on the live conditions page",
    ],
    photo: surf.inline[3],
    check: {
      label: "Visit Noosa — Health, Wellbeing & Sports",
      href: "https://www.visitnoosa.com.au/see-do/health-wellbeing-sports",
    },
  },
  {
    id: "eat-drink",
    eyebrow: "Eat & drink",
    title: "Eat & drink",
    standfirst:
      "Hastings Street for the occasion, Noosa Junction for the neighbourhood, Gympie Terrace for the river — and a farmers market every Sunday.",
    body: [
      "Noosa eats in three places, roughly. Hastings Street is the showpiece: beachfront dining, long lunches and the people-watching that comes with them. Noosa Junction is the village heart behind the headland — bars, restaurants, coffee and live music. Noosaville’s Gympie Terrace is the river frontage, which is where the long, unhurried dinner happens.",
      "The market is the other ritual. The Noosa Farmers Market runs every Sunday morning at the Noosa AFL Club on Weyba Road in Noosaville, under the gum trees, with local seasonal produce and plenty of breakfast. Times and stallholders change, so check the market’s own site rather than a blog post from two years ago.",
    ],
    notes: [
      "Noosa Farmers Market: Sundays, Noosa AFL Club, Weyba Road, Noosaville — check the market’s own site for times",
      "Book ahead in the peak weeks; the popular rooms fill first",
      "Trading hours and menus change constantly — confirm with the venue, not with us",
      "Eumundi’s markets run on Wednesdays and Saturdays if you want a bigger market day",
    ],
    photo: thingsToDo.inline[1],
    check: {
      label: "Visit Noosa — Eat & Drink",
      href: "https://www.visitnoosa.com.au/see-do/eat-drink",
    },
  },
  {
    id: "shopping",
    eyebrow: "Retail",
    title: "Shopping",
    standfirst:
      "Boutiques on Hastings Street, the village strip at Noosa Junction, a shopping centre on the edge of town and the markets for everything else.",
    body: [
      "Hastings Street is the boutique end — fashion, homewares and the kind of shop that sells a linen shirt and a scented candle. Noosa Junction is the village strip behind it, with a mix of independents and everyday services. Out on the edge of town, Noosa Civic is the shopping centre for the practical stuff.",
      "Then there are the markets, which are the most Noosa way to shop: Eumundi’s original markets run on Saturdays and Wednesdays, the Noosa Marina markets at Tewantin run on the second and fourth Sunday of the month, and the Peregian Beach markets run on the first and third Sunday. Check each market’s own listing before you drive.",
    ],
    notes: [
      "Hastings Street for boutiques; Noosa Junction for the village strip",
      "Noosa Civic is the shopping centre for practical errands",
      "Eumundi markets: Saturdays and Wednesdays. Noosa Marina: 2nd & 4th Sunday. Peregian: 1st & 3rd Sunday",
      "Trading hours are set by each business — confirm before you travel",
    ],
    photo: accommodation.hero,
    check: {
      label: "Visit Noosa — Shopping",
      href: "https://www.visitnoosa.com.au/see-do/shopping",
    },
  },
  {
    id: "arts-culture",
    eyebrow: "Arts & culture",
    title: "Arts & culture",
    standfirst:
      "A ten-day festival that takes over the town, plus the galleries, craft and heritage of the hinterland.",
    body: [
      "The headline is NOOSA alive! — a ten-day festival of music, theatre and performance spread across the shire. Recent editions have run in the middle of the year, and the festival publishes its own program, so treat any date you read anywhere else as a rumour until the festival confirms it.",
      "The rest of the year, the arts live in the hinterland and the villages: galleries and working studios on the Noosa Country drive, craft and ceramics at the Kin Kin and Pomona markets, and the heritage streetscape of Pomona, which has its own country show every September. This is a small, local scene, and it is better for it.",
    ],
    notes: [
      "NOOSA alive! publishes its program on its own site — check there, not here",
      "Hinterland galleries and studios are on the Noosa Country drive",
      "Kin Kin Creation Markets (1st Sunday) and Pomona Country Markets (Saturdays) carry local craft",
      "The Noosa Country Show is held at the Pomona Showgrounds each September",
    ],
    check: {
      label: "Visit Noosa — Arts & Culture",
      href: "https://www.visitnoosa.com.au/see-do/arts-culture",
    },
  },
  {
    id: "tours-sights",
    eyebrow: "Guided",
    title: "Tours & sights",
    standfirst:
      "The ferry is the cheapest tour in town; everything else is a boat, a bus or a guide with a microphone.",
    body: [
      "Start with the river. The Noosa Ferry runs between the Noosa Marina at Tewantin and Hastings Street with stops along the way, and it is a sightseeing trip disguised as public transport. From there the tour menu opens up: Everglades cruises, river and bay cruises, and wildlife and whale-watching trips that run to a season rather than a timetable.",
      "The hinterland has its own tours, from food and brewery trails to guided walks. Whoever you book with, ask the two questions that matter: what is actually running on the day you want, and what happens if the weather turns. Operators set their own cancellations and they vary.",
    ],
    notes: [
      "The Noosa Ferry links Tewantin’s marina and Hastings Street with river stops — check the operator’s timetable",
      "Everglades, river and wildlife cruises are operator-run; ask what is in season",
      "Ask the cancellation and weather policy before you pay",
      "Guided walks in the national park are subject to QPWS alerts",
    ],
    photo: boats.hero,
    check: {
      label: "Visit Noosa — Tours & Sights",
      href: "https://www.visitnoosa.com.au/see-do/tours-sights-to-see",
    },
  },
];

export const SEE_DO_BANDS = [
  {
    id: "see-do-water",
    title: "Out on the water",
    standfirst: "The river, the bay and the beach — where most Noosa days start.",
    sectionIds: ["water-activities", "adventure", "family"],
  },
  {
    id: "see-do-land",
    title: "On foot, on a bike, on the road",
    standfirst: "The headland, the biosphere and the hinterland behind the coast.",
    sectionIds: ["nature-wildlife", "trails-road-trips", "health-wellbeing"],
  },
  {
    id: "see-do-town",
    title: "In town",
    standfirst: "Eating, shopping, the arts — and the tours that string it all together.",
    sectionIds: ["eat-drink", "shopping", "arts-culture", "tours-sights"],
  },
] as const;

export const SEE_DO_SOURCES: SourceLink[] = [
  { label: "Visit Noosa — See & Do", href: "https://www.visitnoosa.com.au/see-do" },
  { label: "QPWS — Noosa National Park", href: "https://parks.qld.gov.au/parks/noosa" },
  { label: "QPWS — Noosa coastal walk", href: "https://parks.qld.gov.au/parks/noosa/journeys/coastal-walk" },
  { label: "QPWS — park alerts", href: "https://parks.qld.gov.au/park-alerts" },
  { label: "Noosa Shire Council — Noosa Biosphere", href: "https://www.noosa.qld.gov.au/Environment-and-Waste/Environment/Noosa-biosphere" },
  { label: "Noosa Shire Council — Beaches & beach safety", href: "https://www.noosa.qld.gov.au/Community/About-Noosa/Noosa-Beaches-Beach-Safety" },
  { label: "Noosa Shire Council — Walking & cycling", href: "https://www.noosa.qld.gov.au/Community/Transport-and-roads/Walking-and-Cycling" },
  { label: "Surf Life Saving Queensland", href: "https://www.lifesaving.com.au/" },
  { label: "Marine Safety Queensland — bar crossings", href: "https://www.msq.qld.gov.au/Safety/Bar-crossings-and-coastal-conditions" },
  { label: "Visit Noosa — Markets", href: "https://www.visitnoosa.com.au/markets" },
  { label: "Noosa Farmers Market (operator)", href: "https://noosafarmersmarket.com.au/" },
  { label: "NOOSA alive! (festival)", href: "https://www.noosaalive.com.au/" },
];

export const SEE_DO_RELATED: { label: string; href: string; description: string }[] = [
  { label: "Destinations", href: "/destinations", description: "The ten villages and districts, coast to hinterland." },
  { label: "Stay", href: "/stay", description: "Eight ways to sleep, and what to ask before you book." },
  { label: "What’s on", href: "/whats-on", description: "Events, markets and school-holiday guides — with dates to verify." },
  { label: "Plan", href: "/plan", description: "Getting here, getting around, maps and accessibility." },
  { label: "Surf & weather", href: "/surf-and-weather", description: "Live swell, wind, tide and UV." },
  { label: "National Park", href: "/noosa-national-park", description: "Tracks, wildlife and the current QPWS alerts." },
];
