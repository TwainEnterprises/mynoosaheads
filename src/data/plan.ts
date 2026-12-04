/**
 * Content for the /plan hub.
 *
 * Everything here is either a durable fact about how Noosa works, taken from
 * a government body or the official tourism authority, or a pointer to the
 * place that holds the live answer. No fares, no timetables, no permit fees,
 * no phone numbers, no opening hours.
 *
 * Photographs come from src/data/photo-library.ts only.
 */

import { PHOTOS, type LibraryPhoto } from "@/data/photo-library";

export type SourceLink = { label: string; href: string };

export type Faq = { q: string; a: string; source: SourceLink };

export type Season = { name: string; body: string };

export const PLAN_HERO: LibraryPhoto = PHOTOS.riverBoats;
export const PLAN_DUSK_PHOTO: LibraryPhoto = PHOTOS.sunset;
export const PLAN_WALK_PHOTOS: [LibraryPhoto, LibraryPhoto] = [
  PHOTOS.walkway,
  PHOTOS.wildCoast,
];

export const PLAN_STANDFIRST: string[] = [
  "Noosa is easy to arrive at and slightly awkward to get around if you assume you will drive everywhere. The highway and the airport do the arriving; once you are here, the bus, the ferry and your own feet are usually faster than the car.",
  "Where a number would normally sit — a fare, a timetable, a permit fee — we have linked the authority that publishes it. Those are exactly the things that change.",
];

export const PLAN_HERE: string[] = [
  "By air: the Sunshine Coast Airport sits to the south, with direct flights from Australian capitals and from Auckland, and the drive up to Noosa is a short one. Brisbane Airport is the bigger domestic and international gateway, with bus services, private transfers and hire cars up the coast. Check the airport and the airline for what is actually flying when you want to come.",
  "By road: from Brisbane it is roughly an hour and a half north on the Bruce Highway, turning off at Eumundi and following the Eumundi–Noosa Road. From the north, come down through Gympie and turn off at Cooroy. There are no toll roads in Noosa or on the Sunshine Coast; the tolls are in and around Brisbane, and they are paid online rather than at a booth.",
  "By rail: Queensland Rail services from Brisbane and Gympie stop at Nambour and Cooroy, and buses connect the stations to Noosa. Timetables and fares live at Translink, not here.",
];

export const PLAN_HERE_NOTE = {
  text: "The Eumundi turn-off is the one to know. Miss it and you are on the highway to Gympie.",
  by: "The editors",
};

export const PLAN_AROUND: string[] = [
  "Buses first. Translink runs the Sunshine Coast network, and public transport fares in Queensland are a flat 50 cents per journey. That is the cheapest way to move between Hastings Street, Noosaville, Tewantin, the beach villages and the hinterland towns. Check Translink for the route and the timetable on the day.",
  "The river is the other half. The Noosa Ferry runs between the Noosa Marina at Tewantin and Hastings Street with stops along the way, and it is a scenic ride as much as a service. Around it, the shire has a network of bike paths and walking routes, and the council publishes the maps.",
  "For the rest: taxi ranks sit at the major precincts, ride-share operates across the region, and parking in Noosa Heads is the part that catches people out. On-street parking on Hastings Street is minimal and time-limited. The Visitor Information Centre on Hastings Street is the place to ask in person.",
];

export const PLAN_WALK_NOTE =
  "Some of the coast you can only walk to. The timber walkway through the park at Noosa Heads, and the wild coast beyond it — no road, no car park, and on a quiet day nobody else.";

export const PLAN_DUSK_NOTE =
  "The long light at the end of a day on the coast. The shoulder months are the ones that look like this most often.";

export const PLAN_SEASONS: Season[] = [
  {
    name: "Low season",
    body: "April to September, outside school holidays. The quietest weeks, the easiest parking, and the widest choice of beds.",
  },
  {
    name: "Shoulder",
    body: "October to early December, and February to March. Warm water, long light, and a town that is busy without being full.",
  },
  {
    name: "High season",
    body: "Mid-December to January, and into March and April. Prices and availability move with the band, and the school-holiday weeks override all of it.",
  },
];

export const PLAN_SEASON_NOTE = {
  text: "The school holidays decide how busy Noosa is. Everything else — the weather, the water, the price — follows from them.",
  by: "The editors",
};

export const PLAN_ACCESS: string[] = [
  "The public realm has been worked on. Noosa Shire Council installed a beach access mat at Noosa Main Beach so people can get onto the sand, and a beach wheelchair is available for hire through the Visitor Information Centre on Hastings Street. Both are worth confirming before you rely on them — equipment is hired out, and mats get moved for maintenance.",
  "Accommodation and operators vary enormously, and the word accessible is not standardised. Ask for the specifics: step-free entry from the car park, door and bathroom clearances, a roll-in shower, grab rails, whether the lift reaches your floor, and whether the pool has a hoist.",
];

export const PLAN_FAQS: Faq[] = [
  {
    q: "What time zone is Noosa in?",
    a: "Australian Eastern Standard Time, UTC+10. Queensland does not observe daylight saving, so the offset does not change through the year.",
    source: { label: "Visit Noosa — Plan", href: "https://www.visitnoosa.com.au/plan" },
  },
  {
    q: "What currency, and do I need to tip?",
    a: "The Australian dollar. Tipping is not required or expected in Australia, though it is welcome for particularly good service.",
    source: { label: "Visit Noosa — Plan", href: "https://www.visitnoosa.com.au/plan" },
  },
  {
    q: "What voltage, and will my plugs fit?",
    a: "Australia runs on 240V at 50Hz, so 110V appliances need a transformer. Check your accommodation for the sockets it actually has.",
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
    a: "Strong, year-round. Cover up, use a high-SPF sunscreen and prefer reef-friendly options. Today's UV index is on our live surf and weather page.",
    source: { label: "Visit Noosa — Plan", href: "https://www.visitnoosa.com.au/plan" },
  },
  {
    q: "Do I need a visa?",
    a: "All travellers to Australia other than Australian and New Zealand citizens need a visa, and international visitors need a valid passport. Check the Australian Government's requirements for your nationality rather than a travel blog.",
    source: {
      label: "Australian Government — visas",
      href: "https://immi.homeaffairs.gov.au/visas",
    },
  },
  {
    q: "Where do I check road conditions and weather warnings?",
    a: "Queensland road conditions and closures are published at qldtraffic.qld.gov.au, and Noosa Council publishes local emergency and road information. For the coast itself, our live page carries the marine forecast, tide and UV.",
    source: { label: "QLD Traffic", href: "https://qldtraffic.qld.gov.au/" },
  },
];

export const PLAN_QUOTE = {
  text: "Once you are here, the bus, the ferry and your own feet are usually faster than the car.",
  source: "My Noosa Heads",
};

export const PLAN_LOOK: SourceLink[] = [
  { label: "Translink — plan your journey", href: "https://translink.com.au/plan-your-journey" },
  { label: "Translink — 50 cent fares", href: "https://translink.com.au/tickets-and-fares/50-cent-fares" },
  { label: "QLD Traffic — road conditions", href: "https://qldtraffic.qld.gov.au/" },
  { label: "Sunshine Coast Airport", href: "https://www.sunshinecoastairport.com.au/" },
  { label: "Bureau of Meteorology — Queensland", href: "https://www.bom.gov.au/qld/" },
  { label: "QPWS — park alerts", href: "https://parks.qld.gov.au/park-alerts" },
  {
    label: "Noosa Shire Council — Walking & cycling",
    href: "https://www.noosa.qld.gov.au/Community/Transport-and-roads/Walking-and-Cycling",
  },
  {
    label: "Visit Noosa — Accessible Noosa",
    href: "https://www.visitnoosa.com.au/accessible-noosa-holiday",
  },
];

export const PLAN_RELATED: { label: string; href: string; description: string }[] = [
  {
    label: "Destinations",
    href: "/destinations",
    description: "The villages, coast to hinterland.",
  },
  {
    label: "Stay",
    href: "/stay",
    description: "Where to sleep, and what to ask before you book.",
  },
  {
    label: "See & do",
    href: "/see-do",
    description: "How to spend the days.",
  },
  {
    label: "What's on",
    href: "/whats-on",
    description: "The calendar, and who holds the real dates.",
  },
  {
    label: "Travel & transport",
    href: "/travel-and-transport",
    description: "Live road conditions, the airport and the ferry.",
  },
];
