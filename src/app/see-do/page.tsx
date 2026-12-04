import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { AdSlot, AffiliateRail } from "@/components/monetisation";
import { AFFILIATE_DISCLOSURE } from "@/data/monetisation";
import {
  SEE_DO_BANDS,
  SEE_DO_HERO,
  SEE_DO_INTRO,
  SEE_DO_RELATED,
  SEE_DO_SECTIONS,
  SEE_DO_SOURCES,
  type SeeDoSection,
} from "@/data/seeDo";

/**
 * /see-do — MSN-3200 v3 activities hub.
 *
 * Ten categories, grouped into three bands (water / land / town) so the page
 * reads as a day rather than a list. Copy is ours; every factual claim is
 * sourced in SEE_DO_SOURCES. No prices, no opening hours, no operator names
 * we cannot verify.
 */

export const metadata: Metadata = {
  title: "Things to see and do in Noosa",
  description:
    "Water activities, adventure, family days, nature and wildlife, trails and road trips, eating and drinking, shopping, wellbeing, arts and tours — with the source to check before you go.",
  alternates: { canonical: "/see-do" },
  openGraph: {
    title: "Things to see and do in Noosa · MyNoosaHeads",
    description:
      "Ten kinds of Noosa day, from the river to the hinterland, and where to check what is actually running.",
    url: "/see-do",
    type: "article",
  },
};

const SECTION_BY_ID: Record<string, SeeDoSection> = Object.fromEntries(
  SEE_DO_SECTIONS.map((section) => [section.id, section])
);

const EXTERNAL_LINK_CLASS =
  "underline decoration-ocean-300 underline-offset-4 transition hover:text-ocean-700 hover:decoration-ocean-600";

function credit(photo: { author: string; licence: string }) {
  return "Photo: " + photo.author + " / Wikimedia Commons · " + photo.licence;
}

function SeeDoRail({ section }: { section: SeeDoSection }) {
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
          <h4 className="font-display text-headline-lg text-ink-900">Worth knowing</h4>
          <ul className="mt-3 space-y-2 text-body-sm text-ink-700">
            {section.notes.map((note) => (
              <li key={note} className="flex gap-3">
                <span
                  aria-hidden="true"
                  className="mt-2 h-1.5 w-1.5 shrink-0 rounded-pill bg-eucalyptus-500"
                />
                <span>{note}</span>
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

export default function SeeDoPage() {
  return (
    <div className="bg-paper-50">
      {/* Hero */}
      <section className="relative overflow-hidden bg-ink-950" aria-labelledby="see-do-hero-title">
        <div className="relative min-h-[70vh] w-full">
          <Image
            src={SEE_DO_HERO.url}
            alt={SEE_DO_HERO.caption}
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
            <p className="text-eyebrow uppercase text-paper-200">{SEE_DO_INTRO.eyebrow}</p>
            <h1
              id="see-do-hero-title"
              className="mt-3 max-w-3xl font-display text-display-xl text-balance text-paper-50"
            >
              {SEE_DO_INTRO.title}
            </h1>
            <p className="mt-5 max-w-2xl text-body-lg text-paper-100">
              {SEE_DO_INTRO.standfirst}
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href="#see-do-water"
                className="inline-flex items-center justify-center rounded-pill bg-eucalyptus-500 px-6 py-3 text-sm font-medium text-ink-900 transition hover:bg-eucalyptus-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-eucalyptus-300 focus-visible:ring-offset-2 focus-visible:ring-offset-ink-950"
              >
                Start on the water
              </a>
              <Link
                href="/whats-on"
                className="inline-flex items-center justify-center rounded-pill border border-[rgba(237,244,247,0.7)] px-6 py-3 text-sm font-medium text-paper-50 transition hover:bg-[rgba(255,255,255,0.12)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-paper-200 focus-visible:ring-offset-2 focus-visible:ring-offset-ink-950"
              >
                What’s on while you’re here
              </Link>
            </div>
            <p className="mt-8 max-w-3xl text-caption text-paper-200">
              {SEE_DO_HERO.caption} · {credit(SEE_DO_HERO)}
            </p>
          </div>
        </div>
      </section>

      {/* Intro and jump links */}
      <section className="py-12 md:py-16" aria-labelledby="see-do-intro-h">
        <div className="mx-auto w-full max-w-container-7xl px-4 sm:px-6 lg:px-10">
          <h2 id="see-do-intro-h" className="sr-only">
            About doing things in Noosa
          </h2>
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="space-y-4 text-body-lg text-ink-700 lg:col-span-7">
              {SEE_DO_INTRO.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <nav className="lg:col-span-5" aria-label={SEE_DO_INTRO.jumpLabel}>
              <p className="text-eyebrow uppercase text-ocean-900">{SEE_DO_INTRO.jumpLabel}</p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {SEE_DO_SECTIONS.map((section) => (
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

      {/* Ten categories, three bands */}
      {SEE_DO_BANDS.map((band) => (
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
                return <SeeDoRail key={section.id} section={section} />;
              })}
            </div>
          </div>
        </section>
      ))}

      {/* Monetisation band */}
      <section
        className="border-y border-paper-200 bg-paper-100 py-14 md:py-20"
        aria-labelledby="see-do-book-h"
      >
        <div className="mx-auto w-full max-w-container-7xl px-4 sm:px-6 lg:px-10">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <h2 id="see-do-book-h" className="font-display text-display-md text-ink-900">
                Book an experience
              </h2>
              <p className="mt-3 max-w-2xl text-body text-ink-700">
                Tours, hire and lessons are run by operators, not by us. They set the price, the
                season and the cancellation terms — so read those before you pay.
              </p>
              <div className="mt-6">
                <AffiliateRail category="activities" heading="Tours and activities" />
              </div>
              <div className="mt-8">
                <AffiliateRail category="dining" heading="Tables and long lunches" />
              </div>
              <p className="mt-6 rounded-2xl border border-ocean-200 bg-ocean-50 p-4 text-body-sm text-ink-800">
                {AFFILIATE_DISCLOSURE}
              </p>
            </div>
            <div className="lg:col-span-5">
              <AdSlot slot="see-do-rail" />
            </div>
          </div>
        </div>
      </section>

      {/* Sources */}
      <section className="py-14 md:py-16" aria-labelledby="see-do-sources-h">
        <div className="mx-auto w-full max-w-container-7xl px-4 sm:px-6 lg:px-10">
          <h2 id="see-do-sources-h" className="font-display text-display-sm text-ink-900">
            Sources
          </h2>
          <p className="mt-3 max-w-3xl text-body-sm text-ink-700">
            Facts on this page come from the Queensland Parks and Wildlife Service, Noosa Shire
            Council, Visit Noosa, Surf Life Saving Queensland, Marine Safety Queensland and the
            operators themselves, and were checked on 4 December 2026. Track conditions, alerts,
            market times and what is running today all live at those sources.
          </p>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {SEE_DO_SOURCES.map((source) => (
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
        aria-labelledby="see-do-related-h"
      >
        <div className="mx-auto w-full max-w-container-7xl px-4 sm:px-6 lg:px-10">
          <h2 id="see-do-related-h" className="font-display text-display-md text-ink-900">
            More from the guide
          </h2>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {SEE_DO_RELATED.map((item) => (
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
