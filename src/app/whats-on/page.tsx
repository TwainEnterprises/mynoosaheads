import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { AdSlot, AffiliateRail } from "@/components/monetisation";
import { AFFILIATE_DISCLOSURE } from "@/data/monetisation";
import {
  MARKETS,
  SEASONAL_GUIDES,
  SIGNATURE_EVENTS,
  VERIFY_BLOCK,
  WHATS_ON_HERO,
  WHATS_ON_INTRO,
  WHATS_ON_PHOTOS,
  WHATS_ON_RELATED,
  WHATS_ON_SOURCES,
} from "@/data/whatsOn";

/**
 * /whats-on — MSN-3200 v3 events, markets and school-holiday hub.
 *
 * This page publishes the SHAPE of the calendar and never a date. Every card
 * carries the organiser's own link, and the "always verify with the
 * organiser" panel is rendered as a first-class section rather than a
 * footnote.
 */

export const metadata: Metadata = {
  title: "What’s on in Noosa: events, markets and school holidays",
  description:
    "The annual Noosa events, the weekly markets, the school-holiday guides — and the one rule for all of them: confirm with the organiser before you travel.",
  alternates: { canonical: "/whats-on" },
  openGraph: {
    title: "What’s on in Noosa · MyNoosaHeads",
    description:
      "Events, markets and school-holiday guides for Noosa, with links to the organisers who hold the real dates.",
    url: "/whats-on",
    type: "article",
  },
};

const EXTERNAL_LINK_CLASS =
  "underline decoration-ocean-300 underline-offset-4 transition hover:text-ocean-700 hover:decoration-ocean-600";

function credit(photo: { author: string; licence: string }) {
  return "Photo: " + photo.author + " / Wikimedia Commons · " + photo.licence;
}

export default function WhatsOnPage() {
  return (
    <div className="bg-paper-50">
      {/* Hero */}
      <section className="relative overflow-hidden bg-ink-950" aria-labelledby="whats-on-hero-title">
        <div className="relative min-h-[70vh] w-full">
          <Image
            src={WHATS_ON_HERO.url}
            alt={WHATS_ON_HERO.caption}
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
            <p className="text-eyebrow uppercase text-paper-200">{WHATS_ON_INTRO.eyebrow}</p>
            <h1
              id="whats-on-hero-title"
              className="mt-3 max-w-3xl font-display text-display-xl text-balance text-paper-50"
            >
              {WHATS_ON_INTRO.title}
            </h1>
            <p className="mt-5 max-w-2xl text-body-lg text-paper-100">
              {WHATS_ON_INTRO.standfirst}
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href="#whats-on-events"
                className="inline-flex items-center justify-center rounded-pill bg-eucalyptus-500 px-6 py-3 text-sm font-medium text-ink-900 transition hover:bg-eucalyptus-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-eucalyptus-300 focus-visible:ring-offset-2 focus-visible:ring-offset-ink-950"
              >
                The annual events
              </a>
              <a
                href="#whats-on-markets"
                className="inline-flex items-center justify-center rounded-pill border border-[rgba(237,244,247,0.7)] px-6 py-3 text-sm font-medium text-paper-50 transition hover:bg-[rgba(255,255,255,0.12)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-paper-200 focus-visible:ring-offset-2 focus-visible:ring-offset-ink-950"
              >
                The markets
              </a>
            </div>
            <p className="mt-8 max-w-3xl text-caption text-paper-200">
              {WHATS_ON_HERO.caption} · {credit(WHATS_ON_HERO)}
            </p>
          </div>
        </div>
      </section>

      {/* Intro, verify notice and jump links */}
      <section className="py-12 md:py-16" aria-labelledby="whats-on-intro-h">
        <div className="mx-auto w-full max-w-container-7xl px-4 sm:px-6 lg:px-10">
          <h2 id="whats-on-intro-h" className="sr-only">
            About the Noosa calendar
          </h2>
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="space-y-4 text-body-lg text-ink-700 lg:col-span-7">
              {WHATS_ON_INTRO.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <div className="lg:col-span-5">
              <aside
                className="rounded-2xl border border-ocean-300 bg-ocean-50 p-5 md:p-6"
                role="note"
                aria-labelledby="whats-on-verify-inline-h"
              >
                <h3
                  id="whats-on-verify-inline-h"
                  className="font-display text-headline-lg text-ink-900"
                >
                  {VERIFY_BLOCK.title}
                </h3>
                <p className="mt-2 text-body-sm text-ink-800">
                  We publish the pattern, never the date. The organiser’s own site is the only
                  place a date is worth reading.
                </p>
                <ul className="mt-4 space-y-2 text-body-sm">
                  {VERIFY_BLOCK.links.map((link) => (
                    <li key={link.href}>
                      <a
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={"text-ocean-700 " + EXTERNAL_LINK_CLASS}
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </aside>
            </div>
          </div>
          <div className="mt-10">
            <AdSlot slot="section-leaderboard" />
          </div>
        </div>
      </section>

      {/* Signature events */}
      <section
        id="whats-on-events"
        aria-labelledby="whats-on-events-h"
        className="border-t border-paper-200 py-14 md:py-20"
      >
        <div className="mx-auto w-full max-w-container-7xl px-4 sm:px-6 lg:px-10">
          <h2 id="whats-on-events-h" className="font-display text-display-md text-ink-900">
            The annual events
          </h2>
          <p className="mt-3 max-w-2xl text-body-lg text-ink-700">
            These are the fixtures people plan a trip around. The timing below is the pattern, not
            a schedule — the organiser holds the real dates.
          </p>
          <ul className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {SIGNATURE_EVENTS.map((event) => (
              <li key={event.id}>
                <article className="flex h-full flex-col rounded-2xl border border-paper-200 bg-paper-50 p-5 md:p-6">
                  <p className="text-eyebrow uppercase text-ocean-900">Usual timing</p>
                  <h3 className="mt-2 font-display text-headline-lg text-ink-900">{event.name}</h3>
                  <p className="mt-2 inline-flex w-fit rounded-pill border border-eucalyptus-200 bg-eucalyptus-50 px-3 py-1 text-xs font-medium text-eucalyptus-700">
                    {event.usualTiming}
                  </p>
                  <p className="mt-4 flex-1 text-body-sm text-ink-700">{event.what}</p>
                  <p className="mt-5 text-body-sm text-ink-700">
                    Dates and entries:{" "}
                    <a
                      href={event.verify.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={EXTERNAL_LINK_CLASS}
                    >
                      {event.verify.label}
                    </a>
                  </p>
                </article>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Markets */}
      <section
        id="whats-on-markets"
        aria-labelledby="whats-on-markets-h"
        className="border-t border-paper-200 bg-paper-100 py-14 md:py-20"
      >
        <div className="mx-auto w-full max-w-container-7xl px-4 sm:px-6 lg:px-10">
          <h2 id="whats-on-markets-h" className="font-display text-display-md text-ink-900">
            The markets
          </h2>
          <p className="mt-3 max-w-3xl text-body-lg text-ink-700">
            The markets are the most reliable thing on the Noosa calendar: they run to a weekly or
            monthly rhythm all year. We publish the rhythm and the location; start and finish times
            are set by each market and change, so check before you drive.
          </p>
          <ul className="mt-10 grid gap-4 md:grid-cols-2">
            {MARKETS.map((market) => (
              <li key={market.id}>
                <article className="h-full rounded-2xl border border-paper-200 bg-paper-50 p-5 md:p-6">
                  <h3 className="font-display text-headline-lg text-ink-900">{market.name}</h3>
                  <dl className="mt-3 space-y-2 text-body-sm text-ink-700">
                    <div className="flex flex-wrap gap-2">
                      <dt className="font-semibold text-ink-900">When:</dt>
                      <dd>{market.when}</dd>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <dt className="font-semibold text-ink-900">Where:</dt>
                      <dd>{market.where}</dd>
                    </div>
                  </dl>
                  <p className="mt-4 text-body-sm text-ink-700">
                    Times and stalls:{" "}
                    <a
                      href={market.verify.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={EXTERNAL_LINK_CLASS}
                    >
                      {market.verify.label}
                    </a>
                  </p>
                </article>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Seasonal guides and where to look */}
      <section
        id="whats-on-guides"
        aria-labelledby="whats-on-guides-h"
        className="border-t border-paper-200 py-14 md:py-20"
      >
        <div className="mx-auto w-full max-w-container-7xl px-4 sm:px-6 lg:px-10">
          <h2 id="whats-on-guides-h" className="font-display text-display-md text-ink-900">
            Where to look when you are here
          </h2>
          <p className="mt-3 max-w-2xl text-body-lg text-ink-700">
            Four places that hold the current answer — one of them is updated weekly.
          </p>
          <ul className="mt-10 grid gap-6 md:grid-cols-2">
            {SEASONAL_GUIDES.map((guide) => (
              <li key={guide.id}>
                <article className="h-full rounded-2xl border border-paper-200 bg-paper-50 p-5 md:p-6">
                  <h3 className="font-display text-headline-lg text-ink-900">{guide.title}</h3>
                  <p className="mt-3 text-body-sm text-ink-700">{guide.body}</p>
                  <p className="mt-4 text-body-sm">
                    <a
                      href={guide.href.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={"text-ocean-700 " + EXTERNAL_LINK_CLASS}
                    >
                      {guide.href.label}
                    </a>
                  </p>
                </article>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* The verify panel, in full */}
      <section
        aria-labelledby="whats-on-verify-h"
        className="border-t border-paper-200 bg-paper-100 py-14 md:py-20"
      >
        <div className="mx-auto w-full max-w-container-7xl px-4 sm:px-6 lg:px-10">
          <div className="max-w-3xl">
            <h2 id="whats-on-verify-h" className="font-display text-display-md text-ink-900">
              {VERIFY_BLOCK.title}
            </h2>
            {VERIFY_BLOCK.paragraphs.map((paragraph) => (
              <p key={paragraph} className="mt-4 text-body-lg text-ink-700">
                {paragraph}
              </p>
            ))}
            <ul className="mt-6 space-y-2 text-body-sm">
              {VERIFY_BLOCK.links.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={"text-ocean-700 " + EXTERNAL_LINK_CLASS}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <ul className="mt-12 grid gap-6 sm:grid-cols-3">
            {WHATS_ON_PHOTOS.map((item) => (
              <li key={item.photo.url}>
                <figure>
                  <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-paper-200 bg-paper-50">
                    <Image
                      src={item.photo.url}
                      alt={item.photo.caption}
                      fill
                      sizes="(min-width: 640px) 30vw, 100vw"
                      className="object-cover"
                    />
                  </div>
                  <figcaption className="mt-3 text-caption text-ink-600">
                    <span className="font-medium text-ink-700">{item.photo.caption}</span>{" "}
                    <span>{credit(item.photo)}</span>
                    <span className="mt-1 block text-ink-600">{item.note}</span>
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Monetisation band */}
      <section
        className="border-y border-paper-200 py-14 md:py-20"
        aria-labelledby="whats-on-book-h"
      >
        <div className="mx-auto w-full max-w-container-7xl px-4 sm:px-6 lg:px-10">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <h2 id="whats-on-book-h" className="font-display text-display-md text-ink-900">
                Fill the days around an event
              </h2>
              <p className="mt-3 max-w-2xl text-body text-ink-700">
                Most people come for one event and stay for the rest of the week. The partners
                below are the ones we link out to for tours and activities; they set their own
                prices and terms.
              </p>
              <div className="mt-6">
                <AffiliateRail category="activities" heading="Tours and activities" />
              </div>
              <p className="mt-6 rounded-2xl border border-ocean-200 bg-ocean-50 p-4 text-body-sm text-ink-800">
                {AFFILIATE_DISCLOSURE}
              </p>
            </div>
            <div className="lg:col-span-4">
              <AdSlot slot="footer-leaderboard" />
            </div>
          </div>
        </div>
      </section>

      {/* Sources */}
      <section className="py-14 md:py-16" aria-labelledby="whats-on-sources-h">
        <div className="mx-auto w-full max-w-container-7xl px-4 sm:px-6 lg:px-10">
          <h2 id="whats-on-sources-h" className="font-display text-display-sm text-ink-900">
            Sources
          </h2>
          <p className="mt-3 max-w-3xl text-body-sm text-ink-700">
            Event names, usual timing and market recurrence come from Visit Noosa and from the
            organisers’ own sites — the Noosa Food & Wine Festival, NOOSA alive!, Noosa Enduro, the
            Noosa Show Society and the Noosa Farmers Market. School-holiday dates are set by the
            Queensland Department of Education. All checked on 4 December 2026.
          </p>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {WHATS_ON_SOURCES.map((source) => (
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
      <section
        className="border-t border-paper-200 py-14 md:py-20"
        aria-labelledby="whats-on-related-h"
      >
        <div className="mx-auto w-full max-w-container-7xl px-4 sm:px-6 lg:px-10">
          <h2 id="whats-on-related-h" className="font-display text-display-md text-ink-900">
            More from the guide
          </h2>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {WHATS_ON_RELATED.map((item) => (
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
