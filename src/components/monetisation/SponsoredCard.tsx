/**
 * <SponsoredCard /> — a single paid placement.
 *
 * Contract:
 *   <SponsoredCard title="..." body="..." href="..." />
 *   props: { title: string; body?: string; href?: string; cta?: string }
 *   additive optional props: label, sponsor, className
 *
 * Only used where a placement is genuinely paid for. The label is always
 * visible: under the Australian Consumer Law a commercial arrangement has to
 * be disclosed before the reader acts on it, so the card can never render
 * unlabelled.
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

const TEXT_LINK =
  "text-eucalyptus-800 underline decoration-eucalyptus-300 underline-offset-4 transition hover:text-eucalyptus-900 hover:decoration-eucalyptus-600";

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
      className={["border-t border-paper-300 pt-5", className]
        .filter(Boolean)
        .join(" ")}
      data-sponsored-card
      aria-label={`${label}: ${title}`}
    >
      <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-ink-500">
        {label}
      </p>
      <h3 className="mt-2 font-display text-headline-sm text-ink-900">{title}</h3>
      {sponsor ? (
        <p className="mt-1 text-caption text-ink-600">From {sponsor}</p>
      ) : null}
      {body ? (
        <p className="mt-2 max-w-prose text-body-sm text-ink-700">{body}</p>
      ) : null}

      {href ? (
        <p className="mt-3">
          {isExternal ? (
            <a
              href={href}
              target="_blank"
              rel={AFFILIATE_LINK_REL}
              className={`${TEXT_LINK} text-body-sm font-semibold`}
              aria-label={`${cta} — ${title} (opens in a new tab)`}
            >
              {cta}
              <span aria-hidden="true"> →</span>
            </a>
          ) : (
            <Link href={href} className={`${TEXT_LINK} text-body-sm font-semibold`}>
              {cta}
            </Link>
          )}
        </p>
      ) : null}
    </article>
  );
}
