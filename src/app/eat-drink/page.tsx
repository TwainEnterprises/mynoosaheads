import type { Metadata } from "next";
import Link from "next/link";

import {
  Byline,
  Figure,
  LocalNote,
  PageShell,
  Photo,
  PhotoCredit,
  PhotoStrip,
  SectionTitle,
  SourceList,
} from "@/components/site";
import { OperatorDirectory } from "@/app/_components/OperatorDirectory";
import { NO_AGREEMENT_DISCLOSURE } from "@/data/commercial";
import { OPERATORS_CHECKED, operatorsInCategory } from "@/data/operators";
import { ALL_PHOTOS, type LibraryPhoto } from "@/data/photo-index";
import { SITE } from "@/data/site";

/**
 * /eat-drink — the hub, on the T3c index template with the operator list.
 *
 * Four children, the eating in pictures, and every place to eat we have
 * checked against its own site. Seven patterns, each used once. No price, no
 * rating and no opening hour, because we cannot verify any of them.
 */

export const metadata: Metadata = {
  title: "Where to eat and drink in the shire",
  description:
    "Four places to eat in the Noosa Shire — Hastings Street, Noosa Junction, Noosaville and the morning trade — and every operator we have checked against its own site.",
  alternates: { canonical: "/eat-drink" },
};

/** The date a person last read this page against its sources. */
const CHECKED = "7 December 2026";

function photo(key: string): LibraryPhoto {
  const record = ALL_PHOTOS[key];
  if (!record) {
    throw new Error(`Eat & Drink hub: ${key} is not in the photograph library`);
  }
  return record;
}

const HERO = "townDiningareaLocale";

/** The four children, in the order the navigation uses them. */
const CHILDREN = [
  {
    href: "/eat-drink/hastings-street",
    label: "Hastings Street",
    key: "townHastingsStreetNoosa6",
    line: "The tables on the footpath, the beach a few steps away, and the highest prices in the shire.",
  },
  {
    href: "/eat-drink/noosa-junction",
    label: "Noosa Junction",
    key: "townLockItor",
    line: "The everyday centre: the coffee, the bars and the prices the locals pay.",
  },
  {
    href: "/eat-drink/noosaville",
    label: "Noosaville",
    key: "townGympieTerraceNoosaville",
    line: "Gympie Terrace on the river, where the tables look at the boats instead of the sand.",
  },
  {
    href: "/eat-drink/coffee-and-breakfast",
    label: "Coffee and breakfast",
    key: "townMobilecoffeevan",
    line: "The one meal nobody books, and the cheapest way to meet a place.",
  },
];

/** Eating across the shire, from the strip to the North Shore. */
const STRIP = [
  "townBoardwalkBistroon",
  "townNoosaBoathouseNoosaville",
  "townGrilledfishat",
  "townPrawnsBig4Noosa",
  "townInteriorofPiccolino",
  "townFishandchips",
  "townBarLocaleRestaurant",
  "townPorkbellyBig",
];

const SOURCES = [
  { label: "Visit Noosa — destinations", href: "https://www.visitnoosa.com.au/destinations" },
  {
    label: "Noosa Council — parking and transport",
    href: "https://www.noosa.qld.gov.au/Services-and-Facilities/Parking-and-Transport",
  },
  {
    label: "Noosa Council — the North Shore ferry",
    href: "https://www.noosa.qld.gov.au/Community/About-Noosa/Noosa-North-Shore-Ferry",
  },
  { label: "Noosa Farmers Market", href: "https://noosafarmersmarket.com.au/" },
];

export default function EatDrinkPage({
  searchParams,
}: {
  searchParams?: { place?: string; type?: string };
}) {
  const eat = operatorsInCategory("eat");
  const active = {
    place: typeof searchParams?.place === "string" ? searchParams.place : undefined,
    type: typeof searchParams?.type === "string" ? searchParams.type : undefined,
  };

  return (
    <PageShell
      pattern="P01"
      kicker="Four places, and the morning trade"
      title="Where to eat and drink in the shire"
      standfirst="The place decides the price, the walk and the parking, so the eating here is organised by where it happens."
      hero={
        <Photo photo={photo(HERO)} ratio="wide" priority caption={false} credit={false} sizes="100vw" />
      }
      heroCredit={<PhotoCredit photo={photo(HERO)} />}
      breadcrumbs={[{ label: "Eat & Drink" }]}
    >
      <section className="pat-intro">
        <div className="page">
          <div className="pat-intro__body copy stack-24">
            <p className="type-b2">
              The shire eats in four places, and they are not interchangeable. Hastings Street is
              the strip, with the tables on the footpath and the beach a few steps away. Noosa
              Junction is the everyday centre, up the hill, with the prices the locals pay.
              Noosaville is the river. And the morning trade runs through all of them.
            </p>
            <p className="type-b2">
              We do not print prices, ratings or opening hours, because we cannot verify any of
              them and a wrong number is worse than no number. Every operator below was checked
              against its own site on the date shown, and every link goes to that site.
            </p>
            <p className="type-b2">
              The four pages below are organised by place rather than by cuisine, because in a shire
              this small the place decides everything else: the price, the walk, the parking and
              the view. The morning trade runs through all of them, so it has a page of its own.
              Under the four is every place to eat we have checked, filtered by place and by type.
            </p>
            <Byline author={SITE.editor.name} role={SITE.editor.role} checked={CHECKED} />
            <SourceList sources={SOURCES} retrieved={CHECKED} />
          </div>
        </div>
      </section>

      <section className="pat-grid">
        <div className="page">
          <SectionTitle
            kicker="The four"
            title="Four places to eat, and what each one is for"
            intro={
              <p>
                The order runs from the beachfront to the river to the morning. No place is
                ranked here, and none is paid for.
              </p>
            }
          />
          <ul className="collection">
            {CHILDREN.map((child, index) => (
              <li key={child.href} className="collection__cell">
                <p className="collection__label type-l1">
                  <span className="collection__num num">{String(index + 1).padStart(2, "0")}</span>
                  <Link href={child.href}>{child.label}</Link>
                </p>
                <Figure photo={photo(child.key)} ratio="card" zoom />
                <p className="collection__line type-b3">{child.line}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="pat-strip">
        <div className="page">
          <PhotoStrip label="Eating across the shire" photos={STRIP.map(photo)} ratio="photo" />
        </div>
      </section>

      <section className="pat-directory">
        <div className="page">
          <SectionTitle
            kicker="The operators we hold"
            title="Every place to eat we have checked, by place and by type"
            intro={
              <p>
                We hold no photographs of these businesses, so the cards carry none. We hold no
                commercial relationship with any of them, so no link here earns us anything.
              </p>
            }
          />
          <OperatorDirectory
            operators={eat}
            basePath="/eat-drink"
            active={active}
            noun="places to eat"
          />
          <p className="type-c2" style={{ marginTop: "24px", maxWidth: "var(--v4-text)" }}>
            {NO_AGREEMENT_DISCLOSURE}
          </p>
        </div>
      </section>

      <section className="pat-pair">
        <div className="page">
          <SectionTitle
            kicker="Before you book"
            title="Three things worth knowing about eating here"
            intro={<p>None of these is a rule. All of them change what the week costs.</p>}
          />
          <div className="pat-pair__grid">
            <div className="stack-12">
              <h3 className="type-h2">The strip is not the whole of Noosa</h3>
              <p className="type-b3">
                Hastings Street holds the best-known rooms and the prices that go with them. The
                Junction and Noosaville are ten minutes away, and both are cheaper for the same
                kitchen&apos;s worth of cooking.
              </p>
            </div>
            <div className="stack-12">
              <h3 className="type-h2">The school holidays are the calendar</h3>
              <p className="type-b3">
                The Queensland school holiday weeks are the busiest of the year, and a table on the
                strip is a booking rather than a walk-in. The Department of Education publishes the
                dates, and each restaurant publishes its own terms.
              </p>
            </div>
            <div className="stack-12">
              <h3 className="type-h2">We print no hours, and no prices</h3>
              <p className="type-b3">
                Both change with the season and the day, and we cannot verify either. The
                operator&apos;s own page is the current version, and it is the one we link.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="pat-note">
        <div className="page pat-note__grid">
          <LocalNote accent="The best table is the one you can get.">
            <p>
              In December you will queue. In May you will not. It is the same kitchen and the same
              menu, and the difference is the whole reason to come outside the school holidays.
            </p>
          </LocalNote>
        </div>
      </section>

      <section className="pat-cta">
        <div className="page">
          <div className="stack-16" style={{ maxWidth: "var(--v4-wide)" }}>
            <p className="kicker type-l1">Next</p>
            <h2 className="type-d2">The days between the tables</h2>
            <p className="type-b2">
              Eating is one half of a day here. The other half is the sand, the park and the
              river, and the eight activity pages cover all of it.
            </p>
            <Link className="button button--primary" href="/see-do">
              See what to do
            </Link>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
