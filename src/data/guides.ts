/**
 * The four long-form guides, as the guide template (T5) consumes them.
 *
 * The shape follows the build contract §6 and mirrors src/data/places.ts:
 * slug, name, eyebrow, title, standfirst, heroKey, sections[], sources[],
 * checked. The sections are the named patterns of the contract, each used at
 * most once per page, and the order in `sections` is the order they render in.
 *
 * House rules this file keeps:
 *   - No price, no rating, no opening hour, no phone number, no address we
 *     have not read from the authority that publishes it.
 *   - Where a figure would sit, the entry links the authority instead.
 *   - Photographs are keys from ALL_PHOTOS, never a caption written here: the
 *     library owns the caption and the credit, so a corrected library corrects
 *     the page.
 *   - No photograph appears twice on a page.
 *   - Every guide is written in the third person, and says what it does not
 *     know.
 */

import type { Source } from "@/components/site/types";

export type { Source };

export type GuideLink = { label: string; href: string };

export type GuideSection =
  /** P10, the opening of the body. */
  | { kind: "intro"; paragraphs: string[] }
  /** P10, a chapter of the body. The figure sits under the first paragraph. */
  | { kind: "chapter"; heading: string; paragraphs: string[]; figure?: string }
  /** P08, the pull quote. */
  | { kind: "quote"; text: string; attribution?: string }
  /** P12, the quiet band with a checklist and one action. */
  | {
      kind: "checklist";
      kicker: string;
      title: string;
      body: string;
      items: string[];
      action: GuideLink;
    }
  /** P09, a run of photographs. */
  | { kind: "strip"; label: string; keys: string[] }
  /** P06, the three pages worth reading next. */
  | {
      kind: "read-next";
      kicker: string;
      title: string;
      items: { href: string; label: string; line: string; key: string }[];
    }
  /** P11, the closing statement and its action. */
  | { kind: "close"; kicker: string; title: string; body: string; action: GuideLink };

export type Guide = {
  slug: string;
  /** The short label other pages link with. */
  name: string;
  eyebrow: string;
  /** The page's only h1. */
  title: string;
  standfirst: string;
  heroKey: string;
  /** Declared focal point, 0–1. Nothing is centre-cropped by accident. */
  heroFocal?: [number, number];
  sections: GuideSection[];
  sources: Source[];
  /** The date a person last read this page against its sources. */
  checked: string;
};

/** The date a person last read these guides against their sources. */
export const GUIDES_CHECKED = "7 December 2026";

/* ────────────────────────────────────────────────────────────────
 * Sources, named once and reused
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
const QPWS_NOOSA = "https://parks.qld.gov.au/parks/noosa";
const QPWS_COASTAL = "https://parks.qld.gov.au/parks/noosa/journeys/coastal-walk";
const QPWS_ALERTS = "https://parks.qld.gov.au/park-alerts";
const QPWS_TEWANTIN = "https://parks.qld.gov.au/parks/tewantin";
const QPWS_COOLOOLA = "https://parks.qld.gov.au/parks/cooloola";
const QPWS_MARINE = "https://parks.qld.gov.au/parks/great-sandy-marine-park";
const FERRY_OPERATOR = "https://noosa-northshoreferries.com.au/";
const SUNSHINE_SLSC = "https://surfclub.sunshinebeachslsc.com.au/";
const BOM_COASTAL = "https://www.bom.gov.au/qld/forecasts/coastal.shtml";
const MSQ_BAR = "https://www.msq.qld.gov.au/Safety/Bar-crossings";
const DAF_RECREATIONAL =
  "https://www.daf.qld.gov.au/business-priorities/fisheries/recreational-fishing";
const EUMUNDI_MARKETS = "https://eumundimarkets.com.au/";
const FARMERS_MARKET = "https://noosafarmersmarket.com.au/";

/* ────────────────────────────────────────────────────────────────
 * The four guides
 * ──────────────────────────────────────────────────────────────── */

const coastalWalk: Guide = {
  slug: "coastal-walk",
  name: "The coastal walk",
  eyebrow: "On foot",
  title: "The coastal walk, and the last kilometre nobody warns you about",
  standfirst:
    "It leaves a car park behind a shopping street, drops into every bay on the way, and finishes at a surf beach. Here is what each part of it actually asks of you.",
  heroKey: "coastCliffs",
  sections: [
    {
      kind: "intro",
      paragraphs: [
        "The coastal walk is the best thing in the shire to do on foot, and it is also the walk most people misjudge. It leaves the car park at the top of the hill behind Hastings Street, follows the coast south through the national park, and comes out at Sunshine Beach. On a map it looks like a stroll. It is not a stroll.",
        "The park publishes the distance and the time, and the figure is worth reading before you set out. The track drops into each bay and climbs back out, the headland sections are bare and exposed, and the last kilometre into Sunshine Beach is the hardest part of the day.",
        "This is what the walk is actually like: where it starts, what each bay asks of you, what to carry, and the two ways to finish.",
      ],
    },
    {
      kind: "chapter",
      heading: "Where the walk starts, and the two ways to do it",
      paragraphs: [
        "The track begins at the car park at the top of the hill behind Hastings Street, where the national park takes over the headland. There is nothing to pay and nothing to sign in for. A second, shorter way in starts at the very end of the street and drops to Little Cove, which is the first bay and the easiest place to turn around.",
        "There are two ways to do the walk. The one-way version ends at Sunshine Beach, where the bus runs back along the coast road to Noosa Heads, and it is the version most people should take. The return version means walking the whole thing twice, and the second half is in the afternoon heat with the bays already seen.",
        "The car park is the constraint in summer. It fills early, it is time-limited, and the walk back up from the beach to the car park is longer than it looks. The council publishes the parking rules, and the bus is the easier way to arrive.",
      ],
      figure: "headlandView",
    },
    {
      kind: "chapter",
      heading: "Little Cove and Granite Bay, the first two bays",
      paragraphs: [
        "Little Cove is a few minutes from the end of Hastings Street. The beach is pebbles and sand under the pandanus, the water is sheltered by the headland, and there is a sign that says there is no lifesaving service. It is the easiest bay on the walk and the one most people swim at, which is exactly why the sign matters.",
        "From Little Cove the track climbs around the headland, and the town disappears behind you. The next bay is Granite Bay, below the headland, with smooth granite boulders, a rock pool and a beach that is usually quiet. It is not patrolled either.",
        "Both bays cost a climb back out. That is the pattern of the whole walk: the sand is the reward and the track is the price. If you are walking with children or with a short day, Little Cove and Granite Bay are the sensible turnaround.",
      ],
      figure: "beachGraniteBayBeach",
    },
    {
      kind: "chapter",
      heading: "Hell's Gates, the Devil's Kitchen and the wild coast",
      paragraphs: [
        "Past Granite Bay the track leaves the trees and the coast opens up. Hell's Gates is the bluff where the headland ends and the wild coast begins, and the view from it runs south over the bays to Sunshine Beach. The Devil's Kitchen is the next cove along, and Monumental Cove, with its rock stack, sits below.",
        "This is the exposed part. There is no shade for long stretches, the wind comes off the ocean, and the heath is low enough that you can see the weather coming. The banksia and the grass trees are the only cover, and they are cover in the botanical sense rather than the practical one.",
        "It is also the best part of the walk. The track runs along the edge of the headland with the sea below, and on a clear day the whole coast is in front of you. Take the hat and the sunscreen here, because the next shade is a long way off.",
      ],
      figure: "hellsGate",
    },
    {
      kind: "chapter",
      heading: "Alexandria Bay, the biggest bay and the furthest on foot",
      paragraphs: [
        "Alexandria Bay is the biggest of the park's bays and the furthest from a road. The sand is wide, the surf rolls in, and on a weekday you can have it to yourself. It is the turnaround point for most people who are not going on to Sunshine Beach.",
        "The water is not patrolled, and the surf is real. The bay faces the open ocean rather than the bay, so the swell that reaches it is the swell that reaches the surf beaches. If you are going to swim, do it at Main Beach inside the flags instead, and treat Alexandria Bay as a place to sit.",
        "The climb out of Alexandria Bay is the one that tells you how the day is going. If it feels long, turn around and go back the way you came. If it feels easy, the rest of the walk to Sunshine Beach is in front of you.",
      ],
      figure: "beachAlexandriaBay",
    },
    {
      kind: "chapter",
      heading: "The last kilometre, and the two ways to finish",
      paragraphs: [
        "The last stretch into Sunshine Beach is the hardest part of the walk, and it is the part nobody warns you about. The track leaves the bays behind, runs along the heath and then drops toward the beach, and the surf club on the rise is further away than it looks from the headland.",
        "Finishing at Sunshine Beach is the better version. The surf club sits above the sand, the village behind it has a strip of shops and cafes, and the bus runs back along the coast road to Noosa Heads. The council publishes the routes and the fares, and the timetable is worth checking before you set out rather than at the bus stop.",
        "The other way to finish is to turn around at Alexandria Bay and walk back the way you came. It is the same track in reverse, the same climbs and the same views, and it puts you back at the car park with the afternoon still in front of you.",
      ],
      figure: "beachWindsweptheadlandat",
    },
    {
      kind: "chapter",
      heading: "What to carry, and what the park says",
      paragraphs: [
        "Carry water. There is no tap on the coastal walk, no kiosk in the bays and no shop between the car park and Sunshine Beach. Fill a bottle before you leave, and take more than you think you need, because the headland is exposed and the day is longer than the map suggests.",
        "Carry a hat and something for the wind. The weather on the headland can be different from the weather on Hastings Street, and the ocean wind is cold even in summer. A phone is worth carrying for the tide and the alerts rather than for the photographs.",
        "The park publishes the distance, the grade and the time for the walk, and it posts the alerts. A closed track is closed for a reason, and the closure is on the park's own page rather than on a sign you will not see until you are halfway in. Dogs are not part of this walk: the park's rules exclude them, and the council's map covers where dogs are allowed on the sand instead.",
      ],
      figure: "parkSunset",
    },
    {
      kind: "quote",
      text: "The bays are the reward and the climb is the price. Nobody tells you about the last kilometre because nobody who has done it wants to talk about it.",
    },
    {
      kind: "checklist",
      kicker: "Before you set out",
      title: "Five things to check on the morning",
      body: "The walk is a morning activity. Check these before you leave the car park, not at the far end of the track.",
      items: [
        "The park's alerts page, for a closed track",
        "The distance and the grade the park publishes",
        "The tide, if you plan to swim in a bay",
        "The bus timetable, if you are finishing at Sunshine Beach",
        "The forecast, because the headland is exposed",
      ],
      action: { label: "The park's coastal walk page", href: QPWS_COASTAL },
    },
    {
      kind: "strip",
      label: "The walk, from the first bay to the last",
      keys: [
        "beachNoosaHeadlandbeach",
        "beachWalkinNoosa",
        "beachPebbledbeachon",
        "wildFlickrbrewbooksBanksia3",
      ],
    },
    {
      kind: "read-next",
      kicker: "Read next",
      title: "Three pages that go with the walk",
      items: [
        {
          href: "/see-do/walks",
          label: "Walks",
          line: "The four walks of the shire, and how far each one goes.",
          key: "beachCaterpillartrain",
        },
        {
          href: "/guides/noosa-river",
          label: "The river",
          line: "From the bar to the lake, and the two authorities that hold the rules.",
          key: "waterNoosariver",
        },
        {
          href: "/guides/first-week",
          label: "A first week",
          line: "Seven days, and what to book early.",
          key: "beachNoosaHeadsMain3",
        },
      ],
    },
    {
      kind: "close",
      kicker: "The other half of the day",
      title: "The walk ends at a beach, and the beach has a surf club",
      body: "Sunshine Beach has the surf club on the rise and the bus back along the coast road. If you have the legs for the whole thing, the park's coastal walk page carries the distances and the alerts, and the conditions page carries the tide.",
      action: { label: "The park's coastal walk page", href: QPWS_COASTAL },
    },
  ],
  sources: [
    { label: "QPWS — the coastal walk", href: QPWS_COASTAL },
    { label: "QPWS — Noosa National Park", href: QPWS_NOOSA },
    { label: "QPWS — park alerts", href: QPWS_ALERTS },
    { label: "Noosa Council — parking and transport", href: COUNCIL_PARKING },
    { label: "Noosa Council — dog friendly areas", href: COUNCIL_DOGS },
    { label: "Sunshine Beach Surf Life Saving Club", href: SUNSHINE_SLSC },
  ],
  checked: GUIDES_CHECKED,
};

const firstWeek: Guide = {
  slug: "first-week",
  name: "A first week",
  eyebrow: "Seven days",
  title: "A first week in Noosa, and what to book early",
  standfirst:
    "Seven days, built around the water rather than the shops, and the three things worth booking before you fly.",
  heroKey: "mainBeach",
  sections: [
    {
      kind: "intro",
      paragraphs: [
        "A week is the right amount of time for the shire. The distances are short, the light is good for ten hours, and two things a day is a full day. The mistake is not booking too little; it is trying to do too much.",
        "What follows is one way to spend seven days, built around the water rather than the shops. It assumes you are based somewhere with a bus or a car, and that you are not here in the middle of a school-holiday week without a plan.",
        "The order matters less than the pace. A beach day, a park day, a river day, a town day, a surf-beach day, and a day left open for whatever the weather does.",
      ],
    },
    {
      kind: "chapter",
      heading: "Day one: the beach you can walk to",
      paragraphs: [
        "The first day should be the easiest. Main Beach runs north from the headland, the surf club sits about halfway along it, and the patrolled section is in front of the club. The sign at the top of the sand lists the warnings for the day, and the flags are the authority rather than this page.",
        "The boardwalk behind the beach is the shade line. It runs under the pandanus with benches and the odd cafe table, and it is the reason the beach does not feel like a car park. Walk it end to end and you have seen the whole bay.",
        "In the afternoon, walk to the end of Hastings Street and around the corner to Little Cove. The water there is sheltered and the beach is a few minutes from the shops. There is no lifesaving service, and the sign on the beach says so.",
      ],
      figure: "beachNoosaMainBeach",
    },
    {
      kind: "chapter",
      heading: "Day two: the park and the bays",
      paragraphs: [
        "The national park starts where Hastings Street ends, and the second day is the day to walk into it. The coastal track leaves the car park at the top of the hill and reaches the bays one at a time. The park publishes the distance and the grade, and its alerts page is the first thing to read in the morning.",
        "If the full walk is too much, the inland tracks through the rainforest gully are shaded and shorter, and the lookouts above the headland are a short climb. Little Cove and Granite Bay are the two bays that cost the least effort and give the most sand.",
        "Take water. There is no tap on the coastal walk and no kiosk in the bays, and the headland is exposed. The walk is covered in its own guide on this site, including the last kilometre into Sunshine Beach.",
      ],
      figure: "wildNoosacoast",
    },
    {
      kind: "chapter",
      heading: "Day three: the river, the ferry and the North Shore",
      paragraphs: [
        "The third day is the river. Gympie Terrace at Noosaville runs along the northern bank, with jetties, marinas and cafes on the water side. The calm water in front of it is where the kayaks and the paddle boards go out. The hire operators are on the Terrace and publish their own prices and terms.",
        "From there it is a short drive or a bus ride to Tewantin, where the ferry leaves from the end of Moorindil Street and crosses to the North Shore. It takes cars as well as foot passengers, and the operator's page carries the timetable and the fare.",
        "The North Shore road runs north through the bush to Teewah and the long beach. A vehicle on that sand needs a permit, and the park publishes the rule. If you are not driving, the crossing and the river are the day, and the sand is a view.",
      ],
      figure: "waterNoosaNorthShore2",
    },
    {
      kind: "chapter",
      heading: "Day four: the Junction, the market and the hinterland",
      paragraphs: [
        "The fourth day is the one that is not about water. Noosa Junction is the shire's everyday centre, up the hill from Hastings Street, with the bus interchange, the cafes and the prices the locals pay. It is worth a morning on foot, and it is the place to buy the things you forgot.",
        "The Noosa Farmers Market sets up on Weyba Road in Noosaville, and the market's own page carries the day and the trading hours. The other markets are the same idea in different places, and the calendar page on this site collects them.",
        "In the afternoon, drive. Cooroy is the town on the highway with the clock in the roundabout, and Pomona is further north with a hotel on the corner. The roads are sealed, the towns are small, and the shops close early.",
      ],
      figure: "wildCooroyCWAHall",
    },
    {
      kind: "chapter",
      heading: "Day five: the surf beaches and the coast road",
      paragraphs: [
        "The fifth day is the coast south of the headland. Sunshine Beach faces the open ocean rather than the bay, so the swell is bigger and the wind matters more. The surf club sits on the rise above the sand, and the patrolled section is a marked part of a long beach rather than the whole of it.",
        "Peregian Beach is the next village south, with a square of shops behind the sand and a market on the first and third Sunday of the month. The buses run along the coast road from Coolum through Peregian and Sunshine Beach to Noosa Heads. The council publishes the routes, the fares and the parking.",
        "This is the day to watch the flags. If they are not up, nobody is watching, and the sand is the only safe place to stand. The surf clubs publish what is happening on the day.",
      ],
      figure: "beachPeregianBeach2",
    },
    {
      kind: "chapter",
      heading: "What to book early, and what to leave alone",
      paragraphs: [
        "Almost nothing here needs a ticket, and that is the point. The beaches, the park, the river and the ferry need no booking from us, and the only thing you have to arrange is how you get to them.",
        "Three things do fill up. A table on Hastings Street in a school-holiday week is a booking rather than a walk-in. A surf lesson or a hire on a weekend goes early. And a room in the same weeks is the hardest booking of all, which is why the stay pages say what each base is like before you look at the room.",
        "What to leave alone: the markets, the lookouts and the drives. They are better when you arrive and decide, and the operators publish their own days and hours anyway.",
      ],
    },
    {
      kind: "chapter",
      heading: "The practical week: parking, buses, dogs and the weather",
      paragraphs: [
        "The car park is the constraint. The headland car park and the bays along Hastings Street fill early in summer and are time-limited, and the council publishes the current rules. If you are staying a week, the car is the thing to leave behind: the bus, the ferry and your feet cover most of the shire.",
        "The bus interchange at Noosa Junction is the shire's hub, and the routes run down to Hastings Street and along the coast road. The ferry crosses from Tewantin. Both are published by the authorities that run them, and neither needs a booking.",
        "Dogs are a rule rather than a preference. The beaches and the park have restrictions, and the council publishes the map. Ask the operator in writing before you book, because a pet-friendly room is not the same as a dog-friendly beach. And the rain, when it comes, is short and heavy: the park posts alerts, the bureau posts the forecast, and a wet day is a drive rather than a beach.",
      ],
      figure: "townNoosaBusStation",
    },
    {
      kind: "quote",
      text: "The shire is small enough to learn in a week and large enough that a week is not enough. Both are true, and the second one is the reason people come back.",
    },
    {
      kind: "checklist",
      kicker: "Book this, not that",
      title: "What to book before you fly, and what to leave until you land",
      body: "Almost nothing here needs a ticket, which is the point. The three things that do are the ones that fill up.",
      items: [
        "A table, if you are coming in a school-holiday week",
        "A lesson or a hire, if you want one on a weekend",
        "A room, in the same weeks, and read the place before the room",
        "Nothing else: the beaches, the park, the river and the ferry need no booking from us",
      ],
      action: { label: "What's on", href: "/whats-on" },
    },
    {
      kind: "strip",
      label: "The week in pictures",
      keys: [
        "townHastingsStreetNoosa2",
        "waterNoosawaters",
        "beachNoosaHeadsbeach6",
        "wildCooroyESA",
      ],
    },
    {
      kind: "read-next",
      kicker: "Read next",
      title: "Three pages that go with the week",
      items: [
        {
          href: "/guides/coastal-walk",
          label: "The coastal walk",
          line: "What the last kilometre is like, and the two ways to finish.",
          key: "beachWindsweptheadlandat",
        },
        {
          href: "/guides/noosa-river",
          label: "The river",
          line: "What the river is, from the bar to the lake.",
          key: "waterNoosariver",
        },
        {
          href: "/see-do/beaches",
          label: "The beaches",
          line: "Bay by bay, with the flags and the signs.",
          key: "beachLittleCoveNoosa3",
        },
      ],
    },
    {
      kind: "close",
      kicker: "The week after",
      title: "The second week is the one that makes people move here",
      body: "The first week is the tour and the second is the routine: the same beach, the same coffee, the same walk. If you have the time, give the shire a second week and see what the routine is like.",
      action: { label: "Where to stay", href: "/stay" },
    },
  ],
  sources: [
    { label: "Visit Noosa — destinations", href: VISIT_NOOSA },
    { label: "Noosa Council — beaches and beach safety", href: COUNCIL_BEACHES },
    { label: "Noosa Council — parking and transport", href: COUNCIL_PARKING },
    { label: "Noosa Council — dog friendly areas", href: COUNCIL_DOGS },
    { label: "QPWS — Noosa National Park", href: QPWS_NOOSA },
    { label: "Bureau of Meteorology — coastal waters", href: BOM_COASTAL },
  ],
  checked: GUIDES_CHECKED,
};

const noosaRiver: Guide = {
  slug: "noosa-river",
  name: "The river",
  eyebrow: "The water behind the beach",
  title: "The Noosa River, from the bar to the lake",
  standfirst:
    "It runs from a working bar past two towns to a lake inside a national park, and two different authorities publish the rules for it.",
  heroKey: "riverTown",
  sections: [
    {
      kind: "intro",
      paragraphs: [
        "The Noosa River is the half of the shire that does not appear on the postcards. It runs from the bar at the river mouth past Noosaville and Tewantin to Lake Cootharaba, and everything on it is slower than the beach.",
        "It is also the half that is easiest to get wrong. The bar is a working bar, the sand on the North Shore needs a permit, and the lake at the far end belongs to the park service rather than to the town. Two authorities publish the rules for this water, and both are worth reading before you go out.",
        "This is the river from the sea to the lake: what is on each reach, how to get on it, and what the rules say.",
      ],
    },
    {
      kind: "chapter",
      heading: "The bar, and why it is the whole story",
      paragraphs: [
        "The river meets the sea at the northern end of Main Beach, and the bar there is the reason the river is a river rather than a lake. The tide runs through it, the swell breaks on it, and the sand moves with the dredging. From the beach it looks like a channel. From a small boat it is the most demanding water in the shire.",
        "Maritime Safety Queensland publishes the guidance for crossing a bar, and the hire operators will tell you what the day is doing. If they say the mouth is not on, it is not on. The sand at the river end of Main Beach also comes and goes with the tide, which is why the Spit is a different shape every summer.",
        "None of this stops the river from being the best water in the shire to be on. It just means the bar is the part you plan around rather than the part you improvise.",
      ],
      figure: "waterQueenslandStateArchives3",
    },
    {
      kind: "chapter",
      heading: "The reach below the headland: Noosaville and the Terrace",
      paragraphs: [
        "The first reach is the calm one. Gympie Terrace runs along the northern bank at Noosaville, with jetties, marinas and cafes on the water side and the road on the other. The water in front of it is sheltered and slow. This is where the kayaks and the paddle boards go out, and where the hire operators are.",
        "The Boathouse sits on the water here, with its own table bookings, and the boats moor in front of it. The foreshore is a beach and a jetty rather than a promenade, and the whole thing is a short walk from the apartments that make Noosaville the shire's longest-stay base.",
        "On a still evening the light on this reach is the best in the shire. It is also the reach with the most people on it, and the one where a quiet morning is worth getting up for.",
      ],
      figure: "townGympieTerraceNoosaville",
    },
    {
      kind: "chapter",
      heading: "Tewantin, the marina and the ferry",
      paragraphs: [
        "Up the river from Noosaville the water widens and Tewantin appears. The marina at Noosa Harbour is the working end: boats, a fish market and a short walk along the jetty. The town itself is a main street rather than a destination, and it is the easiest place in the shire to park.",
        "The ferry leaves from the end of Moorindil Street and crosses to the North Shore. Two ferries run, they take cars as well as foot passengers, and the operator's own page carries the timetable and the fare. The council publishes the service as well, and the board at the ramp is the current version.",
        "The crossing is the cheapest ride in the shire and the gateway to everything north of the river. It is also the reason Tewantin exists as a town: the timber came down the river to the wharves here, and the State Library photographs show the logs stacked for rafting.",
      ],
      figure: "waterTewantinNoosaHarbour",
    },
    {
      kind: "chapter",
      heading: "The North Shore, and the sand beyond it",
      paragraphs: [
        "Across the ferry the road runs north through bush to Teewah and the long beach. It is a different shire: no shops, no footpaths, and a beach that is a road. The sand north of the river needs a permit for a vehicle, and the park publishes that rule and the current conditions.",
        "Teewah is the first beach, with the wreck of the Cherry Venture on the sand and the coloured sands further north. Double Island Point is the headland at the end, and the Cooloola coast runs beyond it toward K'Gari. None of it is patrolled, and the rules are the park's rather than the council's.",
        "The honest part: this is the part of the shire where last year's advice is wrong. The sand moves, the permit rules change and the access closes after rain. Read the park's page on the morning you go.",
      ],
      figure: "beachScolou",
    },
    {
      kind: "chapter",
      heading: "Lake Cootharaba and the Everglades",
      paragraphs: [
        "Beyond Tewantin the river opens into Lake Cootharaba, the big water at the end of the system. It is shallow, it is wide, and on a still day it is the quietest place in the shire. The Noosa Everglades sit inside the Cooloola Recreation Area at the far end of it.",
        "Getting there is a boat trip or a long drive, and both are worth doing. The park publishes the access rules, the camping and the conditions, and it decides what is open on the day. We do not copy its rules onto this page, because they change.",
        "The lake is also where the river stops being a town river. Past a certain point there are no jetties, no cafes and no services, and the water is the reason to be there and nothing else is.",
      ],
      figure: "wildCooloolaRegionGreat4",
    },
    {
      kind: "chapter",
      heading: "Getting on it: hire, the ferry and the ramps",
      paragraphs: [
        "There are three ways to get on the river. The hire operators on Gympie Terrace will put you in a kayak, a paddle board or a small boat, and they publish their own prices, hours and terms. The ferry crosses from Tewantin and takes a car. And the ramps at Noosaville and Tewantin are where a boat of your own goes in.",
        "For most visitors the paddle is the version that matters. The water in front of the Terrace is sheltered, the far bank is close enough to reach and come back, and the whole thing takes an hour rather than a day.",
        "The one thing to ask before you hire is what the operator will not let you do. The bar is usually the answer, and if it is not on, the river above it still is.",
      ],
    },
    {
      kind: "chapter",
      heading: "The rules, and the two authorities that hold them",
      paragraphs: [
        "The river is governed by two different sets of rules, and it is worth knowing which is which. Maritime Safety Queensland holds the bar and the boating rules. The park service holds the North Shore sand, the lake and the Cooloola Recreation Area. The council holds the ferry service and the parking.",
        "Fishing has a third set: Queensland publishes the size and bag limits and the seasonal closures, and the marine park zoning is a separate map. We print none of them, because a number that is out of date is worse than no number. The live fishing report on this site is the local view rather than the rule.",
        "If you are only paddling on the Terrace and crossing on the ferry, none of this will touch you. If you are taking a boat out of the river, or driving on the sand, or fishing the lake, read the authority's page first.",
      ],
      figure: "waterNoosaNorthShore3",
    },
    {
      kind: "quote",
      text: "Everyone comes for the bay. The people who come back come for the river, and they cannot always say why.",
    },
    {
      kind: "checklist",
      kicker: "Before you go out",
      title: "Four pages that hold the rules for this water",
      body: "The river has two authorities and a ferry operator, and each one publishes its own current version.",
      items: [
        "Maritime Safety Queensland publishes the bar-crossing guidance",
        "The park publishes the permit for the North Shore sand and the access to the lake",
        "The ferry operator publishes the timetable and the fare",
        "Queensland publishes the recreational fishing rules and the marine park zoning",
      ],
      action: { label: "Maritime Safety Queensland — bar crossings", href: MSQ_BAR },
    },
    {
      kind: "strip",
      label: "The river, from the Terrace to the lake",
      keys: [
        "waterSunsetsoverNoosa",
        "waterNoosavillefromNoosa2",
        "wildCooloolaRegionGreat",
        "riverBoats",
      ],
    },
    {
      kind: "read-next",
      kicker: "Read next",
      title: "Three pages that go with the river",
      items: [
        {
          href: "/see-do/water",
          label: "On the water",
          line: "The river, the ferry, the hire and the bar, on one page.",
          key: "townNoosaBoathouseNoosaville2",
        },
        {
          href: "/see-do/fishing",
          label: "Fishing",
          line: "Three kinds of water, three sets of rules.",
          key: "waterBeachfishingat2",
        },
        {
          href: "/guides/hinterland",
          label: "The hinterland",
          line: "The towns, the hills and the roads behind the coast.",
          key: "wildCooroyHotel",
        },
      ],
    },
    {
      kind: "close",
      kicker: "The far end",
      title: "The lake is a different day, and the park holds its rules",
      body: "Lake Cootharaba and the Everglades are inside the Cooloola Recreation Area, and the park publishes the access, the camping and the conditions. Read its page before you plan the drive, not after.",
      action: { label: "Cooloola Recreation Area", href: QPWS_COOLOOLA },
    },
  ],
  sources: [
    { label: "Maritime Safety Queensland — bar crossings", href: MSQ_BAR },
    { label: "QPWS — Cooloola Recreation Area", href: QPWS_COOLOOLA },
    { label: "QPWS — Great Sandy Marine Park", href: QPWS_MARINE },
    { label: "Noosa Council — the North Shore ferry", href: COUNCIL_FERRY },
    { label: "Noosa North Shore Ferries", href: FERRY_OPERATOR },
    { label: "Queensland — recreational fishing", href: DAF_RECREATIONAL },
  ],
  checked: GUIDES_CHECKED,
};

const hinterland: Guide = {
  slug: "hinterland",
  name: "The hinterland",
  eyebrow: "Behind the coast",
  title: "The hinterland, and the towns behind the coast",
  standfirst:
    "The hills start a few kilometres behind the beach, and the towns in them are working towns with a main street, a hotel and a post office.",
  heroKey: "tinbeerwah",
  sections: [
    {
      kind: "intro",
      paragraphs: [
        "Behind the coast the shire climbs into hills that most visitors never see. Cooroy is the town on the highway with the clock in the roundabout. Pomona is further north, with a hotel on the corner and a mountain behind it. Between them the roads are quiet and the distances are longer than the map suggests.",
        "The hinterland exists because of the river and the timber. The Noosa River carried logs from the hills to the wharves at Tewantin, and the towns grew where the road and the water met. The State Library photographs show the logs stacked for rafting in the 1880s and the ship Noosa at a wharf.",
        "This is the country in order: the towns, the lookouts, the lake at the end of the river, and the point where the shire stops and the Sunshine Coast hinterland begins.",
      ],
    },
    {
      kind: "chapter",
      heading: "Why the hinterland exists: the river and the timber",
      paragraphs: [
        "Before the coast was a destination it was a timber port. The river was the road: logs were cut in the hills, floated down to the wharves at Tewantin and loaded onto ships. The towns on the highway grew up where the teamsters and the river met.",
        "That history is still visible in the buildings. Cooroy has an old bank building on the corner, a post office behind a tree and a soldiers memorial hall. Pomona has a two-storey timber hotel. Neither town is dressed for visitors, and that is the reason to go.",
        "The photographs on this page are from the State Library of Queensland and the Queensland State Archives. They are the clearest record of what the country looked like before the coast was worth the drive.",
      ],
      figure: "townStateLibQld3",
    },
    {
      kind: "chapter",
      heading: "Cooroy, the town on the highway",
      paragraphs: [
        "Cooroy is the first town behind the coast and the easiest to reach. The clock stands in the middle of the roundabout, the old bank building has a striped awning, and the Country Women's Association hall sits behind the trees. The main street is a working street: a hotel, a post office, shops that open early and close early.",
        "The Cooroy Hotel is the one place to eat we hold in the country, with a bistro, a bar and a bottleshop, and its own page carries the menu and the hours. The hinterland is not a place to come for a long list of restaurants.",
        "What Cooroy is good for is a morning. Drive up, walk the street, have lunch, and drive back through the hills rather than the highway. The roads are sealed and quiet, and the whole thing takes half a day.",
      ],
      figure: "wildCooroyClockRoundabout",
    },
    {
      kind: "chapter",
      heading: "Eumundi, and the market that made it famous",
      paragraphs: [
        "Eumundi sits in the hills behind the coast, and it is known for one thing: the market. The Original Eumundi Markets run on their own days, and the market's own page carries the days, the hours and the stall details. We hold no photograph of Eumundi, so this chapter has none, and we would rather say that than put a picture of another town under its name.",
        "The market is the busiest morning in the hills, and the easiest way to meet the place. It is also the reason the town is on the map at all, and the reason the streets around it have the shops they have.",
        "If you are coming for the market, come early and check the market's page rather than a third-party listing. The organiser is the authority, and if the two ever disagree, the organiser is right.",
      ],
    },
    {
      kind: "chapter",
      heading: "Pomona, and the mountain behind it",
      paragraphs: [
        "Pomona is further north on the highway, and it is a smaller town with a bigger backdrop. The hotel is a two-storey timber building on the corner, and Mount Tuchekoi rises behind it. The main street has the same working character as Cooroy's and fewer shops.",
        "The town flooded in 2013, and the photograph of Mill Street under water is the reason the flood markers are on the buildings. The council publishes road information after heavy rain, and the country roads are the first to go under.",
        "Pomona is the northern end of the shire's towns and the place to turn around. Beyond it the highway runs on to Gympie, and the hinterland stops being Noosa's.",
      ],
      figure: "wildQueenslandStateArchives6",
    },
    {
      kind: "chapter",
      heading: "Mount Tinbeerwah and the lookouts",
      paragraphs: [
        "Mount Tinbeerwah is the first hill of the hinterland and the one with the shortest walk. The lookout is in Tewantin National Park, and from the top you can see the river mouth, the coast and the lake behind the town. The park publishes the track and the conditions, and it is the authority on what is open.",
        "The other lookouts are further and quieter. The hills behind Obi Obi and the range toward Mapleton are in the Sunshine Coast hinterland rather than in the shire. The photographs of them in the archives show cleared slopes that are now forest again.",
        "The honest part: a lookout in the rain is a view of cloud. Check the forecast before you drive up, because the hills are where the weather changes first.",
      ],
      figure: "wildTewantinNationalPark",
    },
    {
      kind: "chapter",
      heading: "The lake, the Everglades and the far water",
      paragraphs: [
        "The river ends at Lake Cootharaba, and the lake belongs to the park rather than to the town. It is wide, shallow and quiet, and the Noosa Everglades sit in the Cooloola Recreation Area at the far end of it. The park publishes the access rules, the camping and the conditions.",
        "Getting there is a boat trip or a long drive, and both are worth it. The road is sealed most of the way, and the last stretch is where a normal car stops being enough. The park's page says what is open on the day.",
        "This is the far end of the shire, and it is the part that feels like a different country. Take water, take fuel, and do not plan on a cafe.",
      ],
      figure: "wildCooloolaRegionGreat5",
    },
    {
      kind: "chapter",
      heading: "Where the shire ends",
      paragraphs: [
        "The Noosa Shire stops at the boundary, and the Sunshine Coast hinterland begins. Maleny and Montville are the towns on the Blackall Range, and they are in a different council area with different rules and a different feel. People ask about them, so they are named here, and they are named as being outside the shire rather than as part of it.",
        "The same is true of the Glasshouse Mountains to the south, which you can see from the coast on a clear evening. They are a drive and a day, not a side trip.",
        "The hinterland inside the shire is small: two towns, a mountain, a lake and a lot of road. That is the whole of it, and it is enough for a day.",
      ],
      figure: "wildQueenslandStateArchives",
    },
    {
      kind: "quote",
      text: "The coast is the shire's front room and the hinterland is the house behind it. Most visitors never open the door.",
    },
    {
      kind: "checklist",
      kicker: "Before you drive",
      title: "Four things to check before you leave the highway",
      body: "The country is a drive, and the things that go wrong are the things that close.",
      items: [
        "The park's alerts, for the lookouts and the lake",
        "The council's road information, after heavy rain",
        "The market's own page, for the day and the hours",
        "The tank, because the country roads are longer than they look",
      ],
      action: { label: "QPWS — park alerts", href: QPWS_ALERTS },
    },
    {
      kind: "strip",
      label: "The towns, the hills and the far water",
      keys: [
        "wildCooroyESA",
        "wildCooroyWarMemorial",
        "wildMaleny",
        "wildQueenslandStateArchives2",
      ],
    },
    {
      kind: "read-next",
      kicker: "Read next",
      title: "Three pages that go with the country",
      items: [
        {
          href: "/destinations/noosa-country",
          label: "Noosa Country",
          line: "The place page for Cooroy, Pomona and the hills.",
          key: "wildCooroyPostOffice3",
        },
        {
          href: "/guides/noosa-river",
          label: "The river",
          line: "The water behind the coast, and the rules that go with it.",
          key: "waterNoosariver",
        },
        {
          href: "/see-do/rainy-day",
          label: "When it rains",
          line: "The wet-weather list, and what closes in the rain.",
          key: "wildMillStreetPomona",
        },
      ],
    },
    {
      kind: "close",
      kicker: "The drive",
      title: "The country is a drive, and the roads are quiet",
      body: "Two towns, a mountain, a lake and a lot of sealed road. The place page for Noosa Country says what each of them is like, and the park's pages hold the rules for the parts that are not town. Fill the tank before you leave the highway, because the country roads are longer than they look.",
      action: { label: "See the ten places", href: "/destinations" },
    },
  ],
  sources: [
    { label: "QPWS — Tewantin National Park", href: QPWS_TEWANTIN },
    { label: "QPWS — Cooloola Recreation Area", href: QPWS_COOLOOLA },
    { label: "QPWS — park alerts", href: QPWS_ALERTS },
    { label: "The Original Eumundi Markets", href: EUMUNDI_MARKETS },
    { label: "Noosa Farmers Market", href: FARMERS_MARKET },
    { label: "Noosa Council — parking and transport", href: COUNCIL_PARKING },
  ],
  checked: GUIDES_CHECKED,
};

export const GUIDES: Guide[] = [coastalWalk, firstWeek, noosaRiver, hinterland];

export const GUIDE_SLUGS = GUIDES.map((guide) => guide.slug);

export function getGuide(slug: string): Guide | undefined {
  return GUIDES.find((guide) => guide.slug === slug);
}
