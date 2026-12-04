/**
 * MSN-3200 v3 — <Rail />.
 *
 * A responsive card rail. One column on a phone, two or three from
 * tablet width, and an optional feature layout (one wide card + a
 * stacked aside) for the big editorial blocks.
 */

import type { ReactNode } from "react";

import { cx } from "./Pill";

export type RailColumns = 2 | 3 | "feature";

export type RailProps = {
  children: ReactNode;
  columns?: RailColumns;
  className?: string;
  /** Accessible name when the rail is a list of links. */
  label?: string;
};

export function Rail({ children, columns = 3, className, label }: RailProps) {
  return (
    <div
      className={cx("v3-rail", "v3-rail--" + String(columns), className)}
      role={label ? "group" : undefined}
      aria-label={label}
    >
      {children}
    </div>
  );
}

export type RailAsideProps = {
  children: ReactNode;
  className?: string;
};

export function RailAside({ children, className }: RailAsideProps) {
  return <div className={cx("v3-rail__aside", className)}>{children}</div>;
}

