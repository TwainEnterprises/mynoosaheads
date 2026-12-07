/**
 * AffiliateRail — a labelled rail of compensated blocks, each with its own
 * disclosure.
 *
 * A rail renders nothing when it holds no signed partner. That is the state
 * of the site today: `PARTNERS` is empty because no agreement is signed, so
 * no reader is ever told a commission exists when it does not (L-19).
 *
 * When a partner is signed, each block carries one photo, the operator's
 * real trading name, one sentence a reader can check, one link and one
 * disclosure sentence naming the partner (Rule 2). The rail is labelled as a
 * rail, because a block with three links has stopped being a block (C-10).
 */

import { Photo } from "@/components/site/Photo";
import { ALL_PHOTOS } from "@/data/photo-index";
import {
  LABELS,
  NO_AGREEMENT_DISCLOSURE,
  PARTNERS,
  affiliateDisclosure,
  signedPartners,
  type Partner,
} from "@/data/commercial";

import { CommercialLabel, Disclosure, PolicyLink } from "./Disclosure";
import { commercialStyles as s } from "./styles";

export type AffiliateRailProps = {
  /** Defaults to the registry. Pass a filtered subset to scope a rail. */
  partners?: Partner[];
  /** The heading above the rail. Never a word that could read as editorial. */
  title?: string;
  className?: string;
};

function partnerPhoto(partner: Partner) {
  if (!partner.photoKey) return null;
  const record = ALL_PHOTOS[partner.photoKey];
  if (!record) throw new Error(`AffiliateRail: unknown photograph key "${partner.photoKey}"`);
  return record;
}

export function AffiliateRail({
  partners = PARTNERS,
  title = "Where to book",
  className,
}: AffiliateRailProps) {
  const shown = signedPartners(partners);
  if (shown.length === 0) return null;

  return (
    <aside className={className} aria-label={LABELS.affiliate} style={s.rail}>
      <CommercialLabel>{LABELS.affiliate}</CommercialLabel>
      <h2 className="type-h2">{title}</h2>
      <ul style={s.railList}>
        {shown.map((partner) => {
          const photo = partnerPhoto(partner);
          return (
            <li key={partner.slug} style={s.block}>
              {photo ? <Photo photo={photo} ratio="card" /> : null}
              <h3 className="type-h2">{partner.name}</h3>
              <p className="type-b3">{partner.oneLine}</p>
              <a
                href={partner.href}
                target="_blank"
                rel="sponsored nofollow noopener"
                style={s.action}
              >
                {partner.action}
              </a>
              <Disclosure>{affiliateDisclosure(partner.name)}</Disclosure>
            </li>
          );
        })}
      </ul>
      <PolicyLink />
    </aside>
  );
}

/**
 * The sentence for a block that lists operators we have no agreement with.
 * Exported so a directory card can say the honest thing without importing
 * the rail.
 */
export { NO_AGREEMENT_DISCLOSURE };
