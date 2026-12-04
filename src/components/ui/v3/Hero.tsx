/**
 * MSN-3200 v3 — <Hero />.
 *
 * Full-bleed photography, a short warm headline, two calls to action and
 * a credit line. The hero owns the page's single <h1>.
 *
 * variant="full"  — the homepage hero (~70vh)
 * variant="short" — a category or hub hero
 * variant="plain" — no photograph; a wash with the same type scale
 */

import type { ReactNode } from "react";
import Image from "next/image";

import { cx } from "./Pill";

export type HeroVariant = "full" | "short" | "plain";

export type HeroProps = {
  title: ReactNode;
  image?: { src: string; alt: string };
  eyebrow?: string;
  lede?: ReactNode;
  actions?: ReactNode;
  /** Photo credit line — required whenever a photograph is shown. */
  credit?: ReactNode;
  variant?: HeroVariant;
  /** Above-the-fold image: loads eagerly with fetchpriority. */
  priority?: boolean;
  className?: string;
};

export function Hero({
  title,
  image,
  eyebrow,
  lede,
  actions,
  credit,
  variant = "full",
  priority = false,
  className,
}: HeroProps) {
  const plain = variant === "plain";

  return (
    <section
      className={cx(
        "v3-hero",
        variant === "short" && "v3-hero--short",
        plain && "v3-hero--plain",
        className,
      )}
    >
      {image && !plain ? (
        <div className="v3-hero__media">
          <Image
            src={image.src}
            alt={image.alt}
            fill
            priority={priority}
            sizes="100vw"
            className="v3-hero__image"
          />
          <div className="v3-hero__scrim" aria-hidden="true" />
        </div>
      ) : null}

      <div className="v3-hero__inner">
        {eyebrow ? (
          <p className={cx("v3-eyebrow", !plain && "v3-eyebrow--on-dark")}>{eyebrow}</p>
        ) : null}
        <h1 className="v3-hero__title">{title}</h1>
        {lede ? <p className="v3-hero__lede">{lede}</p> : null}
        {actions ? <div className="v3-hero__actions">{actions}</div> : null}
        {credit ? <p className="v3-hero__credit">{credit}</p> : null}
      </div>
    </section>
  );
}

