/**
 * OperatorCta — the "Book direct" action, and the disclosure that has to
 * travel with it.
 *
 * The reference is the owner's own site: a button in a narrow column at the
 * same vertical position as the first body paragraph, the operator's contact
 * details under it, and a second, larger call lower on the page. We copy the
 * position and fix the contrast — their button is white on #8ECCD1, which
 * measures 1.8:1 and fails WCAG AA at 12px.
 *
 * Two rules the component enforces rather than documents:
 *
 *  - The action says what it does. "Book direct" when the link goes to the
 *    operator's own site, "Check availability" when it goes to an online
 *    travel agent. Never "Book now", never "Enquire".
 *  - A compensated link carries rel="sponsored nofollow noopener" and a
 *    sentence naming the partner. An uncompensated link carries neither,
 *    because a reader must never be told a commission exists when it does
 *    not.
 */

import {
  LABELS,
  NO_AGREEMENT_DISCLOSURE,
  affiliateDisclosure,
  bookingToolDisclosure,
} from "@/data/commercial";

import { CommercialLabel, Disclosure, PolicyLink } from "./Disclosure";
import { commercialStyles as s } from "./styles";

export type OperatorContact = {
  label: string;
  value: string;
  href?: string;
};

export type OperatorCtaOperator = {
  /** The operator's real trading name. */
  name: string;
  /** Where the booking happens. */
  href: string;
  /** The partner that pays us, when one does. Drives the disclosure. */
  partner?: string;
  /** True when the link goes to an online travel agent rather than the operator. */
  viaOta?: boolean;
  /** The operator's own published contact details. Never a number they do not publish. */
  contact?: OperatorContact[];
  /** One sentence a reader can check. No superlatives. */
  oneLine?: string;
};

export type OperatorCtaProps = {
  operator: OperatorCtaOperator;
  /** "inline" sits beside the first body paragraph; "band" is the larger second call. */
  variant?: "inline" | "band";
  className?: string;
};

export function OperatorCta({ operator, variant = "inline", className }: OperatorCtaProps) {
  const compensated = Boolean(operator.partner);
  const action = operator.viaOta ? "Check availability" : "Book direct";
  // "Sponsored" means an operator paid for the placement and "Affiliate link"
  // means the link may earn us a commission. A listing with neither carries
  // no commercial label at all, because a label that is not true is worse
  // than no label.
  const label = compensated ? LABELS.affiliate : null;
  const disclosure = operator.partner
    ? operator.viaOta
      ? bookingToolDisclosure(operator.partner)
      : affiliateDisclosure(operator.partner)
    : NO_AGREEMENT_DISCLOSURE;

  return (
    <aside
      className={className}
      aria-label={`${action}: ${operator.name}`}
      style={variant === "band" ? s.band : s.block}
    >
      {label ? <CommercialLabel>{label}</CommercialLabel> : null}
      <p className={variant === "band" ? "type-d3" : "type-h2"}>{operator.name}</p>
      {operator.oneLine ? <p className="type-b3">{operator.oneLine}</p> : null}
      <a
        href={operator.href}
        target="_blank"
        rel={compensated ? "sponsored nofollow noopener" : "noopener"}
        style={s.action}
      >
        {action}
      </a>
      {operator.contact && operator.contact.length > 0 ? (
        <dl style={s.contact}>
          {operator.contact.map((item) => (
            <div key={item.label}>
              <dt className="type-l2" style={{ display: "inline" }}>
                {item.label}:{" "}
              </dt>
              <dd style={{ display: "inline", margin: 0 }}>
                {item.href ? (
                  <a className="link" href={item.href} target="_blank" rel="noopener">
                    {item.value}
                  </a>
                ) : (
                  item.value
                )}
              </dd>
            </div>
          ))}
        </dl>
      ) : null}
      <Disclosure>{disclosure}</Disclosure>
      <PolicyLink />
    </aside>
  );
}
