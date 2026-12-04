/**
 * MSN-3200 — <SponsoredCard /> (v3 rework).
 *
 * OWNER: dexter (monetisation lane). Frozen contract:
 *   <SponsoredCard title="..." body="..." href="..." />
 *   props: { title: string; body?: string; href?: string; cta?: string }
 *
 * A single sponsored / native unit. The label is always visible: under the
 * Australian Consumer Law a commercial arrangement has to be disclosed
 * before the reader acts on it, so the card can never render unlabelled.
 */

import Link from "next/link";

import { AFFILIATE_LINK_REL, SPONSORED_LABEL } from "@/data/monetisation";

export interface SponsoredCardProps {
  title: string;
  body?: string;
  href?: string;
  cta?: string;
  /* ── additive, optional ─────────────────────────────────────────────── */
  /** Visible label. Defaults to "Sponsored". */
  label?: string;
  /** Who is paying for the placement. Render only with a real, agreed name. */
  sponsor?: string;
  className?: string;
}

export function SponsoredCard({
  title,
  body,
  href,
  cta = "Find out more",
  label = SPONSORED_LABEL,
  sponsor,
  className = "",
}: SponsoredCardProps) {
  const isExternal = typeof href === "string" && /^https?:/i.test(href);

  return (
    <article
      className={["card", className].filter(Boolean).join(" ")}
      data-v3-sponsored-card
      aria-label={`${label}: ${title}`}
    >
      <div className="card-body">
        <p className="pill-disclosure">{label}</p>
        <h3 className="mt-2 font-display text-headline-lg text-ink-900">{title}</h3>
        {sponsor ? (
          <p className="mt-1 text-caption text-ink-600">From {sponsor}</p>
        ) : null}
        {body ? <p className="mt-3 text-body-sm text-ink-700">{body}</p> : null}

        {href ? (
          <p className="mt-4">
            {isExternal ? (
              <a
                href={href}
                target="_blank"
                rel={AFFILIATE_LINK_REL}
                className="btn-outline btn-sm"
                aria-label={`${cta} — ${title} (opens in a new tab)`}
              >
                {cta}
                <span aria-hidden="true">↗</span>
              </a>
            ) : (
              <Link href={href} className="btn-outline btn-sm">
                {cta}
              </Link>
            )}
          </p>
        ) : null}
      </div>
    </article>
  );
}
