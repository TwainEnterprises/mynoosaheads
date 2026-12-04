/**
 * <SectionTitle /> — a line of handwriting, then a small capitals heading,
 * then an optional introduction.
 */
import type { ReactNode } from "react";

export interface SectionTitleProps {
  /** Script accent above the title. Short, not a label. */
  kicker?: string;
  title: string;
  intro?: ReactNode;
  align?: "left" | "center";
  className?: string;
  /** Heading level for document outline. Default 2. */
  as?: "h1" | "h2" | "h3";
}

export function SectionTitle({
  kicker,
  title,
  intro,
  align = "left",
  className = "",
  as: Tag = "h2",
}: SectionTitleProps) {
  return (
    <div className={`v3-section-title v3-section-title--${align} ${className}`}>
      {kicker ? <p className="v3-section-title__kicker">{kicker}</p> : null}
      <Tag className="v3-section-title__title">{title}</Tag>
      {intro ? <div className="v3-section-title__intro">{intro}</div> : null}
    </div>
  );
}
