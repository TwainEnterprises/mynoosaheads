import type { Metadata } from "next";
import Link from "next/link";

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
import { EVENTS } from "@/data/events";
import { ALL_PHOTOS, type LibraryPhoto } from "@/data/photo-index";
import { SITE } from "@/data/site";
import {
  WHATS_ON_ANSWERS,
  WHATS_ON_LEDE,
  WHATS_ON_RULES,
  WHATS_ON_SOURCES,
  WHATS_ON_STANDFIRST,
} from "@/data/whatsOn";

/**
 * /whats-on — the dated calendar.
 *
 * The dated list is the page's job: an absolute date with a year, the
 * organiser, the place, and the day a person last checked it. Recurring
 * things never appear here; they have their own page.
 *
 * The one script accent is the hero kicker, so the note below is plain.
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

export default function WhatsOnPage() {
  const dated = [...EVENTS].sort((a, b) => a.date.localeCompare(b.date));

  return (
    <PageShell
      head={
        <Hero
          photo={photo("hastingsLights")}
          kicker="The calendar"
          title="What's on"
          line={WHATS_ON_STANDFIRST}
          above={
            <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "What's on" }]} />
          }
        />
      }
    >
      {/* ── How the list is kept honest ────────────────────────────── */}
      <section className="s-band">
        <div className="s-lead">
          <div>
            <p className="s-standfirst">{WHATS_ON_LEDE}</p>
            <p className="s-lede" style={{ marginTop: "1rem" }}>
              The organiser is the only authority. If the organiser&rsquo;s page and a third-party
              listing disagree, the organiser is right, and we link the organiser. An event leaves
              this list rather than sitting in it with a stamp we can no longer stand behind.
            </p>
          </div>
          <Photo photo={photo("beachNoosaFestivalof")} ratio="portrait" sizes="(max-width: 900px) 100vw, 34vw" />
        </div>
      </section>

      {/* ── The dated events ───────────────────────────────────────── */}
      <section className="s-band s-band--rule">
        <SectionTitle
          as="h2"
          title="Eight dates in 2027"
          intro={
            <p className="s-lede">
              The date on a row is the first day of the event, and the full range is on the
              event&rsquo;s own page.
            </p>
          }
        />
        <ul className="s-dates" style={{ marginTop: "1.5rem" }}>
          {dated.map((event) => (
            <EventCard
              key={event.slug}
              name={event.name}
              when={whenLabel(event.date, event.endDate)}
              where={event.place}
              href={event.href}
              note={`${event.organiser} · checked ${event.checked}`}
            />
          ))}
        </ul>
      </section>

      {/* ── The rules of the list ──────────────────────────────────── */}
      <section className="s-band s-band--wash">
        <div className="s-pair">
          <div>
            <SectionTitle as="h2" title="How this page works" />
            <div className="s-faq" style={{ marginTop: "1rem" }}>
              {WHATS_ON_RULES.map((rule) => (
                <div className="s-faq__item" key={rule.heading}>
                  <p className="s-faq__q">{rule.heading}</p>
                  <p className="s-faq__a">{rule.body}</p>
                </div>
              ))}
            </div>
          </div>
          <div>
            <SectionTitle as="h2" title="Where the current answer lives" />
            <div className="s-faq" style={{ marginTop: "1rem" }}>
              {WHATS_ON_ANSWERS.map((answer) => (
                <div className="s-faq__item" key={answer.heading}>
                  <p className="s-faq__q">{answer.heading}</p>
                  <p className="s-faq__a">{answer.body}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── The markets, and the conditions ────────────────────────── */}
      <section className="s-band s-band--rule">
        <div className="s-lead">
          <div>
            <SectionTitle as="h2" title="The markets are not on this page" />
            <p className="s-lede" style={{ marginTop: "0.75rem" }}>
              A weekly market has no date to go stale, so it lives on{" "}
              <Link href="/whats-on/markets">its own page</Link> with the day it runs and the
              operator that runs it.
            </p>
            <div style={{ marginTop: "1.5rem" }}>
              <LocalNote plain>
                We would rather show seven events we can stand behind than eight we cannot.
              </LocalNote>
            </div>
          </div>
          <Photo photo={photo("townNoosafarmersmarket2")} ratio="photo" sizes="(max-width: 900px) 100vw, 40vw" />
        </div>
      </section>

      {/* ── Who checked it, and against what ───────────────────────── */}
      <section className="s-band s-band--tight">
        <Byline
          author={SITE.editor.name}
          role={SITE.editor.role}
          written="5 December 2026"
          next="19 December 2026"
        />
        <div style={{ marginTop: "1rem" }}>
          <SourceList sources={WHATS_ON_SOURCES} />
        </div>
      </section>
    </PageShell>
  );
}
