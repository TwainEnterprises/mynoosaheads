import Image from "next/image";
import type { LibraryPhoto } from "@/data/photo-index";
import type { ReactNode } from "react";

export interface HeroProps {
  photo: LibraryPhoto;
  /** Small script line above the title. */
  kicker?: string;
  title: string;
  /** One line, no more. */
  line?: string;
  /** Rendered above the hero, usually the breadcrumb bar. */
  above?: ReactNode;
  short?: boolean;
  priority?: boolean;
}

/** The full-bleed photograph the page opens with. */
export function Hero({
  photo,
  kicker,
  title,
  line,
  above,
  short = false,
  priority = true,
}: HeroProps) {
  return (
    <>
      {above}
      <section className={`s-hero ${short ? "s-hero--short" : ""}`}>
        <Image
          src={photo.url}
          alt={photo.caption}
          fill
          priority={priority}
          sizes="100vw"
          style={{ objectFit: "cover" }}
          className="s-hero__img"
        />
        <div className="s-hero__scrim" />
        <div className="s-shell s-hero__body">
          {kicker ? <p className="s-hero__kicker">{kicker}</p> : null}
          <h1 className="s-hero__title">{title}</h1>
          {line ? <p className="s-hero__line">{line}</p> : null}
        </div>
        <p className="s-hero__credit">
          Photo: {photo.author} / Wikimedia Commons — {photo.licence}
        </p>
      </section>
    </>
  );
}
