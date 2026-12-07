/**
 * The practical pages: getting here, getting around, parking, access, dogs,
 * safety, seasons and the live views.
 *
 * These are the pages most likely to be wrong and the ones no reference site
 * maintains. Each one carries the date a person last checked it, the date the
 * next check is due, and a link to the authority that owns the information.
 *
 * House rules this file keeps:
 *   - no fares, no fees, no timetables, no opening hours, no phone numbers
 *   - no rule paraphrased into a different rule; the authority is quoted or linked
 *   - no live alert restated; the authority holds the current part
 *   - every photograph is referenced by key, so a caption change in the
 *     library changes the page
 */

import { ALL_PHOTOS, type LibraryPhoto } from "@/data/photo-index";
import type { Source } from "@/components/site/types";

export type { Source };

function photo(key: string): LibraryPhoto {
  const record = ALL_PHOTOS[key];
  if (!record) throw new Error(`practical.ts: unknown photograph key "${key}"`);
  return record;
}

export type PracticalFact = { label: string; value: string };

export type Practical = {
  slug: string;
  /** The short label an index or a navigation uses. */
  name: string;
  eyebrow: string;
  /** The h1. */
  title: string;
  /** One sentence, set at B1. */
  standfirst: string;
  heroPhoto: LibraryPhoto;
  /** The answer, in paragraphs. */
  answer: string[];
  /** One or two photographs that show the thing itself. */
  figures: LibraryPhoto[];
  facts: { title: string; rows: PracticalFact[] };
  checklist: { title: string; items: string[] };
  alert: { authority: string; href: string; what: string; looked: string };
  /** Three things people get wrong. */
  wrong: { heading: string; body: string }[];
  /** Question and answer pairs, where a page is a list of questions. */
  faqs?: { q: string; a: string; source?: Source }[];
  /** The one hand-written note on the page. */
  note: { accent: string; body: string };
  sources: Source[];
  /** The date a person last read this page against its sources. */
  checked: string;
  /** When the next check is due. Safety and access every 90 days, parking
   *  every 180, seasons annually. */
  nextCheck: string;
};

/** The short form an index card needs. */
export type PracticalSummary = {
  slug: string;
  name: string;
  standfirst: string;
  heroPhoto: LibraryPhoto;
};

export const PRACTICAL: Practical[] = [
  {
    slug: "getting-here",
    name: "Getting here",
    eyebrow: "Plan",
    title: "Getting here",
    standfirst:
      "Noosa is the last stop on the Bruce Highway north of Brisbane. The turn-off at Eumundi is the one to know.",
    heroPhoto: photo("wildMountTinbeerwah"),
    answer: [
      "By road the route is the Bruce Highway north from Brisbane, then the Eumundi–Noosa road down to the coast. Queensland publishes road closures and conditions live, and that page is the one to check before you leave.",
      "By air, Sunshine Coast Airport at Marcoola is the closest, and Brisbane Airport is the bigger gateway with the longer drive behind it. Neither airport sits in Noosa, so the last part of the trip is always by road.",
      "By rail, the North Coast line stops at Nambour and Cooroy, and buses carry you the rest of the way. Translink plans the train and bus legs together, which is the part people get wrong when they book them separately.",
      "We publish no fares and no timetables. Both change, and the operator that runs the service is the only authority on them. Where a fare would sit, this page links the place that publishes it.",
      "School holidays are set by the Queensland Department of Education, and they decide how busy the road is. If you are driving in on the first day of a holiday, the calendar is worth reading before you choose a departure time.",
    ],
    figures: [photo("townNoosaBusStation")],
    facts: {
      title: "The shape of the trip",
      rows: [
        { label: "By road", value: "Bruce Highway, then the Eumundi–Noosa road" },
        { label: "Nearest airport", value: "Sunshine Coast Airport, Marcoola" },
        { label: "Bigger gateway", value: "Brisbane Airport, with a longer drive" },
        { label: "By rail", value: "North Coast line, stopping at Nambour and Cooroy" },
        { label: "By bus", value: "Translink Sunshine Coast network" },
      ],
    },
    checklist: {
      title: "Before you leave",
      items: [
        "Check the live road conditions rather than a route you remember.",
        "Check the Queensland school-holiday dates before you pick a day.",
        "Plan the last leg from the airport or the station before you book the first one.",
      ],
    },
    alert: {
      authority: "QLD Traffic",
      href: "https://qldtraffic.qld.gov.au/",
      what: "closures, incidents and road conditions across Queensland",
      looked: "5 December 2026",
    },
    wrong: [
      {
        heading: "Treating Noosa as a suburb of Brisbane",
        body: "It is a shire of its own, with the river, the headland and the hinterland villages inside it. The drive is the part you book time for.",
      },
      {
        heading: "Expecting a train to the beach",
        body: "The line stops inland at Nambour and Cooroy. The last part of the trip is a bus or a car, and the connection is the part to plan.",
      },
      {
        heading: "Arriving with a fare in mind",
        body: "Fares and timetables change. The operator's page holds the current ones, and we link it rather than copy it.",
      },
    ],
    note: {
      accent: "The turn-off",
      body: "Miss the Eumundi turn-off and you are on the highway to Gympie. It is the one junction to know.",
    },
    sources: [
      { label: "QLD Traffic — live road conditions", href: "https://qldtraffic.qld.gov.au/" },
      { label: "Translink — plan your journey", href: "https://translink.com.au/plan-your-journey" },
      { label: "Sunshine Coast Airport", href: "https://www.sunshinecoastairport.com.au/" },
      {
        label: "Queensland Department of Education — future school dates",
        href: "https://education.qld.gov.au/about-us/calendar/future-dates",
      },
    ],
    checked: "5 December 2026",
    nextCheck: "5 June 2027",
  },
  {
    slug: "getting-around",
    name: "Getting around",
    eyebrow: "Plan",
    title: "Getting around",
    standfirst:
      "The shire is spread along the river and the coast. A car does most of the work, and the ferry and the bus do the rest.",
    heroPhoto: photo("townNoosaFerryon"),
    answer: [
      "The Noosa Ferry crosses the river between the marina at Tewantin and Hastings Street. It is the one piece of public transport here that feels like part of the visit rather than a commute, and the operator publishes its own timetable and fares.",
      "Translink runs the Sunshine Coast bus network, including the route up the hill out of Noosa Heads. The bus station sits at the top of town, a short walk from Hastings Street, which is why the bus works for the beach and not for the hinterland.",
      "On foot, Hastings Street, Main Beach and the boardwalk behind it are one continuous walk. The coastal walk in Noosa National Park starts at the headland end of the beach, and it is the reason most people leave the car behind for a morning.",
      "A car is still the practical answer for the river towns and the hinterland villages. Parking is the constraint rather than the driving, and the parking page covers the part that goes wrong.",
      "We publish no fares, no timetables and no hire rates. Each belongs to the operator that sets it, and each changes without notice.",
    ],
    figures: [photo("townNoosaFerryon2")],
    facts: {
      title: "How the shire connects",
      rows: [
        { label: "Ferry", value: "Noosa Ferry, between the Tewantin marina and Hastings Street" },
        { label: "Bus", value: "Translink Sunshine Coast network" },
        { label: "On foot", value: "Hastings Street, Main Beach and the boardwalk behind it" },
        { label: "Coastal walk", value: "Starts at the headland end of Main Beach" },
        { label: "By car", value: "The practical answer for the river towns and the hinterland" },
      ],
    },
    checklist: {
      title: "Before you set off",
      items: [
        "Check the ferry operator's timetable before you build a day around it.",
        "Check the bus route for the leg you need, not the one you remember.",
        "Check the park alerts before you walk, because a closed track is closed for a reason.",
      ],
    },
    alert: {
      authority: "Queensland Parks and Wildlife Service",
      href: "https://parks.qld.gov.au/park-alerts",
      what: "closures, alerts and conditions for Noosa National Park",
      looked: "5 December 2026",
    },
    wrong: [
      {
        heading: "Assuming you can walk the shire",
        body: "The villages are a drive apart. The walkable part is Noosa Heads itself, from the river to the headland.",
      },
      {
        heading: "Treating the ferry as a bus",
        body: "It is a small passenger ferry with its own timetable and its own fares. Check it before you plan a day around it.",
      },
      {
        heading: "Driving between Hastings Street and Main Beach",
        body: "They are a short walk apart, and the car parks at both ends are the ones that fill first.",
      },
    ],
    note: {
      accent: "Leave the car",
      body: "The coastal walk is the reason to leave the car behind. The track starts where the beach ends.",
    },
    sources: [
      { label: "Noosa Ferry", href: "https://www.noosaferry.com.au/" },
      { label: "Translink — plan your journey", href: "https://translink.com.au/plan-your-journey" },
      { label: "QPWS — park alerts", href: "https://parks.qld.gov.au/park-alerts" },
    ],
    checked: "5 December 2026",
    nextCheck: "5 June 2027",
  },
  {
    slug: "parking",
    name: "Parking",
    eyebrow: "Plan",
    title: "Parking",
    standfirst:
      "Parking is the part of the day most likely to go wrong. The council sets the time limits and the fees, and it publishes both.",
    heroPhoto: photo("townHastingsStreetNoosa"),
    answer: [
      "On-street parking on Hastings Street is minimal and time-limited, and the sign at the bay is the authority. Noosa Shire Council publishes the parking regulations and the car parks it runs, including the time limits that apply to each.",
      "The car parks in Noosa Heads are signed for a maximum stay, and the council states that the restrictions are enforced. Read the sign at the bay rather than the one at the entrance, because the two do not always agree.",
      "The fees and the time limits change. We do not print them, because a fee copied into a guide is out of date the day the council changes it. The council's fees and charges register holds the current figures.",
      "If you are staying more than a day, the practical answer is to leave the car where you are staying and walk. Hastings Street, Main Beach and the boardwalk are a few minutes apart on foot.",
      "The river towns and the hinterland villages have their own parking, and the council's car park list covers the whole shire rather than Noosa Heads alone.",
    ],
    figures: [photo("townHastingsStreetNoosa2")],
    facts: {
      title: "Who decides what",
      rows: [
        { label: "Authority", value: "Noosa Shire Council" },
        { label: "What it publishes", value: "Parking regulations, car parks, and a fees and charges register" },
        { label: "Hastings Street", value: "On-street parking, minimal and time-limited" },
        { label: "Enforcement", value: "The council states that the time limits are enforced" },
        { label: "The sign that counts", value: "The one at the bay, not the one at the entrance" },
      ],
    },
    checklist: {
      title: "Before you park",
      items: [
        "Read the sign at the bay, including the maximum stay.",
        "Check the council's car park list for the one you are heading to.",
        "Keep the fees register link if you need the current rate rather than a remembered one.",
      ],
    },
    alert: {
      authority: "Noosa Shire Council",
      href: "https://www.noosa.qld.gov.au/Community/Local-Laws/Parking-Regulations",
      what: "the parking regulations and the car parks it runs",
      looked: "5 December 2026",
    },
    wrong: [
      {
        heading: "Assuming the first car park you see is the right one",
        body: "The car parks in Noosa Heads carry different limits. The sign at the bay is the one that counts.",
      },
      {
        heading: "Expecting a fee printed here",
        body: "Fees change and we do not print them. The council's register holds the current ones.",
      },
      {
        heading: "Driving between the street and the beach",
        body: "They are a short walk apart. The drive is the part that costs you the time.",
      },
    ],
    note: {
      accent: "The sign at the bay",
      body: "The sign at the entrance tells you the car park exists. The sign at the bay tells you the rule.",
    },
    sources: [
      {
        label: "Noosa Shire Council — parking regulations",
        href: "https://www.noosa.qld.gov.au/Community/Local-Laws/Parking-Regulations",
      },
      {
        label: "Noosa Shire Council — car parks",
        href: "https://www.noosa.qld.gov.au/Community/Local-Laws/Parking-Regulations/Car-Parks",
      },
      {
        label: "Noosa Shire Council — fees and charges register",
        href: "https://www.noosa.qld.gov.au/About-Council/Fees-and-charges-register",
      },
    ],
    checked: "5 December 2026",
    nextCheck: "5 June 2027",
  },
  {
    slug: "accessibility",
    name: "Access",
    eyebrow: "Plan",
    title: "Access and mobility",
    standfirst:
      "The word accessible is not standardised, so this page names the specific things: the beach mat, the beach wheelchair, and the questions worth asking a property.",
    heroPhoto: photo("beachNoosaHeadsMain4"),
    answer: [
      "Noosa Main Beach has an all-abilities beach mat, and a beach wheelchair is available for hire through the Noosa Visitor Information Centre on Hastings Street. Both are worth confirming before you rely on them, because hire arrangements change.",
      "The beach wheelchair comes with a second set of wheels for off-road ground, which is what makes the national park tracks possible rather than the sand alone.",
      "The word accessible is not standardised. Ask for the specific thing you need: step-free entry, door and bathroom clearances, whether the lift reaches your floor, and the width and surface of the path from the car park.",
      "The boardwalk behind Main Beach is the flat way to see the bay, and it is the part of the foreshore most people can use without a step.",
      "Where a page says accessible without naming the thing, treat it as an unanswered question. We say what we have not verified rather than guess at it.",
    ],
    figures: [photo("townNoosaHeadsboardwalk")],
    facts: {
      title: "What exists, and who runs it",
      rows: [
        { label: "Beach mat", value: "An all-abilities mat on Noosa Main Beach" },
        { label: "Beach wheelchair", value: "Hire through the Noosa Visitor Information Centre, Hastings Street" },
        { label: "Second set of wheels", value: "Off-road, for the national park tracks" },
        { label: "The flat option", value: "The boardwalk behind Main Beach" },
        { label: "What to ask for", value: "Step-free entry, clearances, lift, path width" },
      ],
    },
    checklist: {
      title: "Questions worth asking",
      items: [
        "Is the entry step-free, and how many steps are on the way to it?",
        "What are the door and bathroom clearances?",
        "Does the lift reach the floor you are booking?",
        "How far is the path from the car park, and is it level?",
      ],
    },
    alert: {
      authority: "Visit Noosa",
      href: "https://www.visitnoosa.com.au/accessible-noosa-holiday",
      what: "the current hire arrangements for the beach wheelchair and the mat",
      looked: "5 December 2026",
    },
    wrong: [
      {
        heading: "Trusting the word accessible",
        body: "It is not standardised. Ask for the specific thing you need and get the answer in writing.",
      },
      {
        heading: "Assuming the mat is at every beach",
        body: "The mat is at Noosa Main Beach. The other beaches have their own access, and each is worth checking.",
      },
      {
        heading: "Leaving the wheelchair to the last day",
        body: "The hire runs through the Visitor Information Centre, and the arrangement is theirs to confirm.",
      },
    ],
    note: {
      accent: "Name the thing",
      body: "Ask for the specific thing you need. A property that answers precisely is a property that has measured.",
    },
    sources: [
      { label: "Visit Noosa — Accessible Noosa", href: "https://www.visitnoosa.com.au/accessible-noosa-holiday" },
      {
        label: "Noosa Shire Council — parks and facilities",
        href: "https://www.noosa.qld.gov.au/Services-and-Facilities/Parks-and-Facilities",
      },
      {
        label: "Noosa Shire Council — the Main Beach access mat",
        href: "https://www.noosa.qld.gov.au/About-Council/News-and-publications/Media-releases/2022/Access-mat-ensures-everyone-can-enjoy-a-trip-to-the-beach",
      },
    ],
    checked: "5 December 2026",
    nextCheck: "5 March 2027",
  },
  {
    slug: "pets",
    name: "Dogs",
    eyebrow: "Plan",
    title: "Dogs",
    standfirst:
      "Noosa is a dog-friendly shire with one hard boundary: the national park. The council sets the leash rules and publishes the off-leash areas.",
    heroPhoto: photo("townHastingsStreetNoosa2"),
    answer: [
      "Noosa Shire Council's rule is that dogs must be leashed in public areas, except in the shire's designated off-leash areas, where owners must still supervise them. The council publishes the list and the maps, and it has installed new signs along the eastern beaches.",
      "Dogs are not permitted in Noosa National Park. That is a Queensland Parks and Wildlife Service rule rather than a council one, and it covers the coastal walk, the bays and the inland tracks. Assistance dogs are the exception.",
      "The beach rules differ along the coast, and the sign at each access is the authority. The council's local law sets the designated areas, and the maps are part of that law rather than a guide to it.",
      "We do not list the off-leash areas here. The council publishes them, and a list copied into a guide goes stale the moment it changes.",
      "If you are booking accommodation with a dog, ask the property directly. Pet-friendly is not a standard, and the conditions differ from one property to the next.",
    ],
    figures: [photo("beachWalkalongWallum")],
    facts: {
      title: "The rules, and who sets them",
      rows: [
        { label: "Council rule", value: "Leashed in public areas, except the designated off-leash areas" },
        { label: "Off-leash areas", value: "Designated and mapped by the council; twelve sites across the shire in 2026" },
        { label: "National park", value: "Dogs not permitted; assistance dogs excepted" },
        { label: "The sign that counts", value: "The one at the beach access" },
        { label: "Accommodation", value: "Ask the property; pet-friendly is not a standard" },
      ],
    },
    checklist: {
      title: "Before you take the dog",
      items: [
        "Check the council's off-leash list and maps rather than a remembered beach.",
        "Read the sign at the beach access, because the rule changes along the coast.",
        "Leave the dog behind for the national park; the rule protects the wildlife the park exists for.",
        "Ask the property about fencing, the number of dogs and its own conditions.",
      ],
    },
    alert: {
      authority: "Noosa Shire Council",
      href: "https://www.noosa.qld.gov.au/Community/Animals-and-Pets/Dogs",
      what: "the leash rules and the designated off-leash areas",
      looked: "5 December 2026",
    },
    wrong: [
      {
        heading: "Treating the whole coast as one rule",
        body: "The off-leash areas are designated and mapped, and the sign at each access is the authority.",
      },
      {
        heading: "Taking the dog on the coastal walk",
        body: "Noosa National Park does not permit dogs. The rule is about the wildlife the park exists for.",
      },
      {
        heading: "Assuming pet-friendly means the same thing everywhere",
        body: "It does not. Ask the property about fencing, bedding, the number of dogs and the cleaning fee.",
      },
    ],
    note: {
      accent: "The park is the line",
      body: "Dogs are welcome in the shire and not in the national park. That is the one boundary to know before you arrive.",
    },
    sources: [
      { label: "Noosa Shire Council — dogs", href: "https://www.noosa.qld.gov.au/Community/Animals-and-Pets/Dogs" },
      {
        label: "Noosa Shire Council — new signs remind dog owners to play by the rules",
        href: "https://www.noosa.qld.gov.au/About-Council/News-and-publications/Media-releases/2026/New-signs-remind-dog-owners-to-play-by-the-rules",
      },
      {
        label: "Subordinate Local Law No 2 (Animal Management) 2015",
        href: "https://www.noosa.qld.gov.au/files/assets/public/v/1/community/documents/local-laws/subordinate_local_law_no_2__animal_management__2015.pdf",
      },
      { label: "QPWS — dogs and pets", href: "https://parks.qld.gov.au/before-you-visit/dogs-and-pets" },
    ],
    checked: "5 December 2026",
    nextCheck: "5 March 2027",
  },
  {
    slug: "safety",
    name: "Safety",
    eyebrow: "Plan",
    title: "Safety",
    standfirst:
      "The flags on the beach are the authority, not this page. Here is what each authority publishes, and where to read it today.",
    heroPhoto: photo("beachNoosaHeadsSLSC2"),
    answer: [
      "Swim between the red and yellow flags on a patrolled beach. The flags move with the conditions, and the patrol standing on the beach is the authority on the day.",
      "Surf Life Saving Queensland publishes the patrol status, and Beachsafe publishes the hazards and the facilities for each patrolled beach. Both are worth reading before you swim rather than after.",
      "The Noosa River bar is a separate decision. Marine Safety Queensland publishes the bar-crossing conditions, and that bulletin is the one to read before you take a boat out.",
      "The national park has its own alerts. Queensland Parks and Wildlife Service publishes the closures and the conditions, and a closed track is closed for a reason.",
      "Sun and heat are the everyday risk. The UV index sits on our surf and weather page beside its source and the time of the fetch, and the Cancer Council's SunSmart thresholds are the ones the authorities use.",
      "This page does not restate a live alert. An alert copied into a guide is wrong by the time you read it, and the authority holds the current one.",
    ],
    figures: [photo("beachNoosaHeadsSLSC")],
    facts: {
      title: "Who owns which answer",
      rows: [
        { label: "On the beach", value: "Swim between the flags; the patrol is the authority" },
        { label: "Patrol status", value: "Surf Life Saving Queensland" },
        { label: "Beach hazards", value: "Beachsafe, per patrolled beach" },
        { label: "River bar", value: "Marine Safety Queensland bar crossings bulletin" },
        { label: "National park", value: "QPWS park alerts" },
        { label: "UV", value: "The live index on our surf and weather page" },
      ],
    },
    checklist: {
      title: "Before you swim or launch",
      items: [
        "Look at the flags on the beach, not the ones you remember from yesterday.",
        "Check the patrol status and the hazards for the beach you are going to.",
        "Read the bar-crossing bulletin if you are taking a boat out.",
        "Check the park alerts if you are walking in the national park.",
      ],
    },
    alert: {
      authority: "Beachsafe",
      href: "https://beachsafe.org.au/",
      what: "the hazards, the facilities and the patrol status for each patrolled beach",
      looked: "5 December 2026",
    },
    wrong: [
      {
        heading: "Swimming where the flags are not",
        body: "The patrol sets the flags for the conditions in front of them. Outside them, nobody is watching.",
      },
      {
        heading: "Reading a surf report as a safety clearance",
        body: "A swell height says nothing about the sandbar or the rip. The flags do.",
      },
      {
        heading: "Treating the bar as a river",
        body: "The bar is a sea crossing with its own bulletin, and Marine Safety Queensland publishes it.",
      },
    ],
    note: {
      accent: "The flags win",
      body: "If this page and the flags disagree, the flags are right. They are set by people standing on the sand.",
    },
    sources: [
      { label: "Beachsafe", href: "https://beachsafe.org.au/" },
      { label: "Surf Life Saving Queensland", href: "https://www.lifesaving.com.au/" },
      {
        label: "Marine Safety Queensland — bar crossings",
        href: "https://www.msq.qld.gov.au/Safety/Bar-crossings-and-coastal-conditions",
      },
      { label: "QPWS — park alerts", href: "https://parks.qld.gov.au/park-alerts" },
      { label: "BOM — coastal forecast", href: "https://www.bom.gov.au/qld/forecasts/coastal.shtml" },
    ],
    checked: "5 December 2026",
    nextCheck: "5 March 2027",
  },
  {
    slug: "seasons",
    name: "Seasons",
    eyebrow: "Plan",
    title: "Seasons",
    standfirst:
      "The school holidays decide how busy Noosa is. The weather decides what you do with the day. They are two different calendars.",
    heroPhoto: photo("beachSunsetoverNoosa"),
    answer: [
      "The Queensland Department of Education sets the school-holiday dates, and they are the single biggest driver of how busy the shire is. Read the calendar before you book rather than after.",
      "The wetter half of the year here is the warmer one, and the Bureau of Meteorology publishes the rainfall and temperature averages that show it. We do not copy the numbers, because the averages are revised and the season you are in is the one that matters.",
      "Winter is the dry, clear season, with the coldest water of the year and the shortest days. The sun and moon times are on our surf and weather page, computed for Noosa Heads.",
      "Summer is the storm season, and the river can rise quickly after heavy rain. The Bureau of Meteorology publishes the flood warnings for the Noosa River, and that page is the one to check on a wet day.",
      "If you want the shire at its quietest, the weeks outside the school holidays in the middle of the year are the ones. That is a pattern rather than a promise, and the calendar is the authority.",
    ],
    figures: [photo("waterNoosaRiverupstream")],
    facts: {
      title: "The two calendars",
      rows: [
        { label: "School holidays", value: "Set by the Queensland Department of Education" },
        { label: "Climate", value: "Bureau of Meteorology averages and outlook" },
        { label: "Flood", value: "BOM flood warnings for the Noosa River" },
        { label: "Sun and moon", value: "Computed for Noosa Heads on the surf and weather page" },
        { label: "The quietest weeks", value: "Outside the school holidays, in the middle of the year" },
      ],
    },
    checklist: {
      title: "Before you book",
      items: [
        "Check the school-holiday dates for the weeks you are considering.",
        "Read the seasonal outlook rather than a forecast for a day you cannot control.",
        "Check the river warnings if you are travelling in the wet months.",
      ],
    },
    alert: {
      authority: "Queensland Department of Education",
      href: "https://education.qld.gov.au/about-us/calendar/future-dates",
      what: "the school-holiday dates for the years ahead",
      looked: "5 December 2026",
    },
    wrong: [
      {
        heading: "Booking by the month",
        body: "The school holidays cut across the months, and they are what fill the town.",
      },
      {
        heading: "Expecting July to feel like January",
        body: "The two halves of the year are different seasons here. Pack for the one you are in.",
      },
      {
        heading: "Reading a long-range outlook as a promise",
        body: "An outlook is a probability. The forecast for the week is what decides the day.",
      },
    ],
    note: {
      accent: "Two calendars",
      body: "One decides the crowd and the other decides the day. Book with the first and pack for the second.",
    },
    sources: [
      {
        label: "Queensland Department of Education — future school dates",
        href: "https://education.qld.gov.au/about-us/calendar/future-dates",
      },
      { label: "Bureau of Meteorology — Queensland", href: "https://www.bom.gov.au/qld/" },
      { label: "BOM — flood warnings", href: "https://www.bom.gov.au/qld/flood/" },
    ],
    checked: "5 December 2026",
    nextCheck: "5 December 2027",
  },
  {
    slug: "faq",
    name: "Questions we get asked",
    eyebrow: "Plan",
    title: "Questions we get asked",
    standfirst:
      "The questions that arrive most often, each answered by the authority that owns the answer rather than by us.",
    heroPhoto: photo("beachNoosaHeadsMain3"),
    answer: [
      "Most of the questions that arrive here are practical ones, and most of them have an authority behind them. This page collects the ones that come up most, with the page that holds the current answer.",
      "Where a fee, a fare or a date would sit, we link the body that publishes it. A number copied into a guide is out of date the day it changes, and a reader cannot tell which day that was.",
      "If your question is not here, the contact page takes it. A question that arrives twice usually belongs on this page.",
    ],
    figures: [photo("beachNoosaHeadsSLSC5")],
    facts: {
      title: "Where each answer lives",
      rows: [
        { label: "Visas", value: "The Australian Government publishes the requirements" },
        { label: "Beach safety", value: "Surf Life Saving Queensland and Beachsafe" },
        { label: "Roads", value: "QLD Traffic publishes conditions live" },
        { label: "Dogs", value: "Noosa Shire Council, and QPWS for the national park" },
        { label: "Parking fees", value: "The council's fees and charges register" },
      ],
    },
    checklist: {
      title: "Before you ask us",
      items: [
        "Check whether the answer is a fee, a fare or a date. Those live with the authority.",
        "Look at the page's own sources, which are listed at the foot of every page here.",
        "Send the page address with the question, so we can fix the page and not just the reply.",
      ],
    },
    alert: {
      authority: "QLD Traffic",
      href: "https://qldtraffic.qld.gov.au/",
      what: "live road conditions and closures across Queensland",
      looked: "5 December 2026",
    },
    wrong: [
      {
        heading: "Asking a guide for a price",
        body: "A price is the authority's to set and to change. The council, the operator and the government each publish their own, and ours would be a copy.",
      },
      {
        heading: "Assuming a rule is the same everywhere",
        body: "The beach rules change along the coast and the park rules are different again. The sign at the access is the authority.",
      },
      {
        heading: "Trusting a date without a year",
        body: "A day and a month with no year goes stale silently. Every date on this site carries a year and a check stamp.",
      },
    ],
    faqs: [
      {
        q: "Do I need a visa?",
        a: "Everyone except Australian and New Zealand citizens needs one, and the requirements depend on your nationality and the length of the stay. The Australian Government publishes the current list, and the airline will ask for it before you board.",
        source: {
          label: "Australian Government — visas",
          href: "https://immi.homeaffairs.gov.au/visas",
        },
      },
      {
        q: "How do I stay safe at the beach?",
        a: "Swim between the red and yellow flags on a patrolled beach. The flags move with the conditions, and the patrol on the sand is the authority on the day. Beachsafe publishes the hazards and the facilities for each patrolled beach.",
        source: { label: "Beachsafe", href: "https://beachsafe.org.au/" },
      },
      {
        q: "Where do I check road conditions?",
        a: "Queensland publishes closures, incidents and conditions live, and the Bureau of Meteorology publishes the warnings. Check both before a long drive rather than relying on a route you remember.",
        source: { label: "QLD Traffic", href: "https://qldtraffic.qld.gov.au/" },
      },
      {
        q: "Can I take my dog to the beach?",
        a: "The council's rule is that dogs must be leashed in public areas, except in the shire's designated off-leash areas, where owners must still supervise them. Dogs are not permitted in Noosa National Park at all, and assistance dogs are the exception. The dogs page holds both authorities.",
        source: {
          label: "Noosa Shire Council — dogs",
          href: "https://www.noosa.qld.gov.au/Community/Animals-and-Pets/Dogs",
        },
      },
      {
        q: "Where are the current parking fees?",
        a: "Noosa Shire Council publishes the parking regulations, the car parks it runs and a fees and charges register. We do not print the fees, because a fee in a guide is out of date the day the council changes it.",
        source: {
          label: "Noosa Shire Council — fees and charges register",
          href: "https://www.noosa.qld.gov.au/About-Council/Fees-and-charges-register",
        },
      },
    ],
    note: {
      accent: "Ask the authority",
      body: "Most of these questions have an owner. The owner is the one whose answer is current.",
    },
    sources: [
      { label: "Australian Government — visas", href: "https://immi.homeaffairs.gov.au/visas" },
      { label: "Beachsafe", href: "https://beachsafe.org.au/" },
      { label: "QLD Traffic", href: "https://qldtraffic.qld.gov.au/" },
      {
        label: "Noosa Shire Council — dogs",
        href: "https://www.noosa.qld.gov.au/Community/Animals-and-Pets/Dogs",
      },
      { label: "QPWS — dogs and pets", href: "https://parks.qld.gov.au/before-you-visit/dogs-and-pets" },
    ],
    checked: "5 December 2026",
    nextCheck: "5 June 2027",
  },
  {
    slug: "webcams",
    name: "Webcams",
    eyebrow: "Plan",
    title: "Webcams and live views",
    standfirst:
      "We do not re-host a feed we have no rights to. Each view below belongs to the operator who runs it, and the link goes to them.",
    heroPhoto: photo("beachNoosaHeadsbeach2"),
    answer: [
      "The public coastal cameras on this coast are run by the councils and the surf life saving movement, not by us. Each one is linked to its operator, with the operator's name beside it.",
      "Sunshine Coast Council publishes the coastal camera views for the beaches south of Noosa. The council's page is the source, and the camera positions change with the council's own program.",
      "Surf Life Saving Queensland publishes the patrol status, and Beachsafe publishes the hazards and the facilities for each patrolled beach. Neither is a camera, and both are more useful than one.",
      "The Bureau of Meteorology publishes the rainfall and the river heights for the Noosa River. On a wet day that page tells you more than a beach camera does.",
      "The live surf, tide, wind and UV numbers sit on our own surf and weather page, with the source and the time of the fetch beside each one.",
    ],
    figures: [photo("beachNoosaHeadsSLSC4")],
    facts: {
      title: "Who runs what",
      rows: [
        { label: "Coastal cameras", value: "Sunshine Coast Council" },
        { label: "Patrol status", value: "Surf Life Saving Queensland" },
        { label: "Beach hazards", value: "Beachsafe" },
        { label: "River heights", value: "Bureau of Meteorology" },
        { label: "Swell, wind, tide, UV", value: "Our surf and weather page, sourced and timestamped" },
      ],
    },
    checklist: {
      title: "Which one to open",
      items: [
        "The beach camera for the sand and the flags.",
        "Beachsafe for the hazards on the beach you are going to.",
        "The river heights after rain.",
        "Our surf and weather page for the numbers, with their sources.",
      ],
    },
    alert: {
      authority: "Sunshine Coast Council",
      href: "https://www.sunshinecoast.qld.gov.au/Environment/Rivers-and-coast",
      what: "the coastal camera views for the beaches it monitors",
      looked: "5 December 2026",
    },
    wrong: [
      {
        heading: "Expecting a Noosa Council camera on Main Beach",
        body: "The coastal cameras on this coast are published by Sunshine Coast Council. Check the operator rather than the beach.",
      },
      {
        heading: "Reading a still frame as the current conditions",
        body: "A frame is a moment. The flags and the patrol status are the authority.",
      },
      {
        heading: "Looking for a camera inside the park",
        body: "The park's live information is the alerts page rather than a camera.",
      },
    ],
    note: {
      accent: "Ask who runs it",
      body: "A camera belongs to the operator who paid for it and who maintains it. We link the operator, not the frame.",
    },
    sources: [
      {
        label: "Sunshine Coast Council — rivers and coast",
        href: "https://www.sunshinecoast.qld.gov.au/Environment/Rivers-and-coast",
      },
      { label: "Surf Life Saving Queensland", href: "https://www.lifesaving.com.au/" },
      { label: "Beachsafe", href: "https://beachsafe.org.au/" },
      { label: "BOM — flood warnings", href: "https://www.bom.gov.au/qld/flood/" },
    ],
    checked: "5 December 2026",
    nextCheck: "5 June 2027",
  },
];

export const PRACTICAL_SLUGS = PRACTICAL.map((entry) => entry.slug);

export function getPractical(slug: string): Practical | undefined {
  return PRACTICAL.find((entry) => entry.slug === slug);
}

export const PRACTICAL_SUMMARY: PracticalSummary[] = PRACTICAL.map((entry) => ({
  slug: entry.slug,
  name: entry.name,
  standfirst: entry.standfirst,
  heroPhoto: entry.heroPhoto,
}));

/** Four other practical pages, for the block at the foot of each one. */
export function otherPractical(slug: string, count = 4): PracticalSummary[] {
  return PRACTICAL_SUMMARY.filter((entry) => entry.slug !== slug).slice(0, count);
}
