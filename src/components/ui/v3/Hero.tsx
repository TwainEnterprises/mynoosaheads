/**
 * <Hero /> — a full-bleed photograph, a line of handwriting, a capitals
 * title and at most two buttons. The hero owns the page's single <h1>.
 *
 * variant="full"   the front page
 * variant="short"  a section or hub page
 * variant="plain"  no photograph: the same type on white
 */

import type { ReactNode } from "react";

import { cx } from "./cx";
import { PhotoImage } from "./PhotoImage";

export type HeroVariant = "full" | "short" | "plain";

export type HeroProps = {
  title: ReactNode;
  image?: { src: string; alt: string };
  /** Handwritten line above the title. */
  kicker?: string;
  /** Small capitals label. Use sparingly. */
  eyebrow?: string;
  lede?: ReactNode;
  actions?: ReactNode;
  /** Photo credit — required whenever a photograph is shown. */
  credit?: ReactNode;
  variant?: HeroVariant;
  /** Above-the-fold image: loads eagerly. */
  priority?: boolean;
  className?: string;
};

export function Hero({
  title,
  image,
  kicker,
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
          <PhotoImage
            src={image.src}
            alt={image.alt}
            priority={priority}
            sizes="100vw"
            className="v3-hero__image"
            fallbackLabel={image.alt}
          />
        </div>
      ) : null}
      {image && !plain ? <div className="v3-hero__scrim" aria-hidden="true" /> : null}

      <div className="v3-hero__inner">
        {kicker ? <p className="v3-hero__kicker">{kicker}</p> : null}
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
