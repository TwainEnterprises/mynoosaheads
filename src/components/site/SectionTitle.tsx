import type { ReactNode } from "react";

export interface SectionTitleProps {
  /** Small script line above the heading. */
  kicker?: string;
  title: string;
  intro?: ReactNode;
  align?: "left" | "center";
  className?: string;
  as?: "h1" | "h2" | "h3";
}

/** The heading style the whole site uses: capitals, letterspaced, quiet. */
export function SectionTitle({
  kicker,
  title,
  intro,
  align = "left",
  className = "",
  as: Tag = "h2",
}: SectionTitleProps) {
  return (
    <div className={`s-titleblock s-titleblock--${align} ${className}`}>
      {kicker ? <p className="s-kicker">{kicker}</p> : null}
      <Tag className="s-title">{title}</Tag>
      {intro ? <div className="s-titleblock__intro">{intro}</div> : null}
    </div>
  );
}
