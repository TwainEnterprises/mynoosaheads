/**
 * The eight things to do in the shire, as /see-do/[slug] consumes them.
 *
 * One shape for all eight, so a page cannot drift: a hero with a script
 * kicker, a short introduction, three or four editorial sections, then where
 * to eat, where to stay and how to get there. The rhythm is not the same on
 * every page — the sections carry their photograph in different shapes and
 * the number of sections changes — but the questions are asked in the same
 * order.
 *
 * House rules this file keeps:
 *   - No price, no rating, no opening hour, no phone number and no address.
 *     Where a figure would sit, the entry points at the authority that
 *     publishes it.
 *   - Photographs are keys from ALL_PHOTOS, never a caption written here: the
 *     library owns the caption and the credit.
 *   - No photograph appears twice on a page.
 *   - First person, plain Australian English, and short.
 */

import type { PhotoRatio, Source } from "@/components/site";

export type ActivityLink = { label: string; href: string };

/** Where the photograph sits in the flow of the section. */
export type ActivityLayout = "lead" | "pair" | "below";

export type ActivitySection = {
  /** Conversational, not a label. */
  heading: string;
  body: string[];
  photoKey?: string;
  ratio?: PhotoRatio;
  layout?: ActivityLayout;
};

export type ActivityBand = {
  heading: string;
  line: string;
  links: ActivityLink[];
};

export type ActivityOperators = {
  heading: string;
  line: string;
  /** Slugs from OPERATORS, so the page cannot invent an operator. */
  slugs: string[];
};

export type Activity = {
  slug: string;
  /** The label the navigation uses. */
  navLabel: string;
  /** The hero's script line. The page's one script accent. */
  kicker: string;
  /** The page's only h1. */
  title: string;
  /** One line under the h1. */
  line: string;
  /** The short introduction under the hero. */
  standfirst: string;
  heroKey: string;
  sections: ActivitySection[];
  eat: ActivityBand;
  stay: ActivityBand;
  getting: ActivityBand;
  /** Only where this section holds operators of this kind. */
  operators?: ActivityOperators;
  /** The margin note. Rendered plain, because the hero kicker is the accent. */
  note: string;
  sources: Source[];
};

/** The date a person last read these pages against their sources. */
export const ACTIVITIES_CHECKED = "7 December 2026";

/* ────────────────────────────────────────────────────────────────
 * Sources and links, named once and reused
 * ──────────────────────────────────────────────────────────────── */

const VISIT_NOOSA = "https://www.visitnoosa.com.au/destinations";
const COUNCIL_BEACHES =
  "https://www.noosa.qld.gov.au/Community/About-Noosa/Noosa-Beaches-Beach-Safety";
const COUNCIL_PARKING =
  "https://www.noosa.qld.gov.au/Services-and-Facilities/Parking-and-Transport";
const COUNCIL_DOGS =
  "https://www.noosa.qld.gov.au/Community/About-Noosa/Animals-and-Pets/Dog-Friendly-Areas";
const COUNCIL_FERRY =
  "https://www.noosa.qld.gov.au/Community/About-Noosa/Noosa-North-Shore-Ferry";
const COUNCIL_ROADS = "https://www.noosa.qld.gov.au/Community/About-Noosa";
const QPWS_NOOSA = "https://parks.qld.gov.au/parks/noosa";
const QPWS_COASTAL = "https://parks.qld.gov.au/parks/noosa/journeys/coastal-walk";
const QPWS_ALERTS = "https://parks.qld.gov.au/park-alerts";
const QPWS_TEWANTIN = "https://parks.qld.gov.au/parks/tewantin";
const QPWS_COOLOOLA = "https://parks.qld.gov.au/parks/cooloola";
const QPWS_MARINE = "https://parks.qld.gov.au/parks/great-sandy-marine-park";
const NOOSA_SLSC = "https://www.noosasurfclub.au/";
const SUNSHINE_SLSC = "https://surfclub.sunshinebeachslsc.com.au/";
const FERRY_OPERATOR = "https://noosa-northshoreferries.com.au/";
const BOM_COASTAL = "https://www.bom.gov.au/qld/forecasts/coastal.shtml";
const MSQ_BAR = "https://www.msq.qld.gov.au/Safety/Bar-crossings";
const DAF_RECREATIONAL =
  "https://www.daf.qld.gov.au/business-priorities/fisheries/recreational-fishing";

const EAT_HASTINGS = { label: "Hastings Street", href: "/eat-drink/hastings-street" };
const EAT_JUNCTION = { label: "Noosa Junction", href: "/eat-drink/noosa-junction" };
const EAT_NOOSAVILLE = { label: "Noosaville", href: "/eat-drink/noosaville" };
const EAT_COFFEE = { label: "Coffee and breakfast", href: "/eat-drink/coffee-and-breakfast" };

const STAY_HASTINGS = { label: "Hastings Street", href: "/stay?place=hastings-street" };
const STAY_HEADS = { label: "Noosa Heads", href: "/stay?place=noosa-heads" };
const STAY_JUNCTION = { label: "Noosa Junction", href: "/stay?place=noosa-junction" };
const STAY_NOOSAVILLE = { label: "Noosaville", href: "/stay?place=noosaville" };
const STAY_SUNSHINE = { label: "Sunshine Beach", href: "/stay?place=sunshine-beach" };
const STAY_PEREGIAN = { label: "Peregian Beach", href: "/stay?place=peregian-beach" };
const STAY_TEWANTIN = { label: "Tewantin", href: "/stay?place=tewantin" };

const PLAN_PARKING = { label: "Parking", href: "/plan/parking" };
const PLAN_AROUND = { label: "Getting around", href: "/plan/getting-around" };
const PLAN_SAFETY = { label: "Beach and water safety", href: "/plan/safety" };
const PLAN_ACCESS = { label: "Accessibility", href: "/plan/accessibility" };
const PLAN_DOGS = { label: "Travelling with a dog", href: "/plan/pets" };
const PLAN_SEASONS = { label: "When to come", href: "/plan/seasons" };

/* ────────────────────────────────────────────────────────────────
 * The eight
 * ──────────────────────────────────────────────────────────────── */

const beaches: Activity = {
  slug: "beaches",
  navLabel: "The beaches",
  kicker: "The sand",
  title: "The beaches, bay by bay",
  line: "Main Beach has the flags. The bays past the point have nobody at all.",
  standfirst:
    "There are two coastlines here and they behave nothing alike. Inside the headland the bay is sheltered and watched; outside it the swell arrives straight off the Pacific. I pick the beach by the wind and the tide, and I read the sign at the top of the sand before I swim.",
  heroKey: "beachNoosaMainBeach",
  sections: [
    {
      heading: "Only three beaches here have anyone watching",
      body: [
        "Main Beach has the surf club behind it, Sunshine Beach has its own club on the rise, and Peregian is patrolled in a marked section. The flags show you where, and the sign beside them lists the warnings for the day: the current, the stingers, the closed water.",
        "Little Cove, Granite Bay and everything past Hell's Gates have no lifesaving service at all. The water is clear and the sand is often empty, which is exactly why people swim there. The council publishes which beaches are patrolled and when, and that page is dated.",
      ],
      photoKey: "beachNoosaHeadsSLSC2",
      ratio: "wide",
      layout: "lead",
    },
    {
      heading: "Little Cove is the easy one, and that is the trap",
      body: [
        "Little Cove is a few minutes from the end of Hastings Street, under the pandanus, with pebbles under the sand and the headland shutting the swell out. It is the easiest bay to reach and the one most people swim at.",
        "It is also unwatched, and the sign says so. If you want the flags, Main Beach is a two-minute walk from the end of the street and the surf club is behind you.",
      ],
      photoKey: "beachLittleCoveNoosa4",
      ratio: "portrait",
      layout: "pair",
    },
    {
      heading: "The bays past the point are the reward for the walk",
      body: [
        "Granite Bay sits under the headland with smooth boulders and a rock pool. Past Hell's Gates the track reaches the Devil's Kitchen, Monumental Cove and then Alexandria Bay, the biggest of them and the furthest from a road.",
        "Every one of them costs a climb back out. That is the pattern of the whole coast: the sand is the reward and the track is the price.",
      ],
      photoKey: "beachAlexandriaBay",
      ratio: "wide",
      layout: "below",
    },
    {
      heading: "The sand at the river end moves",
      body: [
        "The Spit and the river end of Main Beach change shape with the tide and the dredging. A beach that was wide last summer can be narrow this one, so I look before I set up rather than after.",
      ],
    },
  ],
  eat: {
    heading: "Where to eat",
    line: "Hastings Street is a two-minute walk from the sand, and the Junction is ten minutes up the hill. The morning trade has a page of its own.",
    links: [EAT_HASTINGS, EAT_JUNCTION, EAT_COFFEE],
  },
  stay: {
    heading: "Where to stay",
    line: "The beachfront puts you on Main Beach. Little Cove puts you in the first bay inside the park, and Sunshine Beach puts you at the far end of the walk.",
    links: [STAY_HASTINGS, STAY_HEADS, STAY_SUNSHINE, STAY_PEREGIAN],
  },
  getting: {
    heading: "How to get there",
    line: "Main Beach is a walk from Hastings Street and a bus ride from the Junction. The bays start at the car park at the top of the hill, and that car park fills early in summer.",
    links: [PLAN_PARKING, PLAN_AROUND, PLAN_SAFETY, PLAN_DOGS],
  },
  note: "Swim where the flags are. The bays are the reward for the walk and the risk of it.",
  sources: [
    { label: "Visit Noosa — destinations", href: VISIT_NOOSA },
    { label: "Noosa Council — beaches and beach safety", href: COUNCIL_BEACHES },
    { label: "QPWS — Noosa National Park", href: QPWS_NOOSA },
    { label: "Noosa Heads Surf Life Saving Club", href: NOOSA_SLSC },
    { label: "Sunshine Beach Surf Life Saving Club", href: SUNSHINE_SLSC },
  ],
};

const nationalPark: Activity = {
  slug: "national-park",
  navLabel: "Noosa National Park",
  kicker: "The park",
  title: "Noosa National Park",
  line: "It starts where Hastings Street ends, and there is no gate and no ticket.",
  standfirst:
    "The first track leaves the car park at the top of the hill, and within a few minutes the shops are behind you and the bush is on both sides. It is a small park that holds two coastlines, a chain of bays and a patch of rainforest behind the headland. I walk in before the town is up.",
  heroKey: "wildNoosacoast",
  sections: [
    {
      heading: "There is nothing to pay and nothing to buy",
      body: [
        "No entry fee, no kiosk, no tour desk. The park is a set of tracks and bays, and what you get depends on how far you walk. Fill a bottle at the car park, because there is no tap on the coastal walk.",
        "The park publishes the grade of each track, and the grades are not all the same. Read the grade before you choose, and match it to the legs you have.",
      ],
      photoKey: "parkWalk",
      ratio: "wide",
      layout: "lead",
    },
    {
      heading: "The coast is the hard part",
      body: [
        "The coastal walk is exposed, with steps, rocks and a climb out of every bay. The inland tracks are shaded and easier, and the lookouts are a short steep climb from the same car park.",
        "A track that is easy in July is the same track in January, and the heat is the whole difference.",
      ],
      photoKey: "hellsGate",
      ratio: "portrait",
      layout: "pair",
    },
    {
      heading: "A closure is posted, not announced",
      body: [
        "A closure after heavy rain or a rock fall goes on the park's own alerts page, not on a sign you will not see until you are halfway in. It takes thirty seconds on the morning you go, and it is the difference between a walk and a wasted drive.",
      ],
      photoKey: "wildNoosaNationalPark2",
      ratio: "wide",
      layout: "below",
    },
    {
      heading: "Go at seven, or go late",
      body: [
        "The first tracks fill with walkers by nine in summer, and by the middle of the morning the headland is busy. Go early or go late in the afternoon and you can walk to Hell's Gates without passing anyone.",
      ],
    },
  ],
  eat: {
    heading: "Where to eat",
    line: "The strip is a few minutes from the park gate, and the Junction is up the hill from it. There is nothing to eat inside the park.",
    links: [EAT_HASTINGS, EAT_JUNCTION, EAT_COFFEE],
  },
  stay: {
    heading: "Where to stay",
    line: "The hill above the strip puts the first track at the end of the road. Sunshine Beach puts you at the far end of the walk, with the bus back.",
    links: [STAY_HEADS, STAY_HASTINGS, STAY_SUNSHINE],
  },
  getting: {
    heading: "How to get there",
    line: "The tracks leave the car park at the top of the hill, a short walk from Hastings Street, and the buses stop at the Junction. The council publishes the parking rules.",
    links: [PLAN_PARKING, PLAN_AROUND, PLAN_SAFETY, PLAN_ACCESS],
  },
  note: "Read the alerts on the morning you go, not the week before.",
  sources: [
    { label: "QPWS — Noosa National Park", href: QPWS_NOOSA },
    { label: "QPWS — park alerts", href: QPWS_ALERTS },
    { label: "QPWS — the coastal walk", href: QPWS_COASTAL },
    { label: "Noosa Council — parking and transport", href: COUNCIL_PARKING },
  ],
};

const walks: Activity = {
  slug: "walks",
  navLabel: "Walks",
  kicker: "On foot",
  title: "The walks, and how far each one goes",
  line: "Four walks cover most of what there is to see on foot.",
  standfirst:
    "Almost everything worth seeing here is reachable on foot, and the distances are short. The park publishes the distance and the grade of each track, and the numbers change with the condition of the path, so I do not repeat them. What I can tell you is which walk suits which day.",
  heroKey: "laguna",
  sections: [
    {
      heading: "The boardwalk is the one you can do in sandals",
      body: [
        "It runs behind Main Beach, flat and shaded, and it starts opposite the surf club. If you have an hour and a pair of thongs, this is the walk.",
      ],
      photoKey: "walkway",
      ratio: "wide",
      layout: "lead",
    },
    {
      heading: "The coastal walk ends at a surf beach, not a lookout",
      body: [
        "The track leaves the car park at the top of the hill and follows the coast south, dropping into each bay and climbing back out. The park publishes the distance and the time, and the figure is worth reading before you set out, because the walk is longer than the bays make it look.",
        "The last stretch into Sunshine Beach is the one that catches people. Do it in the morning, finish at the surf club, and take the bus back along the coast road rather than walking it twice.",
      ],
      photoKey: "beachWindsweptheadlandat",
      ratio: "portrait",
      layout: "pair",
    },
    {
      heading: "There is no tap between the car park and Sunshine Beach",
      body: [
        "No water, no kiosk and no shop. Fill a bottle before you leave and take more than you think you need, because the headland is bare and the day is longer than the map suggests.",
        "The tide matters too. A bay that is a wide beach at low water is a strip of sand at high water, and the climb out of it is the same either way.",
      ],
    },
    {
      heading: "The lookouts are a short climb, and one of them is steeper than it looks",
      body: [
        "The lookouts above the headland are the easiest walk in the park to do with children. Mount Tinbeerwah is a different proposition: it is steeper than it looks from the road, and the park publishes the track and the conditions.",
        "Choose by the legs you have, not by the distance on the map.",
      ],
      photoKey: "wildTewantinNationalPark",
      ratio: "tall",
      layout: "below",
    },
  ],
  eat: {
    heading: "Where to eat",
    line: "The strip at one end of the walks and the Junction up the hill. If you finish at Sunshine Beach, the village behind the surf club has its own shops.",
    links: [EAT_HASTINGS, EAT_JUNCTION, EAT_NOOSAVILLE],
  },
  stay: {
    heading: "Where to stay",
    line: "The headland puts the coastal walk at the door. Sunshine Beach puts you at the far end of it, with the bus back to Noosa Heads.",
    links: [STAY_HEADS, STAY_HASTINGS, STAY_SUNSHINE, STAY_NOOSAVILLE],
  },
  getting: {
    heading: "How to get there",
    line: "Every walk here starts at a car park or a bus stop. The coastal walk ends at Sunshine Beach, where the buses run back along the coast road, and the council publishes the routes and the fares.",
    links: [PLAN_AROUND, PLAN_PARKING, PLAN_ACCESS, PLAN_SEASONS],
  },
  note: "Turn back if the light is going. The last kilometre is the hardest one.",
  sources: [
    { label: "QPWS — the coastal walk", href: QPWS_COASTAL },
    { label: "QPWS — Noosa National Park", href: QPWS_NOOSA },
    { label: "QPWS — park alerts", href: QPWS_ALERTS },
    { label: "Noosa Council — parking and transport", href: COUNCIL_PARKING },
  ],
};

const water: Activity = {
  slug: "water",
  navLabel: "On the water",
  kicker: "The river",
  title: "On the water, with or without a boat",
  line: "The river is the half of the shire nobody plans for.",
  standfirst:
    "The Noosa River runs from the bar at the mouth past Noosaville and Tewantin to Lake Cootharaba, and it is the quiet half of the shire. Paddle it, hire on it, cross it on the ferry, or sit on the bank at Gympie Terrace and watch the light go. I would rather paddle it than drive around it.",
  heroKey: "waterNoosariver",
  sections: [
    {
      heading: "The foreshore is where the paddles go out",
      body: [
        "The hire operators and the jetties are on Gympie Terrace, and the water in front of them is sheltered. The far bank is close enough to reach and come back, so it takes an hour rather than a day.",
        "The operators publish their own prices, hours and terms. I print none of them: the board at the ramp is the current version.",
      ],
      photoKey: "waterNoosawaters",
      ratio: "wide",
      layout: "lead",
    },
    {
      heading: "The ferry takes cars, and that is the reason to go",
      body: [
        "It crosses from Moorindil Street in Tewantin to the North Shore and carries cars as well as foot passengers. The operator's own page carries the timetable and the fare.",
        "The crossing is the point. The road runs north through the bush to Teewah and the long beach, and the sand beyond it needs a vehicle permit, which the park publishes.",
      ],
      photoKey: "waterNoosaNorthShore2",
      ratio: "portrait",
      layout: "pair",
    },
    {
      heading: "The bar is the one place on this page that can hurt you",
      body: [
        "The river mouth is a working bar with a tide, a swell and a current, and a small boat is the one that gets caught. Maritime Safety Queensland publishes the guidance.",
        "Before you hire, ask the operator what they will not let you do. The bar is usually the answer, and the river above it still is.",
      ],
    },
    {
      heading: "The lake is a different day, and the park holds its rules",
      body: [
        "Lake Cootharaba and the Everglades sit inside the Cooloola Recreation Area at the far end of the system. Getting there is a boat trip or a long drive, and the park publishes the access and the camping.",
      ],
      photoKey: "wildCooloolaRegionGreat",
      ratio: "wide",
      layout: "below",
    },
  ],
  eat: {
    heading: "Where to eat",
    line: "The Terrace has the tables on the water, and the strip is a bus ride away. The Boathouse floats, which is the whole argument for it.",
    links: [EAT_NOOSAVILLE, EAT_HASTINGS, EAT_COFFEE],
  },
  stay: {
    heading: "Where to stay",
    line: "Noosaville puts the jetties and the hire operators on the street. Tewantin puts you at the ferry and the working end of the river.",
    links: [STAY_NOOSAVILLE, STAY_TEWANTIN, STAY_HASTINGS, STAY_HEADS],
  },
  getting: {
    heading: "How to get there",
    line: "The jetties are on Gympie Terrace and the ferry leaves from Moorindil Street in Tewantin. The council publishes the service, the routes and the parking.",
    links: [PLAN_AROUND, PLAN_PARKING, PLAN_SAFETY, PLAN_DOGS],
  },
  operators: {
    heading: "The operators we hold",
    line: "Hire, the ferry and a charter, each with its own terms on its own page. We hold no commercial relationship with any of them.",
    slugs: ["noosa-watersports", "noosa-north-shore-ferries", "noosa-bluewater-charters"],
  },
  note: "Ask the operator what they will not let you do. If they say the mouth is not on today, it is not on today.",
  sources: [
    { label: "Maritime Safety Queensland — bar crossings", href: MSQ_BAR },
    { label: "Noosa North Shore Ferries", href: FERRY_OPERATOR },
    { label: "Noosa Council — the North Shore ferry", href: COUNCIL_FERRY },
    { label: "QPWS — Cooloola Recreation Area", href: QPWS_COOLOOLA },
    { label: "QPWS — Great Sandy Marine Park", href: QPWS_MARINE },
  ],
};

const surf: Activity = {
  slug: "surf",
  navLabel: "Surf",
  kicker: "The point",
  title: "Surf, from the point to the beach breaks",
  line: "The point is a longboard wave, and it is not always on.",
  standfirst:
    "Noosa is a longboard town. The point breaks off the headland in a long, slow, peeling wave when the swell is small and the wind is light, and the beach breaks at Sunshine and Peregian take what the point does not. I check the wind before I check the swell.",
  heroKey: "surfers",
  sections: [
    {
      heading: "The point wants a small swell and a light wind",
      body: [
        "When it is on, the wave peels along the headland for a long way and a longboard is the right craft. When the swell is big the point closes out and stops being fun.",
        "The conditions page carries the swell, the wind and the tide, and it updates through the day.",
      ],
      photoKey: "longboards",
      ratio: "wide",
      layout: "lead",
    },
    {
      heading: "The beach breaks take what the point does not",
      body: [
        "Sunshine Beach and Peregian face the open ocean, so they pick up the swell the bay does not. They are also the beaches with a lifesaving service, which matters when the surf is up.",
      ],
      photoKey: "beachNoosaHeadsSurf",
      ratio: "portrait",
      layout: "pair",
    },
    {
      heading: "The wind decides which one you get",
      body: [
        "A northerly blows the bay flat and a southerly puts a chop on it, and the surf beaches take the wind straight on. The bureau's coastal forecast and the conditions page carry the current wind.",
      ],
    },
    {
      heading: "A lesson is cheaper than a bad morning",
      body: [
        "There is a surf school on the point, and it publishes its own terms, hours and prices. If you have never surfed a point break, an hour with someone who has is worth more than a week of guessing.",
      ],
      photoKey: "beachNoosaFestivalof",
      ratio: "square",
      layout: "below",
    },
  ],
  eat: {
    heading: "Where to eat",
    line: "The strip is a walk from the point, and the Junction is up the hill. After a surf the coffee matters more than the table.",
    links: [EAT_HASTINGS, EAT_COFFEE, EAT_JUNCTION],
  },
  stay: {
    heading: "Where to stay",
    line: "Noosa Heads puts you above the point. Sunshine Beach and Peregian put you on the beach breaks, with the bus along the coast road.",
    links: [STAY_HEADS, STAY_HASTINGS, STAY_SUNSHINE, STAY_PEREGIAN],
  },
  getting: {
    heading: "How to get there",
    line: "The point is a walk from the end of Hastings Street, and the beach breaks are on the bus route along the coast road. The council publishes the routes and the parking.",
    links: [PLAN_AROUND, PLAN_PARKING, PLAN_SAFETY, PLAN_SEASONS],
  },
  operators: {
    heading: "The operators we hold",
    line: "One surf school, with its own terms on its own page. We hold no commercial relationship with it.",
    slugs: ["noosa-surfing-academy"],
  },
  note: "Check the wind before the swell. A perfect swell in an onshore wind is a paddle, not a surf.",
  sources: [
    { label: "Bureau of Meteorology — coastal forecast", href: BOM_COASTAL },
    { label: "Noosa Council — beaches and beach safety", href: COUNCIL_BEACHES },
    { label: "Noosa Heads Surf Life Saving Club", href: NOOSA_SLSC },
    { label: "Sunshine Beach Surf Life Saving Club", href: SUNSHINE_SLSC },
  ],
};

const fishing: Activity = {
  slug: "fishing",
  navLabel: "Fishing",
  kicker: "Three waters",
  title: "Fishing, and the three sets of rules",
  line: "The river is the easy water. The bar is not.",
  standfirst:
    "There are three kinds of water here and each one has its own rules. The river is sheltered and easy, the rocks and the beach take the ocean swell, and the lake at the top of the system belongs to the park. I would learn the rules before I learn the spots.",
  heroKey: "waterBeachinNoosa",
  sections: [
    {
      heading: "The river is where I would start",
      body: [
        "The foreshore at Noosaville, the jetties and the water around Tewantin are sheltered, and you can fish them on a small tide without a boat. The bar at the mouth is the part to respect, and it is a working channel rather than a fishing spot.",
        "Queensland publishes the size and bag limits and the seasonal closures. I print none of them, because a number that is out of date is worse than no number.",
      ],
      photoKey: "waterBeachfishingat2",
      ratio: "wide",
      layout: "lead",
    },
    {
      heading: "The rocks and the beach are a different job",
      body: [
        "The headland rocks and the beach at the river end take the ocean swell, and the fish do too. The marine park zoning is a separate map from the fishing rules, and the park publishes it.",
      ],
      photoKey: "beachGraniteBayRocks",
      ratio: "portrait",
      layout: "pair",
    },
    {
      heading: "The rules are Queensland's, and they change",
      body: [
        "Three sets apply and they are not the same: the fishing rules, the marine park zoning and the park's own access rules for the lake. Read the authority's page on the morning you go.",
        "The live fishing report on this site is the local view of the water rather than the rule.",
      ],
    },
  ],
  eat: {
    heading: "Where to eat",
    line: "The river towns have the fish and the tables. The fish market at the Tewantin marina is a market, not a restaurant, and it publishes its own hours.",
    links: [EAT_NOOSAVILLE, EAT_COFFEE, EAT_JUNCTION],
  },
  stay: {
    heading: "Where to stay",
    line: "Noosaville and Tewantin put you on the river. Noosa Heads puts you on the rocks and the beach at the river mouth.",
    links: [STAY_NOOSAVILLE, STAY_TEWANTIN, STAY_HEADS],
  },
  getting: {
    heading: "How to get there",
    line: "The foreshore and the jetties are a bus ride from the beach, and the boat ramps are at Noosaville and Tewantin. The council publishes the ramps and the parking.",
    links: [PLAN_AROUND, PLAN_PARKING, PLAN_SAFETY],
  },
  note: "Read the rules before the tide. The limits change, and the map of the marine park is not the fishing rule.",
  sources: [
    { label: "Queensland — recreational fishing", href: DAF_RECREATIONAL },
    { label: "QPWS — Great Sandy Marine Park", href: QPWS_MARINE },
    { label: "Maritime Safety Queensland — bar crossings", href: MSQ_BAR },
    { label: "Noosa Council — parking and transport", href: COUNCIL_PARKING },
  ],
};

const withKids: Activity = {
  slug: "with-kids",
  navLabel: "With kids",
  kicker: "With kids",
  title: "With kids, and the hours that actually work",
  line: "The calm water is the whole answer.",
  standfirst:
    "The shire is easy with children if you plan around the heat rather than the map. The foreshore at Noosaville is flat, shaded and shallow, Main Beach has the flags, and the ferry is the cheapest ride in the shire. I do one thing in the morning and one after four.",
  heroKey: "beachIMG6616william",
  sections: [
    {
      heading: "The calm water is the whole answer",
      body: [
        "The foreshore at Noosaville has no swell and no climb, and Main Beach inside the flags is a two-minute walk from the end of Hastings Street. The Spit is shallow at the river end, and the council publishes where dogs and families can go.",
      ],
      photoKey: "beachSandcastleat",
      ratio: "wide",
      layout: "lead",
    },
    {
      heading: "The ferry buys you an hour",
      body: [
        "It crosses from Tewantin to the North Shore and takes cars as well as feet. It is the cheapest ride in the shire, the operator publishes the timetable and the fare, and a small child will talk about it for a week.",
      ],
      photoKey: "townNoosaFerryon",
      ratio: "portrait",
      layout: "pair",
    },
    {
      heading: "Pick the short walks",
      body: [
        "The boardwalk behind Main Beach, Little Cove, and the lookouts above the headland are all short. The coastal walk is not a walk with a four-year-old, and the bays cost a climb back out.",
      ],
      photoKey: "beachLittleCoveNoosa6",
      ratio: "square",
      layout: "below",
    },
    {
      heading: "The middle of the day is the problem",
      body: [
        "The UV is the real constraint in summer, and the conditions page carries it through the day. Go early, go again after four, and spend the middle of the day somewhere shaded.",
      ],
    },
  ],
  eat: {
    heading: "Where to eat",
    line: "The morning trade is the meal that works with children, because nobody books it. The Terrace is flat and easy with a pram.",
    links: [EAT_COFFEE, EAT_NOOSAVILLE, EAT_HASTINGS],
  },
  stay: {
    heading: "Where to stay",
    line: "The river is the easiest base with small children. The strip is the shortest walk to the flags, and it is the most expensive.",
    links: [STAY_NOOSAVILLE, STAY_HASTINGS, STAY_HEADS, STAY_TEWANTIN],
  },
  getting: {
    heading: "How to get there",
    line: "The bus is the easier way to move a family around the shire, and the council publishes the routes, the fares and the parking. The ferry is a ride in its own right.",
    links: [PLAN_AROUND, PLAN_PARKING, PLAN_ACCESS, PLAN_SAFETY],
  },
  note: "One thing in the morning and one after four. Three is a week in a day, and nobody remembers any of it.",
  sources: [
    { label: "Noosa Council — beaches and beach safety", href: COUNCIL_BEACHES },
    { label: "Noosa Council — dog friendly areas", href: COUNCIL_DOGS },
    { label: "Noosa Council — the North Shore ferry", href: COUNCIL_FERRY },
    { label: "Noosa North Shore Ferries", href: FERRY_OPERATOR },
  ],
};

const rainyDay: Activity = {
  slug: "rainy-day",
  navLabel: "When it rains",
  kicker: "When it rains",
  title: "When it rains, and what still works",
  line: "It does not drizzle here.",
  standfirst:
    "The subtropics do not drizzle. A downpour can close a track and flood a road for an afternoon, and the park posts the closures on its own page. My wet-weather plan is a drive through the river towns and the country, and a window seat when it clears.",
  heroKey: "beachNoosaNo",
  sections: [
    {
      heading: "It does not drizzle here",
      body: [
        "Rain in the shire arrives as a downpour and leaves in an afternoon. A track closes, a road floods, and by the next morning the sun is back and the sand is steaming.",
      ],
      photoKey: "wildCooroyESA",
      ratio: "wide",
      layout: "lead",
    },
    {
      heading: "The river towns and the country are the wet-weather drive",
      body: [
        "Tewantin's main street, Cooroy and Pomona are all a drive apart, and the roads between them are longer than the map suggests. The council publishes road information after heavy rain, and the country roads are the first to go under.",
      ],
      photoKey: "wildCooroyClockRoundabout",
      ratio: "portrait",
      layout: "pair",
    },
    {
      heading: "The surf club window is the best seat in the shire",
      body: [
        "When it clears, the surf club above the sand is the place to sit and watch the weather leave. The club publishes its own hours, and they change with the season.",
      ],
      photoKey: "sunshineClub",
      ratio: "wide",
      layout: "below",
    },
    {
      heading: "What closes, and who says so",
      body: [
        "Three pages decide the day: the park's alerts, the council's road information and the bureau's forecast. Read them before you drive rather than at the gate.",
      ],
    },
  ],
  eat: {
    heading: "Where to eat",
    line: "The Junction and the country towns are the wet-weather tables, because they are not on the sand. The morning trade does not stop for rain.",
    links: [EAT_JUNCTION, EAT_COFFEE, EAT_NOOSAVILLE],
  },
  stay: {
    heading: "Where to stay",
    line: "Anywhere with a roof and a car is the answer in a wet week. The country towns are a short drive from the coast if the rain clears.",
    links: [STAY_JUNCTION, STAY_NOOSAVILLE, STAY_TEWANTIN],
  },
  getting: {
    heading: "How to get there",
    line: "The country roads and the coast road are separate problems. The council publishes the road information and the parking, and the bureau publishes the forecast.",
    links: [PLAN_AROUND, PLAN_PARKING, PLAN_SEASONS],
  },
  note: "A wet day is a drive, not a walk. The park will still be there when the sun is back.",
  sources: [
    { label: "QPWS — park alerts", href: QPWS_ALERTS },
    { label: "Bureau of Meteorology — coastal forecast", href: BOM_COASTAL },
    { label: "Noosa Council — about Noosa", href: COUNCIL_ROADS },
    { label: "QPWS — Tewantin National Park", href: QPWS_TEWANTIN },
  ],
};

/* ────────────────────────────────────────────────────────────────
 * The list, the slugs and the lookup
 * ──────────────────────────────────────────────────────────────── */

export const ACTIVITIES: Activity[] = [
  beaches,
  nationalPark,
  walks,
  water,
  surf,
  fishing,
  withKids,
  rainyDay,
];

export const ACTIVITY_SLUGS = ACTIVITIES.map((activity) => activity.slug);

export function getActivity(slug: string): Activity | undefined {
  return ACTIVITIES.find((activity) => activity.slug === slug);
}
