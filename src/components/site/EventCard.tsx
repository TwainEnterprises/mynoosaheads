/**
 * EventCard — an event with an absolute date, the organiser's name and the
 * date we last looked. No rating, no price, no availability.
 */

import Link from "next/link";

import { Photo } from "./Photo";
import type { Event } from "./types";

export type EventCardProps = {
  event: Event;
  className?: string;
};

function isExternal(href: string): boolean {
  return /^https?:\/\//.test(href);
}

function formatDate(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  return date.toLocaleDateString("en-AU", {
    timeZone: "Australia/Brisbane",
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export function EventCard({ event, className }: EventCardProps) {
  return (
    <article className={className ? `event-card ${className}` : "event-card"}>
      <Photo photo={event.photo} ratio="card" />
      <p className="event-card__meta type-l2 num">
        {formatDate(event.date)} · {event.place}
      </p>
      <h3 className="event-card__name type-h1">{event.name}</h3>
      <p className="event-card__line type-b3">{event.oneLine}</p>
      <p className="type-c2">
        {event.organiser} · Checked {event.checked}
      </p>
      {isExternal(event.href) ? (
        <a
          className="event-card__link type-b3"
          href={event.href}
          target="_blank"
          rel="noopener noreferrer"
        >
          Read the details
        </a>
      ) : (
        <Link className="event-card__link type-b3" href={event.href}>
          Read the details
        </Link>
      )}
    </article>
  );
}
