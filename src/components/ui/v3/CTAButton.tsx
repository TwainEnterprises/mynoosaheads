/**
 * MSN-3200 v3 — <CTAButton />.
 *
 * One button, five looks. Internal hrefs render through next/link; an
 * href starting with http renders a plain anchor with a safe rel and an
 * accessible name that says it opens in a new tab.
 */

import type { ReactNode } from "react";
import Link from "next/link";

import { cx } from "./Pill";

export type CTAVariant = "primary" | "sea" | "outline" | "on-dark" | "on-dark-solid";
export type CTASize = "sm" | "md" | "lg";

export type CTAButtonProps = {
  href: string;
  children: ReactNode;
  variant?: CTAVariant;
  size?: CTASize;
  /** Adds a trailing arrow that nudges on hover. */
  arrow?: boolean;
  className?: string;
  /** Overrides the accessible name (useful when the label is short). */
  ariaLabel?: string;
};

export function CTAButton({
  href,
  children,
  variant = "primary",
  size = "md",
  arrow = false,
  className,
  ariaLabel,
}: CTAButtonProps) {
  const classes = cx(
    "v3-btn",
    "v3-btn--" + variant,
    size !== "md" && "v3-btn--" + size,
    className,
  );

  const inner = (
    <>
      {children}
      {arrow ? (
        <span className="v3-btn__arrow" aria-hidden="true">
          →
        </span>
      ) : null}
    </>
  );

  const external = /^https?:/i.test(href);

  if (external) {
    return (
      <a
        href={href}
        className={classes}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={ariaLabel}
      >
        {inner}
      </a>
    );
  }

  return (
    <Link href={href} className={classes} aria-label={ariaLabel}>
      {inner}
    </Link>
  );
}

