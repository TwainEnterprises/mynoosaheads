import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { AdSlot, AffiliateRail } from "@/components/monetisation";
import { AFFILIATE_DISCLOSURE } from "@/data/monetisation";
import {
  DESTINATIONS,
  DESTINATIONS_HERO,
  DESTINATIONS_INTRO,
  DESTINATIONS_RELATED,
  DESTINATIONS_SOURCES,
  DESTINATION_BANDS,
  DESTINATION_PHOTO_RAIL,
  type Destination,
} from "@/data/destinations";

/**
 * /destinations — MSN-3200 v3 destinations hub.
 *
 * Ten places in three bands. Where we hold no honest photograph of a place,
 * the card is text-only rather than borrowing an image of somewhere else —
 * the photo rail at the foot of the page carries the remaining pictures with
 * captions that describe exactly what they show.
 */

export const metadata: Metadata = {
  title: "Noosa destinations: the villages and districts",
  description:
    "Noosa Heads, Hastings Street, Noosa Junction, Noosaville, Peregian Beach, Sunshine Beach, the other beaches, Tewantin, Noosa Country and Noosa Surrounds — what each is and who it suits.",
  alternates: { canonical: "/destinations" },
  openGraph: {
    title: "Noosa destinations · MyNoosaHeads",
    description:
      "Ten places in one shire: the headland, the river towns, the beach villages, the hinterland and the day trips beyond.",
    url: "/destinations",
    type: "article",
  },
};

const DESTINATION_BY_ID: Record<string, Destination> = Object.fromEntries(
  DESTINATIONS.map((destination) => [destination.id, destination])
);

const EXTERNAL_LINK_CLASS =
  "underline decoration-ocean-300 underline-offset-4 transition hover:text-ocean-700 hover:decoration-ocean-600";

function credit(photo: { author: string; licence: string }) {
  return "Photo: " + photo.author + " / Wikimedia Commons · " + photo.licence;
}

function DestinationCard({ destination }: { destination: Destination }) {
  return (
    <article
      id={destination.id}
      className="flex h-full flex-col overflow-hidden rounded-2xl border border-paper-200 bg-paper-50"
    >
      {destination.photo ? (
        <figure>
          <div className="relative aspect-[16/9] w-full overflow-hidden bg-paper-100">
            <Image
              src={destination.photo.url}
              alt={destination.photo.caption}
              fill
              sizes="(min-width: 1024px) 46vw, 100vw"
              className="object-cover"
            />
          </div>
          <figcaption className="px-5 pt-3 text-caption text-ink-600">
            {destination.photo.caption} · {credit(destination.photo)}
          </figcaption>
        </figure>
      ) : null}
      <div className="flex flex-1 flex-col p-5 md:p-6">
        <p className="text-eyebrow uppercase text-ocean-900">{destination.eyebrow}</p>
        <h3 className="mt-2 font-display text-display-sm text-balance text-ink-900">
          {destination.name}
        </h3>
        <p className="mt-3 text-body-lg text-ink-800">{destination.standfirst}</p>
        <div className="mt-4 space-y-3 text-body-sm text-ink-700">
          {destination.body.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        <div className="mt-5 rounded-xl border border-paper-200 bg-paper-100 p-4">
          <h4 className="font-display text-headline-md text-ink-900">Worth knowing</h4>
          <ul className="mt-2 space-y-2 text-body-sm text-ink-700">
            {destination.notes.map((note) => (
              <li key={note} className="flex gap-3">
                <span
                  aria-hidden="true"
                  className="mt-2 h-1.5 w-1.5 shrink-0 rounded-pill bg-eucalyptus-500"
                />
                <span>{note}</span>
              </li>
            ))}
          </ul>
        </div>
        <p className="mt-5 text-body-sm text-ink-700">
          Check it here:{" "}
          <a
            href={destination.check.href}
            target="_blank"
            rel="noopener noreferrer"
            className={EXTERNAL_LINK_CLASS}
          >
            {destination.check.label}
          </a>
        </p>
      </div>
    </article>
  );
}

export default function DestinationsPage() {
  return (
    <div className="bg-paper-50">
      {/* Hero */}
      <section
        className="relative overflow-hidden bg-ink-950"
        aria-labelledby="destinations-hero-title"
      >
        <div className="relative min-h-[70vh] w-full">
          <Image
            src={DESTINATIONS_HERO.url}
            alt={DESTINATIONS_HERO.caption}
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
            <p className="text-eyebrow uppercase text-paper-200">{DESTINATIONS_INTRO.eyebrow}</p>
            <h1
              id="destinations-hero-title"
              className="mt-3 max-w-3xl font-display text-display-xl text-balance text-paper-50"
            >
              {DESTINATIONS_INTRO.title}
            </h1>
            <p className="mt-5 max-w-2xl text-body-lg text-paper-100">
              {DESTINATIONS_INTRO.standfirst}
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href="#destinations-coast"
                className="inline-flex items-center justify-center rounded-pill bg-eucalyptus-500 px-6 py-3 text-sm font-medium text-ink-900 transition hover:bg-eucalyptus-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-eucalyptus-300 focus-visible:ring-offset-2 focus-visible:ring-offset-ink-950"
              >
                Start on the coast
              </a>
              <Link
                href="/stay"
                className="inline-flex items-center justify-center rounded-pill border border-[rgba(237,244,247,0.7)] px-6 py-3 text-sm font-medium text-paper-50 transition hover:bg-[rgba(255,255,255,0.12)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-paper-200 focus-visible:ring-offset-2 focus-visible:ring-offset-ink-950"
              >
                Where to sleep
              </Link>
            </div>
            <p className="mt-8 max-w-3xl text-caption text-paper-200">
              {DESTINATIONS_HERO.caption} · {credit(DESTINATIONS_HERO)}
            </p>
          </div>
        </div>
      </section>

      {/* Intro and jump links */}
      <section className="py-12 md:py-16" aria-labelledby="destinations-intro-h">
        <div className="mx-auto w-full max-w-container-7xl px-4 sm:px-6 lg:px-10">
          <h2 id="destinations-intro-h" className="sr-only">
            About the Noosa region
          </h2>
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="space-y-4 text-body-lg text-ink-700 lg:col-span-7">
              {DESTINATIONS_INTRO.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <nav className="lg:col-span-5" aria-label={DESTINATIONS_INTRO.jumpLabel}>
              <p className="text-eyebrow uppercase text-ocean-900">
                {DESTINATIONS_INTRO.jumpLabel}
              </p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {DESTINATIONS.map((destination) => (
                  <li key={destination.id}>
                    <a
                      href={"#" + destination.id}
                      className="inline-flex items-center rounded-pill border border-paper-200 bg-paper-50 px-3.5 py-1.5 text-xs font-medium text-ink-700 transition hover:border-eucalyptus-300 hover:text-ocean-900"
                    >
                      {destination.name}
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

      {/* Ten destinations, three bands */}
      {DESTINATION_BANDS.map((band) => (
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
            <ul className="mt-10 grid gap-6 lg:grid-cols-2">
              {band.ids.map((id) => {
                const destination = DESTINATION_BY_ID[id];
                if (!destination) return null;
                return (
                  <li key={destination.id}>
                    <DestinationCard destination={destination} />
                  </li>
                );
              })}
            </ul>
            {band.id === "destinations-river" ? (
              <div className="mt-10">
                <AdSlot slot="destinations-inline" />
              </div>
            ) : null}
          </div>
        </section>
      ))}

      {/* Photo rail */}
      <section
        className="border-t border-paper-200 bg-paper-100 py-14 md:py-20"
        aria-labelledby="destinations-photos-h"
      >
        <div className="mx-auto w-full max-w-container-7xl px-4 sm:px-6 lg:px-10">
          <h2 id="destinations-photos-h" className="font-display text-display-md text-ink-900">
            Around the shire
          </h2>
          <p className="mt-3 max-w-2xl text-body-lg text-ink-700">
            Four more photographs from the shire. Each caption describes what is actually in the
            frame — we would rather show you less than label a picture of the wrong place.
          </p>
          <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {DESTINATION_PHOTO_RAIL.map((item) => (
              <li key={item.photo.url}>
                <figure>
                  <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-paper-200 bg-paper-50">
                    <Image
                      src={item.photo.url}
                      alt={item.photo.caption}
                      fill
                      sizes="(min-width: 1024px) 22vw, (min-width: 640px) 45vw, 100vw"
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
        aria-labelledby="destinations-book-h"
      >
        <div className="mx-auto w-full max-w-container-7xl px-4 sm:px-6 lg:px-10">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <h2 id="destinations-book-h" className="font-display text-display-md text-ink-900">
                Once you have picked a village
              </h2>
              <p className="mt-3 max-w-2xl text-body text-ink-700">
                The village decides the kind of stay you get. When you have chosen one, the
                accommodation partners below are the ones we link out to — they set their own
                rates, minimum stays and terms.
              </p>
              <div className="mt-6">
                <AffiliateRail category="stay" heading="Places to stay" />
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
      <section className="py-14 md:py-16" aria-labelledby="destinations-sources-h">
        <div className="mx-auto w-full max-w-container-7xl px-4 sm:px-6 lg:px-10">
          <h2 id="destinations-sources-h" className="font-display text-display-sm text-ink-900">
            Sources
          </h2>
          <p className="mt-3 max-w-3xl text-body-sm text-ink-700">
            Place descriptions, market recurrence and dog-beach boundaries come from Visit Noosa
            and Noosa Shire Council; park information from the Queensland Parks and Wildlife
            Service; K’Gari’s World Heritage listing from UNESCO; rail and bus information from
            Queensland Rail and Translink. All checked on 4 December 2026.
          </p>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {DESTINATIONS_SOURCES.map((source) => (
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
        aria-labelledby="destinations-related-h"
      >
        <div className="mx-auto w-full max-w-container-7xl px-4 sm:px-6 lg:px-10">
          <h2 id="destinations-related-h" className="font-display text-display-md text-ink-900">
            More from the guide
          </h2>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {DESTINATIONS_RELATED.map((item) => (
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
