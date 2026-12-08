import Image from "next/image";
import Link from "next/link";

import type { LibraryPhoto } from "@/data/photo-index";

export interface OperatorCardProps {
  name: string;
  line: string;
  place: string;
  photo?: LibraryPhoto;
  href?: string;
  /** Shown when the listing is paid for. */
  sponsored?: boolean;
  /** The disclosure that sits under a paid or affiliate link. */
  note?: string;
}

/** One operator, shown the way a magazine shows a recommendation. */
export function OperatorCard({
  name,
  line,
  place,
  photo,
  href,
  sponsored = false,
  note,
}: OperatorCardProps) {
  return (
    <article className="s-card">
      {photo ? (
        <span className="s-photo" style={{ aspectRatio: "3 / 2", display: "block" }}>
          <Image
            src={photo.url}
            alt={photo.caption}
            fill
            sizes="(max-width: 900px) 50vw, 33vw"
            style={{ objectFit: "cover" }}
          />
        </span>
      ) : null}
      <div className="s-card__body">
        <p className="s-card__name">
          {href ? <Link href={href}>{name}</Link> : name}
          {sponsored ? <span className="s-card__flag">Sponsored</span> : null}
        </p>
        <p className="s-card__line">{line}</p>
        <p className="s-listing__meta">{place}</p>
        {note ? <p className="s-card__note">{note}</p> : null}
      </div>
    </article>
  );
}
