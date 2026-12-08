import Link from "next/link";

export interface EventCardProps {
  name: string;
  when: string;
  where: string;
  href?: string;
  note?: string;
}

/** One event, as a dated row. */
export function EventCard({ name, when, where, href, note }: EventCardProps) {
  return (
    <li className="s-dates__row">
      <span className="s-dates__when">{when}</span>
      <span className="s-dates__name">{href ? <Link href={href}>{name}</Link> : name}</span>
      <span className="s-dates__meta">{where}</span>
      {note ? <span className="s-dates__note">{note}</span> : null}
    </li>
  );
}
