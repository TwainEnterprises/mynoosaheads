import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { AdSlot, AffiliateRail, BookingBar } from "@/components/monetisation";
import { AFFILIATE_DISCLOSURE } from "@/data/monetisation";
import {
  STAY_BANDS,
  STAY_HERO,
  STAY_INTRO,
  STAY_RELATED,
  STAY_SECTIONS,
  STAY_SOURCES,
  type StaySection,
} from "@/data/stay";

/**
 * /stay — MSN-3200 v3 accommodation hub.
 *
 * Information architecture mirrors the official destination-marketing
 * structure (hotels & resorts, self-contained apartments, holiday letting,
 * caravan & camping, budget, pet-friendly, accessible, unique stays) so the
 * mega-menu and the page agree. All editorial copy is ours; no prices, no
 * ratings, no availability, no invented operators.
 *
 * Styling is Tailwind utilities over the existing paper / ink / sea-glass
 * tokens only — this page adds no CSS and depends on no stylesheet owned by
 * another lane.
 */

export const metadata: Metadata = {
  title: "Where to stay in Noosa",
  description:
    "Hotels and resorts, self-contained apartments, holiday letting, caravan and camping, budget beds, pet-friendly and accessible stays, and the unusual ones — with what to check before you book.",
  alternates: { canonical: "/stay" },
  openGraph: {
    title: "Where to stay in Noosa · MyNoosaHeads",
    description:
      "Eight ways to stay in Noosa, what each one suits, and the authoritative source to check before you book.",
    url: "/stay",
    type: "article",
  },
};

const SECTION_BY_ID: Record<string, StaySection> = Object.fromEntries(
  STAY_SECTIONS.map((section) => [section.id, section])
);

const EXTERNAL_LINK_CLASS =
  "underline decoration-ocean-300 underline-offset-4 transition hover:text-ocean-700 hover:decoration-ocean-600";

function credit(photo: { author: string; licence: string }) {
  return "Photo: " + photo.author + " / Wikimedia Commons · " + photo.licence;
}

function StayRail({ section }: { section: StaySection }) {
  return (
    <article
      id={section.id}
      className="grid gap-8 border-t border-paper-200 pt-10 first:border-t-0 first:pt-0 lg:grid-cols-12 lg:items-start"
    >
      <div className={section.photo ? "lg:col-span-7" : "lg:col-span-8"}>
        <p className="text-eyebrow uppercase text-ocean-900">{section.eyebrow}</p>
        <h3 className="mt-2 font-display text-display-sm text-balance text-ink-900">
          {section.title}
        </h3>
        <p className="mt-3 text-body-lg text-ink-800">{section.standfirst}</p>
        <div className="mt-4 space-y-4 text-body text-ink-700">
          {section.body.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        <div className="mt-6 rounded-2xl border border-paper-200 bg-paper-100 p-5 md:p-6">
          <h4 className="font-display text-headline-lg text-ink-900">Before you book</h4>
          <ul className="mt-3 space-y-2 text-body-sm text-ink-700">
            {section.checks.map((check) => (
              <li key={check} className="flex gap-3">
                <span
                  aria-hidden="true"
                  className="mt-2 h-1.5 w-1.5 shrink-0 rounded-pill bg-eucalyptus-500"
                />
                <span>{check}</span>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-body-sm text-ink-700">
            Check it here:{" "}
            <a
              href={section.check.href}
              target="_blank"
              rel="noopener noreferrer"
              className={EXTERNAL_LINK_CLASS}
            >
              {section.check.label}
            </a>
          </p>
        </div>
      </div>
      {section.photo ? (
        <figure className="lg:col-span-5">
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-paper-200 bg-paper-100">
            <Image
              src={section.photo.url}
              alt={section.photo.caption}
              fill
              sizes="(min-width: 1024px) 38vw, 100vw"
              className="object-cover"
            />
          </div>
          <figcaption className="mt-3 text-caption text-ink-600">
            <span className="font-medium text-ink-700">{section.photo.caption}</span>{" "}
            <span>{credit(section.photo)}</span>
          </figcaption>
        </figure>
      ) : null}
    </article>
  );
}

export default function StayPage() {
  return (
    <div className="bg-paper-50">
      {/* Hero */}
      <section className="relative overflow-hidden bg-ink-950" aria-labelledby="stay-hero-title">
        <div className="relative min-h-[70vh] w-full">
          <Image
            src={STAY_HERO.url}
            alt={STAY_HERO.caption}
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-[rgba(5,15,13,0.92)] via-[rgba(10,31,27,0.55)] to-[rgba(10,31,27,0.12)]"
            aria-hidden="true"
          />
          <div className="relative mx-auto flex min-h-[70vh] w-full max-w-container-7xl flex-col justify-end px-4 pb-12 pt-28 sm:px-6 lg:px-10 lg:pb-20">
            <p className="text-eyebrow uppercase text-paper-200">{STAY_INTRO.eyebrow}</p>
            <h1
              id="stay-hero-title"
              className="mt-3 max-w-3xl font-display text-display-xl text-balance text-paper-50"
            >
              {STAY_INTRO.title}
            </h1>
            <p className="mt-5 max-w-2xl text-body-lg text-paper-100">{STAY_INTRO.standfirst}</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href="#stay-rooms"
                className="inline-flex items-center justify-center rounded-pill bg-eucalyptus-500 px-6 py-3 text-sm font-medium text-ink-900 transition hover:bg-eucalyptus-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-eucalyptus-300 focus-visible:ring-offset-2 focus-visible:ring-offset-ink-950"
              >
                See the eight styles
              </a>
              <Link
                href="/destinations"
                className="inline-flex items-center justify-center rounded-pill border border-[rgba(237,244,247,0.7)] px-6 py-3 text-sm font-medium text-paper-50 transition hover:bg-[rgba(255,255,255,0.12)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-paper-200 focus-visible:ring-offset-2 focus-visible:ring-offset-ink-950"
              >
                Which village first?
              </Link>
            </div>
            <p className="mt-8 max-w-3xl text-caption text-paper-200">
              {STAY_HERO.caption} · {credit(STAY_HERO)}
            </p>
          </div>
        </div>
      </section>

      {/* Intro and jump links */}
      <section className="py-12 md:py-16" aria-labelledby="stay-intro-h">
        <div className="mx-auto w-full max-w-container-7xl px-4 sm:px-6 lg:px-10">
          <h2 id="stay-intro-h" className="sr-only">
            About staying in Noosa
          </h2>
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="space-y-4 text-body-lg text-ink-700 lg:col-span-7">
              {STAY_INTRO.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <nav className="lg:col-span-5" aria-label={STAY_INTRO.jumpLabel}>
              <p className="text-eyebrow uppercase text-ocean-900">{STAY_INTRO.jumpLabel}</p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {STAY_SECTIONS.map((section) => (
                  <li key={section.id}>
                    <a
                      href={"#" + section.id}
                      className="inline-flex items-center rounded-pill border border-paper-200 bg-paper-50 px-3.5 py-1.5 text-xs font-medium text-ink-700 transition hover:border-eucalyptus-300 hover:text-ocean-900"
                    >
                      {section.title}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
          <div className="mt-10">
            <AdSlot slot="section-leaderboard" />
          </div>
        </div>
      </section>

      {/* The eight styles, in three bands */}
      {STAY_BANDS.map((band) => (
        <section
          key={band.id}
          id={band.id}
          aria-labelledby={band.id + "-h"}
          className="border-t border-paper-200 py-14 md:py-20"
        >
          <div className="mx-auto w-full max-w-container-7xl px-4 sm:px-6 lg:px-10">
            <h2 id={band.id + "-h"} className="font-display text-display-md text-ink-900">
              {band.title}
            </h2>
            <p className="mt-3 max-w-2xl text-body-lg text-ink-700">{band.standfirst}</p>
            <div className="mt-10 space-y-12">
              {band.sectionIds.map((id) => {
                const section = SECTION_BY_ID[id];
                if (!section) return null;
                return <StayRail key={section.id} section={section} />;
              })}
            </div>
          </div>
        </section>
      ))}

      {/* Monetisation band */}
      <section
        className="border-y border-paper-200 bg-paper-100 py-14 md:py-20"
        aria-labelledby="stay-book-h"
      >
        <div className="mx-auto w-full max-w-container-7xl px-4 sm:px-6 lg:px-10">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <h2 id="stay-book-h" className="font-display text-display-md text-ink-900">
                Book a room
              </h2>
              <p className="mt-3 max-w-2xl text-body text-ink-700">
                We don’t hold rooms, we don’t set prices and we don’t rank properties. The
                partners below are the ones we send you to; they set their own rates and terms.
              </p>
              <div className="mt-6">
                <BookingBar />
              </div>
              <div className="mt-8">
                <AffiliateRail category="stay" heading="Where to look for a room" />
              </div>
              <p className="mt-6 rounded-2xl border border-ocean-200 bg-ocean-50 p-4 text-body-sm text-ink-800">
                {AFFILIATE_DISCLOSURE}
              </p>
            </div>
            <div className="lg:col-span-5">
              <AdSlot slot="stay-rail" />
            </div>
          </div>
        </div>
      </section>

      {/* Sources */}
      <section className="py-14 md:py-16" aria-labelledby="stay-sources-h">
        <div className="mx-auto w-full max-w-container-7xl px-4 sm:px-6 lg:px-10">
          <h2 id="stay-sources-h" className="font-display text-display-sm text-ink-900">
            Sources
          </h2>
          <p className="mt-3 max-w-3xl text-body-sm text-ink-700">
            The facts on this page come from Visit Noosa (the official tourism body), Noosa Shire
            Council, the Queensland Parks and Wildlife Service, Marine Safety Queensland, Noosa
            Holiday Parks and the operators themselves, and were checked on 4 December 2026.
            Anything that changes — rates, minimum stays, pet rules, beach access — lives at the
            source, not here.
          </p>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {STAY_SOURCES.map((source) => (
              <li key={source.href}>
                <a
                  href={source.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={"text-body-sm text-ocean-700 " + EXTERNAL_LINK_CLASS}
                >
                  {source.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Related */}
      <section className="border-t border-paper-200 py-14 md:py-20" aria-labelledby="stay-related-h">
        <div className="mx-auto w-full max-w-container-7xl px-4 sm:px-6 lg:px-10">
          <h2 id="stay-related-h" className="font-display text-display-md text-ink-900">
            More from the guide
          </h2>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {STAY_RELATED.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="block h-full rounded-2xl border border-paper-200 bg-paper-50 p-5 transition hover:border-eucalyptus-300 hover:shadow-sm"
                >
                  <h3 className="font-display text-headline-lg text-ink-900">{item.label}</h3>
                  <p className="mt-2 text-body-sm text-ink-700">{item.description}</p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
