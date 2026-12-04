/**
 * Site constants — the single source of truth for the brand, the footer
 * and the eight areas the guide is organised around.
 *
 * Live data is fetched server-side from lib/live-data.ts and is never baked
 * into this file. Australian English throughout, and no invented facts.
 */

export const SITE = {
  brand: "My Noosa Heads",
  brandShort: "mynoosaheads",
  tagline: "By the headland, by the bar.",
  domain: "mynoosaheads.com",
  /**
   * The canonical host is the live deployment. The apex domain
   * mynoosaheads.com is a parked lander and is not used here.
   */
  productionUrl: "https://mynoosaheads.vercel.app",
  stagingUrl: "https://mynoosaheads.vercel.app",
  email: "hello@mynoosaheads.com",
  locale: "en-AU",
  region: "Queensland, Australia",
  established: 2026,
  editor: {
    name: "The My Noosa Heads editors",
    role: "Coastal editorial team",
    location: "Noosa Heads, Queensland",
  },
} as const;

/**
 * The eight areas, in the order a person needs them: what the coast is
 * doing, the park on the point, then the practical questions.
 */
export const NAV = [
  { label: "Surf & weather", href: "/surf-and-weather", description: "Swell, wind, tide and UV, updated through the day." },
  { label: "National Park", href: "/noosa-national-park", description: "The coastal walk, the inland tracks and current alerts." },
  { label: "Accommodation", href: "/accommodation", description: "Which part of town to base yourself in." },
  { label: "Things to do", href: "/things-to-do", description: "Hastings Street, the river, the villages, the beaches." },
  { label: "Fishing", href: "/fishing-reports", description: "Tides, the rules and where to cast." },
  { label: "Boats", href: "/boats-and-watercraft", description: "Ramps, hire and the bar." },
  { label: "Travel", href: "/travel-and-transport", description: "The drive, the airport, the ferry and the buses." },
  { label: "Webcams", href: "/webcams", description: "Public feeds worth checking before you leave the house." },
] as const;

/**
 * The eight areas as content records: a short pitch for the homepage and
 * the sources each page leans on.
 */
export const CATEGORIES = [
  {
    slug: "surf-and-weather",
    href: "/surf-and-weather",
    navLabel: "Surf & weather",
    icon: "Wave" as const,
    pitch: "What the swell, the wind and the tide are doing at the headland right now.",
    longDescription:
      "The Noosa bar opens on an outgoing tide with a south-east wind under 15 km/h. We pull the marine numbers from the Bureau of Meteorology's Capricornia–Hervey Bay district and Open-Meteo's marine API, so the table on the page updates itself without anyone pushing it by hand.",
    primarySources: [
      { label: "BOM Capricornia–Hervey Bay", href: "https://www.bom.gov.au/qld/forecasts/coastal.shtml" },
      { label: "Open-Meteo Marine Weather API", href: "https://open-meteo.com/en/docs/marine-weather-api" },
      { label: "BOM Tewantin tide", href: "https://www.bom.gov.au/australia/tides/#!/qld-tewantin" },
    ],
  },
  {
    slug: "noosa-national-park",
    href: "/noosa-national-park",
    navLabel: "Noosa National Park",
    icon: "ParkGate" as const,
    pitch: "The coastal walk, the quieter inland tracks, and the alerts to check first.",
    longDescription:
      "Noosa National Park covers about 4,000 hectares between Noosa Heads and Peregian Beach and is managed by the Queensland Parks and Wildlife Service. We link straight to the QPWS alerts and conditions pages so you can check before you drive.",
    primarySources: [
      { label: "QPWS — Noosa National Park", href: "https://parks.qld.gov.au/find-a-park/national-parks/noosa-national-park" },
      { label: "QPWS park alerts", href: "https://parks.qld.gov.au/park-alerts" },
    ],
  },
  {
    slug: "accommodation",
    href: "/accommodation",
    navLabel: "Accommodation",
    icon: "Compass" as const,
    pitch: "Five places to base yourself, and what each one costs you in driving.",
    longDescription:
      "We hold no inventory and quote no prices. The search hands your dates to a booking partner, and the partner shows you live availability and the real rate. Every monetised link is labelled before you click; the full statement is in the footer.",
    primarySources: [
      // MSN-3200 rework (D3): the four operators' own affiliate sign-up pages
      // were here. They read as live programme links on a site that has
      // signed nothing, so they are gone. We cite the official Noosa listing
      // instead, and the partner rail carries the disclosure.
      { label: "Visit Noosa — where to stay", href: "https://www.visitnoosa.com.au/stay/hotels-resorts" },
    ],
  },
  {
    slug: "things-to-do",
    href: "/things-to-do",
    navLabel: "Things to do",
    icon: "Eucalyptus" as const,
    pitch: "The headland, the river and the villages, in the order the weather allows.",
    longDescription:
      "We organise the guide around what people actually do here: Hastings Street, the Noosa River, the hinterland villages at Pomona, Cooran and Kin Kin, and the surf beaches. Each has its own weather and tide cues.",
    primarySources: [
      { label: "Tourism Noosa", href: "https://www.visitnoosa.com.au/" },
      { label: "Noosa Council — About Noosa", href: "https://www.noosa.qld.gov.au/Community/About-Noosa" },
    ],
  },
  {
    slug: "fishing-reports",
    href: "/fishing-reports",
    navLabel: "Fishing reports",
    icon: "Fish" as const,
    pitch: "The rules, the tides and the places worth a cast.",
    longDescription:
      "Recreational fishing in Queensland runs on a size-and-possession-limit framework. We publish the current Noosa-region rules, point at the Queensland Government's recreational fishing page, and link the BOM tide for Tewantin.",
    primarySources: [
      { label: "QLD recreational fishing rules", href: "https://www.qld.gov.au/recreation/activities/boating-fishing/rec-fishing" },
      { label: "BOM Tewantin tide", href: "https://www.bom.gov.au/australia/tides/#!/qld-tewantin" },
    ],
  },
  {
    slug: "boats-and-watercraft",
    href: "/boats-and-watercraft",
    navLabel: "Boats & watercraft",
    icon: "Boat" as const,
    pitch: "Hire, public ramps, and what the bar is doing today.",
    longDescription:
      "Crossing the Noosa River bar is a forecast-driven decision. We link Marine Safety Queensland's bar-crossing bulletin, Noosa Council's ramp information, and the hire operators working out of Noosaville and Tewantin. Hire prices are set by the operator; check their page before you book.",
    primarySources: [
      { label: "MSQ bar crossings", href: "https://www.msq.qld.gov.au/Safety/Bar-crossings-and-coastal-conditions" },
      { label: "Noosa Council — Parks and Facilities", href: "https://www.noosa.qld.gov.au/Services-and-Facilities/Parks-and-Facilities" },
    ],
  },
  {
    slug: "travel-and-transport",
    href: "/travel-and-transport",
    navLabel: "Travel & transport",
    icon: "Compass" as const,
    pitch: "The Bruce Highway, the airport, the ferry and the local buses.",
    longDescription:
      "Driving to Noosa means the Bruce Highway and the Eumundi–Noosa road network. Live closures come from qldtraffic.qld.gov.au; Sunshine Coast Airport publishes its own arrivals. The Noosa Ferry connects Noosa Heads, Noosaville and Tewantin along the river.",
    primarySources: [
      { label: "QLD Traffic", href: "https://qldtraffic.qld.gov.au/" },
      { label: "Sunshine Coast Airport", href: "https://www.sunshinecoastairport.com.au/" },
      { label: "Noosa Ferry", href: "https://www.noosaferry.com/" },
    ],
  },
  {
    slug: "webcams",
    href: "/webcams",
    navLabel: "Webcams",
    icon: "Camera" as const,
    pitch: "Public coastal cameras, linked to the people who run them.",
    longDescription:
      "Sunshine Coast Council maintains a small set of public coastal cameras and Surf Life Saving Queensland publishes patrol flags and stills. Where a feed can be embedded with attribution we embed it; where the operator wants a link-out, we link.",
    primarySources: [
      { label: "Surf Life Saving QLD", href: "https://www.lifesaving.com.au/" },
      { label: "Beachsafe", href: "https://beachsafe.org.au/" },
    ],
  },
] as const;

/**
 * Footer columns. Every monetised link carries a disclosure label, and
 * every legal link carries the statute it answers to.
 *
 * There is no newsletter field anywhere on the site.
 */
export const FOOTER_DISCLOSURE = {
  columns: [
    {
      heading: "The guide",
      links: [
        { label: "Surf & weather", href: "/surf-and-weather" },
        { label: "National Park", href: "/noosa-national-park" },
        { label: "Accommodation", href: "/accommodation" },
        { label: "Things to do", href: "/things-to-do" },
        { label: "Fishing", href: "/fishing-reports" },
        { label: "Boats", href: "/boats-and-watercraft" },
        { label: "Travel", href: "/travel-and-transport" },
        { label: "Webcams", href: "/webcams" },
      ],
    },
    {
      heading: "Where we look",
      links: [
        { label: "BOM Capricornia–Hervey Bay", href: "https://www.bom.gov.au/qld/forecasts/coastal.shtml", external: true },
        { label: "Open-Meteo", href: "https://open-meteo.com/", external: true },
        { label: "QLD Traffic", href: "https://qldtraffic.qld.gov.au/", external: true },
        { label: "Surf Life Saving QLD", href: "https://www.lifesaving.com.au/", external: true },
        { label: "Beachsafe", href: "https://beachsafe.org.au/", external: true },
      ],
    },
    {
      heading: "About us",
      links: [
        { label: "About", href: "/about" },
        { label: "Contact", href: "/contact" },
        { label: "Hello, Noosa", href: "/hello-noosa" },
      ],
    },
    {
      heading: "Legal",
      links: [
        { label: "Privacy", href: "/privacy", disclosure: "Privacy Act 1988 (Cth)" },
        { label: "Affiliate disclosure", href: "#affiliate-disclosure", disclosure: "ACCC Sch 2" },
        { label: "Spam Act statement", href: "/privacy#spam-act-2003", disclosure: "Spam Act 2003" },
      ],
    },
    {
      heading: "Local bodies",
      links: [
        { label: "Noosa Council", href: "https://www.noosa.qld.gov.au/", external: true },
        { label: "Tourism Noosa", href: "https://www.visitnoosa.com.au/", external: true },
        { label: "Sunshine Coast Council", href: "https://www.sunshinecoast.qld.gov.au/", external: true },
        { label: "QPWS", href: "https://www.qld.gov.au/environment/parks", external: true },
      ],
    },
  ],
  /**
   * The longer statement, shown in the footer of every page rather than on
   * a route most visitors would never find. The block carries
   * id="affiliate-disclosure" so the Legal column link scrolls here.
   */
  complianceBand:
    "My Noosa Heads is independent. We don’t run a newsletter, collect email addresses, or operate a login. Some links on this site point to operators we list for your convenience — places to stay, things to do, and the official Noosa listings. We have no signed affiliate agreement with any of them, so no link on this site earns us a commission today, and the price you pay is the price the operator shows you. If we do sign an agreement, this statement changes before the link does, and the disclosure always appears before you click. The full statement sits under the Legal column, per the Competition and Consumer Act 2010 (Cth) Schedule 2.",
  region: "AU · en-AU · Queensland, Australia",
  copyrightYear: 2026,
} as const;

/**
 * The short label that sits next to any monetised link, per the Australian
 * Consumer Law.
 */
export const ACCC_DISCLOSURE = {
  pill: "Partner",
  body:
    "Some links on this page point to operators we list for your convenience. We have no signed affiliate agreement with them yet, so no link on this page earns us a commission and the price you pay is the price the operator shows you. We only recommend things we would use ourselves, and a commercial relationship would not change what we write. See the footer for the full statement, per the Competition and Consumer Act 2010 (Cth) Schedule 2.",
} as const;
