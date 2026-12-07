/**
 * IndexList — a plain link index in columns.
 *
 * Groups get a heading and a rule; a flat list is rendered as one column.
 */

import Link from "next/link";

import type { IndexGroup, Source } from "./types";

export type IndexListProps = {
  groups?: IndexGroup[];
  items?: Source[];
  className?: string;
};

export function IndexList({ groups, items, className }: IndexListProps) {
  const resolved: IndexGroup[] =
    groups ?? (items ? [{ heading: "", links: items }] : []);

  return (
    <ul className={className ? `index-list ${className}` : "index-list"}>
      {resolved.map((group) => (
        <li key={group.heading || "index"} className="index-list__group">
          {group.heading ? (
            <p className="index-list__heading type-l1">{group.heading}</p>
          ) : null}
          <ul className="index-list__items">
            {group.links.map((link) => (
              <li key={link.href}>
                <Link className="index-list__link type-b3" href={link.href}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </li>
      ))}
    </ul>
  );
}
