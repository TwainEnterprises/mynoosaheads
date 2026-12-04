/**
 * MSN-3200 — <AffiliateRail /> (v3 rework).
 *
 * OWNER: dexter (monetisation lane). Frozen contract:
 *   <AffiliateRail source="stay-hotels" heading="..." />
 *   props: { source?: string; category?: AffiliatePartner["category"];
 *            heading?: string; limit?: number }
 *
 * Server component — no client state, no hydration cost.
 *
 * Disclosure rules (Competition and Consumer Act 2010 (Cth) Sch 2):
 *   - every outbound link carries rel="sponsored nofollow noopener";
 *   - the canonical AFFILIATE_DISCLOSURE is rendered visibly on the rail,
 *     not hidden in a tooltip or a footer;
 *   - a listing that is still a placeholder is labelled as carrying no
 *     commission, so we never imply a commercial relationship that does not
 *     exist.
 *
 * Filtering: `source` matches a partner slug. If no slug matches, we fall
 * back to treating `source` as a category, so `source="stay"` still returns
 * the stay listings rather than an empty rail. An empty result renders
 * nothing at all — no orphan heading.
 */

import Image from "next/image";
import Link from "next/link";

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
  return `v3-affiliate-rail-${slug || "listings"}`;
}

export function AffiliateRail({
  source,
  category,
  heading = "Recommended",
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
      data-v3-affiliate-rail={source ?? category ?? "all"}
    >
      <header className="max-w-prose">
        <p className="eyebrow">Partner listings</p>
        <Heading id={id} className="mt-2 font-display text-display-sm text-ink-900">
          {heading}
        </Heading>
        {subheading ? (
          <p className="mt-2 text-body text-ink-700">{subheading}</p>
        ) : null}
      </header>

      <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((partner) => (
          <li key={partner.slug} className="card flex h-full flex-col">
            {partner.image ? (
              <div className="relative h-44 w-full overflow-hidden bg-paper-100">
                <Image
                  src={partner.image}
                  alt={partner.imageAlt ?? partner.name}
                  fill
                  sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover"
                />
              </div>
            ) : null}

            <div className="card-body flex flex-1 flex-col">
              <div className="flex items-start justify-between gap-3">
                <h3 className="font-display text-headline-lg text-ink-900">
                  {partner.name}
                </h3>
                <span className="pill-disclosure shrink-0">
                  {partner.placeholder ? "Listing" : "Affiliate"}
                </span>
              </div>

              <p className="mt-2 text-body-sm text-ink-700">{partner.blurb}</p>

              {partner.priceNote ? (
                <p className="mt-2 text-caption text-ink-600">{partner.priceNote}</p>
              ) : null}

              <p className="mt-4 flex flex-1 items-end">
                <a
                  href={partner.url}
                  target="_blank"
                  rel={AFFILIATE_LINK_REL}
                  className="btn-outline btn-sm"
                  aria-label={`${partner.cta ?? "View options"} — ${partner.name} (opens in a new tab)`}
                >
                  {partner.cta ?? "View options"}
                  <span aria-hidden="true">↗</span>
                </a>
              </p>
            </div>

            {partner.imageCredit ? (
              <p className="border-t border-paper-200 px-5 py-2 text-[11px] text-ink-500">
                Photo: {partner.imageCredit}
              </p>
            ) : null}
          </li>
        ))}
      </ul>

      <footer className="mt-6 rounded-lg border border-paper-200 bg-paper-100 p-4">
        <p className="text-body-sm text-ink-700">{AFFILIATE_DISCLOSURE}</p>
        {anyPlaceholder ? (
          <p className="mt-2 text-body-sm text-ink-700">{PLACEHOLDER_DISCLOSURE}</p>
        ) : null}
        <p className="mt-2 text-caption text-ink-600">
          <Link href="/terms#advertising-and-affiliate-links" className="link">
            How we make money
          </Link>{" "}
          ·{" "}
          <Link href="/privacy#advertising" className="link">
            Advertising and cookies
          </Link>
        </p>
      </footer>
    </section>
  );
}
