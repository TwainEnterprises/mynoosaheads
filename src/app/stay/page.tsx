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
 * /stay — where to stay, on the T3c index template with the operator list.
 *
 * The page is a category page first: six ways to stay, the places they sit
 * in, and the honest notes about booking. Under that is the list of operators
 * we hold, filtered by place and by type through the query string.
 *
 * It does not call itself a booking directory, because it is not one. We hold
 * no operator photographs, no prices, no ratings and no signed agreements, so
 * the cards carry none of those things and every link goes to the operator's
 * own site.
 */

export const metadata: Metadata = {
  title: "Where to stay",
  description:
    "Six ways to stay in the Noosa Shire, the places each one sits in, and the operators we have checked against their own sites. No prices, no ratings, no availability.",
  alternates: { canonical: "/stay" },
};

function photo(key: string): LibraryPhoto {
  const record = ALL_PHOTOS[key];
  if (!record) throw new Error(`Stay page: ${key} is not in the photograph library`);
  return record;
}

const HERO = "townBeachfronthotelHastings3";

/** The six ways to stay, as the IA names them. */
const TYPES = [
  {
    slug: "hotels-resorts",
    label: "Hotels and resorts",
    key: "townBeachfronthotelHastings2",
    line: "The beachfront strip and the hill above it. Walk to the sand and to dinner.",
  },
  {
    slug: "apartments",
    label: "Apartments",
    key: "townNoosaQuays",
    line: "Self-contained, on the river or a street back from the beach. The usual week-long base.",
  },
  {
    slug: "houses",
    label: "Houses and holiday letting",
    key: "waterHousesinNoosa",
    line: "A whole house through an agency, with a kitchen and a street to park in.",
  },
  {
    slug: "caravan-camping",
    label: "Caravan and camping",
    key: "beachScolou",
    line: "The river bank, the North Shore and the northern beaches, where the sand is the road.",
  },
  {
    slug: "retreats-bed-breakfast",
    label: "Retreats and bed and breakfast",
    key: "wildMountTinbeerwah",
    line: "The hinterland towns and the quiet water. We hold no operator of this kind yet.",
  },
  {
    slug: "unique-stays",
    label: "Unique stays",
    key: "waterNoosaHarbourResort",
    line: "Waterfront, hinterland and the hard to categorise. We hold no operator of this kind yet.",
  },
];

/** Where you might wake up. Eight slides, so the run is a run. */
const STRIP = [
  "townBeachfronthotelHastings",
  "townHotelHastingsStreet",
  "townOceanfronthotel",
  "townHolidayresorton",
  "townBoardwalkinNoosa",
  "beachNoosaHeadsMain4",
  "townNoosaHeadsboardwalk",
  "beachCastawaystoLake",
];

const SOURCES = [
  { label: "Visit Noosa — where to stay", href: "https://www.visitnoosa.com.au/stay" },
  {
    label: "Noosa Council — parking and transport",
    href: "https://www.noosa.qld.gov.au/Services-and-Facilities/Parking-and-Transport",
  },
  {
    label: "Noosa Council — dog friendly areas",
    href: "https://www.noosa.qld.gov.au/Community/About-Noosa/Animals-and-Pets/Dog-Friendly-Areas",
  },
  { label: "QPWS — Cooloola Recreation Area", href: "https://parks.qld.gov.au/parks/cooloola" },
];

export default function StayPage({
  searchParams,
}: {
  searchParams?: { place?: string; type?: string };
}) {
  const stay = operatorsInCategory("stay");
  const active = {
    place: typeof searchParams?.place === "string" ? searchParams.place : undefined,
    type: typeof searchParams?.type === "string" ? searchParams.type : undefined,
  };

  return (
    <PageShell
      pattern="P01"
      kicker="Where to stay"
      title="Where to stay"
      standfirst="Six ways to sleep in the shire, and the honest difference between them. Pick the base before the room."
      hero={
        <Photo photo={photo(HERO)} ratio="wide" priority caption={false} credit={false} sizes="100vw" />
      }
      heroCredit={<PhotoCredit photo={photo(HERO)} />}
      breadcrumbs={[{ label: "Stay" }]}
    >
      <section className="pat-intro">
        <div className="page">
          <div className="pat-intro__body copy stack-24">
            <p className="type-b2">
              The shire is not one place to sleep. Hastings Street is the beachfront strip, Noosa
              Junction is the bus hub and the bars, Noosaville is the river, and the hinterland is
              quiet. The base decides the week: how far the sand is, whether you need a car, and
              what the street sounds like at eleven at night.
            </p>
            <p className="type-b2">
              We do not print prices, ratings or availability, because we cannot verify any of them
              and a wrong number is worse than no number. Every operator below was checked against
              its own site on the date shown, and every link goes to that site.
            </p>
            <Byline author={SITE.editor.name} role={SITE.editor.role} checked={OPERATORS_CHECKED} />
            <SourceList sources={SOURCES} retrieved={OPERATORS_CHECKED} />
          </div>
        </div>
      </section>

      <section className="pat-grid">
        <div className="page">
          <SectionTitle
            kicker="By type"
            title="Six ways to stay, and what each one is for"
            intro={
              <p>
                Each of these is a different week. The filter under the list shows the operators we
                hold in that type.
              </p>
            }
          />
          <ul className="collection">
            {TYPES.map((type, index) => (
              <li key={type.slug} className="collection__cell">
                <p className="collection__label type-l1">
                  <span className="collection__num num">{String(index + 1).padStart(2, "0")}</span>
                  <Link href={`/stay?type=${type.slug}`}>{type.label}</Link>
                </p>
                <Figure photo={photo(type.key)} ratio="card" zoom />
                <p className="collection__line type-b3">{type.line}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="pat-strip">
        <div className="page">
          <PhotoStrip label="Where you might wake up" photos={STRIP.map(photo)} ratio="photo" />
        </div>
      </section>

      <section className="pat-directory">
        <div className="page">
          <SectionTitle
            kicker="The operators we hold"
            title="Every place to stay we have checked, by place and by type"
            intro={
              <p>
                We hold no photographs of these businesses, so the cards carry none. We hold no
                commercial relationship with any of them, so no link here earns us anything.
              </p>
            }
          />
          <OperatorDirectory operators={stay} basePath="/stay" active={active} noun="places to stay" />
          <p className="type-c2" style={{ marginTop: "24px", maxWidth: "var(--v4-text)" }}>
            {NO_AGREEMENT_DISCLOSURE}
          </p>
        </div>
      </section>

      <section className="pat-pair">
        <div className="page">
          <SectionTitle
            kicker="Before you book"
            title="Three things worth knowing"
            intro={<p>None of these is a rule. All of them change what a week here costs.</p>}
          />
          <div className="pat-pair__grid">
            <div className="stack-12">
              <h3 className="type-h2">The school holidays are the calendar</h3>
              <p className="type-b3">
                The Queensland school holiday weeks are the busiest of the year, and the minimum
                stay rises with them. The Department of Education publishes the dates; the
                operators publish their own terms.
              </p>
            </div>
            <div className="stack-12">
              <h3 className="type-h2">Dogs are a rule, not a preference</h3>
              <p className="type-b3">
                The beaches and the park have dog restrictions, and the council publishes the map.
                Ask the operator in writing before you book, because a pet-friendly room is not the
                same as a dog-friendly beach.
              </p>
            </div>
            <div className="stack-12">
              <h3 className="type-h2">Getting around decides the base</h3>
              <p className="type-b3">
                If you are not driving, the Junction is the bus hub and the ferry crosses from
                Tewantin. If you are driving, the car parks at the headland fill early in summer.
                The council publishes both.
              </p>            </div>
          </div>
        </div>
      </section>

      <section className="pat-note">
        <div className="page pat-note__grid">
          <LocalNote accent="Ask the operator, not the listing.">
            <p>
              A third-party listing is a copy of what the operator said once. The operator&apos;s own
              page is the current version, and it is the one we link. If the two disagree, the
              operator is right.
            </p>
          </LocalNote>
        </div>
      </section>

      <section className="pat-cta">
        <div className="page">
          <div className="stack-16" style={{ maxWidth: "var(--v4-wide)" }}>
            <p className="kicker type-l1">Before you commit</p>
            <h2 className="type-d2">Read the place before you read the room</h2>
            <p className="type-b2">
              The ten place pages say what each base is actually like, what it is close to and
              what it is not. It takes five minutes and it is the cheapest part of the booking.
            </p>
            <Link className="button button--primary" href="/destinations">
              See the ten places
            </Link>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
