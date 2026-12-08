import Link from "next/link";

const COLUMNS: { head: string; links: { label: string; href: string }[] }[] = [
  {
    head: "Explore",
    links: [
      { label: "Destinations", href: "/destinations" },
      { label: "Stay", href: "/stay" },
      { label: "See & Do", href: "/see-do" },
      { label: "Eat & Drink", href: "/eat-drink" },
    ],
  },
  {
    head: "Plan",
    links: [
      { label: "Getting here", href: "/plan/getting-here" },
      { label: "Getting around", href: "/plan/getting-around" },
      { label: "Parking", href: "/plan/parking" },
      { label: "Surf & weather", href: "/surf-and-weather" },
    ],
  },
  {
    head: "About",
    links: [
      { label: "Who we are", href: "/about" },
      { label: "How we make money", href: "/about" },
      { label: "Photo credits", href: "/about" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    head: "Elsewhere",
    links: [
      { label: "Surf report", href: "/surf-and-weather" },
      { label: "Fishing report", href: "/fishing" },
      { label: "What's on", href: "/whats-on" },
      { label: "Guides", href: "/guides" },
    ],
  },
];

/** A light footer: four columns, one line of disclosure, the small print. */
export function SiteFooter() {
  return (
    <footer className="s-foot">
      <div className="s-shell">
        <div className="s-foot__grid">
          {COLUMNS.map((column) => (
            <div key={column.head}>
              <p className="s-foot__head">{column.head}</p>
              <ul className="s-foot__list">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <Link href={link.href}>{link.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="s-foot__small">
          <span>© 2026 My Noosa Heads. Not affiliated with Tourism Noosa or Noosa Shire Council.</span>
          <span>
            <Link href="/privacy">Privacy</Link> · <Link href="/terms">Terms</Link>
          </span>
        </div>
      </div>
    </footer>
  );
}
