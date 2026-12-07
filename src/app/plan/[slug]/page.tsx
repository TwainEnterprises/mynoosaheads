import type { Metadata } from "next";
import Link from "next/link";
import { Fragment } from "react";
import { notFound } from "next/navigation";

import { Byline } from "@/components/site/Byline";
import { Figure } from "@/components/site/Figure";
import { PageShell } from "@/components/site/PageShell";
import { Photo } from "@/components/site/Photo";
import { SectionTitle } from "@/components/site/SectionTitle";
import { SourceList } from "@/components/site/SourceList";
import {
  AlertLink,
  Checklist,
  FactTable,
  LocalNote,
  RuledRow,
  SummaryCard,
} from "@/components/practical/blocks";
import { PRACTICAL_SLUGS, getPractical, otherPractical } from "@/data/practical";
import { SITE } from "@/data/site";

/**
 * /plan/[slug] — one practical answer.
 *
 * Five patterns, each used once: hero, the answer, the three things people
 * get wrong, the other practical questions, and the closing call. The page
 * carries the date a person last checked it and the date the next check is
 * due, because practical information is the content most likely to be wrong.
 */

export function generateStaticParams() {
  return PRACTICAL_SLUGS.map((slug) => ({ slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const entry = getPractical(params.slug);
  if (!entry) return { title: "Plan" };
  return {
    title: entry.title,
    description: entry.standfirst,
    alternates: { canonical: `/plan/${entry.slug}` },
    openGraph: {
      title: `${entry.title} · ${SITE.brand}`,
      description: entry.standfirst,
      url: `/plan/${entry.slug}`,
      type: "article",
    },
  };
}

export default function PracticalPage({ params }: { params: { slug: string } }) {
  const entry = getPractical(params.slug);
  if (!entry) notFound();

  const others = otherPractical(entry.slug, 4);

  return (
    <PageShell
      pattern="P01"
      kicker={entry.eyebrow}
      title={entry.title}
      standfirst={entry.standfirst}
      hero={<Photo photo={entry.heroPhoto} ratio="wide" priority caption={false} credit={false} />}
      heroCredit={
        <p className="type-c2">
          {entry.heroPhoto.caption} Photograph:{" "}
          <a href={entry.heroPhoto.commonsPage} target="_blank" rel="noopener noreferrer">
            {entry.heroPhoto.author}
          </a>
          , {entry.heroPhoto.licence}
        </p>
      }
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "Plan", href: "/plan" },
        { label: entry.name },
      ]}
    >
      <section className="pat-intro">
        <div className="page">
          <div className="pat-intro__body copy stack-24">
            {entry.answer.map((paragraph, index) => (
              <Fragment key={paragraph.slice(0, 32)}>
                <p className="type-b2">{paragraph}</p>
                {index === 1 && entry.figures[0] ? (
                  <Figure photo={entry.figures[0]} ratio="wide" />
                ) : null}
              </Fragment>
            ))}
            {entry.faqs?.map((faq) => (
              <RuledRow key={faq.q} heading={faq.q}>
                <p>{faq.a}</p>
                {faq.source ? (
                  <p>
                    <a
                      className="link"
                      href={faq.source.href}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {faq.source.label}
                    </a>
                  </p>
                ) : null}
              </RuledRow>
            ))}
            <FactTable title={entry.facts.title} rows={entry.facts.rows} />
            <Checklist title={entry.checklist.title} items={entry.checklist.items} />
            <AlertLink
              authority={entry.alert.authority}
              href={entry.alert.href}
              what={entry.alert.what}
              looked={entry.alert.looked}
            />
            <Byline author={SITE.editor.name} checked={entry.checked} next={entry.nextCheck} />
            <SourceList sources={entry.sources} retrieved={entry.checked} />
          </div>
          <div style={{ marginTop: "40px", maxWidth: "var(--v4-wide)" }}>
            <LocalNote accent={entry.note.accent}>
              <p className="type-b2">{entry.note.body}</p>
            </LocalNote>
          </div>
        </div>
      </section>

      <section className="pat-pair">
        <div className="page">
          <SectionTitle
            kicker="Where it goes wrong"
            title="Three things people get wrong"
            intro={
              <p>
                Each of these is a mistake we can point at rather than a worry. The authority is
                named in every case.
              </p>
            }
          />
          <div className="pat-pair__grid">
            {entry.wrong.map((item) => (
              <div key={item.heading} className="stack-12">
                <h3 className="type-h2">{item.heading}</h3>
                <p className="type-b3">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="pat-grid">
        <div className="page">
          <SectionTitle
            kicker="Other practical questions"
            title="What else you will need to know"
            intro={<p>Every page here is dated, sourced and owned by an authority we link.</p>}
          />
          <ul className="image-grid image-grid--4">
            {others.map((other) => (
              <li key={other.slug}>
                <SummaryCard
                  href={`/plan/${other.slug}`}
                  photo={other.heroPhoto}
                  meta="Practical"
                  title={other.name}
                  line={other.standfirst}
                />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="pat-cta">
        <div className="page">
          <div className="stack-16" style={{ maxWidth: "var(--v4-wide)" }}>
            <p className="kicker type-l1">Dated, and due a check</p>
            <h2 className="type-d2">A page past its date is flagged, not left to rot</h2>
            <p className="type-b2">
              Safety and access are checked every ninety days, parking every six months, and the
              seasons page once a year. The live numbers sit on the surf and weather page, with the
              source and the time of the fetch beside each one.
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
