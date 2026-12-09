/**
 * The four long-form guides, as /guides/[slug] consumes them.
 *
 * One shape for all four, so a page cannot drift: a hero with a script kicker,
 * the opening, then the chapters — each with its own heading, its own
 * paragraphs and, where we hold one, its own photograph — and a closing band
 * with what to check on the morning and the authority that holds the rule.
 *
 * House rules this file keeps:
 *   - No price, no rating, no opening hour, no phone number and no address.
 *     Where a figure would sit, the entry points at the authority that
 *     publishes it.
 *   - Photographs are keys from ALL_PHOTOS, never a caption written here: the
 *     library owns the caption and the credit.
 *   - No photograph appears twice on a page.
 *   - First person, plain Australian English, and short: a paragraph is three
 *     or four sentences at most.
 */

import type { PhotoRatio, Source } from "@/components/site";

export type GuideLink = { label: string; href: string };

/** Where the photograph sits in the flow of the chapter. */
export type GuideLayout = "lead" | "pair" | "below";

export type GuideChapter = {
  /** Conversational, not a label. */
  heading: string;
  body: string[];
  photoKey?: string;
  ratio?: PhotoRatio;
  layout?: GuideLayout;
};

export type GuideCheck = {
  heading: string;
  line: string;
  items: string[];
  action: GuideLink;
};

export type Guide = {
  slug: string;
  /** The label the hub and the other pages link with. */
  name: string;
  /** The hero's script line. The page's one script accent. */
  kicker: string;
  /** The page's only h1. */
  title: string;
  /** One line under the h1. */
  line: string;
  /** The opening paragraphs, before the first chapter heading. */
  standfirst: string;
  opening: string[];
  heroKey: string;
  chapters: GuideChapter[];
  /** The band that says what to check before you go. */
  check: GuideCheck;
  /** The pages worth reading next. */
  next: GuideLink[];
  /** The date a person last read this page against its sources. */
  written: string;
  /** The date a person should read it again. */
  nextCheck: string;
  sources: Source[];
};

/** The date a person last read these guides against their sources. */
export const GUIDES_CHECKED = "7 December 2026";

/** The date a person should read them again. Six months on, or after the wet. */
export const GUIDES_NEXT = "7 June 2027";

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
const SUNSHINE_SLSC = "https://surfclub.sunshinebeachslsc.com.au/";
const FERRY_OPERATOR = "https://noosa-northshoreferries.com.au/";
const BOM_COASTAL = "https://www.bom.gov.au/qld/forecasts/coastal.shtml";
const MSQ_BAR = "https://www.msq.qld.gov.au/Safety/Bar-crossings";
const DAF_RECREATIONAL =
  "https://www.daf.qld.gov.au/business-priorities/fisheries/recreational-fishing";
const EUMUNDI_MARKETS = "https://eumundimarkets.com.au/";
const FARMERS_MARKET = "https://noosafarmersmarket.com.au/";

const SEE_WALKS = { label: "Walks", href: "/see-do/walks" };
const SEE_BEACHES = { label: "The beaches", href: "/see-do/beaches" };
const SEE_WATER = { label: "On the water", href: "/see-do/water" };
const SEE_FISHING = { label: "Fishing", href: "/see-do/fishing" };
const SEE_RAIN = { label: "When it rains", href: "/see-do/rainy-day" };
const SEE_PARK = { label: "Noosa National Park", href: "/see-do/national-park" };
const GUIDE_RIVER = { label: "The river", href: "/guides/noosa-river" };
const GUIDE_WEEK = { label: "A first week", href: "/guides/first-week" };
const GUIDE_COAST = { label: "The coastal walk", href: "/guides/coastal-walk" };
const GUIDE_HILLS = { label: "The hinterland", href: "/guides/hinterland" };
const PLACE_COUNTRY = { label: "Noosa Country", href: "/destinations/noosa-country" };
const STAY = { label: "Where to stay", href: "/stay" };
const WHATS_ON = { label: "What's on", href: "/whats-on" };

/* ────────────────────────────────────────────────────────────────
 * The four guides
 * ──────────────────────────────────────────────────────────────── */

const coastalWalk: Guide = {
  slug: "coastal-walk",
  name: "The coastal walk",
  kicker: "On foot, from the car park to the surf club",
  title: "The coastal walk, and the last kilometre nobody warns you about",
  line: "It leaves a car park behind a shopping street, drops into every bay on the way, and finishes at a surf beach.",
  standfirst:
    "The coastal walk is the best thing in the shire to do on foot, and it is the walk most people misjudge. On a map it looks like a stroll. It is not a stroll. The track drops into each bay and climbs back out, the headland is bare, and the last kilometre into Sunshine Beach is the hardest part of the day.",
  opening: [
    "I have walked it in both directions and I still get the last kilometre wrong. The park publishes the distance, the grade and the time, and those figures are worth reading before you set out rather than at the first headland.",
    "This is what the walk is actually like: where it starts, what each bay asks of you, what to carry, and the two ways to finish.",
  ],
  heroKey: "coastCliffs",
  chapters: [
    {
      heading: "Where it starts, and the two ways to do it",
      body: [
        "The track begins at the car park at the top of the hill behind Hastings Street, where the park takes over the headland. There is nothing to pay and nothing to sign in for. A second, shorter way in starts at the very end of the street and drops to Little Cove, which is the first bay and the easiest place to turn around.",
        "There are two ways to do the walk. The one-way version ends at Sunshine Beach, where the bus runs back along the coast road to Noosa Heads, and it is the version most people should take. The return version means walking the whole thing twice, and the second half is in the afternoon heat with the bays already seen.",
        "The car park is the constraint in summer. It fills early, it is time-limited, and the walk back up from the beach to the car is longer than it looks. The council publishes the parking rules, and the bus is the easier way to arrive.",
      ],
      photoKey: "headlandView",
      ratio: "wide",
      layout: "lead",
    },
    {
      heading: "Little Cove and Granite Bay, the first two bays",
      body: [
        "Little Cove is a few minutes from the end of Hastings Street. The beach is pebbles and sand under the pandanus, the water is sheltered by the headland, and there is a sign that says there is no lifesaving service. It is the easiest bay on the walk and the one most people swim at, which is exactly why the sign matters.",
        "From Little Cove the track climbs around the headland and the town disappears behind you. The next bay is Granite Bay, below the headland, with smooth granite boulders, a rock pool and a beach that is usually quiet. It is not patrolled either.",
        "Both bays cost a climb back out. That is the pattern of the whole walk: the sand is the reward and the track is the price. With children or a short day, these two are the sensible turnaround.",
      ],
      photoKey: "beachGraniteBayBeach",
      ratio: "photo",
      layout: "pair",
    },
    {
      heading: "Hell's Gates, the Devil's Kitchen and the wild coast",
      body: [
        "Past Granite Bay the track leaves the trees and the coast opens up. Hell's Gates is the bluff where the headland ends and the wild coast begins, and the view from it runs south over the bays to Sunshine Beach. The Devil's Kitchen is the next cove along, and Monumental Cove, with its rock stack, sits below.",
        "This is the exposed part. There is no shade for long stretches, the wind comes off the ocean, and the heath is low enough that you can see the weather coming. The banksia and the grass trees are cover in the botanical sense rather than the practical one.",
        "It is also the best part of the walk. The track runs along the edge of the headland with the sea below, and on a clear day the whole coast is in front of you. Take the hat and the sunscreen here, because the next shade is a long way off.",
      ],
      photoKey: "hellsGate",
      ratio: "wide",
      layout: "below",
    },
    {
      heading: "Alexandria Bay, the biggest bay and the furthest on foot",
      body: [
        "Alexandria Bay is the biggest of the park's bays and the furthest from a road. The sand is wide, the surf rolls in, and on a weekday you can have it to yourself. It is the turnaround point for most people who are not going on to Sunshine Beach.",
        "The water is not patrolled, and the surf is real. The bay faces the open ocean rather than the bay, so the swell that reaches it is the swell that reaches the surf beaches. If you are going to swim, do it at Main Beach inside the flags instead, and treat Alexandria Bay as a place to sit.",
        "The climb out of Alexandria Bay is the one that tells you how the day is going. If it feels long, turn around and go back the way you came. If it feels easy, the rest of the walk is in front of you.",
      ],
      photoKey: "beachAlexandriaBay",
      ratio: "photo",
      layout: "pair",
    },
    {
      heading: "The last kilometre, and the two ways to finish",
      body: [
        "The last stretch into Sunshine Beach is the hardest part of the walk, and it is the part nobody warns you about. The track leaves the bays behind, runs along the heath and then drops toward the sand, and the surf club on the rise is further away than it looked from the headland.",
        "Finishing at Sunshine Beach is the better version. The surf club sits above the sand, the village behind it has a strip of shops and cafes, and the bus runs back along the coast road to Noosa Heads. The council publishes the routes and the fares, and the timetable is worth checking before you set out rather than at the bus stop.",
        "The other way to finish is to turn around at Alexandria Bay and walk back the way you came. It is the same track in reverse, the same climbs and the same views, and it puts you back at the car park with the afternoon still in front of you.",
      ],
      photoKey: "beachWindsweptheadlandat",
      ratio: "wide",
      layout: "lead",
    },
    {
      heading: "What to carry, and what the park says",
      body: [
        "Carry water. There is no tap on the coastal walk, no kiosk in the bays and no shop between the car park and Sunshine Beach. Fill a bottle before you leave and take more than you think you need, because the headland is exposed and the day is longer than the map suggests.",
        "Carry a hat and something for the wind. The weather on the headland can be different from the weather on Hastings Street, and the ocean wind is cold even in summer. A phone is worth carrying for the alerts rather than for the photographs.",
        "The park publishes the distance, the grade and the time, and it posts the alerts. A closed track is closed for a reason, and the closure is on the park's own page rather than on a sign you will not see until you are halfway in. Dogs are not part of this walk: the park's rules exclude them, and the council's map covers where dogs are allowed on the sand instead.",
      ],
      photoKey: "parkSunset",
      ratio: "portrait",
      layout: "below",
    },
  ],
  check: {
    heading: "Five things to check on the morning",
    line: "The walk is a morning activity. Check these before you leave the car park, not at the far end of the track.",
    items: [
      "The park's alerts page, for a closed track",
      "The distance and the grade the park publishes",
      "The tide, if you plan to swim in a bay",
      "The bus timetable, if you are finishing at Sunshine Beach",
      "The forecast, because the headland is exposed",
    ],
    action: { label: "The park's coastal walk page", href: QPWS_COASTAL },
  },
  next: [SEE_WALKS, GUIDE_RIVER, GUIDE_WEEK],
  written: GUIDES_CHECKED,
  nextCheck: GUIDES_NEXT,
  sources: [
    { label: "QPWS — the coastal walk", href: QPWS_COASTAL },
    { label: "QPWS — Noosa National Park", href: QPWS_NOOSA },
    { label: "QPWS — park alerts", href: QPWS_ALERTS },
    { label: "Noosa Council — parking and transport", href: COUNCIL_PARKING },
    { label: "Noosa Council — dog friendly areas", href: COUNCIL_DOGS },
    { label: "Sunshine Beach Surf Life Saving Club", href: SUNSHINE_SLSC },
  ],
};

const firstWeek: Guide = {
  slug: "first-week",
  name: "A first week",
  kicker: "Seven days, and the three things to book",
  title: "A first week in Noosa, and what to book early",
  line: "Seven days built around the water rather than the shops, and the three things worth booking before you fly.",
  standfirst:
    "A week is the right amount of time for the shire. The distances are short, the light is good for ten hours, and two things a day is a full day. The mistake is not booking too little; it is trying to do too much.",
  opening: [
    "What follows is one way to spend seven days, built around the water. It assumes you are based somewhere with a bus or a car, and that you are not here in the middle of a school-holiday week without a plan.",
    "The order matters less than the pace. A beach day, a park day, a river day, a town day, a surf-beach day, and a day left open for whatever the weather does.",
  ],
  heroKey: "mainBeach",
  chapters: [
    {
      heading: "Day one: the beach you can walk to",
      body: [
        "The first day should be the easiest. Main Beach runs north from the headland, the surf club sits about halfway along it, and the patrolled section is in front of the club. The sign at the top of the sand lists the warnings for the day, and the flags are the authority rather than this page.",
        "The boardwalk behind the beach is the shade line. It runs under the pandanus with benches and the odd cafe table, and it is the reason the beach does not feel like a car park. Walk it end to end and you have seen the whole bay.",
        "In the afternoon, walk to the end of Hastings Street and around the corner to Little Cove. The water there is sheltered and the beach is a few minutes from the shops. There is no lifesaving service, and the sign on the beach says so.",
      ],
      photoKey: "beachNoosaMainBeach",
      ratio: "wide",
      layout: "lead",
    },
    {
      heading: "Day two: the park and the bays",
      body: [
        "The national park starts where Hastings Street ends, and the second day is the day to walk into it. The coastal track leaves the car park at the top of the hill and reaches the bays one at a time. The park publishes the distance and the grade, and its alerts page is the first thing to read in the morning.",
        "If the full walk is too much, the inland tracks through the rainforest gully are shaded and shorter, and the lookouts above the headland are a short climb. Little Cove and Granite Bay are the two bays that cost the least effort and give the most sand.",
        "Take water. There is no tap on the coastal walk and no kiosk in the bays, and the headland is exposed. The walk has its own guide on this site, including the last kilometre into Sunshine Beach.",
      ],
      photoKey: "wildNoosacoast",
      ratio: "photo",
      layout: "pair",
    },
    {
      heading: "Day three: the river, the ferry and the North Shore",
      body: [
        "The third day is the river. Gympie Terrace at Noosaville runs along the northern bank, with jetties, marinas and cafes on the water side. The calm water in front of it is where the kayaks and the paddle boards go out, and the hire operators on the Terrace publish their own prices and terms.",
        "From there it is a short drive or a bus ride to Tewantin, where the ferry leaves from the end of Moorindil Street and crosses to the North Shore. It takes cars as well as foot passengers, and the operator's page carries the timetable and the fare.",
        "The North Shore road runs north through the bush to Teewah and the long beach. A vehicle on that sand needs a permit, and the park publishes the rule. If you are not driving, the crossing and the river are the day, and the sand is a view.",
      ],
      photoKey: "waterNoosaNorthShore2",
      ratio: "wide",
      layout: "below",
    },
    {
      heading: "Day four: the Junction, the market and the hinterland",
      body: [
        "The fourth day is the one that is not about water. Noosa Junction is the shire's everyday centre, up the hill from Hastings Street, with the bus interchange, the cafes and the prices the locals pay. It is worth a morning on foot, and it is the place to buy the things you forgot.",
        "The Noosa Farmers Market sets up on Weyba Road in Noosaville, and the market's own page carries the day and the trading hours. The other markets are the same idea in different places, and the calendar page on this site collects them.",
        "In the afternoon, drive. Cooroy is the town on the highway with the clock in the roundabout, and Pomona is further north with a hotel on the corner. The roads are sealed, the towns are small, and the shops close early.",
      ],
      photoKey: "wildCooroyCWAHall",
      ratio: "photo",
      layout: "pair",
    },
    {
      heading: "Day five: the surf beaches and the coast road",
      body: [
        "The fifth day is the coast south of the headland. Sunshine Beach faces the open ocean rather than the bay, so the swell is bigger and the wind matters more. The surf club sits on the rise above the sand, and the patrolled section is a marked part of a long beach rather than the whole of it.",
        "Peregian Beach is the next village south, with a square of shops behind the sand. The buses run along the coast road from Coolum through Peregian and Sunshine Beach to Noosa Heads. The council publishes the routes, the fares and the parking.",
        "This is the day to watch the flags. If they are not up, nobody is watching, and the sand is the only safe place to stand. The surf clubs publish what is happening on the day.",
      ],
      photoKey: "beachPeregianBeach2",
      ratio: "wide",
      layout: "lead",
    },
    {
      heading: "What to book early, and what to leave alone",
      body: [
        "Almost nothing here needs a ticket, and that is the point. The beaches, the park, the river and the ferry need no booking from us, and the only thing you have to arrange is how you get to them.",
        "Three things do fill up. A table on Hastings Street in a school-holiday week is a booking rather than a walk-in. A surf lesson or a hire on a weekend goes early. And a room in the same weeks is the hardest booking of all, which is why the stay pages say what each base is like before you look at the room.",
        "What to leave alone: the markets, the lookouts and the drives. They are better when you arrive and decide, and the operators publish their own days and hours anyway.",
      ],
    },
    {
      heading: "The practical week: parking, buses, dogs and the weather",
      body: [
        "The car park is the constraint. The headland car park and the bays along Hastings Street fill early in summer and are time-limited, and the council publishes the current rules. If you are staying a week, the car is the thing to leave behind: the bus, the ferry and your feet cover most of the shire.",
        "The bus interchange at Noosa Junction is the shire's hub, and the routes run down to Hastings Street and along the coast road. The ferry crosses from Tewantin. Both are published by the authorities that run them, and neither needs a booking.",
        "Dogs are a rule rather than a preference. The beaches and the park have restrictions, and the council publishes the map. Ask the operator in writing before you book, because a pet-friendly room is not the same as a dog-friendly beach. And the rain, when it comes, is short and heavy: the park posts alerts, the bureau posts the forecast, and a wet day is a drive rather than a beach.",
      ],
      photoKey: "townNoosaBusStation",
      ratio: "portrait",
      layout: "below",
    },
  ],
  check: {
    heading: "What to book before you fly, and what to leave until you land",
    line: "Almost nothing here needs a ticket, which is the point. The three things that do are the ones that fill up.",
    items: [
      "A table, if you are coming in a school-holiday week",
      "A lesson or a hire, if you want one on a weekend",
      "A room, in the same weeks, and read the place before the room",
      "Nothing else: the beaches, the park, the river and the ferry need no booking from us",
    ],
    action: { label: "What's on", href: "/whats-on" },
  },
  next: [GUIDE_COAST, GUIDE_RIVER, SEE_BEACHES],
  written: GUIDES_CHECKED,
  nextCheck: GUIDES_NEXT,
  sources: [
    { label: "Visit Noosa — destinations", href: VISIT_NOOSA },
    { label: "Noosa Council — beaches and beach safety", href: COUNCIL_BEACHES },
    { label: "Noosa Council — parking and transport", href: COUNCIL_PARKING },
    { label: "Noosa Council — dog friendly areas", href: COUNCIL_DOGS },
    { label: "QPWS — Noosa National Park", href: QPWS_NOOSA },
    { label: "Bureau of Meteorology — coastal waters", href: BOM_COASTAL },
  ],
};

const noosaRiver: Guide = {
  slug: "noosa-river",
  name: "The river",
  kicker: "The half of the shire that is not on the postcards",
  title: "The Noosa River, from the bar to the lake",
  line: "It runs from a working bar past two towns to a lake inside a national park, and two different authorities publish the rules for it.",
  standfirst:
    "The Noosa River is the half of the shire that does not appear on the postcards. It runs from the bar at the river mouth past Noosaville and Tewantin to Lake Cootharaba, and everything on it is slower than the beach.",
  opening: [
    "It is also the half that is easiest to get wrong. The bar is a working bar, the sand on the North Shore needs a permit, and the lake at the far end belongs to the park service rather than to the town.",
    "This is the river from the sea to the lake: what is on each reach, how to get on it, and what the rules say.",
  ],
  heroKey: "riverTown",
  chapters: [
    {
      heading: "The bar, and why it is the whole story",
      body: [
        "The river meets the sea at the northern end of Main Beach, and the bar there is the reason the river is a river rather than a lake. The tide runs through it, the swell breaks on it, and the sand moves with the dredging. From the beach it looks like a channel. From a small boat it is the most demanding water in the shire.",
        "Maritime Safety Queensland publishes the guidance for crossing a bar, and the hire operators will tell you what the day is doing. If they say the mouth is not on, it is not on. The sand at the river end of Main Beach also comes and goes with the tide, which is why the Spit is a different shape every summer.",
        "None of this stops the river from being the best water in the shire to be on. It just means the bar is the part you plan around rather than the part you improvise.",
      ],
      photoKey: "waterQueenslandStateArchives3",
      ratio: "wide",
      layout: "lead",
    },
    {
      heading: "The reach below the headland: Noosaville and the Terrace",
      body: [
        "The first reach is the calm one. Gympie Terrace runs along the northern bank at Noosaville, with jetties, marinas and cafes on the water side and the road on the other. The water in front of it is sheltered and slow. This is where the kayaks and the paddle boards go out, and where the hire operators are.",
        "The Boathouse sits on the water here, with its own table bookings, and the boats moor in front of it. The foreshore is a beach and a jetty rather than a promenade, and the whole thing is a short walk from the apartments that make Noosaville the shire's longest-stay base.",
        "On a still evening the light on this reach is the best in the shire. It is also the reach with the most people on it, and the one where a quiet morning is worth getting up for.",
      ],
      photoKey: "townGympieTerraceNoosaville",
      ratio: "photo",
      layout: "pair",
    },
    {
      heading: "Tewantin, the marina and the ferry",
      body: [
        "Up the river from Noosaville the water widens and Tewantin appears. The marina at Noosa Harbour is the working end: boats, a fish market and a short walk along the jetty. The town itself is a main street rather than a destination, and it is the easiest place in the shire to park.",
        "The ferry leaves from the end of Moorindil Street and crosses to the North Shore. Two ferries run, they take cars as well as foot passengers, and the operator's own page carries the timetable and the fare. The council publishes the service as well, and the board at the ramp is the current version.",
        "The crossing is the cheapest ride in the shire and the gateway to everything north of the river. It is also the reason Tewantin exists as a town: the timber came down the river to the wharves here, and the State Library photographs show the logs stacked for rafting.",
      ],
      photoKey: "waterTewantinNoosaHarbour",
      ratio: "wide",
      layout: "below",
    },
    {
      heading: "The North Shore, and the sand beyond it",
      body: [
        "Across the ferry the road runs north through bush to Teewah and the long beach. It is a different shire: no shops, no footpaths, and a beach that is a road. The sand north of the river needs a permit for a vehicle, and the park publishes that rule and the current conditions.",
        "Teewah is the first beach, with the wreck of the Cherry Venture on the sand and the coloured sands further north. Double Island Point is the headland at the end, and the Cooloola coast runs beyond it toward K'Gari. None of it is patrolled, and the rules are the park's rather than the council's.",
        "The honest part: this is the part of the shire where last year's advice is wrong. The sand moves, the permit rules change and the access closes after rain. Read the park's page on the morning you go.",
      ],
      photoKey: "beachScolou",
      ratio: "photo",
      layout: "pair",
    },
    {
      heading: "Lake Cootharaba and the Everglades",
      body: [
        "Beyond Tewantin the river opens into Lake Cootharaba, the big water at the end of the system. It is shallow, it is wide, and on a still day it is the quietest place in the shire. The Noosa Everglades sit inside the Cooloola Recreation Area at the far end of it.",
        "Getting there is a boat trip or a long drive, and both are worth doing. The park publishes the access rules, the camping and the conditions, and it decides what is open on the day. We do not copy its rules onto this page, because they change.",
        "The lake is also where the river stops being a town river. Past a certain point there are no jetties, no cafes and no services, and the water is the reason to be there and nothing else is.",
      ],
      photoKey: "wildCooloolaRegionGreat4",
      ratio: "wide",
      layout: "lead",
    },
    {
      heading: "Getting on it: hire, the ferry and the ramps",
      body: [
        "There are three ways to get on the river. The hire operators on Gympie Terrace will put you in a kayak, a paddle board or a small boat, and they publish their own prices, hours and terms. The ferry crosses from Tewantin and takes a car. And the ramps at Noosaville and Tewantin are where a boat of your own goes in.",
        "For most visitors the paddle is the version that matters. The water in front of the Terrace is sheltered, the far bank is close enough to reach and come back, and the whole thing takes an hour rather than a day.",
        "The one thing to ask before you hire is what the operator will not let you do. The bar is usually the answer, and if it is not on, the river above it still is.",
      ],
    },
    {
      heading: "The rules, and the two authorities that hold them",
      body: [
        "The river is governed by two different sets of rules, and it is worth knowing which is which. Maritime Safety Queensland holds the bar and the boating rules. The park service holds the North Shore sand, the lake and the Cooloola Recreation Area. The council holds the ferry service and the parking.",
        "Fishing has a third set: Queensland publishes the size and bag limits and the seasonal closures, and the marine park zoning is a separate map. We print none of them, because a number that is out of date is worse than no number. The live fishing report on this site is the local view rather than the rule.",
        "If you are only paddling on the Terrace and crossing on the ferry, none of this will touch you. If you are taking a boat out of the river, or driving on the sand, or fishing the lake, read the authority's page first.",
      ],
      photoKey: "waterNoosaNorthShore3",
      ratio: "portrait",
      layout: "below",
    },
  ],
  check: {
    heading: "Four pages that hold the rules for this water",
    line: "The river has two authorities and a ferry operator, and each one publishes its own current version.",
    items: [
      "Maritime Safety Queensland publishes the bar-crossing guidance",
      "The park publishes the permit for the North Shore sand and the access to the lake",
      "The ferry operator publishes the timetable and the fare",
      "Queensland publishes the recreational fishing rules and the marine park zoning",
    ],
    action: { label: "Maritime Safety Queensland — bar crossings", href: MSQ_BAR },
  },
  next: [SEE_WATER, SEE_FISHING, GUIDE_HILLS],
  written: GUIDES_CHECKED,
  nextCheck: GUIDES_NEXT,
  sources: [
    { label: "Maritime Safety Queensland — bar crossings", href: MSQ_BAR },
    { label: "QPWS — Cooloola Recreation Area", href: QPWS_COOLOOLA },
    { label: "QPWS — Great Sandy Marine Park", href: QPWS_MARINE },
    { label: "Noosa Council — the North Shore ferry", href: COUNCIL_FERRY },
    { label: "Noosa North Shore Ferries", href: FERRY_OPERATOR },
    { label: "Queensland — recreational fishing", href: DAF_RECREATIONAL },
  ],
};

const hinterland: Guide = {
  slug: "hinterland",
  name: "The hinterland",
  kicker: "Two towns, a mountain and a lot of road",
  title: "The hinterland, and the towns behind the coast",
  line: "The hills start a few kilometres behind the beach, and the towns in them are working towns with a main street, a hotel and a post office.",
  standfirst:
    "Behind the coast the shire climbs into hills that most visitors never see. Cooroy is the town on the highway with the clock in the roundabout. Pomona is further north, with a hotel on the corner and a mountain behind it. Between them the roads are quiet and the distances are longer than the map suggests.",
  opening: [
    "The hinterland exists because of the river and the timber. The Noosa River carried logs from the hills to the wharves at Tewantin, and the towns grew where the road and the water met.",
    "This is the country in order: the towns, the lookouts, the lake at the end of the river, and the point where the shire stops and the Sunshine Coast hinterland begins.",
  ],
  heroKey: "tinbeerwah",
  chapters: [
    {
      heading: "Why the hinterland exists: the river and the timber",
      body: [
        "Before the coast was a destination it was a timber port. The river was the road: logs were cut in the hills, floated down to the wharves at Tewantin and loaded onto ships. The towns on the highway grew up where the teamsters and the river met.",
        "That history is still visible in the buildings. Cooroy has an old bank building on the corner, a post office behind a tree and a soldiers memorial hall. Pomona has a two-storey timber hotel. Neither town is dressed for visitors, and that is the reason to go.",
        "The photographs on this page are from the State Library of Queensland and the Queensland State Archives. They are the clearest record of what the country looked like before the coast was worth the drive.",
      ],
      photoKey: "townStateLibQld3",
      ratio: "wide",
      layout: "lead",
    },
    {
      heading: "Cooroy, the town on the highway",
      body: [
        "Cooroy is the first town behind the coast and the easiest to reach. The clock stands in the middle of the roundabout, the old bank building has a striped awning, and the Country Women's Association hall sits behind the trees. The main street is a working street: a hotel, a post office, shops that open early and close early.",
        "The Cooroy Hotel is the one place to eat we hold in the country, with a bistro, a bar and a bottleshop, and its own page carries the menu and the hours. The hinterland is not a place to come for a long list of restaurants.",
        "What Cooroy is good for is a morning. Drive up, walk the street, have lunch, and drive back through the hills rather than the highway. The roads are sealed and quiet, and the whole thing takes half a day.",
      ],
      photoKey: "wildCooroyClockRoundabout",
      ratio: "photo",
      layout: "pair",
    },
    {
      heading: "Eumundi, and the market that made it famous",
      body: [
        "Eumundi sits in the hills behind the coast, and it is known for one thing: the market. The Original Eumundi Markets run on their own days, and the market's own page carries the days, the hours and the stall details. We hold no photograph of Eumundi, so this chapter has none, and we would rather say that than put a picture of another town under its name.",
        "The market is the busiest morning in the hills, and the easiest way to meet the place. It is also the reason the town is on the map at all, and the reason the streets around it have the shops they have.",
        "If you are coming for the market, come early and check the market's page rather than a third-party listing. The organiser is the authority, and if the two ever disagree, the organiser is right.",
      ],
    },
    {
      heading: "Pomona, and the mountain behind it",
      body: [
        "Pomona is further north on the highway, and it is a smaller town with a bigger backdrop. The hotel is a two-storey timber building on the corner, and Mount Tuchekoi rises behind it. The main street has the same working character as Cooroy's and fewer shops.",
        "The town flooded in 2013, and the photograph of Mill Street under water is the reason the flood markers are on the buildings. The council publishes road information after heavy rain, and the country roads are the first to go under.",
        "Pomona is the northern end of the shire's towns and the place to turn around. Beyond it the highway runs on to Gympie, and the hinterland stops being Noosa's.",
      ],
      photoKey: "wildQueenslandStateArchives6",
      ratio: "wide",
      layout: "below",
    },
    {
      heading: "Mount Tinbeerwah and the lookouts",
      body: [
        "Mount Tinbeerwah is the first hill of the hinterland and the one with the shortest walk. The lookout is in Tewantin National Park, and from the top you can see the river mouth, the coast and the lake behind the town. The park publishes the track and the conditions, and it is the authority on what is open.",
        "The other lookouts are further and quieter. The hills behind Obi Obi and the range toward Mapleton are in the Sunshine Coast hinterland rather than in the shire. The photographs of them in the archives show cleared slopes that are now forest again.",
        "The honest part: a lookout in the rain is a view of cloud. Check the forecast before you drive up, because the hills are where the weather changes first.",
      ],
      photoKey: "wildTewantinNationalPark",
      ratio: "photo",
      layout: "pair",
    },
    {
      heading: "The lake, the Everglades and the far water",
      body: [
        "The river ends at Lake Cootharaba, and the lake belongs to the park rather than to the town. It is wide, shallow and quiet, and the Noosa Everglades sit in the Cooloola Recreation Area at the far end of it. The park publishes the access rules, the camping and the conditions.",
        "Getting there is a boat trip or a long drive, and both are worth it. The road is sealed most of the way, and the last stretch is where a normal car stops being enough. The park's page says what is open on the day.",
        "This is the far end of the shire, and it is the part that feels like a different country. Take water, take fuel, and do not plan on a cafe.",
      ],
      photoKey: "wildCooloolaRegionGreat5",
      ratio: "wide",
      layout: "lead",
    },
    {
      heading: "Where the shire ends",
      body: [
        "The Noosa Shire stops at the boundary, and the Sunshine Coast hinterland begins. Maleny and Montville are the towns on the Blackall Range, and they are in a different council area with different rules and a different feel. People ask about them, so they are named here, and they are named as being outside the shire rather than as part of it.",
        "The same is true of the Glasshouse Mountains to the south, which you can see from the coast on a clear evening. They are a drive and a day, not a side trip.",
        "The hinterland inside the shire is small: two towns, a mountain, a lake and a lot of road. That is the whole of it, and it is enough for a day.",
      ],
      photoKey: "wildQueenslandStateArchives",
      ratio: "portrait",
      layout: "below",
    },
  ],
  check: {
    heading: "Four things to check before you leave the highway",
    line: "The country is a drive, and the things that go wrong are the things that close.",
    items: [
      "The park's alerts, for the lookouts and the lake",
      "The council's road information, after heavy rain",
      "The market's own page, for the day and the hours",
      "The tank, because the country roads are longer than they look",
    ],
    action: { label: "QPWS — park alerts", href: QPWS_ALERTS },
  },
  next: [PLACE_COUNTRY, GUIDE_RIVER, SEE_RAIN],
  written: GUIDES_CHECKED,
  nextCheck: GUIDES_NEXT,
  sources: [
    { label: "QPWS — Tewantin National Park", href: QPWS_TEWANTIN },
    { label: "QPWS — Cooloola Recreation Area", href: QPWS_COOLOOLA },
    { label: "QPWS — park alerts", href: QPWS_ALERTS },
    { label: "The Original Eumundi Markets", href: EUMUNDI_MARKETS },
    { label: "Noosa Farmers Market", href: FARMERS_MARKET },
    { label: "Noosa Council — about Noosa", href: COUNCIL_ROADS },
  ],
};

/* ────────────────────────────────────────────────────────────────
 * The list, the slugs and the lookup
 * ──────────────────────────────────────────────────────────────── */

export const GUIDES: Guide[] = [coastalWalk, firstWeek, noosaRiver, hinterland];

export const GUIDE_SLUGS = GUIDES.map((guide) => guide.slug);

export function getGuide(slug: string): Guide | undefined {
  return GUIDES.find((guide) => guide.slug === slug);
}
