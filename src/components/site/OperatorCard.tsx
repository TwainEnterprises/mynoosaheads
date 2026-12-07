/**
 * OperatorCard — one operator, as the directory shows it.
 *
 * The image is the only place on the site with a 12px radius. An operator
 * with no photograph gets a typographic panel: never a grey box, never a
 * stock photograph.
 *
 * The booking button is not rendered here. It belongs to the commercial
 * layer, which owns the label, the link attributes and the disclosure; pass
 * it in as children.
 */

import Link from "next/link";
import type { ReactNode } from "react";

import { Photo } from "./Photo";
import type { Operator } from "./types";

function isExternal(href: string): boolean {
  return /^https?:\/\//.test(href);
}

export type OperatorCardProps = {
  operator: Operator;
  /** The commercial call to action, rendered by the commercial layer. */
  children?: ReactNode;
  className?: string;
};

export function OperatorCard({ operator, children, className }: OperatorCardProps) {
  return (
    <article className={className ? `operator-card ${className}` : "operator-card"}>
      {operator.photo ? (
        <Photo photo={operator.photo} ratio="card" caption={false} />
      ) : (
        <div className="figure-frame figure-frame--card">
          <p className="photo-panel type-c1">{operator.name}</p>
        </div>
      )}
      <p className="operator-card__meta type-l2">{operator.place}</p>
      <h3 className="type-h2">
        {isExternal(operator.href) ? (
          <a href={operator.href} target="_blank" rel="noopener noreferrer">
            {operator.name}
          </a>
        ) : (
          <Link href={operator.href}>{operator.name}</Link>
        )}
      </h3>
      <p className="operator-card__line type-b3">{operator.oneLine}</p>
      {operator.disclosure ? (
        <p className="operator-card__disclosure type-c1">{operator.disclosure}</p>
      ) : null}
      {children ? <div className="operator-card__cta">{children}</div> : null}
    </article>
  );
}
