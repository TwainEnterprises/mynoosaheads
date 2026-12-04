import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { AdSlot, AffiliateRail } from "@/components/monetisation";
import { AFFILIATE_DISCLOSURE } from "@/data/monetisation";
import {
  PLAN_BANDS,
  PLAN_FAQS,
  PLAN_HERO,
  PLAN_INTRO,
  PLAN_RELATED,
  PLAN_SECTIONS,
  PLAN_SOURCES,
  type PlanSection,
} from "@/data/plan";

/**
 * /plan — MSN-3200 v3 planning hub.
 *
 * Getting here, getting around, maps, accessibility, seasons, weddings and the
 * practical FAQs. Where a fare, a timetable or a permit fee would normally
 * sit, the section links the authority that publishes it instead.
 */

export const metadata: Metadata = {
  title: "Plan your Noosa trip",
  description:
    "Getting to Noosa by air, road and rail, getting around by bus, ferry, bike and on foot, the maps, accessible Noosa, when to come, weddings and the practical FAQs.",
  alternates: { canonical: "/plan" },
  openGraph: {
    title: "Plan your Noosa trip · MyNoosaHeads",
    description:
      "Arriving, moving around, maps, accessibility, seasons and the practical questions — with the source for anything that changes.",
    url: "/plan",
    type: "article",
  },
};

const SECTION_BY_ID: Record<string, PlanSection> = Object.fromEntries(
  PLAN_SECTIONS.map((section) => [section.id, section])
);

const EXTERNAL_LINK_CLASS =
  "underline decoration-ocean-300 underline-offset-4 transition hover:text-ocean-700 hover:decoration-ocean-600";

function credit(photo: { author: string; licence: string }) {
  return "Photo: " + photo.author + " / Wikimedia Commons · " + photo.licence;
}

function PlanRail({ section }: { section: PlanSection }) {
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
          <h4 className="font-display text-headline-lg text-ink-900">The short version</h4>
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

export default function PlanPage() {
  return (
    <div className="bg-paper-50">
      {/* Hero */}
      <section className="relative overflow-hidden bg-ink-950" aria-labelledby="plan-hero-title">
        <div className="relative min-h-[70vh] w-full">
          <Image
            src={PLAN_HERO.url}
            alt={PLAN_HERO.caption}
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
            <p className="text-eyebrow uppercase text-paper-200">{PLAN_INTRO.eyebrow}</p>
            <h1
              id="plan-hero-title"
              className="mt-3 max-w-3xl font-display text-display-xl text-balance text-paper-50"
            >
              {PLAN_INTRO.title}
            </h1>
            <p className="mt-5 max-w-2xl text-body-lg text-paper-100">{PLAN_INTRO.standfirst}</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href="#plan-move"
                className="inline-flex items-center justify-center rounded-pill bg-eucalyptus-500 px-6 py-3 text-sm font-medium text-ink-900 transition hover:bg-eucalyptus-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-eucalyptus-300 focus-visible:ring-offset-2 focus-visible:ring-offset-ink-950"
              >
                Getting here and around
              </a>
              <a
                href="#plan-faq"
                className="inline-flex items-center justify-center rounded-pill border border-[rgba(237,244,247,0.7)] px-6 py-3 text-sm font-medium text-paper-50 transition hover:bg-[rgba(255,255,255,0.12)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-paper-200 focus-visible:ring-offset-2 focus-visible:ring-offset-ink-950"
              >
                The practical FAQs
              </a>
            </div>
            <p className="mt-8 max-w-3xl text-caption text-paper-200">
              {PLAN_HERO.caption} · {credit(PLAN_HERO)}
            </p>
          </div>
        </div>
      </section>

      {/* Intro and jump links */}
      <section className="py-12 md:py-16" aria-labelledby="plan-intro-h">
        <div className="mx-auto w-full max-w-container-7xl px-4 sm:px-6 lg:px-10">
          <h2 id="plan-intro-h" className="sr-only">
            About planning a Noosa trip
          </h2>
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="space-y-4 text-body-lg text-ink-700 lg:col-span-7">
              {PLAN_INTRO.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <nav className="lg:col-span-5" aria-label={PLAN_INTRO.jumpLabel}>
              <p className="text-eyebrow uppercase text-ocean-900">{PLAN_INTRO.jumpLabel}</p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {PLAN_SECTIONS.map((section) => (
                  <li key={section.id}>
                    <a
                      href={"#" + section.id}
                      className="inline-flex items-center rounded-pill border border-paper-200 bg-paper-50 px-3.5 py-1.5 text-xs font-medium text-ink-700 transition hover:border-eucalyptus-300 hover:text-ocean-900"
                    >
                      {section.title}
                    </a>
                  </li>
                ))}
                <li>
                  <a
                    href="#plan-faq"
                    className="inline-flex items-center rounded-pill border border-paper-200 bg-paper-50 px-3.5 py-1.5 text-xs font-medium text-ink-700 transition hover:border-eucalyptus-300 hover:text-ocean-900"
                  >
                    Practical FAQs
                  </a>
                </li>
              </ul>
            </nav>
          </div>
          <div className="mt-10">
            <AdSlot slot="section-leaderboard" />
          </div>
        </div>
      </section>

      {/* Six sections, three bands */}
      {PLAN_BANDS.map((band) => (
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
                return <PlanRail key={section.id} section={section} />;
              })}
            </div>
          </div>
        </section>
      ))}

      {/* FAQs */}
      <section
        id="plan-faq"
        aria-labelledby="plan-faq-h"
        className="border-t border-paper-200 bg-paper-100 py-14 md:py-20"
      >
        <div className="mx-auto w-full max-w-container-7xl px-4 sm:px-6 lg:px-10">
          <h2 id="plan-faq-h" className="font-display text-display-md text-ink-900">
            Practical FAQs
          </h2>
          <p className="mt-3 max-w-2xl text-body-lg text-ink-700">
            The questions that are easy to forget to ask until you are standing in the car park.
          </p>
          <dl className="mt-10 grid gap-6 md:grid-cols-2">
            {PLAN_FAQS.map((faq) => (
              <div
                key={faq.q}
                className="rounded-2xl border border-paper-200 bg-paper-50 p-5 md:p-6"
              >
                <dt className="font-display text-headline-lg text-ink-900">{faq.q}</dt>
                <dd className="mt-3 text-body-sm text-ink-700">
                  <p>{faq.a}</p>
                  <p className="mt-3">
                    <a
                      href={faq.source.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={"text-ocean-700 " + EXTERNAL_LINK_CLASS}
                    >
                      {faq.source.label}
                    </a>
                  </p>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Monetisation band */}
      <section
        className="border-y border-paper-200 py-14 md:py-20"
        aria-labelledby="plan-book-h"
      >
        <div className="mx-auto w-full max-w-container-7xl px-4 sm:px-6 lg:px-10">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <h2 id="plan-book-h" className="font-display text-display-md text-ink-900">
                Transfers, parking and the last mile
              </h2>
              <p className="mt-3 max-w-2xl text-body text-ink-700">
                The parts of a trip that are easiest to arrange in advance and most annoying to
                solve on the day. The partners below are the ones we link out to; they set their
                own prices and terms.
              </p>
              <div className="mt-6">
                <AffiliateRail category="transport" heading="Getting around" />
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
      <section className="py-14 md:py-16" aria-labelledby="plan-sources-h">
        <div className="mx-auto w-full max-w-container-7xl px-4 sm:px-6 lg:px-10">
          <h2 id="plan-sources-h" className="font-display text-display-sm text-ink-900">
            Sources
          </h2>
          <p className="mt-3 max-w-3xl text-body-sm text-ink-700">
            Route, fare, access and permit information comes from Visit Noosa, Noosa Shire Council,
            Translink, the Queensland Department of Transport and Main Roads (QLD Traffic), the
            Bureau of Meteorology, Surf Life Saving Queensland, the Queensland Parks and Wildlife
            Service and the Australian Government. All checked on 4 December 2026. Fares,
            timetables and permit fees change — the linked source is the authority, not this page.
          </p>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {PLAN_SOURCES.map((source) => (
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
      <section className="border-t border-paper-200 py-14 md:py-20" aria-labelledby="plan-related-h">
        <div className="mx-auto w-full max-w-container-7xl px-4 sm:px-6 lg:px-10">
          <h2 id="plan-related-h" className="font-display text-display-md text-ink-900">
            More from the guide
          </h2>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {PLAN_RELATED.map((item) => (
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
