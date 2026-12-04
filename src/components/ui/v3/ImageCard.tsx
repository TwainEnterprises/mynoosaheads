/**
 * MSN-3200 v3 — <ImageCard />.
 *
 * The workhorse card: photograph, eyebrow, title, blurb and a
 * "read more" affordance. The whole card is clickable through the
 * title's link overlay, so the visible title remains the accessible name.
 */

import Link from "next/link";
import Image from "next/image";

import { cx } from "./Pill";

export type CardImage = {
  src: string;
  alt: string;
};

export type ImageCardProps = {
  image: CardImage;
  title: string;
  href: string;
  blurb?: string;
  eyebrow?: string;
  /** Text of the closing affordance. Defaults to "Read more". */
  ctaLabel?: string;
  /** Photo credit line, rendered under the card. */
  credit?: string;
  /** Credit link (the Commons page for the photograph). */
  creditHref?: string;
  aspect?: "default" | "tall" | "wide";
  /** Inverts the card for use on a dark band. */
  onDark?: boolean;
  className?: string;
};

export function ImageCard({
  image,
  title,
  href,
  blurb,
  eyebrow,
  ctaLabel = "Read more",
  credit,
  creditHref,
  aspect = "default",
  onDark = false,
  className,
}: ImageCardProps) {
  return (
    <article className={cx("v3-card", onDark && "v3-card--on-dark", className)}>
      <div
        className={cx(
          "v3-card__media",
          aspect === "tall" && "v3-card__media--tall",
          aspect === "wide" && "v3-card__media--wide",
        )}
      >
        <Image
          src={image.src}
          alt={image.alt}
          fill
          sizes="(min-width: 1024px) 30vw, (min-width: 640px) 46vw, 92vw"
          className="v3-card__image"
        />
      </div>

      <div className="v3-card__body">
        {eyebrow ? <p className="v3-eyebrow">{eyebrow}</p> : null}
        <h3 className="v3-card__title">
          <Link href={href} className="v3-card__link">
            {title}
          </Link>
        </h3>
        {blurb ? <p className="v3-card__blurb">{blurb}</p> : null}
        <p className="v3-card__cta" aria-hidden="true">
          {ctaLabel}
          <span>→</span>
        </p>
      </div>

      {credit ? (
        <p className="v3-card__credit">
          Photo:{" "}
          {creditHref ? (
            <a href={creditHref} target="_blank" rel="noopener noreferrer">
              {credit}
            </a>
          ) : (
            credit
          )}
        </p>
      ) : null}
    </article>
  );
}

