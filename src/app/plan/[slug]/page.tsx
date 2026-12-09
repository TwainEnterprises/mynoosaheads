import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import {
  Breadcrumbs,
  Byline,
  Hero,
  IndexList,
  LocalNote,
  PageShell,
  Photo,
  SectionTitle,
  SourceList,
} from "@/components/site";
import { PRACTICAL_SLUGS, getPractical, otherPractical, type Practical } from "@/data/practical";
import { SITE } from "@/data/site";

/**
 * /plan/[slug] — one practical answer.
 *
 * The page is a table, a checklist and a list, because a practical page that
 * reads as an essay is a practical page nobody finds the answer in. Every
 * page names the authority that owns the information, the date a person last
 * read it against that authority, and the date the next check is due.
 *
 * The one script accent is the hero kicker, so the hand-written note below
 * is the plain version of the same component.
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

/** The authority line. It is the point of the page, so it sits first. */
function Authority({ alert }: { alert: Practical["alert"] }) {
  return (
    <p className="s-lede" style={{ marginTop: "1rem" }}>
      {alert.authority} publishes {alert.what}. We read it on {alert.looked}:{" "}
      <a href={alert.href} rel="noreferrer noopener" target="_blank">
        open the current page
      </a>
      .
    </p>
  );
}

export default function PracticalPage({ params }: { params: { slug: string } }) {
  const entry = getPractical(params.slug);
  if (!entry) notFound();

  const others = otherPractical(entry.slug, 4).map((other) => ({
    label: other.name,
    href: `/plan/${other.slug}`,
  }));
  const figure = entry.figures[0];

  return (
    <PageShell
      head={
        <Hero
          photo={entry.heroPhoto}
          kicker={entry.eyebrow}
          title={entry.title}
          line={entry.standfirst}
          above={
            <Breadcrumbs
              items={[
                { label: "Home", href: "/" },
                { label: "Plan", href: "/plan" },
                { label: entry.name },
              ]}
            />
          }
        />
      }
    >
      {/* ── The answer, and who owns it ────────────────────────────── */}
      <section className="s-band">
        <div className={figure ? "s-lead" : undefined}>
          <div>
            <p className="s-standfirst">{entry.lede}</p>
            <Authority alert={entry.alert} />
          </div>
          {figure ? (
            <Photo photo={figure} ratio="portrait" sizes="(max-width: 900px) 100vw, 34vw" />
          ) : null}
        </div>
      </section>

      {/* ── The facts ──────────────────────────────────────────────── */}
      <section className="s-band s-band--rule">
        <SectionTitle as="h2" title={entry.facts.title} />
        <table className="s-table" style={{ marginTop: "1.25rem" }}>
          <tbody>
            {entry.facts.rows.map((row) => (
              <tr key={row.label}>
                <th scope="row">{row.label}</th>
                <td>{row.value}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      {/* ── The checklist ──────────────────────────────────────────── */}
      <section className="s-band s-band--wash">
        <div className="s-pair">
          <div>
            <SectionTitle as="h2" title={entry.checklist.title} />
            <ul className="s-checklist" style={{ marginTop: "1.25rem" }}>
              {entry.checklist.items.map((item) => (
                <li key={item.slice(0, 40)}>{item}</li>
              ))}
            </ul>
            <div style={{ marginTop: "1.75rem" }}>
              <LocalNote plain>{`${entry.note.accent}. ${entry.note.body}`}</LocalNote>
            </div>
          </div>
          <div>
            <SectionTitle as="h2" title="Where it goes wrong" />
            <div className="s-faq" style={{ marginTop: "1rem" }}>
              {entry.wrong.map((item) => (
                <div className="s-faq__item" key={item.heading}>
                  <p className="s-faq__q">{item.heading}</p>
                  <p className="s-faq__a">{item.body}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── The questions, on the page that is a list of questions ─── */}
      {entry.faqs?.length ? (
        <section className="s-band s-band--rule">
          <SectionTitle as="h2" title="The questions we are asked" />
          <div className="s-faq" style={{ marginTop: "1.25rem" }}>
            {entry.faqs.map((faq) => (
              <div className="s-faq__item" key={faq.q}>
                <p className="s-faq__q">{faq.q}</p>
                <p className="s-faq__a">
                  {faq.a}
                  {faq.source ? (
                    <>
                      {" "}
                      <a href={faq.source.href} rel="noreferrer noopener" target="_blank">
                        {faq.source.label}
                      </a>
                    </>
                  ) : null}
                </p>
              </div>
            ))}
          </div>
        </section>
      ) : null}

      {/* ── Who checked it, and against what ───────────────────────── */}
      <section className="s-band s-band--tight">
        <Byline
          author={SITE.editor.name}
          role={SITE.editor.role}
          written={entry.checked}
          next={entry.nextCheck}
        />
        <div style={{ marginTop: "1rem" }}>
          <SourceList sources={entry.sources} />
        </div>
      </section>

      {/* ── The other practical pages ──────────────────────────────── */}
      <section className="s-band s-band--rule">
        <SectionTitle as="h2" title="The other practical questions" />
        <div style={{ marginTop: "1.25rem" }}>
          <IndexList items={others} columns={3} />
        </div>
        <p style={{ marginTop: "1.5rem" }}>
          <Link className="s-link" href="/surf-and-weather">
            The live numbers are on the surf and weather page
          </Link>
        </p>
      </section>
    </PageShell>
  );
}
