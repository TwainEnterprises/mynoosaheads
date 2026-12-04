/**
 * MSN-3200 v3 — design-system primitives for the visitnoosa-style rework.
 *
 * Everything here is namespaced under .v3- and styled by
 * src/app/v3-chrome.css. Nothing in this folder edits globals.css, the v2
 * stylesheet, or another lane's components.
 */

export { Pill, cx } from "./Pill";
export type { PillProps, PillVariant } from "./Pill";

export { CTAButton } from "./CTAButton";
export type { CTAButtonProps, CTAVariant, CTASize } from "./CTAButton";

export { SectionHeading } from "./SectionHeading";
export type { SectionHeadingProps } from "./SectionHeading";

export { Rail, RailAside } from "./Rail";
export type { RailProps, RailColumns, RailAsideProps } from "./Rail";

export { ImageCard } from "./ImageCard";
export type { ImageCardProps, CardImage } from "./ImageCard";

export { ArticleCard } from "./ArticleCard";
export type { ArticleCardProps } from "./ArticleCard";

export { Hero } from "./Hero";
export type { HeroProps, HeroVariant } from "./Hero";

export { MegaMenu } from "./MegaMenu";
export type { MegaMenuProps } from "./MegaMenu";

export { ConditionsStrip } from "./ConditionsStrip";
export type { ConditionsStripProps } from "./ConditionsStrip";

