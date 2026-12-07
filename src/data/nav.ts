/**
 * The navigation: six top-level items and their second level.
 *
 * The second level is places and needs. It is never a campaign, a season, an
 * award or a partnership. No child appears under two parents.
 *
 * Utility pages are deliberately not in the six: the live data is the most
 * used thing the site carries and it must not cost a navigation slot.
 */

export type NavChild = {
  label: string;
  href: string;
};

export type NavItem = {
  label: string;
  href: string;
  children: NavChild[];
};

export const NAV: NavItem[] = [
  {
    label: "Destinations",
    href: "/destinations",
    children: [
      { label: "Noosa Heads", href: "/destinations/noosa-heads" },
      { label: "Hastings Street", href: "/destinations/hastings-street" },
      { label: "Noosa Junction", href: "/destinations/noosa-junction" },
      { label: "Noosaville", href: "/destinations/noosaville" },
      { label: "Sunshine Beach", href: "/destinations/sunshine-beach" },
      { label: "Peregian Beach", href: "/destinations/peregian-beach" },
      { label: "The park bays and the Spit", href: "/destinations/other-beaches" },
      { label: "Tewantin", href: "/destinations/tewantin" },
      { label: "Noosa Country", href: "/destinations/noosa-country" },
      { label: "Noosa Surrounds", href: "/destinations/noosa-surrounds" },
    ],
  },
  {
    label: "Stay",
    href: "/stay",
    children: [
      { label: "Hotels and resorts", href: "/stay?type=hotels-resorts" },
      { label: "Apartments", href: "/stay?type=apartments" },
      { label: "Houses and holiday letting", href: "/stay?type=houses" },
      { label: "Caravan and camping", href: "/stay?type=caravan-camping" },
      { label: "Retreats and bed and breakfast", href: "/stay?type=retreats-bed-breakfast" },
      { label: "Unique stays", href: "/stay?type=unique-stays" },
      { label: "Dog friendly", href: "/plan/pets" },
      { label: "Access", href: "/plan/accessibility" },
    ],
  },
  {
    label: "See & Do",
    href: "/see-do",
    children: [
      { label: "The beaches", href: "/see-do/beaches" },
      { label: "Noosa National Park", href: "/see-do/national-park" },
      { label: "Walks", href: "/see-do/walks" },
      { label: "On the water", href: "/see-do/water" },
      { label: "Surf", href: "/see-do/surf" },
      { label: "Fishing", href: "/see-do/fishing" },
      { label: "With kids", href: "/see-do/with-kids" },
      { label: "When it rains", href: "/see-do/rainy-day" },
    ],
  },
  {
    label: "Eat & Drink",
    href: "/eat-drink",
    children: [
      { label: "Hastings Street", href: "/eat-drink/hastings-street" },
      { label: "Noosa Junction", href: "/eat-drink/noosa-junction" },
      { label: "Noosaville", href: "/eat-drink/noosaville" },
      { label: "Coffee and breakfast", href: "/eat-drink/coffee-and-breakfast" },
    ],
  },
  {
    label: "What's On",
    href: "/whats-on",
    children: [],
  },
  {
    label: "Plan",
    href: "/plan",
    children: [
      { label: "Getting here", href: "/plan/getting-here" },
      { label: "Getting around", href: "/plan/getting-around" },
      { label: "Parking", href: "/plan/parking" },
      { label: "Accessibility", href: "/plan/accessibility" },
      { label: "Travelling with a dog", href: "/plan/pets" },
      { label: "Beach and water safety", href: "/plan/safety" },
      { label: "When to come", href: "/plan/seasons" },
      { label: "Questions we get asked", href: "/plan/faq" },
    ],
  },
];

/** Reached from the search, the footer and the conditions strip, never from the six. */
export const UTILITY: NavChild[] = [
  { label: "Surf & weather", href: "/surf-and-weather" },
  { label: "Fishing", href: "/fishing" },
  { label: "Guides", href: "/guides" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

/** The four footer columns. Internal routes only. */
export const FOOTER_COLUMNS: { heading: string; links: NavChild[] }[] = [
  {
    heading: "The guide",
    links: NAV.map((item) => ({ label: item.label, href: item.href })),
  },
  {
    heading: "Places",
    links: [
      { label: "Noosa Heads", href: "/destinations/noosa-heads" },
      { label: "Hastings Street", href: "/destinations/hastings-street" },
      { label: "Noosa Junction", href: "/destinations/noosa-junction" },
      { label: "Noosaville", href: "/destinations/noosaville" },
      { label: "Sunshine Beach", href: "/destinations/sunshine-beach" },
      { label: "Peregian Beach", href: "/destinations/peregian-beach" },
    ],
  },
  {
    heading: "Today",
    links: [
      { label: "Surf & weather", href: "/surf-and-weather" },
      { label: "Fishing", href: "/fishing" },
      { label: "Guides", href: "/guides" },
      { label: "What's on", href: "/whats-on" },
      { label: "Plan", href: "/plan" },
    ],
  },
  {
    heading: "About us",
    links: [
      { label: "About", href: "/about" },
      { label: "Contact", href: "/contact" },
      { label: "Privacy", href: "/privacy" },
      { label: "Terms", href: "/terms" },
    ],
  },
];
