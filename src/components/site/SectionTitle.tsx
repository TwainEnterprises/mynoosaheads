/**
 * SectionTitle — the eyebrow, the heading and the one-paragraph introduction
 * that every section opens with.
 */

import type { ReactNode } from "react";

export type SectionTitleProps = {
  kicker?: string;
  title: string;
  intro?: ReactNode;
  /** h2 for a section, h3 for a block inside one. */
  level?: 2 | 3;
  /** A tighter gap, for a compact band. */
  tight?: boolean;
  className?: string;
};

export function SectionTitle({
  kicker,
  title,
  intro,
  level = 2,
  tight = false,
  className,
}: SectionTitleProps) {
  const Heading = level === 3 ? "h3" : "h2";
  const type = level === 3 ? "type-d3" : "type-d2";

  return (
    <div
      className={[
        "section-title",
        tight ? "section-title--tight" : "",
        className ?? "",
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {kicker ? <p className="kicker type-l1">{kicker}</p> : null}
      <Heading className={`section-title__head ${type}`}>{title}</Heading>
      {intro ? <div className="section-title__intro type-b2">{intro}</div> : null}
    </div>
  );
}
