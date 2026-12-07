/**
 * The blocks the practical, what's-on and notice templates are assembled
 * from.
 *
 * The shared component library owns the page shell, the photographs, the
 * section titles, the source list, the byline, the conditions table, the event
 * card and the local note. This file holds the blocks that library does not
 * provide: the authority link, the fact table, the checklist, the summary card
 * and the ruled row. All of them use the shared stylesheet's classes.
 *
 * A block never creates a section and never carries vertical padding of its
 * own beyond the pattern it sits in.
 */

import type { ReactNode } from "react";
import Link from "next/link";

import { LocalNote } from "@/components/site/LocalNote";
import { Photo } from "@/components/site/Photo";
import type { LibraryPhoto } from "@/data/photo-index";

/**
 * The one hand-written accent on a page comes from the shared component
 * library, so every lane sets it identically.
 */
export { LocalNote };

/* ────────────────────────────────────────────────────────────────
 * AlertLink — the authority's own live page, and the date we looked
 * ──────────────────────────────────────────────────────────────── */

export function AlertLink({
  authority,
  href,
  what,
  looked,
}: {
  authority: string;
  href: string;
  what: string;
  looked: string;
}) {
  return (
    <p className="type-b3">
      <span className="type-l2">Live page · </span>
      {authority} publishes {what}. We do not restate it here; we looked at it on {looked}.{" "}
      <a className="link" href={href} target="_blank" rel="noopener noreferrer">
        Open {authority}
      </a>
    </p>
  );
}

/* ────────────────────────────────────────────────────────────────
 * FactTable — durable facts, and nothing else
 * ──────────────────────────────────────────────────────────────── */

export function FactTable({
  title,
  rows,
}: {
  title: string;
  rows: { label: string; value: string }[];
}) {
  return (
    <table className="conditions-table">
      <caption className="type-l2">{title}</caption>
      <thead>
        <tr>
          <th scope="col" className="type-l2">
            What
          </th>
          <th scope="col" className="type-l2">
            Detail
          </th>
        </tr>
      </thead>
      <tbody>
        {rows.map((row) => (
          <tr key={row.label}>
            <th scope="row" className="type-l1">
              {row.label}
            </th>
            <td className="type-b3">{row.value}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

/* ────────────────────────────────────────────────────────────────
 * Checklist — what to check before you commit
 * ──────────────────────────────────────────────────────────────── */

export function Checklist({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <p className="kicker type-l1" style={{ marginBottom: "12px" }}>
        {title}
      </p>
      <ul>
        {items.map((item) => (
          <li
            key={item}
            className="type-b3"
            style={{
              borderTop: "1px solid var(--v4-rule)",
              paddingBlock: "12px",
            }}
          >
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ────────────────────────────────────────────────────────────────
 * SummaryCard — one linked page, as an index shows it
 * ──────────────────────────────────────────────────────────────── */

export function SummaryCard({
  href,
  photo,
  meta,
  title,
  line,
}: {
  href: string;
  photo: LibraryPhoto;
  meta: string;
  title: string;
  line: string;
}) {
  // The photograph is not wrapped in a link: its credit is itself a link to
  // the Commons file page, and an anchor inside an anchor is invalid markup
  // that browsers silently break. The heading carries the link.
  return (
    <article className="stack-12">
      <Photo photo={photo} ratio="card" zoom />
      <p className="type-l2" style={{ color: "var(--v4-ink-soft)" }}>
        {meta}
      </p>
      <h3 className="type-h1">
        <Link href={href}>{title}</Link>
      </h3>
      <p className="type-b3">{line}</p>
    </article>
  );
}

/* ────────────────────────────────────────────────────────────────
 * RuledRow — one row of an editorial list
 * ──────────────────────────────────────────────────────────────── */

export function RuledRow({
  heading,
  children,
}: {
  heading: string;
  children: ReactNode;
}) {
  return (
    <div
      style={{
        borderTop: "1px solid var(--v4-rule)",
        paddingBlock: "24px",
      }}
    >
      <h3 className="type-h2" style={{ marginBottom: "12px" }}>
        {heading}
      </h3>
      <div className="type-b3 stack-12">{children}</div>
    </div>
  );
}
