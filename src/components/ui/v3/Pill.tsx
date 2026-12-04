/**
 * MSN-3200 v3 — <Pill />.
 *
 * A small label: category, state or disclosure. Never colour-only — the
 * text carries the meaning, the tint is decoration.
 */

import type { ReactNode } from "react";

export type PillVariant = "default" | "solid" | "sea" | "on-dark";

export type PillProps = {
  children: ReactNode;
  variant?: PillVariant;
  /** Renders a leading dot (used for "live" / "seasonal" pills). */
  dot?: boolean;
  className?: string;
};

export function cx(...parts: Array<string | false | null | undefined>): string {
  return parts.filter(Boolean).join(" ");
}

export function Pill({ children, variant = "default", dot = false, className }: PillProps) {
  return (
    <span className={cx("v3-pill", variant !== "default" && "v3-pill--" + variant, className)}>
      {dot ? <span className="v3-pill__dot" aria-hidden="true" /> : null}
      {children}
    </span>
  );
}

