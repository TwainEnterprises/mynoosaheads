/**
 * MSN-3200 v3 — <ArticleCard />.
 *
 * An editorial teaser: large photograph above, title and standfirst
 * below, no card chrome. Used for the "plan, play, explore" rails.
 */

import Link from "next/link";
import Image from "next/image";

import { cx } from "./Pill";
import type { CardImage } from "./ImageCard";

export type ArticleCardProps = {
  image: CardImage;
  title: string;
  href: string;
  standfirst?: string;
  eyebrow?: string;
  /** Small meta line under the standfirst (reading time, source, date). */
  meta?: string;
  moreLabel?: string;
  className?: string;
};

export function ArticleCard({
  image,
  title,
  href,
  standfirst,
  eyebrow,
  meta,
  moreLabel = "Read more",
  className,
}: ArticleCardProps) {
  return (
    <article className={cx("v3-article", className)}>
      <div className="v3-article__media">
        <Image
          src={image.src}
          alt={image.alt}
          fill
          sizes="(min-width: 1024px) 32vw, (min-width: 640px) 46vw, 92vw"
          className="v3-article__image"
        />
      </div>
      <div className="v3-article__body">
        {eyebrow ? <p className="v3-eyebrow">{eyebrow}</p> : null}
        <h3 className="v3-article__title">
          <Link href={href} className="v3-article__link">
            {title}
          </Link>
        </h3>
        {standfirst ? <p className="v3-body-sm">{standfirst}</p> : null}
        {meta ? <p className="v3-caption">{meta}</p> : null}
        <p className="v3-article__more" aria-hidden="true">
          {moreLabel} →
        </p>
      </div>
    </article>
  );
}

