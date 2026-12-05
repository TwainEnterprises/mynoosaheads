# MSN-3300 — the v4 build contract (frozen)

Everything the three build lanes implement. Where this file and a lane's
judgement differ, this file wins.

Read first:
- `docs/v4-decisions.md` — the decisions already taken
- `docs/research-visual-system.md` — the visual system (NORMATIVE)
- `docs/research-information-architecture.md` — the IA and page templates (NORMATIVE)
- `docs/research-commercial-model.md` — the commercial and legal rules (NORMATIVE)

## 1. The look, in one paragraph

White-warm paper (`--v4-paper`), Fraunces for every sentence, Inter only for
navigation, labels and buttons. No uppercase display type. Hairline rules, no
shadows, square corners except on stay cards. Big photography with a caption
under it and a credit under that. One script accent per page, maximum. It
should read like a printed travel magazine, not like a website.

## 2. Routes to build (phase 1)

    /                                 front page
    /destinations                     index
    /destinations/[slug]              10 places
    /stay                             where to stay (category + directory shell)
    /see-do                           index + 8 activity pages
    /eat-drink                        index + 4 pages
    /whats-on                         index + 8 event pages
    /plan                             index + 6 practical pages
    /guides                           index + 4 guides
    /surf-and-weather                 live conditions (existing live data)
    /fishing                          fishing report (existing live data)
    /about, /contact, /privacy, /terms

Old URLs that must redirect (Next `redirects()` in `next.config.mjs`):
    /accommodation            -> /stay
    /things-to-do             -> /see-do
    /see-do (old hub)         -> /see-do   (kept; the old hub becomes the index)
    /noosa-national-park      -> /destinations/noosa-national-park
    /boats-and-watercraft     -> /see-do/boating
    /travel-and-transport     -> /plan
    /webcams                  -> /plan/webcams
    /fishing-reports          -> /fishing
    /surf-and-weather         -> /surf-and-weather (kept)
    /hello-noosa              -> /about
    /styleguide               -> / (removed)

## 3. Design tokens (CSS custom properties, in `src/app/site.css`)

    --v4-paper        #F7F5F0   page ground (warm)
    --v4-surface     #FFFFFF   cards and panels
    --v4-wash        #EFEDE6   quiet bands
    --v4-ink         #1A1F1E   body text
    --v4-ink-soft    #4A5553   secondary text
    --v4-ink-faint   #7A8583   captions, credits
    --v4-rule        #E2E0D8   hairlines
    --v4-accent      #2F8074   sea-glass (verified pairings only)
    --v4-accent-deep #0E4A41   buttons, links
    --v4-sand        #E8E2D5   the one warm accent, used sparingly

Type scale — exactly these fifteen, nothing else:
    D0 88/0.95  D1 56/1.0  D2 40/1.05  D3 32/1.15  H1 26/1.15  H2 22/1.25
    B1 20/1.5   B2 18/1.556  B3 15/1.5   C1 14/1.43  C2 12/1.33
    L1 12/1 (Inter, uppercase, 0.15em)   L2 11/1 (Inter, uppercase, 0.15em)
    N1 13/1 (Inter, uppercase, 0.08em)  A1 28/1 (Caveat, once per page)

Weights: 300 (lead paragraphs only), 400 (everything else), 500 (Inter labels only).
Fraunces is the default; Inter only for nav, labels, buttons, inputs, chips, prices.
Uppercase only at L1/L2/N1.

Layout: container 1296px, inner 856px, measure 640px. Section padding 48/80/120/160.
Gutters 4/8/12/16/20/24/32/40/48/64/80/120/160. Grid 12 columns, 24px gutter.
Image radius 0, except a stay card, which is 12px.

## 4. Section patterns (class names on `<section>`)

Each pattern is used at most once per page.

    .pat-hero        full-bleed photograph, kicker, caps title, one line
    .pat-intro       a wide standfirst, measure 640
    .pat-lead        one large image with text beside it
    .pat-pair        two images side by side with captions
    .pat-grid        a grid of images with captions
    .pat-strip       a horizontal run of photographs
    .pat-list        an editorial list, rule between rows
    .pat-index       a plain link index in columns
    .pat-quote       a pull quote
    .pat-note        a quiet aside with a hand-written accent
    .pat-data        a data table (conditions, tides, events)
    .pat-directory   a card directory with filters
    .pat-cta         a closing call to action

## 5. Components (Lane A implements; every lane may use them)

    <PageShell>            wraps a page: <PageShell pattern="P03" title="..." kicker="...">
    <Photo photo={p} ratio="wide|photo|square|portrait" priority credit />
        renders the image, the caption (C1) and the credit (C2), and never
        renders an empty box: optimised -> direct file -> typographic panel.
    <Figure photo={p} caption="" />      a photo with a rewritten caption
    <ImageGrid photos={[...]} columns={2|3|4} />
    <PhotoStrip photos={[...]} />
    <SectionTitle kicker="" title="" intro={<>...</>} />
    <Byline author="..." checked="..." next="..." />
    <SourceList sources={[{label, href}]} />
    <ConditionsTable data={...} />
    <EventCard event={...} />
    <OperatorCard operator={...} />
    <DirectoryGrid operators={...} />
    <Quote>  <LocalNote>  <IndexList>

Commercial components (Lane C implements, from the commercial spec):
    <AdSlot slot="..." />          a reserved display unit, nothing when ads are off
    <AffiliateRail partners={...} />  with its own label and its own disclosure
    <OperatorCta operator={...} />    the "Book direct" button and its disclosure

## 6. Data modules

    src/data/places.ts      export const PLACES: Place[]        — 10 places
    src/data/operators.ts   export const OPERATORS: Operator[]  — stay, eat, do
    src/data/events.ts      export const EVENTS: Event[]
    src/data/practical.ts   export const PRACTICAL: Practical[]
    src/data/nav.ts         export const NAV: NavItem[]
    src/data/photo-index.ts  export const ALL_PHOTOS              — exists already

A Place: slug, name, eyebrow, standfirst, heroPhoto, photos[], sections[], practical[].
An Operator: slug, name, category ("stay"|"eat"|"do"), place, photo, oneLine, href,
             bookingHref?, partner?, disclosure?
An Event: slug, name, date (ISO, with a year), organiser, place, photo, oneLine, href, checked.

## 7. Non-negotiables

- exactly one `<h1>` per page, and it is the page's title in Fraunces D1
- every photograph has alt text, a caption and a credit; the credit links to the
  Commons file page and names the photographer and the licence
- no invented price, rating, opening hour, phone number, address or availability
- every compensated outbound link is `rel="sponsored nofollow noopener"`
- every commercial block carries its own label and its own one-line disclosure
- commercial units take no more than 8% of page height; one in-article unit per
  1,200-1,500 words; never two units within 2,400px of each other
- no word on any public page about how the site was built
- the site works at 360px wide

## 8. What "done" means for a lane

- `npx tsc --noEmit --incremental false` is clean
- `npx next lint` is clean
- every href resolves to a page that exists in the build
- every photo key you reference exists in `ALL_PHOTOS`
