/**
 * The commercial layer.
 *
 * Four surfaces and the primitives they are built from:
 *
 *   <AdSlot slot="in-article" />        a reserved display unit, nothing when ads are off
 *   <AffiliateRail partners={...} />    a labelled rail with its own disclosure
 *   <OperatorCta operator={...} />      the "Book direct" action and its disclosure
 *   <CommercialLabel> <Disclosure>      the primitives every block is made of
 *
 * Nothing here invents a price, a rating, a phone number or an availability.
 * A compensated link carries rel="sponsored nofollow noopener" and a sentence
 * naming the partner; a link with no commercial relationship carries neither.
 */

export { AdSlot, type AdSlotProps } from "./AdSlot";
export { AdProviderScript } from "./AdProviderScript";
export { AffiliateRail, type AffiliateRailProps } from "./AffiliateRail";
export {
  OperatorCta,
  type OperatorCtaOperator,
  type OperatorCtaProps,
  type OperatorContact,
} from "./OperatorCta";
export { CommercialLabel, Disclosure, PolicyLink } from "./Disclosure";
export { commercialStyles } from "./styles";
