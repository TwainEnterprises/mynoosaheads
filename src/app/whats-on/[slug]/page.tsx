import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import {
  Breadcrumbs,
  Byline,
  EventCard,
  Hero,
  LocalNote,
  PageShell,
  Photo,
  SectionTitle,
  SourceList,
} from "@/components/site";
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
import { MARKETS_LEDE, MARKETS_RULES, MARKETS_STANDFIRST } from "@/data/whatsOn";

/**
 * /whats-on/[slug] — one event, or the recurring markets.
 *
 * An event page's job is currency rather than description: the date with a
 * year, the organiser, the place, and the day we checked it. The markets page
 * exists so a weekly market never has to sit in a dated list.
 *
 * Each page carries one script accent, the hero kicker, so the note below it
 * is the plain version of the same component.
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

/** Read an ISO date without a Date, so no timezone can move the day. */
function dayOf(iso: string): { day: number; month: string; year: number } {
  const [year, month, day] = iso.split("-").map(Number);
  return { day, month: MONTHS[month - 1], year };
}

/** An absolute date with a year, and a range when the event runs for days. */
function whenLabel(date: string, endDate?: string): string {
  const start = dayOf(date);
  if (!endDate) return `${start.day} ${start.month} ${start.year}`;
  const end = dayOf(endDate);
  if (end.year === start.year && end.month === start.month) {
    return `${start.day}–${end.day} ${start.month} ${start.year}`;
  }
  if (end.year === start.year) {
    return `${start.day} ${start.month} – ${end.day} ${end.month} ${end.year}`;
  }
  return `${start.day} ${start.month} ${start.year} – ${end.day} ${end.month} ${end.year}`;
}

function photo(key: string): LibraryPhoto {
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
  return (
    <PageShell
      head={
        <Hero
          photo={photo("townNoosafarmersmarket2")}
          kicker="Recurring"
          title="Markets"
          line={MARKETS_STANDFIRST}
          above={
            <Breadcrumbs
              items={[
                { label: "Home", href: "/" },
                { label: "What's on", href: "/whats-on" },
                { label: "Markets" },
              ]}
            />
          }
        />
      }
    >
      {/* ── Why a market is not an event ───────────────────────────── */}
      <section className="s-band">
        <p className="s-standfirst">{MARKETS_LEDE}</p>
      </section>

      {/* ── The markets, and who runs them ─────────────────────────── */}
      <section className="s-band s-band--rule">
        <SectionTitle
          as="h2"
          title="The markets, and who runs them"
          intro={<p className="s-lede">Each row names the day, the place and the operator.</p>}
        />
        <ul className="s-list" style={{ marginTop: "1.25rem" }}>
          {RECURRING.map((market) => (
            <li className="s-list__row" key={market.slug}>
              <span className="s-list__name">
                {market.name}
                <br />
                <a href={market.href} rel="noreferrer noopener" target="_blank">
                  {market.operator}
                </a>
              </span>
              <span className="s-list__meta">
                {market.when} · {market.where}
              </span>
            </li>
          ))}
        </ul>
      </section>

      {/* ── The pattern, and the caveats ───────────────────────────── */}
      <section className="s-band s-band--wash">
        <div className="s-pair">
          <div>
            <SectionTitle as="h2" title="How to read a pattern" />
            <div className="s-faq" style={{ marginTop: "1rem" }}>
              {MARKETS_RULES.map((rule) => (
                <div className="s-faq__item" key={rule.heading}>
                  <p className="s-faq__q">{rule.heading}</p>
                  <p className="s-faq__a">{rule.body}</p>
                </div>
              ))}
            </div>
          </div>
          <Photo photo={photo("market")} ratio="portrait" sizes="(max-width: 900px) 100vw, 34vw" />
        </div>
      </section>

      {/* ── The dated list lives elsewhere ─────────────────────────── */}
      <section className="s-band s-band--rule">
        <SectionTitle as="h2" title="The dates are on the other page" />
        <p className="s-lede" style={{ marginTop: "0.75rem" }}>
          Eight events in 2027, each with an organiser and a check stamp. The markets are spread
          from Peregian Beach to Pomona, and the parking page covers the part that usually goes
          wrong.
        </p>
        <ul className="s-dates" style={{ marginTop: "1.25rem" }}>
          {[...EVENTS]
            .sort((a, b) => a.date.localeCompare(b.date))
            .slice(0, 4)
            .map((event) => (
              <EventCard
                key={event.slug}
                name={event.name}
                when={whenLabel(event.date, event.endDate)}
                where={event.place}
                href={event.href}
              />
            ))}
        </ul>
        <p style={{ marginTop: "1.25rem" }}>
          <Link className="s-link" href="/whats-on">
            All the dates
          </Link>
        </p>
        <p style={{ marginTop: "1rem" }}>
          <Link className="s-link" href="/plan/parking">
            Parking
          </Link>
        </p>
      </section>

      {/* ── Who checked it, and against what ───────────────────────── */}
      <section className="s-band s-band--tight">
        <Byline
          author={SITE.editor.name}
          role={SITE.editor.role}
          written="5 December 2026"
          next="5 June 2027"
        />
        <div style={{ marginTop: "1rem" }}>
          <SourceList sources={RECURRING_SOURCES} />
        </div>
      </section>
    </PageShell>
  );
}

function EventPage({ slug }: { slug: string }) {
  const event = getEvent(slug);
  if (!event) notFound();

  const others = otherEvents(event.slug, 4);
  const dateLabel = whenLabel(event.date, event.endDate);

  return (
    <PageShell
      head={
        <Hero
          photo={event.photo}
          kicker={dateLabel}
          title={event.name}
          line={event.oneLine}
          above={
            <Breadcrumbs
              items={[
                { label: "Home", href: "/" },
                { label: "What's on", href: "/whats-on" },
                { label: event.name },
              ]}
            />
          }
        />
      }
    >
      {/* ── What it is ─────────────────────────────────────────────── */}
      <section className="s-band">
        <p className="s-standfirst">{event.what[0]}</p>
        {event.what.slice(1).map((paragraph) => (
          <p className="s-lede" key={paragraph.slice(0, 48)}>
            {paragraph}
          </p>
        ))}
      </section>

      {/* ── The facts ──────────────────────────────────────────────── */}
      <section className="s-band s-band--rule">
        <div className="s-pair">
          <div>
            <SectionTitle as="h2" title={event.facts.title} />
            <table className="s-table" style={{ marginTop: "1.25rem" }}>
              <tbody>
                {event.facts.rows.map((row) => (
                  <tr key={row.label}>
                    <th scope="row">{row.label}</th>
                    <td>{row.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="s-lede" style={{ marginTop: "1.5rem" }}>
              The organiser is the authority:{" "}
              <a href={event.organiserHref} rel="noreferrer noopener" target="_blank">
                {event.organiser}&rsquo;s own page
              </a>
              .
            </p>
          </div>
          <div>
            <LocalNote plain>
              We hold no ticket prices. The organiser&rsquo;s page holds the current one, and it
              changes between editions.
            </LocalNote>
          </div>
        </div>
      </section>

      {/* ── Who checked it, and against what ───────────────────────── */}
      <section className="s-band s-band--tight">
        <Byline
          author={SITE.editor.name}
          role={SITE.editor.role}
          written={event.checked}
          next="19 December 2026"
        />
        <div style={{ marginTop: "1rem" }}>
          <SourceList sources={event.sources} />
        </div>
      </section>

      {/* ── The other dates ────────────────────────────────────────── */}
      <section className="s-band s-band--rule">
        <SectionTitle
          as="h2"
          title="Other events in 2027"
          intro={<p className="s-lede">Each one carries the organiser and the day we checked it.</p>}
        />
        <ul className="s-dates" style={{ marginTop: "1.25rem" }}>
          {others.map((other) => (
            <EventCard
              key={other.slug}
              name={other.name}
              when={whenLabel(other.date, other.endDate)}
              where={other.place}
              href={other.href}
              note={`${other.organiser} · checked ${other.checked}`}
            />
          ))}
        </ul>
        <p style={{ marginTop: "1.5rem" }}>
          <Link className="s-link" href="/plan/seasons">
            The school holidays are the other calendar
          </Link>
        </p>
      </section>
    </PageShell>
  );
}

export default function WhatsOnDetailPage({ params }: { params: { slug: string } }) {
  if (params.slug === RECURRING_SLUG) return <MarketsPage />;
  return <EventPage slug={params.slug} />;
}
