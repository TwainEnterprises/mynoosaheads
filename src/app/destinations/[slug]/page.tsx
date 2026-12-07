import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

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
import { PLACE_SLUGS, getPlace, type PlaceSection } from "@/data/places";
import { SITE } from "@/data/site";

/**
 * /destinations/[slug] — one place, on the T2 template.
 *
 * The section order comes from the data, so two places can have different
 * rhythms while every page uses the same named patterns and none twice. The
 * page's only h1 is the place's name, set over the hero photograph.
 */

export function generateStaticParams() {
  return PLACE_SLUGS.map((slug) => ({ slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const place = getPlace(params.slug);
  if (!place) return { title: "Destinations" };
  return {
    title: place.name,
    description: place.standfirst,
    alternates: { canonical: `/destinations/${place.slug}` },
    openGraph: {
      title: `${place.name} · ${SITE.brand}`,
      description: place.standfirst,
      url: `/destinations/${place.slug}`,
      type: "article",
    },
  };
}

/** The label above a guide card, from the guide's own section. */
function guideSection(href: string): string {
  if (href.startsWith("/see-do")) return "See & Do";
  if (href.startsWith("/eat-drink")) return "Eat & Drink";
  if (href.startsWith("/plan")) return "Plan";
  return "Guide";
}

function Section({ section }: { section: PlaceSection }) {
  switch (section.kind) {
    case "intro":
      return null; // rendered by the page, because it carries the byline
    case "strip":
      return (
        <section className="pat-strip">
          <div className="page">
            <PhotoStrip label={section.label} photos={section.photos} ratio="photo" />
          </div>
        </section>
      );
    case "lead":
      return (
        <section className="pat-lead">
          <div className="page pat-lead__grid">
            <div>
              <Figure photo={section.photo} ratio="wide" sizes="(max-width: 1023px) 100vw, 856px" />
            </div>
            <div className="pat-lead__text">
              <p className="kicker type-l1">{section.kicker}</p>
              <h2 className="type-d3">{section.title}</h2>
              {section.body.map((paragraph) => (
                <p className="type-b2" key={paragraph.slice(0, 32)}>
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
        </section>
      );
    case "three-up":
      return (
        <section className="pat-pair">
          <div className="page">
            <SectionTitle
              kicker={section.kicker}
              title={section.title}
              intro={section.intro ? <p>{section.intro}</p> : undefined}
            />
            <div className="pat-pair__grid">
              {section.items.map((item) => (
                <div key={item.heading} className="stack-12">
                  <h3 className="type-h2">{item.heading}</h3>
                  <p className="type-b3">{item.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      );
    case "band":
      return (
        <section className="pat-data">
          <div className="page">
            {section.photo ? (
              <div className="pat-lead__grid">
                <div>
                  <Figure photo={section.photo} ratio="card" sizes="(max-width: 1023px) 100vw, 856px" />
                </div>
                <div className="pat-lead__text">
                  <p className="kicker type-l1">{section.kicker}</p>
                  <h2 className="type-d3">{section.title}</h2>
                  <p className="type-b2">{section.body}</p>
                  <a className="link type-b3" href={section.action.href} target="_blank" rel="noopener noreferrer">
                    {section.action.label}
                  </a>
                </div>
              </div>
            ) : (
              <div className="stack-16" style={{ maxWidth: "var(--v4-text)" }}>
                <p className="kicker type-l1">{section.kicker}</p>
                <h2 className="type-d3">{section.title}</h2>
                <p className="type-b2">{section.body}</p>
                <a className="link type-b3" href={section.action.href} target="_blank" rel="noopener noreferrer">
                  {section.action.label}
                </a>
              </div>
            )}
          </div>
        </section>
      );
    case "guides":
      return (
        <section className="pat-list">
          <div className="page">
            <SectionTitle kicker={section.kicker} title={section.title} />
            <ul className="guide-list">
              {section.items.map((item, index) => (
                <li key={item.href} className="guide-item">
                  <div>
                    <Figure
                      photo={item.photo}
                      ratio="card"
                      zoom
                      sizes="(max-width: 639px) 100vw, 200px"
                    />
                  </div>
                  <div className="guide-item__text">
                    <p className="type-l2 num">
                      {String(index + 1).padStart(2, "0")} · {guideSection(item.href)}
                    </p>
                    <h3 className="type-h1">
                      <Link href={item.href}>{item.label}</Link>
                    </h3>
                    <p className="type-b3">{item.line}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>
      );
    case "stay":
      return (
        <section className="pat-grid">
          <div className="page">
            <SectionTitle kicker={section.kicker} title={section.title} />
            <ul className="image-grid image-grid--4">
              {section.items.map((item) => (
                <li key={item.name} className="stack-12">
                  <Figure photo={item.photo} ratio="card" zoom />
                  <h3 className="type-h2">{item.name}</h3>
                  <p className="type-b3">{item.line}</p>
                  <Link className="link type-b3" href={item.href}>
                    See where to stay
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      );
    case "note":
      return (
        <section className="pat-note">
          <div className="page pat-note__grid">
            <LocalNote accent={section.accent}>
              <p>{section.body}</p>
            </LocalNote>
          </div>
        </section>
      );
    case "close":
      return null; // rendered by the page, because it carries the practical links
    default:
      return null;
  }
}

export default function PlacePage({ params }: { params: { slug: string } }) {
  const place = getPlace(params.slug);
  if (!place) notFound();

  const intro = place.sections.find((section) => section.kind === "intro");
  const close = place.sections.find((section) => section.kind === "close");
  const [focalX = 0.5, focalY = 0.5] = place.heroFocal ?? [];

  return (
    <PageShell
      pattern="P01"
      kicker={place.eyebrow}
      title={place.name}
      standfirst={place.standfirst}
      hero={
        <Photo
          photo={place.heroPhoto}
          ratio="wide"
          priority
          caption={false}
          credit={false}
          sizes="100vw"
          focalX={focalX}
          focalY={focalY}
        />
      }
      heroCredit={<PhotoCredit photo={place.heroPhoto} />}
      breadcrumbs={[
        { label: "Destinations", href: "/destinations" },
        { label: place.name },
      ]}
    >
      {intro && intro.kind === "intro" ? (
        <section className="pat-intro">
          <div className="page">
            <div className="pat-intro__body copy stack-24">
              {intro.paragraphs.map((paragraph, index) => (
                <p className="type-b2" key={paragraph.slice(0, 32)}>
                  {paragraph}
                </p>
              ))}
              {intro.figures?.map((figure) => (
                <Figure
                  key={figure.commonsPage}
                  photo={figure}
                  ratio="wide"
                  sizes="(max-width: 1023px) 100vw, 640px"
                />
              ))}
              <Byline author={SITE.editor.name} role={SITE.editor.role} checked={place.checked} />
              <SourceList sources={place.sources} retrieved={place.checked} />
            </div>
          </div>
        </section>
      ) : null}

      {place.sections.map((section, index) => (
        <Section key={`${section.kind}-${index}`} section={section} />
      ))}

      {close && close.kind === "close" ? (
        <section className="pat-cta">
          <div className="page">
            <div className="stack-24" style={{ maxWidth: "var(--v4-wide)" }}>
              <p className="kicker type-l1">{close.kicker}</p>
              <h2 className="type-d2">{close.title}</h2>
              <p className="type-b2">{close.body}</p>
              <div>
                <a
                  className="button button--primary"
                  href={close.action.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {close.action.label}
                </a>
              </div>
              <nav aria-label="Practical information" className="stack-12">
                <p className="kicker type-l1">Before you go</p>
                <ul className="index-list__items" style={{ display: "flex", flexWrap: "wrap", gap: "24px" }}>
                  {place.practical.map((item) => (
                    <li key={item.href}>
                      <Link className="link type-b3" href={item.href}>
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>
          </div>
        </section>
      ) : null}
    </PageShell>
  );
}
