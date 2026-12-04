/**
 * MSN-3200 v3 rework — /plan content module.
 *
 * OWNER: victor (content-pages lane). Pages import from here; nothing else
 * edits it.
 *
 * Everything on this page is either (a) a durable fact about how Noosa works,
 * sourced to a government body or the official tourism authority, or (b) a
 * pointer to the place that holds the live answer. No fares, no timetables,
 * no permit fees, no phone numbers, no opening hours.
 */

import { CATEGORY_PHOTOS, type WikimediaPhoto } from "@/data/photos";

export type SourceLink = { label: string; href: string };

export type PlanSection = {
  id: string;
  eyebrow: string;
  title: string;
  standfirst: string;
  body: string[];
  notes: string[];
  photo?: WikimediaPhoto;
  check: SourceLink;
};

export type Faq = { q: string; a: string; source: SourceLink };

const travel = CATEGORY_PHOTOS["travel-and-transport"];
const boats = CATEGORY_PHOTOS["boats-and-watercraft"];
const fishing = CATEGORY_PHOTOS["fishing-reports"];

export const PLAN_HERO: WikimediaPhoto = travel.inline[0];

export const PLAN_INTRO = {
  eyebrow: "Plan · Noosa",
  title: "Plan the trip, then forget the plan",
  standfirst:
    "Getting here, getting around, the maps, the accessibility story, the practical questions — and the honest answer to ‘when should I come?’.",
  paragraphs: [
    "Noosa is an easy place to arrive at and a slightly awkward place to get around if you assume you will drive everywhere. The Bruce Highway and the Eumundi turn-off do the heavy lifting from the south; the airport does the rest; and once you are here, the bus, the ferry and your own feet are usually faster than the car.",
    "The sections below are the practical half of the trip. Where a number would normally sit — a fare, a timetable, a permit fee — we have linked the authority that publishes it instead, because those are exactly the things that change.",
  ],
  jumpLabel: "Jump to a part of the plan",
} as const;

export const PLAN_SECTIONS: PlanSection[] = [
  {
    id: "getting-here",
    eyebrow: "Arrive",
    title: "Getting here",
    standfirst:
      "By air, by the Bruce Highway, or by train and bus — Noosa is closer than it looks on a map of Australia.",
    body: [
      "Air: the Sunshine Coast Airport sits to the south of Noosa, with direct flights from Australian capitals and from Auckland, and Visit Noosa describes Noosa as about a 30-minute drive north of it. Brisbane Airport is the bigger domestic and international gateway, with bus services, private transfers and hire cars up the coast. Check the airport and the airline for what is actually flying when you want to come.",
      "Road: from Brisbane it is roughly an hour and a half north on the Bruce Highway, turning off at Eumundi and following the Eumundi–Noosa Road. From the north, come down through Gympie and turn off at Cooroy onto the Cooroy–Noosa Road. There are no toll roads in Noosa or on the Sunshine Coast; the toll roads are in and around Brisbane, and they are paid online rather than at a booth.",
      "Rail: Queensland Rail services from Brisbane and Gympie stop at Nambour and Cooroy, and buses connect the stations to Noosa. Timetables and fares live at Translink, not here.",
    ],
    notes: [
      "Sunshine Coast Airport for the short hop; Brisbane Airport for the long-haul",
      "From Brisbane: Bruce Highway, turn off at Eumundi. From the north: turn off at Cooroy",
      "Trains to Nambour or Cooroy, then a bus — check Translink for the connection",
      "Live road conditions: qldtraffic.qld.gov.au, plus Noosa Council for local closures",
    ],
    photo: travel.inline[2],
    check: {
      label: "Visit Noosa — Getting here",
      href: "https://www.visitnoosa.com.au/getting-here",
    },
  },
  {
    id: "getting-around",
    eyebrow: "Move",
    title: "Getting around",
    standfirst:
      "A flat-fare bus network, a river ferry, bike paths and a very walkable headland — the case for leaving the car alone.",
    body: [
      "Buses first: Translink runs the Sunshine Coast network, and public transport fares in Queensland are a flat 50 cents per journey across the network. That is the cheapest way to move between Hastings Street, Noosaville, Tewantin, the beach villages and the hinterland towns. Check Translink for the route and the timetable on the day.",
      "The river is the other half. The Noosa Ferry runs between the Noosa Marina at Tewantin and Hastings Street, with stops along the way, and it is a scenic ride as much as a service — check the operator for the current timetable and the pass options. Around it, the shire has a network of bike paths and walking routes, and Noosa Council publishes the maps.",
      "For the rest: taxi ranks sit at the major precincts including Hastings Street and Noosa Junction, ride-share operates across the region, and parking in Noosa Heads is the part that catches people out — on-street parking on Hastings Street is minimal and time-limited, the Lions Park car park opens for a flat fee in peak periods, and Bay Village has paid parking. The Visitor Information Centre on Hastings Street is the place to ask in person.",
    ],
    notes: [
      "Translink buses: a flat 50-cent fare per journey across the Queensland network",
      "The Noosa Ferry links Tewantin’s marina and Hastings Street with river stops",
      "Parking in Noosa Heads is scarce and mostly paid — plan to walk, bus or ferry",
      "Noosa Council publishes the walking and cycling maps for the shire",
    ],
    photo: boats.hero,
    check: {
      label: "Visit Noosa — Getting around",
      href: "https://www.visitnoosa.com.au/getting-around",
    },
  },
  {
    id: "guides-maps",
    eyebrow: "Orient",
    title: "Guides & maps",
    standfirst:
      "A map, a set of walking and cycling maps, and a markets guide — the three documents worth downloading before you arrive.",
    body: [
      "Start with the shire’s own maps. Noosa Council publishes the walking and cycling network for the region, which is the single most useful document if you are going to move around without a car. The council’s beaches and beach-safety pages carry the patrolled areas and the dog rules, and they are the authority on both.",
      "For the visitor layer, Visit Noosa publishes a Noosa map, a markets guide and seasonal school-holiday guides. Our own live pages cover the things a printed map cannot: the road conditions on the way in, and the surf, wind, tide and UV for the day you are standing on the beach.",
    ],
    notes: [
      "Noosa Council — walking and cycling maps (the shire’s own network)",
      "Noosa Council — beaches, beach safety and the dog rules",
      "Visit Noosa — the Noosa map, the markets guide and the seasonal guides",
      "Our live pages — road conditions, and surf, wind, tide and UV",
    ],
    check: {
      label: "Noosa Council — Walking & cycling",
      href: "https://www.noosa.qld.gov.au/Community/Transport-and-roads/Walking-and-Cycling",
    },
  },
  {
    id: "accessible-noosa",
    eyebrow: "Access",
    title: "Accessible Noosa",
    standfirst:
      "A beach access mat at Main Beach, a beach wheelchair for hire, and an operator-by-operator conversation about what ‘accessible’ means in a room.",
    body: [
      "The public realm has been worked on. Noosa Shire Council installed a beach access mat at Noosa Main Beach so people can get onto the sand, and a beach wheelchair is available for hire through the Visitor Information Centre on Hastings Street. Both are worth confirming before you rely on them — equipment is hired out, and mats get moved for maintenance.",
      "Accommodation and operators vary enormously, and the word ‘accessible’ is not standardised. Ask for the specifics: step-free entry from the car park, door and bathroom clearances, a roll-in shower, grab rails, whether the lift reaches your floor, and whether the pool has a hoist. The Visit Noosa accessible-travel page and the council are the two places to start.",
    ],
    notes: [
      "Beach access mat at Noosa Main Beach (Noosa Council)",
      "Beach wheelchair hire through the Visitor Information Centre — book ahead",
      "Ask operators for step-free routes, clearances, showers and hoists",
      "Confirm equipment availability before you travel",
    ],
    photo: travel.hero,
    check: {
      label: "Visit Noosa — Accessible Noosa",
      href: "https://www.visitnoosa.com.au/accessible-noosa-holiday",
    },
  },
  {
    id: "seasons",
    eyebrow: "When",
    title: "When to come",
    standfirst:
      "The school holidays decide how busy Noosa is. Everything else — the weather, the water, the price — follows from them.",
    body: [
      "Visit Noosa’s own guidance on seasons is the useful one to know: low season runs from April to September, excluding school holidays; shoulder season is October to early December and February to March; and the high season is mid-December to January and into March and April. Prices and availability move with those bands, and the school-holiday weeks override all of it.",
      "The weather is the gentler variable. Noosa has a subtropical climate with mild winters, and the water stays swimmable year-round — Visit Noosa publishes a water-temperature range of roughly 19 °C in winter to 25 °C in summer, which is a guide rather than a forecast. For the actual numbers, the Bureau of Meteorology holds the climate averages and our live page holds today.",
    ],
    notes: [
      "Low season: April–September, excluding school holidays",
      "Shoulder: October to early December, and February to March",
      "High season: mid-December to January, and into March and April",
      "School-holiday dates are set by the Queensland Department of Education",
    ],
    check: {
      label: "Visit Noosa — Plan (practical information)",
      href: "https://www.visitnoosa.com.au/plan",
    },
  },
  {
    id: "weddings-ceremonies",
    eyebrow: "Celebrate",
    title: "Weddings & ceremonies",
    standfirst:
      "Beach and park ceremonies in Noosa are permitted through the council — which is the first thing to sort out, before the flowers.",
    body: [
      "Noosa is a wedding town, and the reason it stays that way is that the public places are managed. Noosa Shire Council runs a weddings-and-ceremonies process for beaches and parks: you check availability and book online, fees apply and are set by the council, and a receipt is not an approval. The council also publishes its popular locations, which is the honest starting point for choosing a spot.",
      "Two practical notes. First, book the ceremony location early — the popular foreshore spots are the first thing to go. Second, if you are thinking about a ceremony inside the national park rather than on a council-controlled beach or park, check with Queensland Parks and Wildlife Service first, because organised events in parks are a separate approval.",
    ],
    notes: [
      "Beach and park ceremonies are booked through Noosa Shire Council",
      "Fees are set by the council — check the current schedule, do not assume last year’s",
      "A payment receipt is not an approval; wait for the confirmation",
      "Anything inside a national park: ask QPWS before you plan it",
    ],
    photo: fishing.inline[3],
    check: {
      label: "Noosa Shire Council — Weddings & ceremonies",
      href: "https://www.noosa.qld.gov.au/Community/Events/Weddings-and-Ceremonies",
    },
  },
];

export const PLAN_BANDS = [
  {
    id: "plan-move",
    title: "Getting here and around",
    standfirst: "The logistics, from the highway to the ferry jetty.",
    sectionIds: ["getting-here", "getting-around", "guides-maps"],
  },
  {
    id: "plan-well",
    title: "Travelling well",
    standfirst: "Access, timing and the practical questions people forget to ask.",
    sectionIds: ["accessible-noosa", "seasons"],
  },
  {
    id: "plan-celebrate",
    title: "Celebrating",
    standfirst: "Ceremonies on the foreshore, and the paperwork that comes with them.",
    sectionIds: ["weddings-ceremonies"],
  },
] as const;

export const PLAN_FAQS: Faq[] = [
  {
    q: "What time zone is Noosa in?",
    a: "Australian Eastern Standard Time — UTC+10. Queensland does not observe daylight saving, so the offset does not change through the year.",
    source: { label: "Visit Noosa — Plan", href: "https://www.visitnoosa.com.au/plan" },
  },
  {
    q: "What currency, and do I need to tip?",
    a: "The Australian dollar. Tipping is not required or expected in Australia, though it is welcome for particularly good service.",
    source: { label: "Visit Noosa — Plan", href: "https://www.visitnoosa.com.au/plan" },
  },
  {
    q: "What voltage, and will my plugs fit?",
    a: "Australia runs on 240V AC at 50Hz, so 110V appliances need a transformer. Check your accommodation for the sockets it actually has.",
    source: { label: "Visit Noosa — Plan", href: "https://www.visitnoosa.com.au/plan" },
  },
  {
    q: "Where do I go if I need a doctor or a hospital?",
    a: "Visit Noosa lists public hospitals at Caloundra, Nambour and the Sunshine Coast University Hospital, and private hospitals at Noosa, Caloundra, Buderim and Nambour, with medical centres across the Sunshine Coast. In an emergency, call 000.",
    source: { label: "Visit Noosa — Plan", href: "https://www.visitnoosa.com.au/plan" },
  },
  {
    q: "How do I stay safe at the beach?",
    a: "Swim between the red and yellow flags on a patrolled beach and follow the lifeguards on duty. The flags mark the safest patrolled area, and they move with the conditions.",
    source: { label: "Surf Life Saving Queensland", href: "https://www.lifesaving.com.au/" },
  },
  {
    q: "How strong is the sun?",
    a: "Strong, year-round. Cover up, use a high-SPF sunscreen and prefer reef-friendly options. Today’s UV index is on our live surf and weather page.",
    source: { label: "Visit Noosa — Plan", href: "https://www.visitnoosa.com.au/plan" },
  },
  {
    q: "Do I need a visa?",
    a: "All travellers to Australia other than Australian and New Zealand citizens need a visa, and international visitors need a valid passport. Check the Australian Government’s requirements for your nationality rather than a travel blog.",
    source: { label: "Australian Government — visas", href: "https://immi.homeaffairs.gov.au/visas" },
  },
  {
    q: "Where do I check road conditions and weather warnings?",
    a: "Queensland road conditions and closures are published at qldtraffic.qld.gov.au, and Noosa Council publishes local emergency and road information. For the coast itself, our live page carries the marine forecast, tide and UV.",
    source: { label: "QLD Traffic", href: "https://qldtraffic.qld.gov.au/" },
  },
];

export const PLAN_SOURCES: SourceLink[] = [
  { label: "Visit Noosa — Getting here", href: "https://www.visitnoosa.com.au/getting-here" },
  { label: "Visit Noosa — Getting around", href: "https://www.visitnoosa.com.au/getting-around" },
  { label: "Visit Noosa — Plan", href: "https://www.visitnoosa.com.au/plan" },
  { label: "Visit Noosa — Accessible Noosa", href: "https://www.visitnoosa.com.au/accessible-noosa-holiday" },
  { label: "Noosa Shire Council — Walking & cycling", href: "https://www.noosa.qld.gov.au/Community/Transport-and-roads/Walking-and-Cycling" },
  { label: "Noosa Shire Council — Weddings & ceremonies", href: "https://www.noosa.qld.gov.au/Community/Events/Weddings-and-Ceremonies" },
  { label: "Noosa Shire Council — beach access mat", href: "https://www.noosa.qld.gov.au/About-Council/News-and-publications/Media-releases/2022/Access-mat-ensures-everyone-can-enjoy-a-trip-to-the-beach" },
  { label: "Translink — 50 cent fares", href: "https://translink.com.au/tickets-and-fares/50-cent-fares" },
  { label: "Translink — plan your journey", href: "https://translink.com.au/plan-your-journey" },
  { label: "QLD Traffic — road conditions", href: "https://qldtraffic.qld.gov.au/" },
  { label: "Sunshine Coast Airport", href: "https://www.sunshinecoastairport.com.au/" },
  { label: "Bureau of Meteorology — Queensland", href: "https://www.bom.gov.au/qld/" },
  { label: "Surf Life Saving Queensland", href: "https://www.lifesaving.com.au/" },
  { label: "QPWS — park alerts", href: "https://parks.qld.gov.au/park-alerts" },
  { label: "Australian Government — visas", href: "https://immi.homeaffairs.gov.au/visas" },
];

export const PLAN_RELATED: { label: string; href: string; description: string }[] = [
  { label: "Destinations", href: "/destinations", description: "The ten villages and districts, coast to hinterland." },
  { label: "Stay", href: "/stay", description: "Eight ways to sleep, and what to ask before you book." },
  { label: "See & do", href: "/see-do", description: "What to fill the days with." },
  { label: "What’s on", href: "/whats-on", description: "Events, markets and school-holiday guides." },
  { label: "Travel & transport", href: "/travel-and-transport", description: "Live road conditions, the airport and the ferry." },
  { label: "Surf & weather", href: "/surf-and-weather", description: "Live swell, wind, tide and UV." },
];
