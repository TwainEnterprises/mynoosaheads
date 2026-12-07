import type { Metadata } from "next";
import Link from "next/link";

import { Byline } from "@/components/site/Byline";
import { EventCard } from "@/components/site/EventCard";
import { PageShell } from "@/components/site/PageShell";
import { Photo } from "@/components/site/Photo";
import { SectionTitle } from "@/components/site/SectionTitle";
import { SourceList } from "@/components/site/SourceList";
import { RuledRow } from "@/components/practical/blocks";
import { EVENTS } from "@/data/events";
import { ALL_PHOTOS, type LibraryPhoto } from "@/data/photo-index";
import { SITE } from "@/data/site";
import type { Source } from "@/components/site/types";

/**
 * /whats-on — the dated calendar.
 *
 * Six patterns, each used once. The dated list is the page's job: an absolute
 * date with a year, the organiser, and the day we checked it. Recurring
 * events never appear here; they have their own page.
 */

export const metadata: Metadata = {
  title: "What's on",
  description:
    "Eight dated Noosa events for 2027, each with the organiser's own page, the place, and the date a person last checked it.",
  alternates: { canonical: "/whats-on" },
  openGraph: {
    title: `What's on · ${SITE.brand}`,
    description: "Dated events, each with an organiser and a check stamp.",
    url: "/whats-on",
    type: "website",
  },
};

const SOURCES: Source[] = [
  { label: "Visit Noosa — events calendar", href: "https://www.visitnoosa.com.au/noosa-events-calendar" },
  { label: "Visit Noosa — markets", href: "https://www.visitnoosa.com.au/markets" },
  {
    label: "Queensland Department of Education — future school dates",
    href: "https://education.qld.gov.au/about-us/calendar/future-dates",
  },
];

const THREE_THINGS = [
  {
    heading: "A date is a claim we can check",
    body: "Every date here was read from the organiser's own page or the official Noosa calendar on the day shown. That is what the stamp means, and nothing else. A date we could not read does not go on the page.",
  },
  {
    heading: "The organiser sets the price",
    body: "We hold no ticket prices, because a price copied into a guide is a price you cannot trust. The organiser's page holds the current one.",
  },
  {
    heading: "A market is not an event",
    body: "A weekly market has no date to go stale, so it lives on its own page and never sits in this list. The pattern is the useful thing about it, and a pattern does not expire.",
  },
];

function resolvePhoto(key: string): LibraryPhoto {
  const record = ALL_PHOTOS[key];
  if (!record) throw new Error(`whats-on: unknown photograph key "${key}"`);
  return record;
}

export default function WhatsOnPage() {
  const hero = resolvePhoto("hastingsLights");

  return (
    <PageShell
      pattern="P01"
      kicker="The calendar"
      title="What&rsquo;s on"
      standfirst="Eight dates, each with a year, an organiser and the day we checked it. The markets are on their own page."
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
      breadcrumbs={[{ label: "Home", href: "/" }, { label: "What's on" }]}
    >
      <section className="pat-intro">
        <div className="page">
          <div className="pat-intro__body copy stack-24">
            <p className="type-b1">
              Every event here carries an absolute date with a year, the name of the organiser, and
              the date a person last checked it. An event whose stamp is older than a fortnight
              comes off the list rather than being left to rot.
            </p>
            <p className="type-b2">
              The organiser is the only authority. If the organiser&rsquo;s page and a third-party
              listing disagree, the organiser is right, and we link the organiser.
            </p>
            <p className="type-b2">
              We publish no prices, no ratings and no availability. Where a ticket price would sit,
              the organiser&rsquo;s page holds it, and it changes between editions.
            </p>
            <p className="type-b2">
              An event leaves this list when its stamp is older than a fortnight, when the organiser
              cancels it, or when the organiser has not published a date we can read. We would rather
              show seven events we can stand behind than eight we cannot.
            </p>
            <p className="type-b2">
              Recurring events are on{" "}
              <Link className="link" href="/whats-on/markets">
                their own page
              </Link>
              . A weekly market has no date to go stale, so it never sits in a dated list.
            </p>
            <Byline author={SITE.editor.name} checked="5 December 2026" />
          </div>
        </div>
      </section>

      <section className="pat-grid">
        <div className="page">
          <SectionTitle
            kicker="Dated events"
            title="Eight dates in 2027"
            intro={
              <p>
                The date on a card is the first day of the event. The full range is on the
                event&rsquo;s own page.
              </p>
            }
          />
          <ul className="image-grid image-grid--4">
            {EVENTS.map((event) => (
              <li key={event.slug}>
                <EventCard event={event} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="pat-pair">
        <div className="page">
          <SectionTitle kicker="How this page works" title="Three things worth knowing" />
          <div className="pat-pair__grid">
            {THREE_THINGS.map((item) => (
              <div key={item.heading} className="stack-12">
                <h3 className="type-h2">{item.heading}</h3>
                <p className="type-b3">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="pat-list">
        <div className="page">
          <SectionTitle
            kicker="Where the answers live"
            title="How to know what is on"
            intro={<p>Four places hold the current answer, and one of them is the organiser.</p>}
          />
          <div className="page-text" style={{ paddingInline: 0 }}>
            <RuledRow heading="The organiser&rsquo;s own page">
              <p>
                Every event in the list links to it. When the organiser and a listing disagree, the
                organiser is right.
              </p>
            </RuledRow>
            <RuledRow heading="The official Noosa events calendar">
              <p>
                <a
                  className="link"
                  href="https://www.visitnoosa.com.au/noosa-events-calendar"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Visit Noosa publishes the shire&rsquo;s calendar
                </a>
                , including the events we do not list here.
              </p>
            </RuledRow>
            <RuledRow heading="The Queensland school dates">
              <p>
                <a
                  className="link"
                  href="https://education.qld.gov.au/about-us/calendar/future-dates"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  The Department of Education sets the holidays
                </a>
                , and they decide how busy the shire is.
              </p>
            </RuledRow>
            <RuledRow heading="What this page does not carry">
              <p>
                No prices, no ratings, no availability and no start times. Each of those belongs to
                the organiser, and each changes between editions. We also carry no event without a
                date we could read, which is why the list is shorter than the shire&rsquo;s calendar.
              </p>
            </RuledRow>
            <RuledRow heading="The markets page">
              <p>
                <Link className="link" href="/whats-on/markets">
                  The recurring markets are here
                </Link>
                , with the day each one runs and the operator that runs it.
              </p>
            </RuledRow>
            <div style={{ borderTop: "1px solid var(--v4-rule)", paddingTop: "24px" }}>
              <SourceList sources={SOURCES} retrieved="5 December 2026" />
            </div>
          </div>
        </div>
      </section>

      <section className="pat-cta">
        <div className="page">
          <div className="stack-16" style={{ maxWidth: "var(--v4-wide)" }}>
            <p className="kicker type-l1">While you are here</p>
            <h2 className="type-d2">The conditions decide the day</h2>
            <p className="type-b2">
              Swell, wind, tide and UV are on the surf and weather page, with the source and the
              time of the fetch beside each number.
            </p>
            <Link className="button button--primary" href="/surf-and-weather">
              Surf and weather
            </Link>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
