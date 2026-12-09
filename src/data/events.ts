/**
 * What's on: eight dated events and the recurring markets.
 *
 * The rules this file keeps (research-information-architecture.md T3b):
 *   E-1  every event carries an absolute date with a year
 *   E-2  every event names the organiser and links the organiser's own page
 *   E-3  every event carries the date a person last checked it; an event
 *        whose stamp is older than a fortnight comes off the list
 *   E-4  recurring events live on their own page and never mix into the
 *        dated list
 *   E-5  no rating on an event
 *   E-6  no price unless it is a total, sourced and dated; we hold none, so
 *        the organiser's page holds the price
 *
 * `EVENTS` is the shape the shared EventCard consumes, so the date, the
 * organiser, the place, the photograph, the one line, the href and the check
 * stamp are all present on every record. `endDate`, `organiserHref`,
 * `what`, `facts` and `sources` are additions for the event's own page.
 *
 * Every date below was read from the organiser's own page or from the
 * official Noosa events calendar on 5 December 2026.
 */

import { ALL_PHOTOS, type LibraryPhoto } from "@/data/photo-index";

/** A source: a label, and the page that publishes it. */
export type Source = { label: string; href?: string };

/**
 * One dated event, in the shape the shared EventCard consumes.
 *
 * `date` is an ISO date so a sort is a string comparison, and the label a
 * reader sees is built from it in the page. `checked` is the date a person
 * read the event against the organiser's own page.
 */
export type Event = {
  slug: string;
  name: string;
  /** ISO date of the first day. */
  date: string;
  /** The organiser. The organiser is the only authority (E-2). */
  organiser: string;
  place: string;
  photo: LibraryPhoto;
  oneLine: string;
  href: string;
  /** The date a person last read this event against the organiser's page. */
  checked: string;
};

export type { Event as EventBase };

function photo(key: string): LibraryPhoto {
  const record = ALL_PHOTOS[key];
  if (!record) throw new Error(`events.ts: unknown photograph key "${key}"`);
  return record;
}

export type EventFact = { label: string; value: string };

export type EventRecord = Event & {
  /** The last day, when the event runs for more than one. */
  endDate?: string;
  /** The organiser's own page. The organiser is the only authority (E-2). */
  organiserHref: string;
  /** The body copy of the event's own page. */
  what: string[];
  facts: { title: string; rows: EventFact[] };
  sources: Source[];
};

export const EVENTS: EventRecord[] = [
  {
    slug: "noosa-summer-swim",
    name: "Noosa Summer Swim",
    date: "2027-02-20",
    endDate: "2027-02-21",
    organiser: "World Series Swims",
    organiserHref: "https://worldseriesswims.com.au/noosa-summer-swim/",
    place: "Noosa Main Beach, Noosa Heads",
    photo: photo("mainBeach"),
    oneLine:
      "Two days of open-water swimming at Main Beach, from a 300-metre junior swim to the five-kilometre event.",
    href: "/whats-on/noosa-summer-swim",
    checked: "5 December 2026",
    what: [
      "The Noosa Summer Swim runs across two days at Noosa Main Beach. Saturday is given to open-water clinics, and Sunday to the swims themselves, from the 300-metre Junior Giants event to the five-kilometre Noosa 5.0.",
      "The organiser is World Series Swims, and its own page holds the distances, the entry process and the current pricing. We publish none of those, because they change between editions and a price in a guide is a price you cannot trust.",
      "The swims start and finish on the sand at Main Beach, which is patrolled. The flags on the day are the authority on where it is safe to be in the water, and a swim event does not change that.",
      "If you are coming to watch, the beach is the place to be. The event is the reason to be in the water, and the rest of the weekend is the reason to stay.",
    ],
    facts: {
      title: "The facts",
      rows: [
        { label: "Dates", value: "20–21 February 2027" },
        { label: "Organiser", value: "World Series Swims" },
        { label: "Where", value: "Noosa Main Beach, Noosa Heads" },
        { label: "What", value: "Open-water swims and clinics" },
        { label: "Price", value: "On the organiser's page" },
      ],
    },
    sources: [
      {
        label: "World Series Swims — Noosa Summer Swim",
        href: "https://worldseriesswims.com.au/noosa-summer-swim/",
      },
      {
        label: "Visit Noosa — Noosa Summer Swim",
        href: "https://www.visitnoosa.com.au/events/noosa-summer-swim",
      },
    ],
  },
  {
    slug: "noosa-festival-of-surfing",
    name: "Noosa Festival of Surfing",
    date: "2027-02-26",
    endDate: "2027-03-07",
    organiser: "Noosa Festival of Surfing",
    organiserHref: "https://www.noosafestivalofsurfing.com/",
    place: "Noosa Main Beach, Noosa Heads",
    photo: photo("beachNoosaFestivalof"),
    oneLine:
      "Ten days of longboard and specialty surfing at the point, with the beach events that go with them.",
    href: "/whats-on/noosa-festival-of-surfing",
    checked: "5 December 2026",
    what: [
      "The Noosa Festival of Surfing runs from Friday 26 February to Sunday 7 March 2027, and it takes over Noosa Main Beach for the whole stretch. The competition is longboard and specialty divisions, and the beach carries the festival around it.",
      "The festival's own site publishes the divisions, the schedule and the registration. Those change between editions, so we link the organiser rather than copy the program.",
      "The point is the reason it works: a long, peeling wave that suits a longboard. The festival is one of the few times of the year when the crowd on the sand is part of the event rather than beside it.",
      "The village and the evening events are part of it too. If you are coming for the surfing, the mornings are the sessions to watch; if you are coming for the atmosphere, the afternoons are.",
    ],
    facts: {
      title: "The facts",
      rows: [
        { label: "Dates", value: "26 February – 7 March 2027" },
        { label: "Organiser", value: "Noosa Festival of Surfing" },
        { label: "Where", value: "Noosa Main Beach, Noosa Heads" },
        { label: "Format", value: "Longboard and specialty divisions" },
        { label: "Price", value: "On the organiser's page" },
      ],
    },
    sources: [
      { label: "Noosa Festival of Surfing", href: "https://www.noosafestivalofsurfing.com/" },
      {
        label: "Visit Noosa — Noosa Festival of Surfing",
        href: "https://www.visitnoosa.com.au/events/noosa-festival-of-surfing",
      },
    ],
  },
  {
    slug: "noosa-ultra-trail",
    name: "Noosa Ultra-Trail",
    date: "2027-03-20",
    organiser: "Noosa Ultra-Trail",
    organiserHref: "https://noosaultratrail.com.au/",
    place: "Cooran, in the Noosa hinterland",
    photo: photo("wildMountTinbeerwah"),
    oneLine:
      "A trail-running day on the Noosa Biosphere trails, from a 15-kilometre forest run to a 100-kilometre ultra.",
    href: "/whats-on/noosa-ultra-trail",
    checked: "5 December 2026",
    what: [
      "The Noosa Ultra-Trail starts at Cooran in the hinterland and runs on the Noosa Biosphere trails. The distances on the organiser's list run from a 15-kilometre forest run to a 100-kilometre ultra, so the day belongs to runners at both ends of the sport.",
      "The event is recognised as a UTMB Index event, which is part of the reason it draws runners from outside Queensland. The organiser publishes the distances, the cut-offs and the entry process.",
      "The trails are the part nobody sees from the coast. They run through forest and hinterland country behind the beaches, and a run here is the fastest way to understand how much of this shire is not sand.",
      "If you are not running, the start at Cooran is the place to be early. The hinterland towns are worth the drive on their own account.",
    ],
    facts: {
      title: "The facts",
      rows: [
        { label: "Date", value: "20 March 2027" },
        { label: "Organiser", value: "Noosa Ultra-Trail" },
        { label: "Where", value: "Cooran, Queensland" },
        { label: "Distances", value: "15 km to 100 km, as published by the organiser" },
        { label: "Price", value: "On the organiser's page" },
      ],
    },
    sources: [
      { label: "Noosa Ultra-Trail", href: "https://noosaultratrail.com.au/" },
      {
        label: "Visit Noosa — Noosa Ultra-Trail",
        href: "https://www.visitnoosa.com.au/events/noosa-ultra-trail",
      },
    ],
  },
  {
    slug: "runaway-noosa-marathon",
    name: "Runaway Noosa Marathon",
    date: "2027-05-22",
    endDate: "2027-05-23",
    organiser: "Runaway Noosa Marathon",
    organiserHref: "https://runawaynoosamarathon.com.au/",
    place: "Noosa Parade, Noosa Heads",
    photo: photo("beachNoosaHeadsbeach2"),
    oneLine:
      "A flat, multi-lap marathon weekend that starts and finishes a few steps from Hastings Street.",
    href: "/whats-on/runaway-noosa-marathon",
    checked: "5 December 2026",
    what: [
      "The Runaway Noosa Marathon runs over a weekend in May, on a flat multi-lap course that starts and finishes in the middle of Noosa Heads. The laps are the reason it works: you are never far from the people watching.",
      "The organiser lists a marathon, a half marathon, a 10-kilometre run and walk, and a 5-kilometre run and walk. Its own page holds the current entry details, and we do not copy them.",
      "May is the month that suits the course. The summer humidity has gone, the winter crowds have not arrived, and the town is at its most walkable.",
      "The start on Noosa Parade is a short walk from Hastings Street, which is the practical reason to stay in town for the weekend rather than drive in on the morning.",
    ],
    facts: {
      title: "The facts",
      rows: [
        { label: "Dates", value: "22–23 May 2027" },
        { label: "Organiser", value: "Runaway Noosa Marathon" },
        { label: "Where", value: "Noosa Parade, Noosa Heads" },
        { label: "Course", value: "Flat and multi-lap, starting and finishing in town" },
        { label: "Price", value: "On the organiser's page" },
      ],
    },
    sources: [
      { label: "Runaway Noosa Marathon", href: "https://runawaynoosamarathon.com.au/" },
      {
        label: "Visit Noosa — Runaway Noosa Marathon",
        href: "https://www.visitnoosa.com.au/events/runaway-noosa-marathon",
      },
    ],
  },
  {
    slug: "noosa-food-and-wine-festival",
    name: "Noosa Food & Wine Festival",
    date: "2027-06-17",
    endDate: "2027-06-20",
    organiser: "Noosa Food & Wine Festival",
    organiserHref: "https://noosafoodandwine.com.au/",
    place: "Noosa",
    photo: photo("townNoosafarmersmarket"),
    oneLine:
      "Four days in June across three programmes: the Festival Village, the Signature Events and the Restaurant Series.",
    href: "/whats-on/noosa-food-and-wine-festival",
    checked: "5 December 2026",
    what: [
      "The Noosa Food & Wine Festival runs from Thursday 17 June to Sunday 20 June 2027, across three programmes: the Festival Village, the Signature Events and the Restaurant Series.",
      "The Festival Village is the one-day hub, with bars, eateries and a culinary stage. The Signature Events are the long lunches and the evenings, and the Restaurant Series puts the festival inside the shire's own kitchens.",
      "The organiser publishes the programme and the tickets. The 2027 Signature Events programme is announced in February 2027, so the page you want now is the organiser's rather than ours.",
      "June is the quiet month for the beaches and the busy one for the restaurants. If you are coming for the festival, book the table before you book the room.",
    ],
    facts: {
      title: "The facts",
      rows: [
        { label: "Dates", value: "17–20 June 2027" },
        { label: "Organiser", value: "Noosa Food & Wine Festival" },
        { label: "Programmes", value: "Festival Village, Signature Events, Restaurant Series" },
        { label: "Programme detail", value: "The 2027 Signature Events are announced in February 2027" },
        { label: "Price", value: "On the organiser's page" },
      ],
    },
    sources: [
      { label: "Noosa Food & Wine Festival", href: "https://noosafoodandwine.com.au/" },
      {
        label: "Visit Noosa — Noosa Food & Wine Festival",
        href: "https://www.visitnoosa.com.au/events/noosa-food-wine-festival",
      },
    ],
  },
  {
    slug: "noosa-enduro",
    name: "Noosa Enduro",
    date: "2027-06-26",
    endDate: "2027-06-27",
    organiser: "Noosa Enduro",
    organiserHref: "https://noosaenduro.com.au/",
    place: "The Noosa hinterland",
    photo: photo("wildCooroyClockRoundabout"),
    oneLine:
      "Two days of mountain biking, gravel riding and trail running on the forest roads behind the beaches.",
    href: "/whats-on/noosa-enduro",
    checked: "5 December 2026",
    what: [
      "The Noosa Enduro runs across two days in June, on the forest roads, the trails and the back roads of the hinterland. It brings mountain biking, gravel riding and trail running together in one weekend.",
      "The organiser lists a 100-kilometre classic, a 60, a 30, an adventure gravel ride, a kids' enduro and two trail runs. Entries for 2027 open through the organiser's own page.",
      "The event exists because of the country behind the beaches. The hinterland towns, the gravel roads and the bush are the part of the shire most visitors never see, and this is the weekend that puts them on the map.",
      "The organiser publishes the road impacts for the weekend, which is worth reading if you are driving in the hinterland on those days.",
    ],
    facts: {
      title: "The facts",
      rows: [
        { label: "Dates", value: "26–27 June 2027" },
        { label: "Organiser", value: "Noosa Enduro" },
        { label: "Where", value: "The Noosa hinterland" },
        { label: "Disciplines", value: "Mountain biking, gravel riding, trail running" },
        { label: "Price", value: "On the organiser's page" },
      ],
    },
    sources: [
      { label: "Noosa Enduro", href: "https://noosaenduro.com.au/" },
      { label: "Visit Noosa — Noosa Enduro", href: "https://www.visitnoosa.com.au/events/noosa-enduro" },
    ],
  },
  {
    slug: "noosa-alive",
    name: "NOOSA alive!",
    date: "2027-07-30",
    endDate: "2027-08-08",
    organiser: "NOOSA alive!",
    organiserHref: "https://www.noosaalive.com.au/",
    place: "Venues across Noosa",
    photo: photo("townNoosaHeadsboardwalk"),
    oneLine:
      "Ten days of opera, theatre, music, literature and conversation across the shire, in the middle of winter.",
    href: "/whats-on/noosa-alive",
    checked: "5 December 2026",
    what: [
      "NOOSA alive! runs from Friday 30 July to Sunday 8 August 2027, and 2027 is the festival's twenty-fifth year. It is ten days of opera, ballet, theatre, cabaret, literature, conversation and music.",
      "The events are spread across the shire rather than held in one venue: local restaurants, theatres and outdoor spaces all take part. The organiser publishes the programme and the tickets.",
      "The 2027 edition is held two weeks later than previous years, which is worth knowing if you are booking from a memory of an earlier one.",
      "Winter is the right season for it. The days are clear, the evenings are cool, and the shire is quieter than it is in January.",
    ],
    facts: {
      title: "The facts",
      rows: [
        { label: "Dates", value: "30 July – 8 August 2027" },
        { label: "Organiser", value: "NOOSA alive!" },
        { label: "Where", value: "Venues across Noosa" },
        { label: "Edition", value: "The twenty-fifth, and two weeks later than previous years" },
        { label: "Price", value: "On the organiser's page" },
      ],
    },
    sources: [
      { label: "NOOSA alive!", href: "https://www.noosaalive.com.au/" },
      { label: "Visit Noosa — NOOSA alive!", href: "https://www.visitnoosa.com.au/events/noosa-alive" },
    ],
  },
  {
    slug: "noosa-country-show",
    name: "Noosa Country Show",
    date: "2027-09-10",
    endDate: "2027-09-11",
    organiser: "Noosa A.H. & I. Society",
    organiserHref: "https://www.noosashowsociety.org.au/",
    place: "Pomona Showgrounds, Pomona",
    photo: photo("wildPomonaHotel"),
    oneLine:
      "Two days of country show at the Pomona Showgrounds, run by the society that has run it since 1909.",
    href: "/whats-on/noosa-country-show",
    checked: "5 December 2026",
    what: [
      "The Noosa Country Show runs on Friday 10 and Saturday 11 September 2027 at the Pomona Showgrounds. The society that runs it, the Noosa Agricultural, Horticultural and Industrial Society, was established in 1909.",
      "It is a country show in the older sense: produce, livestock, crafts and the local competition that goes with them. The society publishes the schedule and the entry information.",
      "Pomona is the reason to go. The town sits in the hinterland under Mount Cooroora, and the show is the one weekend of the year when the shire's country side is the main event rather than the drive past.",
      "If you are coming from the coast, the drive is the part to plan. The hinterland roads are slower than the highway, and the show is a day rather than an hour.",
    ],
    facts: {
      title: "The facts",
      rows: [
        { label: "Dates", value: "10–11 September 2027" },
        { label: "Organiser", value: "Noosa A.H. & I. Society" },
        { label: "Where", value: "Pomona Showgrounds, 26 Exhibition Street, Pomona" },
        { label: "History", value: "The society was established in 1909" },
        { label: "Price", value: "On the organiser's page" },
      ],
    },
    sources: [
      { label: "Noosa Show Society", href: "https://www.noosashowsociety.org.au/" },
      { label: "Visit Noosa — events calendar", href: "https://www.visitnoosa.com.au/noosa-events-calendar" },
    ],
  },
];

export const EVENT_SLUGS = EVENTS.map((event) => event.slug);

export function getEvent(slug: string): EventRecord | undefined {
  return EVENTS.find((event) => event.slug === slug);
}

/** Four other events, for the block at the foot of an event page. */
export function otherEvents(slug: string, count = 4): EventRecord[] {
  return EVENTS.filter((event) => event.slug !== slug).slice(0, count);
}

/* ────────────────────────────────────────────────────────────────
 * Recurring events — never mixed into the dated list (E-4)
 * ──────────────────────────────────────────────────────────────── */

export type RecurringEvent = {
  slug: string;
  name: string;
  /** The recurrence as the operator publishes it. No hours. */
  when: string;
  where: string;
  operator: string;
  /** The operator's own page, or the official listing that carries it. */
  href: string;
  oneLine: string;
};

export const RECURRING: RecurringEvent[] = [
  {
    slug: "noosa-farmers-market",
    name: "Noosa Farmers Market",
    when: "Every Sunday",
    where: "Noosa AFL Club, Weyba Road, Noosaville",
    operator: "Noosa Farmers Market",
    href: "https://noosafarmersmarket.com.au/",
    oneLine: "Produce, bread, flowers and coffee under the gum trees at Noosaville.",
  },
  {
    slug: "original-eumundi-markets",
    name: "The Original Eumundi Markets",
    when: "Every Wednesday and Saturday",
    where: "Memorial Drive, Eumundi",
    operator: "The Original Eumundi Markets",
    href: "https://eumundimarkets.com.au/",
    oneLine: "The largest of the shire's markets, in the hinterland town of Eumundi.",
  },
  {
    slug: "eumundi-square-markets",
    name: "Eumundi Square Markets",
    when: "Wednesday, Friday and Saturday",
    where: "1–8 Napier Road, Eumundi",
    operator: "Eumundi Square",
    href: "https://iloveeumundimarkets.com/",
    oneLine: "Boutique shops and food on the other side of Eumundi, open three days a week.",
  },
  {
    slug: "peregian-beach-markets",
    name: "Peregian Beach Markets",
    when: "First and third Sunday of the month",
    where: "Kingfisher Park, Kingfisher Parade, Peregian Beach",
    operator: "Peregian Beach Markets",
    href: "https://www.visitnoosa.com.au/markets",
    oneLine: "A beachside market of makers and collectors, beside the patrolled beach.",
  },
  {
    slug: "noosa-marina-markets",
    name: "Noosa Marina Markets",
    when: "Second and fourth Sunday of the month",
    where: "Noosa Marina, Parkyn Court, Tewantin",
    operator: "Noosa Marina",
    href: "https://www.visitnoosa.com.au/markets",
    oneLine: "Arts, produce and live music on the river at Tewantin, a ferry ride from Hastings Street.",
  },
  {
    slug: "noosa-twilight-markets",
    name: "Noosa Twilight Markets",
    when: "First Saturday of the month, in the evening",
    where: "Noosa Marina, Parkyn Court, Tewantin",
    operator: "Noosa Marina",
    href: "https://www.visitnoosa.com.au/markets",
    oneLine: "The same waterfront, after dark, with street food and music.",
  },
  {
    slug: "pomona-country-markets",
    name: "Pomona Country Markets",
    when: "Every Saturday",
    where: "Stan Topper Park, Pomona",
    operator: "Pomona Country Markets",
    href: "https://www.visitnoosa.com.au/markets",
    oneLine: "Crafts and produce at the foot of Mount Cooroora, in the hinterland.",
  },
  {
    slug: "kin-kin-creation-markets",
    name: "Kin Kin Creation Markets",
    when: "First Sunday of the month",
    where: "Main Street, Kin Kin",
    operator: "Kin Kin Creation Markets",
    href: "https://www.visitnoosa.com.au/markets",
    oneLine: "Ceramics, produce and secondhand goods on the main street of a small town.",
  },
];

export const RECURRING_SOURCES: Source[] = [
  { label: "Visit Noosa — markets", href: "https://www.visitnoosa.com.au/markets" },
  { label: "The Original Eumundi Markets", href: "https://eumundimarkets.com.au/" },
  { label: "Eumundi Square", href: "https://iloveeumundimarkets.com/" },
];

/** The recurring page's own slug, served by the same route as an event. */
export const RECURRING_SLUG = "markets";
