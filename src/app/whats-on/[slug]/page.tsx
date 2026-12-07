import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { Byline } from "@/components/site/Byline";
import { EventCard } from "@/components/site/EventCard";
import { PageShell } from "@/components/site/PageShell";
import { Photo } from "@/components/site/Photo";
import { SectionTitle } from "@/components/site/SectionTitle";
import { SourceList } from "@/components/site/SourceList";
import { FactTable, RuledRow } from "@/components/practical/blocks";
import {
  EVENTS,
  EVENT_SLUGS,
  RECURRING,
  RECURRING_SLUG,
  RECURRING_SOURCES,
  getEvent,
  otherEvents,
} from "@/data/events";
import { ALL_PHOTOS, type LibraryPhoto } from "@/data/photo-index";
import { SITE } from "@/data/site";

/**
 * /whats-on/[slug] — one event, or the recurring markets.
 *
 * An event page's job is currency rather than description: the date with a
 * year, the organiser, the place, and the day we checked it. The markets page
 * exists so a weekly market never has to sit in a dated list.
 */

const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

function parts(iso: string) {
  const [year, month, day] = iso.split("-").map(Number);
  return { year, month, day };
}

/** An absolute date with a year, and a range when the event runs for days. */
function formatRange(startIso: string, endIso?: string): string {
  const start = parts(startIso);
  if (!endIso) return `${start.day} ${MONTHS[start.month - 1]} ${start.year}`;
  const end = parts(endIso);
  if (start.year === end.year && start.month === end.month) {
    return `${start.day}–${end.day} ${MONTHS[end.month - 1]} ${end.year}`;
  }
  if (start.year === end.year) {
    return `${start.day} ${MONTHS[start.month - 1]} – ${end.day} ${MONTHS[end.month - 1]} ${end.year}`;
  }
  return `${start.day} ${MONTHS[start.month - 1]} ${start.year} – ${end.day} ${MONTHS[end.month - 1]} ${end.year}`;
}

function resolvePhoto(key: string): LibraryPhoto {
  const record = ALL_PHOTOS[key];
  if (!record) throw new Error(`whats-on: unknown photograph key "${key}"`);
  return record;
}

export function generateStaticParams() {
  return [...EVENT_SLUGS, RECURRING_SLUG].map((slug) => ({ slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  if (params.slug === RECURRING_SLUG) {
    return {
      title: "Markets",
      description:
        "The recurring markets around Noosa, with the day each one runs, the place, and the operator that runs it.",
      alternates: { canonical: `/whats-on/${RECURRING_SLUG}` },
      openGraph: {
        title: `Markets · ${SITE.brand}`,
        description: "The weekly and monthly markets, and who runs them.",
        url: `/whats-on/${RECURRING_SLUG}`,
        type: "website",
      },
    };
  }
  const event = getEvent(params.slug);
  if (!event) return { title: "What's on" };
  return {
    title: event.name,
    description: event.oneLine,
    alternates: { canonical: event.href },
    openGraph: {
      title: `${event.name} · ${SITE.brand}`,
      description: event.oneLine,
      url: event.href,
      type: "article",
    },
  };
}

function MarketsPage() {
  const hero = resolvePhoto("townNoosafarmersmarket2");

  return (
    <PageShell
      pattern="P01"
      kicker="Recurring"
      title="Markets"
      standfirst="Eight markets that run to a pattern rather than a date, each linked to the operator that runs it."
      hero={<Photo photo={hero} ratio="wide" priority caption={false} credit={false} />}
      heroCredit={
        <p className="type-c2">
          {hero.caption} Photograph:{" "}
          <a href={hero.commonsPage} target="_blank" rel="noopener noreferrer">
            {hero.author}
          </a>
          , {hero.licence}
        </p>
      }
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "What's on", href: "/whats-on" },
        { label: "Markets" },
      ]}
    >
      <section className="pat-intro">
        <div className="page">
          <div className="pat-intro__body copy stack-24">
            <p className="type-b1">
              A market has no date to go stale, so it never sits in the dated list. This page holds
              the pattern instead: the day each market runs, the place, and the operator.
            </p>
            <p className="type-b2">
              We publish no opening hours and no stall fees. The operator publishes both, and the
              hours change between seasons more often than the day does.
            </p>
            <p className="type-b2">
              The recurrences below were read from the official Noosa markets listing and from the
              operators&rsquo; own pages on the date shown. If a market has moved, the operator is
              right and we are wrong.
            </p>
            <Byline author={SITE.editor.name} checked="5 December 2026" />
            <SourceList sources={RECURRING_SOURCES} retrieved="5 December 2026" />
          </div>
        </div>
      </section>

      <section className="pat-list">
        <div className="page">
          <SectionTitle
            kicker="Every week and every month"
            title="The markets, and who runs them"
            intro={<p>Each row names the day, the place and the operator&rsquo;s own page.</p>}
          />
          <div className="page-text" style={{ paddingInline: 0 }}>
            {RECURRING.map((market) => (
              <RuledRow key={market.slug} heading={market.name}>
                <p>
                  <span className="type-l2">{market.when} · </span>
                  {market.where}
                </p>
                <p>{market.oneLine}</p>
                <p>
                  <a
                    className="link"
                    href={market.href}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {market.operator}
                  </a>
                </p>
              </RuledRow>
            ))}
            <div style={{ borderTop: "1px solid var(--v4-rule)", paddingTop: "24px" }} />
          </div>
        </div>
      </section>

      <section className="pat-grid">
        <div className="page">
          <SectionTitle
            kicker="Dated events"
            title="The dates, on the other page"
            intro={<p>Eight events in 2027, each with an organiser and a check stamp.</p>}
          />
          <ul className="image-grid image-grid--4">
            {EVENTS.slice(0, 4).map((event) => (
              <li key={event.slug}>
                <EventCard event={event} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="pat-cta">
        <div className="page">
          <div className="stack-16" style={{ maxWidth: "var(--v4-wide)" }}>
            <p className="kicker type-l1">Before you go</p>
            <h2 className="type-d2">Getting there is half the market</h2>
            <p className="type-b2">
              The markets are spread from Peregian Beach to Pomona, and the parking page covers the
              part that usually goes wrong.
            </p>
            <Link className="button button--primary" href="/plan/parking">
              Parking
            </Link>
          </div>
        </div>
      </section>
    </PageShell>
  );
}

function EventPage({ slug }: { slug: string }) {
  const event = getEvent(slug);
  if (!event) notFound();

  const others = otherEvents(event.slug, 4);
  const dateLabel = formatRange(event.date, event.endDate);

  return (
    <PageShell
      pattern="P01"
      kicker={dateLabel}
      title={event.name}
      standfirst={event.oneLine}
      hero={<Photo photo={event.photo} ratio="wide" priority caption={false} credit={false} />}
      heroCredit={
        <p className="type-c2">
          {event.photo.caption} Photograph:{" "}
          <a href={event.photo.commonsPage} target="_blank" rel="noopener noreferrer">
            {event.photo.author}
          </a>
          , {event.photo.licence}
        </p>
      }
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "What's on", href: "/whats-on" },
        { label: event.name },
      ]}
    >
      <section className="pat-intro">
        <div className="page">
          <div className="pat-intro__body copy stack-24">
            {event.what.map((paragraph) => (
              <p key={paragraph.slice(0, 32)} className="type-b2">
                {paragraph}
              </p>
            ))}
            <FactTable title={event.facts.title} rows={event.facts.rows} />
            <p className="type-b3">
              <span className="type-l2">Organiser · </span>
              {event.organiser}.{" "}
              <a
                className="link"
                href={event.organiserHref}
                target="_blank"
                rel="noopener noreferrer"
              >
                Open the organiser&rsquo;s page
              </a>
            </p>
            <Byline author={SITE.editor.name} checked={event.checked} />
            <SourceList sources={event.sources} retrieved={event.checked} />
          </div>
        </div>
      </section>

      <section className="pat-grid">
        <div className="page">
          <SectionTitle
            kicker="More dates"
            title="Other events in 2027"
            intro={<p>Each one carries the organiser and the day we checked it.</p>}
          />
          <ul className="image-grid image-grid--4">
            {others.map((other) => (
              <li key={other.slug}>
                <EventCard event={other} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="pat-cta">
        <div className="page">
          <div className="stack-16" style={{ maxWidth: "var(--v4-wide)" }}>
            <p className="kicker type-l1">While you are here</p>
            <h2 className="type-d2">The school holidays are the other calendar</h2>
            <p className="type-b2">
              The Queensland Department of Education sets the dates, and they decide how busy the
              shire is. The seasons page covers both calendars.
            </p>
            <Link className="button button--primary" href="/plan/seasons">
              Seasons
            </Link>
          </div>
        </div>
      </section>
    </PageShell>
  );
}

export default function WhatsOnDetailPage({ params }: { params: { slug: string } }) {
  if (params.slug === RECURRING_SLUG) return <MarketsPage />;
  return <EventPage slug={params.slug} />;
}
