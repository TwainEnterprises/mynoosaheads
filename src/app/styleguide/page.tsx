import type { Metadata } from "next";
import Image from "next/image";
import {
  Button,
  Card,
  CardBody,
  CardHeader,
  CardFooter,
  Hero,
  LiveDataWidget,
  LiveDataGrid,
  FormField,
  TextInput,
  TextArea,
  Select,
  Checkbox,
  Label,
  LogoCompare,
  Icons,
  type IconName,
} from "@/components/ui";
import {
  V2Figure,
  V2Hero,
  V2LiveTiles,
  V2PointCards,
  V2SafetyCallout,
  V2SourceRail,
  V2TrustRow,
  figureDimensions,
} from "@/components/ui/v2";
import { CATEGORY_PHOTOS } from "@/data/photos";
import "../../components/ui/v2/v2.css";

/**
 * /styleguide — MSN-3101 v2 rebuild.
 *
 * CONTENT CONTRACT: every section of the v1 styleguide survives — Logo
 * candidates, Colour ramps, Type scale, Buttons, Cards, Hero, LiveDataWidget,
 * Form primitives, Icons, A11y primitives, and the closing inventory line —
 * with the same headings, same eyebrow labels, same body copy, same
 * component samples and same accessibility checklist items.
 *
 * MSN-3101 adds a section documenting the v2 design system that now drives
 * every route, and fixes two defects on this route:
 *
 *   1. DOUBLE H1. The v1 page rendered the Hero component twice — once as
 *      the page hero and once as the "Hero" component sample — and each
 *      one emitted an <h1>. The sample now renders at heading level 2, so
 *      the document has exactly one h1.
 *   2. BLANK SWATCHES. The colour ramps and the type scale were built
 *      from dynamic Tailwind class names (`bg-${prefix}-${shade}`,
 *      `text-${token}`). Tailwind only emits classes it can see as
 *      complete strings, so none of those utilities existed and the ramps
 *      rendered as empty bordered boxes. They now bind to the same CSS
 *      custom properties directly, so the documented colours are the
 *      colours that render.
 */

export const metadata: Metadata = {
  title: "Style guide",
  description:
    "MyNoosaHeads design system — colours, typography, components, accessibility.",
  alternates: { canonical: "/styleguide" },
  robots: { index: false, follow: false },
};

/* ── v1 (legacy) colour ramps ────────────────────────────────────────── */

const COLOUR_RAMPS = [
  { name: "Paper", prefix: "paper", shades: [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950] },
  { name: "Ink", prefix: "ink", shades: [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950] },
  { name: "Eucalyptus", prefix: "eucalyptus", shades: [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950] },
  { name: "Ocean", prefix: "ocean", shades: [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950] },
  { name: "Rainforest", prefix: "rainforest", shades: [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950] },
] as const;

/* ── v1 (legacy) type scale ──────────────────────────────────────────── */

const TYPOGRAPHY_SAMPLES = [
  { token: "display-xl", label: "Display XL", desc: "Hero H0 — Fraunces 600" },
  { token: "display-lg", label: "Display LG", desc: "Page H1 — Fraunces 600" },
  { token: "display-md", label: "Display MD", desc: "Section H2 — Fraunces 600" },
  { token: "display-sm", label: "Display SM", desc: "Sub H3 — Fraunces 500" },
  { token: "headline-lg", label: "Headline LG", desc: "Card H4 — Fraunces 500" },
  { token: "headline-md", label: "Headline MD", desc: "H5 — Fraunces 500" },
  { token: "headline-sm", label: "Headline SM", desc: "H6 — Fraunces 500" },
  { token: "body-lg", label: "Body LG", desc: "Lead — Inter 400" },
  { token: "body", label: "Body MD", desc: "Body — Inter 400" },
  { token: "body-sm", label: "Body SM", desc: "Small — Inter 400" },
  { token: "caption", label: "Caption", desc: "Meta — Inter 500" },
  { token: "eyebrow", label: "Eyebrow", desc: "Small caps — Inter 600" },
  { token: "accent-lg", label: "Accent LG", desc: "Handwritten flourish — Caveat 500" },
  { token: "accent-md", label: "Accent MD", desc: "Byline accent — Caveat 500" },
] as const;

/**
 * Binding from the documented token to the CSS custom property that
 * actually drives it. Kept explicit so the sample renders the real size
 * rather than an approximation.
 */
const TYPE_TOKEN_CSS: Record<
  string,
  { size: string; weight: number; family: string; tracking: string }
> = {
  "display-xl": { size: "--text-display-xl", weight: 600, family: "--font-display", tracking: "-0.02em" },
  "display-lg": { size: "--text-display-lg", weight: 600, family: "--font-display", tracking: "-0.02em" },
  "display-md": { size: "--text-display-md", weight: 600, family: "--font-display", tracking: "-0.02em" },
  "display-sm": { size: "--text-display-sm", weight: 500, family: "--font-display", tracking: "-0.015em" },
  "headline-lg": { size: "--text-headline-lg", weight: 500, family: "--font-display", tracking: "-0.012em" },
  "headline-md": { size: "--text-headline-md", weight: 500, family: "--font-display", tracking: "-0.01em" },
  "headline-sm": { size: "--text-headline-sm", weight: 500, family: "--font-display", tracking: "-0.008em" },
  "body-lg": { size: "--text-body-lg", weight: 400, family: "--font-body", tracking: "0" },
  body: { size: "--text-body-md", weight: 400, family: "--font-body", tracking: "0" },
  "body-sm": { size: "--text-body-sm", weight: 400, family: "--font-body", tracking: "0" },
  caption: { size: "--text-caption", weight: 500, family: "--font-body", tracking: "0.01em" },
  eyebrow: { size: "--text-eyebrow", weight: 600, family: "--font-body", tracking: "0.12em" },
  "accent-lg": { size: "--text-accent-lg", weight: 500, family: "--font-accent", tracking: "0.005em" },
  "accent-md": { size: "--text-accent-md", weight: 500, family: "--font-accent", tracking: "0.005em" },
};

const ICON_LIST: IconName[] = [
  "Wave",
  "Fish",
  "Boat",
  "Compass",
  "Eucalyptus",
  "ParkGate",
  "Sun",
  "Moon",
  "TideArrow",
  "WindArrow",
  "Umbrella",
  "Bbq",
  "Camera",
  "Alert",
  "ChevronRight",
  "Menu",
  "Close",
  "Search",
  "Pin",
  "Calendar",
  "External",
];

/* ── v2 design system ────────────────────────────────────────────────── */

const V2_RAMPS = [
  {
    name: "Marine navy",
    note: "Base surfaces, dark bands, hero scrims.",
    steps: [
      { token: "950", hex: "#030a12" },
      { token: "900", hex: "#06121f" },
      { token: "850", hex: "#081a2b" },
      { token: "800", hex: "#0a1e33" },
      { token: "700", hex: "#102a45" },
      { token: "600", hex: "#17395b" },
      { token: "500", hex: "#1f4a73" },
      { token: "400", hex: "#2e5f8f" },
    ],
  },
  {
    name: "Warm sun gold",
    note: "Accent, CTAs, display accent lines, eyebrows.",
    steps: [
      { token: "200", hex: "#fbebc8" },
      { token: "300", hex: "#f8d894" },
      { token: "400", hex: "#f3c167" },
      { token: "500", hex: "#e0a63a" },
      { token: "600", hex: "#b87f1f" },
      { token: "700", hex: "#8a5e12" },
    ],
  },
  {
    name: "Sea-glass teal",
    note: "Live-data and success states only.",
    steps: [
      { token: "200", hex: "#cbe9e3" },
      { token: "300", hex: "#a8d4ca" },
      { token: "400", hex: "#7cc4b6" },
      { token: "500", hex: "#5ba89b" },
      { token: "600", hex: "#3e9687" },
      { token: "700", hex: "#2f8074" },
    ],
  },
  {
    name: "Light surfaces",
    note: "Ivory bands, platinum bands, body ink.",
    steps: [
      { token: "ivory", hex: "#f7f5f0" },
      { token: "platinum", hex: "#edeae2" },
      { token: "ink-900", hex: "#0b1b2a" },
      { token: "ink-700", hex: "#2b3f52" },
      { token: "ink-500", hex: "#4a6076" },
    ],
  },
  {
    name: "On dark",
    note: "Text on navy bands and glass panels.",
    steps: [
      { token: "mist-100", hex: "#edf2f7" },
      { token: "mist-200", hex: "#c9d4df" },
      { token: "mist-300", hex: "#9aaabd" },
    ],
  },
];

const V2_TYPE_SCALE = [
  { token: "--v2-display", label: "Display", desc: "Hero headline" },
  { token: "--v2-display-section", label: "Display section", desc: "Band heading" },
  { token: "--v2-display-card", label: "Display card", desc: "Card heading" },
  { token: "--v2-body", label: "Body", desc: "Paragraph" },
  { token: "--v2-body-sm", label: "Body small", desc: "Card body" },
  { token: "--v2-caption", label: "Caption", desc: "Credits, meta" },
  { token: "--v2-eyebrow", label: "Eyebrow", desc: "Uppercase chip" },
];

const V2_DEMO_TILES = [
  {
    label: "Surf — Noosa Heads",
    icon: <Icons.Wave size={16} />,
    tile: {
      value: "1.4 m",
      secondary: "SSE swell, period 9 s",
      source: "BOM Capricornia–Hervey Bay",
      state: "fresh" as const,
    },
  },
  {
    label: "Wind — coast",
    icon: <Icons.WindArrow size={16} />,
    tile: {
      value: "14 km/h SE",
      secondary: "Gusts 22 km/h",
      source: "Open-Meteo",
      state: "fresh" as const,
    },
  },
  {
    label: "Tide — Tewantin",
    icon: <Icons.TideArrow size={16} />,
    tile: {
      value: "Unavailable",
      secondary: "Upstream feed did not respond",
      source: "BOM",
      state: "unavailable" as const,
    },
  },
];

export default function StyleGuidePage() {
  const heroPhoto = CATEGORY_PHOTOS["surf-and-weather"].hero;
  const heroDims = figureDimensions(heroPhoto.url);
  const demoPhoto = CATEGORY_PHOTOS["noosa-national-park"].inline[0];
  const demoDims = figureDimensions(demoPhoto.url);

  return (
    <div className="v2-root">
      <V2Hero
        imageSrc={heroPhoto.url}
        imageAlt={heroPhoto.caption}
        eyebrow="Sprint 1.2"
        titleLine="MyNoosaHeads"
        titleLineAccent="design system"
        subtitle="Colours, typography, components, icons, accessibility — every token that ships to production, on one page."
        flourish="Built slowly, on paper."
        credit={
          <>
            {heroPhoto.caption} · Photo: {heroPhoto.author} / Wikimedia
            Commons · {heroPhoto.licence}
          </>
        }
        actions={
          <>
            <a className="v2-btn v2-btn--gold" href="#v2-system">
              The v2 system
              <span className="v2-arrow" aria-hidden="true">
                →
              </span>
            </a>
            <a className="v2-btn v2-btn--glass" href="#v1-system">
              The v1 system
            </a>
          </>
        }
      />

      {/* ── The v2 design system ────────────────────────────────────── */}
      <section
        id="v2-system"
        className="v2-band v2-band--dark"
        aria-labelledby="v2-system-heading"
      >
        <div className="v2-container">
          <p className="v2-eyebrow-pill v2-eyebrow-pill--on-dark">
            <span className="v2-dot" aria-hidden="true" />
            MSN-3100 · MSN-3101
          </p>
          <h2 id="v2-system-heading" className="v2-h2" style={{ marginTop: "1.25rem" }}>
            The v2 design system
          </h2>
          <p className="v2-lead" style={{ marginTop: "1.25rem" }}>
            Every route on the site now renders in this system: marine navy
            bands, warm sun gold accents, sea-glass teal for live data, and a
            generous spacing scale. All tokens live in
            {" "}<code className="v2-code">src/components/ui/v2/v2.css</code>{" "}
            and are scoped under <code className="v2-code">.v2-root</code>.
          </p>

          <h3 className="v2-h3" style={{ marginTop: "2.5rem" }}>
            Colour ramps
          </h3>
          <div className="v2-stack">
            {V2_RAMPS.map((ramp) => (
              <div key={ramp.name}>
                <p className="v2-eyebrow v2-eyebrow--on-dark">{ramp.name}</p>
                <p className="v2-band__note" style={{ marginTop: "0.25rem" }}>
                  {ramp.note}
                </p>
                <div className="v2-swatchrow">
                  {ramp.steps.map((step) => (
                    <div key={step.token} className="v2-swatch">
                      <span
                        className="v2-swatch__chip"
                        style={{ backgroundColor: step.hex }}
                        role="img"
                        aria-label={`${ramp.name} ${step.token}`}
                      />
                      <span className="v2-swatch__token">{step.token}</span>
                      <span className="v2-swatch__hex">{step.hex}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <h3 className="v2-h3" style={{ marginTop: "2.5rem" }}>
            Type scale
          </h3>
          <div className="v2-stack">
            {V2_TYPE_SCALE.map((item) => (
              <div key={item.token} className="v2-typesample">
                <div className="v2-typesample__meta">
                  <code className="v2-code">{item.token}</code>
                  <span>{item.desc}</span>
                </div>
                <p
                  style={{
                    fontSize: `var(${item.token})`,
                    fontFamily: "var(--font-display)",
                    fontWeight: 600,
                    lineHeight: 1.2,
                    color: "var(--v2-mist-100)",
                    margin: 0,
                  }}
                >
                  Plan your Noosa trip well.
                </p>
              </div>
            ))}
          </div>

          <h3 className="v2-h3" style={{ marginTop: "2.5rem" }}>
            Live components
          </h3>
          <div className="v2-stack" style={{ marginTop: "1.25rem" }}>
            <div>
              <p className="v2-eyebrow v2-eyebrow--on-dark">Trust row</p>
              <div style={{ marginTop: "0.85rem", borderRadius: "var(--v2-radius-card)", overflow: "hidden" }}>
                <V2TrustRow
                  label="Live sources"
                  items={[
                    { label: "Bureau of Meteorology", href: "https://www.bom.gov.au/qld/forecasts/coastal.shtml" },
                    { label: "Open-Meteo", href: "https://open-meteo.com/en/docs/marine-weather-api" },
                    { label: "QPWS", href: "https://www.qld.gov.au/environment/parks" },
                  ]}
                />
              </div>
            </div>

            <div>
              <p className="v2-eyebrow v2-eyebrow--on-dark">Point cards</p>
              <div style={{ marginTop: "0.85rem" }}>
                <V2PointCards
                  points={[
                    {
                      name: "First Bay",
                      icon: <Icons.Wave size={20} />,
                      body: "works on south-east swell, ~1.4 m at the headland, period 9–12 s.",
                    },
                    {
                      name: "National Park (Lifeguard Beach)",
                      icon: <Icons.ParkGate size={20} />,
                      body: "south-east swell; respects the QPWS swimming enclosure boundary.",
                    },
                    {
                      name: "Granite Bay",
                      icon: <Icons.Compass size={20} />,
                      body: "walk-in access only via the coastal track; check QPWS alerts before you walk.",
                    },
                    {
                      name: "Main Beach",
                      icon: <Icons.Pin size={20} />,
                      body: "patrolled, the right place on a building south-easter.",
                    },
                  ]}
                />
              </div>
            </div>

            <div>
              <p className="v2-eyebrow v2-eyebrow--on-dark">Safety callout</p>
              <div style={{ marginTop: "0.85rem" }}>
                <V2SafetyCallout
                  title="Bar crossing safety"
                  body={
                    <>
                      The Noosa River bar is a bar — not a harbour entrance. If
                      the BOM Capricornia–Hervey Bay forecast calls southerly
                      20+ knots, swells over 1.5 m, or a heavy rainfall event,
                      defer.{" "}
                      <a
                        href="https://www.msq.qld.gov.au/Safety/Bar-crossings-and-coastal-conditions"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        MSQ bar crossings bulletin
                      </a>
                      .
                    </>
                  }
                />
              </div>
            </div>

            <div>
              <p className="v2-eyebrow v2-eyebrow--on-dark">Source rail</p>
              <div style={{ marginTop: "0.85rem" }}>
                <V2SourceRail
                  title="Primary sources"
                  sources={[
                    { label: "BOM — Capricornia–Hervey Bay coastal forecast", href: "https://www.bom.gov.au/qld/forecasts/coastal.shtml" },
                    { label: "BOM — Tewantin tide", href: "https://www.bom.gov.au/australia/tides/#!/qld-tewantin" },
                    { label: "Marine Safety Queensland — bar crossings", href: "https://www.msq.qld.gov.au/Safety/Bar-crossings-and-coastal-conditions" },
                  ]}
                  note={
                    <>
                      All sources are public. If a link breaks, please{" "}
                      <a href="/contact">let us know</a>.
                    </>
                  }
                />
              </div>
            </div>

            <div>
              <p className="v2-eyebrow v2-eyebrow--on-dark">Figure</p>
              <div style={{ marginTop: "0.85rem" }}>
                <V2Figure
                  src={demoPhoto.url}
                  width={demoDims.width}
                  height={demoDims.height}
                  caption={demoPhoto.caption}
                  credit={`Photo: ${demoPhoto.author} / Wikimedia Commons · ${demoPhoto.licence}`}
                  eager
                />
              </div>
            </div>

            <div>
              <p className="v2-eyebrow v2-eyebrow--on-dark">Live tiles</p>
              <div style={{ marginTop: "0.85rem" }}>
                <V2LiveTiles
                  specs={V2_DEMO_TILES}
                  asOf="2026-10-30T06:40:00+10:00"
                  label="Live conditions — component sample"
                  columns={3}
                  note="Sample tiles for the component demo. The live site renders the real bundle from lib/live-data.ts."
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── The v1 design system (retained) ─────────────────────────── */}
      <section id="v1-system" className="v2-band v2-band--platinum" aria-labelledby="v1-system-heading">
        <div className="v2-container">
          <p className="v2-eyebrow-pill">
            <span className="v2-dot" aria-hidden="true" />
            Retained
          </p>
          <h2 id="v1-system-heading" className="v2-h2" style={{ marginTop: "1.25rem" }}>
            The v1 system
          </h2>
          <p className="v2-lead" style={{ marginTop: "1.25rem" }}>
            The original Sprint 1.2 tokens and components are still in the
            codebase and still render on the routes that have not yet been
            migrated. They are documented here so the inventory stays honest.
          </p>
        </div>
      </section>

      <Section
        id="logo"
        eyebrow="Brand"
        title="Logo candidates"
        subtitle="Three SVG mocks per Albert's brief. Albert picks the final — not Sally."
      >
        <LogoCompare />
        <p className="mt-6 text-body-sm text-ink-700 max-w-3xl">
          Files at <code className="bg-paper-100 px-1.5 py-0.5 rounded">/public/brand/logo-1.svg</code>,{" "}
          <code className="bg-paper-100 px-1.5 py-0.5 rounded">logo-2.svg</code>,{" "}
          <code className="bg-paper-100 px-1.5 py-0.5 rounded">logo-3.svg</code>. Each is a single
          self-contained SVG; consumer component is{" "}
          <code className="bg-paper-100 px-1.5 py-0.5 rounded">{"<Logo mark=\"2\" />"}</code>{" "}
          from <code className="bg-paper-100 px-1.5 py-0.5 rounded">@/components/ui/Logo</code>.
        </p>
      </Section>

      <Section
        id="colour"
        eyebrow="Tokens"
        title="Colour ramps"
        subtitle="7 palettes × 11 shades (50–950). All values defined as CSS custom properties in globals.css; Tailwind utility classes bind to them."
        background="surface"
      >
        <div className="space-y-10">
          {COLOUR_RAMPS.map((ramp) => (
            <div key={ramp.prefix}>
              <div className="flex items-baseline justify-between">
                <h3 className="font-display text-headline-lg text-ink-900">{ramp.name}</h3>
                <code className="text-caption text-ink-600">
                  --{ramp.prefix}-50 → --{ramp.prefix}-950
                </code>
              </div>
              <div className="mt-3 grid grid-cols-11 gap-1">
                {ramp.shades.map((s) => (
                  <div key={s} className="text-caption">
                    <div
                      className="h-14 w-full rounded border border-paper-300"
                      style={{ backgroundColor: `var(--${ramp.prefix}-${s})` }}
                      role="img"
                      aria-label={`${ramp.prefix} ${s}`}
                    />
                    <p className="mt-1 text-ink-700 font-mono text-[10px]">{s}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section
        id="typography"
        eyebrow="Typography"
        title="Type scale"
        subtitle="Fraunces (display), Inter (body), Caveat (accent). Fluid clamp between mobile and desktop."
      >
        <div className="space-y-6">
          {TYPOGRAPHY_SAMPLES.map((t) => {
            const css = TYPE_TOKEN_CSS[t.token];
            return (
              <div
                key={t.token}
                className="flex flex-col md:flex-row md:items-baseline gap-2 md:gap-8 border-b border-paper-200 pb-5"
              >
                <div className="md:w-48 shrink-0">
                  <p className="font-mono text-caption text-ocean-700">{t.token}</p>
                  <p className="text-caption text-ink-600">{t.desc}</p>
                </div>
                <p
                  className="text-ink-900 text-balance flex-1 min-w-0"
                  style={{
                    fontSize: `var(${css.size})`,
                    fontFamily: `var(${css.family})`,
                    fontWeight: css.weight,
                    letterSpacing: css.tracking,
                    lineHeight: 1.2,
                  }}
                >
                  {t.token === "accent-lg" || t.token === "accent-md"
                    ? "by the headland, by the bar"
                    : t.token === "eyebrow" || t.token === "caption"
                      ? "Small caps sample — Sprint 1.2"
                      : "Plan your Noosa trip well."}
                </p>
              </div>
            );
          })}
        </div>
      </Section>

      <Section
        id="buttons"
        eyebrow="Components"
        title="Buttons"
        subtitle="6 variants × 4 sizes. Polymorphic — renders <button> by default, <Link> when href is set, <a target=_blank> when external is set."
        background="surface"
      >
        <SubHeading>Variants</SubHeading>
        <div className="flex flex-wrap gap-3">
          <Button variant="primary">Primary</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="outline">Outline</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="link">Link</Button>
        </div>
        <SubHeading>Sizes</SubHeading>
        <div className="flex flex-wrap items-center gap-3">
          <Button size="sm">Small</Button>
          <Button size="md">Medium</Button>
          <Button size="lg">Large</Button>
          <Button size="xl">X-Large</Button>
        </div>
        <SubHeading>With icons</SubHeading>
        <div className="flex flex-wrap gap-3">
          <Button leadingIcon={<Icons.Wave size={16} />}>Surf report</Button>
          <Button variant="secondary" trailingIcon={<Icons.ChevronRight size={16} />}>
            Read more
          </Button>
          <Button variant="outline" leadingIcon={<Icons.Search size={16} />}>
            Search Noosa
          </Button>
        </div>
        <SubHeading>States</SubHeading>
        <div className="flex flex-wrap gap-3">
          <Button>Default</Button>
          <Button disabled>Disabled</Button>
          <Button fullWidth={false}>Full width on</Button>
        </div>
        <SubHeading>As link</SubHeading>
        <div className="flex flex-wrap gap-3">
          <Button href="/">Internal link</Button>
          <Button href="https://www.bom.gov.au/" external variant="secondary">
            External BOM
          </Button>
        </div>
      </Section>

      <Section id="cards" eyebrow="Components" title="Cards">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <Card>
            <Image
              src="/styleguide/sample-card-image.svg"
              alt=""
              width={320}
              height={180}
              className="aspect-[16/9] w-full object-cover"
              unoptimized
            />
            <CardHeader
              eyebrow="Where to stay"
              title="A pocket guide to Noosa's accommodation"
              disclosure="Affiliate"
            />
            <CardBody>
              <p className="text-body-sm text-ink-700">
                From rainforest shacks to Hastings Street hotels — find the right base for your
                trip.
              </p>
            </CardBody>
            <CardFooter>
              <Button variant="ghost" size="sm" trailingIcon={<Icons.ChevronRight size={14} />}>
                Read the guide
              </Button>
            </CardFooter>
          </Card>
          <Card variant="surface">
            <CardBody>
              <p className="eyebrow">Editorial</p>
              <h3 className="mt-1 font-display text-headline-lg text-ink-900">
                Slow guides for Noosa locals
              </h3>
              <p className="mt-3 text-body-sm text-ink-700">
                Card variant &ldquo;surface&rdquo; &mdash; used when stacking editorial cards in a tinted band so the
                section reads as a single block.
              </p>
            </CardBody>
          </Card>
          <Card variant="flat">
            <CardBody>
              <p className="eyebrow">Editorial</p>
              <h3 className="mt-1 font-display text-headline-lg text-ink-900">
                Flat — borderless
              </h3>
              <p className="mt-3 text-body-sm text-ink-700">
                For overlays or colour-banded sections where the parent already provides separation.
              </p>
            </CardBody>
          </Card>
        </div>
      </Section>

      <Section id="hero" eyebrow="Components" title="Hero" background="surface">
        {/* MSN-3101: headingLevel 2 — the sample must not emit a second h1. */}
        <Hero
          headingLevel={2}
          eyebrow="Sample eyebrow"
          title="A full Noosa guide — surf, parks, places to eat."
          subtitle="Hero takes children for trailing slots. Backgrounds: paper, surface, or full-bleed image."
          flourish="by the bar, by the headland"
          actions={
            <>
              <Button leadingIcon={<Icons.Wave size={16} />}>Surf report</Button>
              <Button variant="outline" trailingIcon={<Icons.ChevronRight size={16} />}>
                Today&rsquo;s tides
              </Button>
            </>
          }
        />
      </Section>

      <Section
        id="live-data"
        eyebrow="Components"
        title="LiveDataWidget"
        subtitle="Live data widget demo — renders fresh, stale, and unavailable states."
      >
        <SubHeading>Fresh (default)</SubHeading>
        <LiveDataGrid>
          <LiveDataWidget
            kind="surf"
            title="Surf — First Bay"
            value="1.4 m"
            secondary="SSE swell, period 9 s"
            source="BOM Capricornia–Hervey Bay"
            asOf="06:40"
          />
          <LiveDataWidget
            kind="wind"
            title="Wind — Noosa Bar"
            value="14 km/h SE"
            secondary="Gusts 22 km/h"
            source="Open-Meteo"
            asOf="06:40"
          />
          <LiveDataWidget
            kind="tide"
            title="Tide — Tewantin"
            value="0.8 m ↓"
            secondary="High 11:42, low 18:09"
            source="BOM"
            asOf="06:40"
          />
          <LiveDataWidget
            kind="uv"
            title="UV index"
            value="7"
            secondary="High — sun protection recommended"
            source="BOM"
            asOf="06:40"
          />
          <LiveDataWidget
            kind="sun-moon"
            title="Sunrise / sunset"
            value="06:14 / 17:32"
            secondary="First light 05:48"
            source="BOM"
            asOf="2026-08-27"
          />
          <LiveDataWidget
            kind="alerts"
            title="Park alerts"
            value="No active closures"
            secondary="Last checked 06:00"
            source="QPWS"
            asOf="06:00"
          />
        </LiveDataGrid>

        <SubHeading>Stale + Unavailable</SubHeading>
        <LiveDataGrid>
          <LiveDataWidget
            kind="surf"
            title="Surf — First Bay"
            value="—"
            secondary="Awaiting 06:50 refresh"
            state="stale"
          />
          <LiveDataWidget
            kind="wind"
            title="Wind — Noosa Bar"
            value="Unavailable"
            secondary="Upstream feed 503 — retry in 15 min"
            state="unavailable"
          />
        </LiveDataGrid>
      </Section>

      <Section id="forms" eyebrow="Components" title="Form primitives" background="surface">
        <form className="card-surface max-w-2xl space-y-5">
          <FormField label="Your name" required help="We don't store this — it's a placeholder.">
            {(p) => <TextInput {...p} placeholder="Jane Citizen" />}
          </FormField>
          <FormField label="Where in Noosa?" required error="Pick a place.">
            {(p) => (
              <Select {...p} defaultValue="">
                <option value="" disabled>
                  Choose a beach or suburb
                </option>
                <option>Main Beach</option>
                <option>First Bay</option>
                <option>Sunshine Beach</option>
                <option>Hastings Street</option>
                <option>Noosa Heads (other)</option>
              </Select>
            )}
          </FormField>
          <FormField label="Notes (optional)">
            {(p) => <TextArea {...p} rows={3} placeholder="Anything we should know?" />}
          </FormField>
          <div className="flex items-start gap-2">
            <Checkbox id="newsletter" />
            <Label htmlFor="newsletter" className="font-normal">
              Note: per chairman directive, MyNoosaHeads has no newsletter — this checkbox is
              intentionally absent from production.
            </Label>
          </div>
          <div className="flex gap-3">
            <Button type="submit">Submit</Button>
            <Button variant="ghost" type="reset">
              Reset
            </Button>
          </div>
        </form>
      </Section>

      <Section id="icons" eyebrow="Components" title="Icons">
        <p className="text-body-sm text-ink-700 max-w-2xl">
          Custom line-icon set, 1.5–1.75 px stroke, 24px nominal. Each icon takes{" "}
          <code className="bg-paper-100 px-1.5 py-0.5 rounded">currentColor</code> for the stroke, so
          wrap them in a coloured element.
        </p>
        <div className="mt-6 grid grid-cols-3 sm:grid-cols-4 md:grid-cols-7 gap-4">
          {ICON_LIST.map((name) => {
            const Icon = Icons[name];
            return (
              <div
                key={name}
                className="flex flex-col items-center gap-2 p-3 rounded-lg border border-paper-200 bg-paper-50"
              >
                <Icon size={22} />
                <span className="text-[10px] uppercase tracking-wider text-ink-600">
                  {name}
                </span>
              </div>
            );
          })}
        </div>
      </Section>

      <Section
        id="a11y"
        eyebrow="Accessibility"
        title="A11y primitives"
        subtitle="Built in: skip link, focus rings, semantic landmarks, ARIA labels on icons, alt text on images, aria-current on active nav items."
        background="surface"
      >
        <ul className="card-surface space-y-2 text-body-sm text-ink-800 list-disc pl-6">
          <li>Skip link <code className="bg-paper-100 px-1 rounded">Skip to content</code> visible on first Tab.</li>
          <li>Focus rings use Ocean 600 with 2 px outline + 2 px offset, applied via <code className="bg-paper-100 px-1 rounded">:focus-visible</code>.</li>
          <li>Nav uses <code className="bg-paper-100 px-1 rounded">&lt;nav aria-label=&ldquo;Primary&rdquo;&gt;</code> and <code className="bg-paper-100 px-1 rounded">aria-current=&ldquo;page&rdquo;</code> on active link.</li>
          <li>Icons default to <code className="bg-paper-100 px-1 rounded">aria-hidden=&ldquo;true&rdquo;</code>; consumers should pass a <code className="bg-paper-100 px-1 rounded">title</code> prop for labelled icons.</li>
          <li>Forms use <code className="bg-paper-100 px-1 rounded">FormField</code> to wire <code className="bg-paper-100 px-1 rounded">htmlFor</code>, <code className="bg-paper-100 px-1 rounded">aria-describedby</code>, and <code className="bg-paper-100 px-1 rounded">aria-invalid</code>.</li>
          <li>All decorative images are <code className="bg-paper-100 px-1 rounded">aria-hidden</code> or have empty alt; content images get descriptive alt.</li>
          <li>Mobile nav uses native disclosure + ARIA <code className="bg-paper-100 px-1 rounded">aria-expanded</code> + <code className="bg-paper-100 px-1 rounded">aria-controls</code>.</li>
          <li>Colour pairs verified WCAG AA &mdash; see <code className="bg-paper-100 px-1 rounded">colour_scales.md</code> evidence file.</li>
        </ul>
      </Section>

      <section className="v2-band v2-band--tight v2-band--light">
        <div className="v2-container">
          <p className="v2-band__note" style={{ marginTop: 0 }}>
            Full inventory lives at <code className="v2-code">src/components/ui/</code>.
          </p>
        </div>
      </section>
    </div>
  );
}

function Section({
  id,
  eyebrow,
  title,
  subtitle,
  background,
  children,
}: {
  id: string;
  eyebrow: string;
  title: string;
  subtitle?: string;
  background?: "paper" | "surface";
  children: React.ReactNode;
}) {
  const tone = background === "surface" ? "platinum" : "light";
  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className={`v2-band v2-band--${tone}`}
    >
      <div className="v2-container">
        <p className="v2-eyebrow-pill">
          <span className="v2-dot" aria-hidden="true" />
          {eyebrow}
        </p>
        <h2 id={`${id}-heading`} className="v2-h2" style={{ marginTop: "1.25rem" }}>
          {title}
        </h2>
        {subtitle ? (
          <p className="v2-lead" style={{ marginTop: "1.25rem" }}>
            {subtitle}
          </p>
        ) : null}
        <div style={{ marginTop: "var(--v2-space-xl)" }}>{children}</div>
      </div>
    </section>
  );
}

function SubHeading({ children }: { children: React.ReactNode }) {
  return (
    <h3
      style={{
        fontFamily: "var(--font-body)",
        fontSize: "0.75rem",
        fontWeight: 700,
        letterSpacing: "0.16em",
        textTransform: "uppercase",
        lineHeight: 1.3,
        color: "var(--v2-gold-700)",
        marginTop: "1.75rem",
        marginBottom: "0.85rem",
      }}
    >
      {children}
    </h3>
  );
}
