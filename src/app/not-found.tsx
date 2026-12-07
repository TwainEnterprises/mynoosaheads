import Link from "next/link";

import { IndexList } from "@/components/site";
import { NAV, UTILITY } from "@/data/nav";

/**
 * 404 — the six sections, the conditions page and the contact page. It does
 * not apologise at length.
 */
export default function NotFound() {
  return (
    <div className="page-shell">
      <div className="page">
        <header className="page-head stack-16">
          <p className="kicker type-l1">Not found</p>
          <h1 className="type-d1">That page is not here</h1>
          <p className="type-b1">
            The address may have changed, or it may never have existed. The
            guide is below.
          </p>
        </header>
      </div>

      <section className="pat-index">
        <div className="page">
          <IndexList
            groups={[
              ...NAV.map((item) => ({
                heading: item.label,
                links: [
                  { label: `All ${item.label.toLowerCase()}`, href: item.href },
                  ...item.children.map((child) => ({
                    label: child.label,
                    href: child.href,
                  })),
                ],
              })),
              {
                heading: "Elsewhere",
                links: UTILITY.map((item) => ({
                  label: item.label,
                  href: item.href,
                })),
              },
            ]}
          />
          <p className="stack-24 type-b3">
            Still nothing? <Link className="link" href="/contact">Write to us</Link>.
          </p>
        </div>
      </section>
    </div>
  );
}
