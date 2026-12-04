/**
 * MSN-3200 v3 — <SectionHeading />.
 *
 * Eyebrow + display title + optional lede, with an optional "see
 * everything" link parked on the right at desktop width.
 */

import type { ReactNode } from "react";
import Link from "next/link";

import { cx } from "./Pill";

export type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  lede?: ReactNode;
  /** Rendered as a link at the end of the heading row. */
  more?: { label: string; href: string };
  /** Set on dark bands so the type inverts. */
  onDark?: boolean;
  /** Heading level — 2 by default, 3 inside a subsection. */
  level?: 2 | 3;
  id?: string;
  className?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  lede,
  more,
  onDark = false,
  level = 2,
  id,
  className,
}: SectionHeadingProps) {
  const Heading = level === 3 ? "h3" : "h2";

  return (
    <div className={cx("v3-heading", onDark && "v3-heading--on-dark", className)}>
      <div className="v3-heading__row">
        <div className="v3-stack-sm">
          {eyebrow ? (
            <p className={cx("v3-eyebrow", onDark && "v3-eyebrow--on-dark")}>{eyebrow}</p>
          ) : null}
          <Heading id={id} className="v3-heading__title">
            {title}
          </Heading>
        </div>
        {more ? (
          <Link href={more.href} className="v3-heading__more">
            {more.label}
            <span aria-hidden="true">→</span>
          </Link>
        ) : null}
      </div>
      {lede ? <p className="v3-lede">{lede}</p> : null}
    </div>
  );
}

