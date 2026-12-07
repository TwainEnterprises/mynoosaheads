/**
 * SourceList — where this comes from: named authorities, linked, with the
 * date we looked.
 */

import Link from "next/link";

import type { Source } from "./types";

export type SourceListProps = {
  sources: Source[];
  title?: string;
  /** The date the sources were retrieved. */
  retrieved?: string;
  className?: string;
};

function isExternal(href: string) {
  return /^https?:\/\//.test(href);
}

export function SourceList({
  sources,
  title = "Where this comes from",
  retrieved,
  className,
}: SourceListProps) {
  return (
    <div className={className ? `source-list ${className}` : "source-list"}>
      <p className="source-list__title type-l2">{title}</p>
      <ul className="source-list__items">
        {sources.map((source) => (
          <li key={source.href} className="source-list__item type-b3">
            {isExternal(source.href) ? (
              <a href={source.href} target="_blank" rel="noopener noreferrer">
                {source.label}
              </a>
            ) : (
              <Link href={source.href}>{source.label}</Link>
            )}
          </li>
        ))}
      </ul>
      {retrieved ? <p className="type-c2">Retrieved {retrieved}</p> : null}
    </div>
  );
}
