/**
 * <AffiliateRail /> — the "where to stay" / "partner picks" column.
 *
 * Contract:
 *   <AffiliateRail source="stay-hotels" heading="..." />
 *   props: { source?: string; category?: AffiliatePartner["category"];
 *            heading?: string; limit?: number }
 *   additive optional props: subheading, headingLevel, className
 *
 * Server component — no client state, no hydration cost.
 *
 * Presentation: a magazine column, not an advertising unit. A plain heading,
 * one honest line of copy, then entries set as a ruled list — photograph,
 * name, one sentence, a text link. No pills, no badges, no card grid.
 *
 * Disclosure rules (Competition and Consumer Act 2010 (Cth) Sch 2):
 *   - every outbound link carries rel="sponsored nofollow noopener";
 *   - the canonical AFFILIATE_DISCLOSURE is rendered visibly beneath the
 *     column, not hidden in a tooltip or a footer;
 *   - a listing we have no agreement with is described as carrying no
 *     commission, so we never imply a commercial relationship that does not
 *     exist.
 *
 * Filtering: `source` matches a partner slug. If no slug matches, we fall
 * back to treating `source` as a category, so `source="stay"` still returns
 * the stay listings rather than an empty column. An empty result renders
 * nothing at all — no orphan heading.
 */

import Link from "next/link";

import { PhotoImage } from "@/components/ui/v3/PhotoImage";
import {
  AFFILIATE_DISCLOSURE,
  AFFILIATE_LINK_REL,
  AFFILIATE_PARTNERS,
  PLACEHOLDER_DISCLOSURE,
  type AffiliatePartner,
} from "@/data/monetisation";

export interface AffiliateRailProps {
  /** Partner slug (e.g. "stay-hotels"). Falls back to category matching. */
  source?: string;
  category?: AffiliatePartner["category"];
  heading?: string;
  limit?: number;
  /* ── additive, optional ─────────────────────────────────────────────── */
  subheading?: string;
  headingLevel?: 2 | 3;
  className?: string;
}

/**
 * Shown when a page does not pass its own line. True for every category: we
 * hold no inventory, we quote nothing, and the listing belongs to someone else.
 */
const DEFAULT_LINE =
  "We don’t book any of this ourselves. Each link opens a listing run by someone else, where you can see current prices and availability.";

const TEXT_LINK =
  "text-eucalyptus-800 underline decoration-eucalyptus-300 underline-offset-4 transition hover:text-eucalyptus-900 hover:decoration-eucalyptus-600";

function selectPartners({
  source,
  category,
  limit,
}: Pick<AffiliateRailProps, "source" | "category" | "limit">): AffiliatePartner[] {
  let items = AFFILIATE_PARTNERS;

  if (category) {
    items = items.filter((partner) => partner.category === category);
  }

  if (source) {
    const bySlug = items.filter((partner) => partner.slug === source);
    items =
      bySlug.length > 0
        ? bySlug
        : items.filter((partner) => partner.category === source);
  }

  const cap = typeof limit === "number" && Number.isFinite(limit) ? limit : 4;
  return items.slice(0, Math.max(0, cap));
}

function headingId(heading: string, source?: string, category?: string): string {
  const slug = `${heading}-${source ?? category ?? "all"}`
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return `partner-picks-${slug || "listings"}`;
}

export function AffiliateRail({
  source,
  category,
  heading = "Places to start",
  limit = 4,
  subheading,
  headingLevel = 2,
  className = "",
}: AffiliateRailProps) {
  const items = selectPartners({ source, category, limit });
  if (items.length === 0) return null;

  const Heading = headingLevel === 3 ? "h3" : "h2";
  const id = headingId(heading, source, category);
  const anyPlaceholder = items.some((partner) => partner.placeholder);

  return (
    <section
      className={["v3-affiliate-rail", className].filter(Boolean).join(" ")}
      aria-labelledby={id}
      data-affiliate-rail={source ?? category ?? "all"}
    >
      <header className="max-w-prose">
        <Heading
          id={id}
          className="font-body text-body-lg font-semibold uppercase tracking-[0.16em] text-ink-900"
        >
          {heading}
        </Heading>
        <p className="mt-3 text-body text-ink-700">
          {subheading ?? DEFAULT_LINE}
        </p>
      </header>

      <ul className="mt-8 divide-y divide-paper-300 border-t border-paper-300">
        {items.map((partner) => (
          <li key={partner.slug} className="py-8">
            <article
              className={
                partner.image
                  ? "grid gap-6 sm:grid-cols-[minmax(0,16rem)_minmax(0,1fr)] sm:items-start sm:gap-10"
                  : "block"
              }
            >
              {partner.image ? (
                <figure className="m-0">
                  <div className="relative aspect-[3/2] w-full overflow-hidden bg-paper-100">
                    {/*
                      unoptimized: the photograph host is not on the image
                      optimiser allowlist, so the file is served straight from
                      Wikimedia. A missing allowlist entry must never leave an
                      empty frame on the page.
                    */}
                    <PhotoImage
                      src={partner.image}
                      alt={partner.imageAlt ?? partner.name}
                      unoptimized
                      sizes="(min-width: 640px) 16rem, 100vw"
                      className="object-cover"
                      fallbackLabel={partner.imageAlt ?? partner.name}
                    />
                  </div>
                  {partner.imageCredit ? (
                    <figcaption className="mt-2 text-[11px] leading-snug text-ink-500">
                      Photo:{" "}
                      {partner.imageCommonsPage ? (
                        <a
                          href={partner.imageCommonsPage}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="underline underline-offset-2 transition hover:text-ink-700"
                        >
                          {partner.imageCredit}
                        </a>
                      ) : (
                        partner.imageCredit
                      )}
                    </figcaption>
                  ) : null}
                </figure>
              ) : null}

              <div className="min-w-0">
                <h3 className="font-display text-headline-sm text-ink-900">
                  {partner.name}
                </h3>
                <p className="mt-2 max-w-prose text-body text-ink-700">
                  {partner.blurb}
                </p>
                <p className="mt-4">
                  <a
                    href={partner.url}
                    target="_blank"
                    rel={AFFILIATE_LINK_REL}
                    className={`${TEXT_LINK} text-body-sm font-semibold`}
                    aria-label={`${partner.cta ?? "Open the listing"} — ${partner.name} (opens in a new tab)`}
                  >
                    {partner.cta ?? "Open the listing"}
                    <span aria-hidden="true"> →</span>
                  </a>
                </p>
              </div>
            </article>
          </li>
        ))}
      </ul>

      <footer className="border-t border-paper-300 pt-5">
        <p className="max-w-prose text-caption text-ink-600">
          {AFFILIATE_DISCLOSURE}
        </p>
        {anyPlaceholder ? (
          <p className="mt-2 max-w-prose text-caption text-ink-600">
            {PLACEHOLDER_DISCLOSURE}
          </p>
        ) : null}
        <p className="mt-2 text-caption text-ink-500">
          <Link
            href="/terms#advertising-and-affiliate-links"
            className={TEXT_LINK}
          >
            How we make money
          </Link>
          {" · "}
          <Link href="/privacy#advertising" className={TEXT_LINK}>
            Advertising and cookies
          </Link>
        </p>
      </footer>
    </section>
  );
}
