# Visual design system and page anatomy — mynoosaheads.com v4

**Mission:** MSN-3300. **Lane:** research (visual design + page anatomy).
**Author:** Albert. **Date of measurement:** 2026-12-05. **Viewport used for all measurements:** 1440 × 900, Chromium, 1× DPR.
**Status:** research input for the build lanes. No application code was changed to produce this document.

---

## 0. How to read this document

1. **§1** is the method and its limits. Read it before trusting a number.
2. **§2–§8** are per-site findings. Every claim carries the URL it was measured on.
3. **§9** is the cross-site comparison and the decisions where sites disagree.
4. **§10** is **THE SPEC** — the design system v4 must implement. It is normative.
5. **§11** is the anti-pattern list: what v4 must *not* repeat.
6. **§12** is the acceptance checklist. It is machine-checkable.
7. **§13** is the flagged decisions that need the owner, not the build lane.

Numbers are stated as measured. Where a site's own CSS declares a value that differs from the
computed value (e.g. Tailwind `text-jumbo` = `3.5rem` at one breakpoint and `2.25rem` at another),
both are given.

**Legal scope.** Everything below is layout, information architecture, interaction and commercial
pattern knowledge: type scales, colour values, grid geometry, aspect ratios, section order,
navigation behaviour. No site's copy, logo, photography, illustration or distinctive artwork is
reproduced or recommended for reuse. Where a signature device is recommended (e.g. a rotated
diamond badge, a giant low-opacity typographic watermark), it is the *pattern* that is borrowed and
it must be executed with our own type, our own mark and our own imagery.

---

## 1. Method, and what the method cannot tell you

### 1.1 What was measured

For each site a JavaScript probe was run in the live page at 1440 × 900. It collected, from
`getComputedStyle` and `getBoundingClientRect` on every visible element:

- font-family, font-size, line-height, font-weight, letter-spacing, text-transform, font-style —
  counted per distinct combination, so the type-scale census is exhaustive, not sampled;
- `color` and `background-color`, counted per distinct value;
- every `max-width` above 200px with its rendered width and horizontal padding;
- every `img`/`picture`/`video` over 40 × 40 px: rendered size, natural size, aspect ratio,
  `object-fit`, `border-radius`, document Y offset, and whether it is full-bleed;
- header height, `position`, background, link count and top-row link labels;
- the section outline of `<main>`: tag, class, height, padding, image count, summed image height,
  character count and first heading.

Where a site's server-rendered HTML was available (Visit Noosa, Condé Nast Traveller, Kinfolk,
Monocle), the markup and the linked CSS were additionally read directly, which is how the
Tailwind token values, the section padding scale and the hover rules below were obtained.

Screenshots were taken and inspected for every site in §2–§8 except where noted.

### 1.2 Limits — read these before quoting a number

1. **Consent interstitials.** Condé Nast Traveller, Time Out, AFAR, Monocle and Lonely Planet all
   served a cookie/consent layer that covered part of the first viewport. Where the layer blocked a
   visual, the numeric probe was still taken from the live DOM and the visual is marked
   *(partially obscured)*. No number in this document depends on a screenshot.
2. **Bot protection.** `visitnoosa.com.au` served a connection-verification interstitial on two of
   three page loads in the automated browser. Its numbers were taken from the server-rendered HTML
   and CSS (curl) plus one successful DOM probe, and are internally consistent; its hero *image*
   was never visible to the screenshotter, so the hero description for Visit Noosa comes from its
   markup, not from a picture of it.
3. **Lazy loading.** Airbnb's result cards and Condé Nast Traveller's gallery items are virtualised.
   Airbnb's listing grid was measured from its skeleton geometry, which is laid out identically to
   the loaded cards. Condé Nast Traveller's gallery body images were not in the DOM at probe time;
   its *article* template was measured instead.
4. **Booking.com returned zero properties** for the queried dates in the automated browser. Its
   header, search bar, taxonomy row and footer were measured; its property card was not.
5. **`object-fit: fill` is a defect, not a decision.** AFAR (96 images) and parts of Condé Nast
   Traveller render images with `object-fit: fill`, which distorts them. Where this document
   reports it, it is reported as a defect.
6. **Counts are per page-load, not per site.** "32 images" means 32 in the DOM on that URL at that
   moment.

---

## 2. Visit Noosa — the owner's own reference

Measured: <https://www.visitnoosa.com.au/> · <https://www.visitnoosa.com.au/destinations/noosa-heads> · <https://www.visitnoosa.com.au/stay>

This is the reference the owner named. It is also the most instructive, because it is a
well-built site with a specific and *replicable* set of weaknesses.

### 2.1 Type system

| Role | Face | Size / line-height | Weight | Letter-spacing | Case | Count on homepage |
| --- | --- | --- | --- | --- | --- | --- |
| Primary nav | Cocogoose | 11px / 16.5px | 500 | 1.65px (0.15em) | uppercase | 7 |
| Mega-menu link | Cocogoose | 18px / 18px | 500 | normal | — | 53 |
| Eyebrow | Cocogoose | 19.2px / 24px | 600 | 2.88px (0.15em) | uppercase | 24 |
| Micro label | Cocogoose | 12px / 19.5px | 500 | 1.8px (0.15em) | uppercase | 24 |
| Body (text blocks) | Muli | 16px / 26px | 400 | normal | — | 19 |
| Body (secondary) | Muli | 14px / 21px | 400 | normal | — | 18 |
| Body (tertiary) | Muli | 14px / 22.75px | 400 | normal | — | 46 |
| Section h3 | Cocogoose | 20px / 25px | 700 | 3px (0.15em) | uppercase | 4 |
| Display `text-jumbo` | Cocogoose | 48px / 60px | 600 | 7.2px (0.15em) | uppercase | 3 |
| Display `text-jumbo` (alt) | Cocogoose | 56px / 70px | 300 | 8.4px (0.15em) | uppercase | 1 |
| Display `text-jumbo` (mobile) | Cocogoose | 36px | — | — | uppercase | — |
| Script accent | Northwell | 78px / 37.5px | 500 | normal | italic | 1 |

**Total distinct type combinations: 20 on the homepage, 15 on the destination page.**
Source: DOM probe, both URLs.

Families: Muli (727 elements), Cocogoose (129), Source Sans Pro (13), Northwell (2).

**The one genuinely good idea here:** every uppercase string on the site uses letter-spacing of
exactly **0.15em**. 11px→1.65px, 12px→1.8px, 19.2px→2.88px, 20px→3px, 48px→7.2px, 56px→8.4px.
That is an unusually disciplined rule and it is why the labels read as a family. **Copy the rule.
Do not copy its application to display sizes** — 0.15em on a 48px heading is what makes the
display type look dated rather than editorial.

**The weaknesses:** body copy is 14px in three separate places (46 + 18 + 20 elements) and 16px in
another; the primary nav is 11px; and the display face is a geometric sans applied to headings that
would be better served by a serif. The site has no serif anywhere.

### 2.2 Colour system

Declared as Tailwind RGB-channel tokens in `/assets/app.5a6920.css`, plus bespoke values in
`/assets/custom-style.css`:

| Token | Hex | Role |
| --- | --- | --- |
| `aztec` | **#26363C** | Primary text and dark surfaces (552 text elements) |
| `primary` | **#8ECCD1** | Brand aqua; accents, tints, buttons |
| `teal` | **#15B9CF** | Primary button fill |
| `secondary` | **#F2DAE3** | Pale pink |
| `secondary` (dark variant) | **#325657** / **#325661** | Active nav pill, dark buttons |
| `rust` / `beige` | **#E0D9CE** | Warm neutral |
| `red` | **#FE646A** | Alert |
| `butter` | **#FEEAA3** | Highlight |
| `olive` | **#56541C** | Secondary dark |
| `dealbluelight` / `dealbluedark` | **#F9F6F8** / **#FCD9D7** | Deal surfaces |
| `.bg-pale` | **#F4E3AF** | Bespoke |
| `.bg-lightpale` | **#F8F7F5** | Bespoke |
| `.bg-dark-teal` | **#A9D2CA** | Bespoke |
| `.bg-light-teal` | **#E8F4F2** | Bespoke |
| `.btn-e-blue.dark` | **#315660** | Bespoke |

**14 colours in active use**, plus white. On the homepage only five appear in text
(`#26363C` ×552, `#FFFFFF` ×213, `#26363C` at 90% ×98, `#8ECCD1` ×6, white at 10% ×2) and six as
backgrounds. So the *declared* palette is 14 but the *rendered* palette is ~6. The declared palette
is the problem: a build lane reading the CSS will find 14 plausible colours and will use them.

### 2.3 Layout

- **Container: `max-width: 1280px`** (`@media (min-width:1280px)`), rising to 1536px at ≥1536px.
  At a 1440px viewport the container renders at 1280px with **80px side margins**.
- **Mega-menu column: 240px max-width**, rendering at 168px.
- **Text measure:** intro block `lg:basis-6/12` = **640px**. Three-column text `lg:basis-4/12` of a
  `lg:basis-10/12` parent = **356px per column** (316px of content plus 20px padding each side),
  giving **40px effective gutters**.
- **Section padding:** `.section--medium` = `padding-top: 5rem; padding-bottom: 5rem` (**80px**);
  `.section--large` = **120px** top and bottom plus `margin-bottom: 5rem` (80px).
- **Buttons:** `.btn-e-teal` — `background: #15B9CF`, `border-radius: 0`, white text, Cocogoose,
  hover `brightness(.9)`. Square corners.

### 2.4 Hero — three different heroes on three pages

**Homepage hero.** `<section class="bg-aztec p-0 relative">` containing a `h-[90vh]` Swiper carousel
with a WebGL "liquid" shader transition, over a background Vimeo video. **There is no headline on
it.** The only text is a scroll cue: a mouse glyph plus `Read more` at `text-xs` (12px), centred at
the bottom. This is the single most confident decision on the site and it is the owner's reference:
**the homepage hero is a picture, not a headline.**

**Destination hero.** `<section class="bg-aztec relative pageHeader">`, height `h-[60vh]` (540px at
900px viewport; 580px including 40px of top padding). A full-bleed `<img>` with
`object-cover object-center`, overlaid with a **flat scrim `bg-black/20`** (`rgba(0,0,0,0.2)`).
The title is **not text**: it is a wordmark image, `max-h-[200px]`, centred, white, sitting on the
scrim. Above it sits an eyebrow composed of a Northwell script word and an uppercase letterspaced
line. Source images are 4:3 (1800 × 1350) served through imgix with
`crop=focalpoint&fp-x=0.5&fp-y=0.5&fm=pjpg&q=82` and a five-step srcset (1800 / 1200 / 992 / 768 /
576w).

**Stay hero.** Same component, but the scrim is a **gradient**:
`absolute top-0 inset-x-0 h-1/2 bg-gradient-to-b from-black/40 to-transparent` — a 40%-black-to-clear
gradient over the top half only, which protects the nav and leaves the bottom of the picture clean.

### 2.5 Section rhythm

**Homepage** (`docH` 6279px; body content 4489px tall, 29 images, 7571 characters):

| # | Section | Height | Padding | Images | Notes |
| --- | --- | --- | --- | --- | --- |
| 1 | Header | 143px | 48/60 | 1 | fixed, transparent |
| 2 | Hero carousel | 810px | 0 | 1 | 90vh, video behind |
| 3 | Filmstrip carousel | 540px | 0 | 21 | `bg-aztec`, slides 810 × 540 (3:2), 20px gap, `h-1/4` top gradient |
| 4 | Tinted strip | 61px | 20/20 | 0 | `bg-primary/10`, `text-sm` |
| 5 | Partner feature | 1666px | 40/40 | 1 | text column capped at `lg:max-w-[60%]` = 512px |
| 6 | "BOOK ONLINE" | 140px | 40/40 | 0 | `h2.text-jumbo`, section `mb-[11vh]` |
| 7 | "Around me" | 746px | 80/80 | 3 | geo-personalised |
| 8 | Footer | 900px | 0 | 1 | `min-h-screen`, full-bleed image |

**Destination page** (`docH` 5524px; body 3863px, 8 images, 5525 characters):
hero → breadcrumb strip → 640px intro → 853 × 597 carousel (6 images) → three-column text →
tinted image+text band → "Guides" 3-up card grid → centred CTA → subscribe → footer.

**Stay page:** hero → breadcrumb → `h1` → intro → **numbered collection grid (26 images)** → CTA →
subscribe → footer.

### 2.6 Imagery

- **Homepage: 29 body images** (21 of them in one filmstrip). Destination page: **8**. Stay page: **26**.
- Aspect ratios in use: 1.2 (mega-menu, 168 × 140) ×49, 1.5 (filmstrip, 810 × 540) ×26,
  ≥1.9 ×2, 1.43 (destination carousel, 853 × 597), 1.0 (tinted band, `pt-[100%]`),
  0.75 (Guides cards, `pt-[75%]`), 1.82 (stay collection, `pt-[55%]`).
- **All `border-radius: 0`.** All `object-fit: cover` except the destination carousel, which
  serves a 700 × 466 natural image into an 853 × 597 slot — an undersized asset.
- **No captions and no photo credits anywhere on the site.** This is the clearest gap to beat.

### 2.7 Navigation

- **Header:** `position: fixed`, **143px** tall, transparent background, `lg:pt-12 py-4 lg:pb-15`
  (48px top / 60px bottom) with `px-9 lg:px-10` (40px sides). Logo is a 24px-tall SVG (142 × 24).
- **On scroll it collapses to 91px** with a white background and `padding: 24px / 32px`, over
  `duration-300`. Measured: 143px → 91px.
- **Seven top-level items:** Destinations, Stay, See & Do, Plan, Tread Lightly, What's On, Book Now —
  plus a search icon and a cart icon.
- **Active item** gets a filled box: `bg-secondary py-2 px-4 text-white` (renders as #325661).
- **Mega menu:** `position: fixed`, white, `padding: 40px`, container 1280px → inner
  `lg:w-9/12` = **960px**, **5 columns** of 192px (`basis-1/5`, `p-3` = 12px), each with a
  168 × 140 image. Panel heights 478–546px.
- **Search:** an icon that opens a **full-screen overlay** — `bg-primary/60` + `backdrop-blur-xl`
  (840px tall) — with a 64px-tall input (`rounded-[50px]`, `bg-[#FFFFFF]`, `p-5`, 16px text) and a
  52 × 52 circular submit button in `bg-primary`. Behind it sits a **giant low-opacity wordmark
  figure: `text-[60vw] font-bold leading-[.75] text-white/10`, absolutely positioned at
  `top: 5vw; right: 5vw`.** That watermark is the most distinctive single craft detail on the site.
- **Mobile:** a full-screen panel (`h-screen`, `bg-primary/60`, `backdrop-blur-xl`) with the item
  list at the bottom (`pb-20`).

### 2.8 Interaction and craft

- **Image hover:** `group-hover:scale-105 duration-1000` on the stay-collection cards — a 5% zoom
  over **1000ms**. This is the only hover treatment on images.
- **Button hover:** `brightness(.9)`.
- **Header transition:** `duration-300` on both the header and its inner wrapper.
- **Carousel controls:** 60 × 60 white circles, `border-radius: 50%`, positioned inside the image at
  the vertical centre.
- **Focal-point cropping** via imgix rather than centre-cropping.
- **A hand-lettered script (Northwell) used exactly once or twice per page**, always as an eyebrow
  beside an uppercase label.

### 2.9 What makes it feel human

The script accent. The 0.15em uppercase rule. The image-only homepage hero. The giant 10%-opacity
watermark behind the search overlay. The wordmark-as-image destination titles, which read as
hand-made rather than typed. The 1-second image zoom, which is slow enough to feel deliberate.

### 2.10 Verdict

**Copy:** the 0.15em uppercase label system; the 1280/1296 container; the 80px/120px section padding
scale; the image-only homepage hero; the full-screen search overlay with a giant low-opacity
typographic watermark; the focal-point crop + five-step srcset; the 5% / 1000ms card zoom; the
numbered, top-ruled collection grid; the gradient-vs-flat scrim distinction; the 60px circular
carousel arrows; a script accent used once.

**Do not copy:** the 11px nav; the 14px body; the geometric-sans display type with 0.15em tracking;
the 14-colour declared palette; the absence of captions and credits; the 143px header; the
5-column 168 × 140 mega-menu thumbnails (too small to be useful); the undersized carousel asset.

---

## 3. Condé Nast Traveller — the editorial benchmark

Measured: <https://www.cntraveller.com/> · <https://www.cntraveller.com/gallery/best-hotels-dolomites> · <https://www.cntraveller.com/article/vilnius-christmas-market>

### 3.1 Type system

Families: **Farnham Display** (1317 elements), **Work Sans** (558), **Freight** (60 on the homepage,
345 in a gallery), **EB Garamond** (15), Besley (4).

**28 distinct combinations on the homepage; 35 in a gallery article.** The important ones:

| Role | Face | Size / line-height | Weight | Letter-spacing | Count |
| --- | --- | --- | --- | --- | --- |
| Kicker / section label | Work Sans | 12px / 14px | 500 | normal, uppercase | 94 |
| Micro label | Work Sans | 11px / 12px | 500 | 0.4px, uppercase | 58 |
| **Card headline** | Farnham Display | **26px / 28.1px** | 600 | normal | **43** |
| Standfirst | Farnham Display | 14px / 20px | 300 | −0.1px | 41 |
| Label | Work Sans | 13px / 16px | 500 | 0.2px, uppercase | 16 |
| Wide micro label | Work Sans | 11px / 11px | 500 | 1.5px, uppercase | 12 |
| Smallest label | Work Sans | 10px / 10px | 500 | uppercase | 11 |
| Section heading | Farnham Display | 40px / 42px | 600 | normal | 5 |
| Masthead h1 | Farnham Display | 36px / 27px | 700 | −0.2px | 1 |
| **Article h1** | **Freight** | **40px / 40px** | 600 | normal | 1 |
| **Article h2** | **Freight** | **40px / 40px** | 600 | normal, `mb: 16px`, 633px wide | — |
| **Gallery body** | **Freight** | **18px / 27px** | **300** | −0.2px | 86 |
| **Article body** | **EB Garamond** | **16px / 24px** | 300 | 0.08px, `mb: 24px` | — |
| **Caption text** | Farnham Display | **16px / 22.1px** | 300 | −0.2px, `#131313`, `mt: 8px`, 293px wide | 8 |
| **Caption credit** | Farnham Display | **13px / 16px** | 300 | `#767676`, `mt: 8px` | 8 |
| Byline | Work Sans | 12px / 14px | 500 | uppercase | — |

The system's logic is clean and worth stating explicitly:

- **One serif does the voice** (Farnham Display for headlines and standfirsts, Freight or EB Garamond
  for body depending on template). **One sans does the furniture** (Work Sans, 10–13px, uppercase).
- **The card headline is 26px at weight 600 with a 1.08 line-height** and it is used 43 times. A
  single headline size carries the entire homepage.
- **Long-form body is a light-weight serif** — 18px/27px at weight **300**. The lightness is the
  point: it reads as print.
- **Italic is used inside headlines for emphasis** (32px, 26px and 20px italic variants all exist).

### 3.2 Colour system

| Hex | Count | Role |
| --- | --- | --- |
| **#000000** | 1432 | Body text |
| **#131313** | 222 | Secondary text |
| **#747474** | 164 | Meta, bylines |
| **#FFFFFF** | 30 | Reverse text |
| **#D6D6D6** | 29 (homepage) / **199** (article) | Hairline rules |
| **#B01D20** | 19 | Red accent |
| **#E9E9E9** | 16 | Light rules |
| #333333 | 12 | — |
| **#9E6D05** | 11 (homepage) / **78** (article) | Gold — links and the "Read Now" promo |
| #767676 | 11 | Caption credits |
| #666666 | 9 | — |
| #2B2E35 | 3 | — |
| #979797 | 3 | — |
| #C5A152 | 4 | Lighter gold |
| #BEBEBE | 14 | — |

Backgrounds: white ×20, **black ×16 (×36 in an article)**, `rgba(255,255,255,0.85)` ×13 (sticky bars),
`rgba(0,0,0,0.25)` ×2 (scrims), **#FDFDF6** ×2 (a warm paper tint), #F7FAFC, #F7F7F7.

**The rule that makes it feel expensive: the palette is black, white, one hairline grey, one red and
one gold.** The hairline grey #D6D6D6 appears 199 times on a single article — the page is *built*
from rules.

### 3.3 Layout

- **Container `max-width: 1600px` with 64px side padding**, rendering **1297px of content** at a
  1440px viewport. (This is the same content width as Monocle and Kinfolk reach with a 1296px
  container — see §9.2.)
- Inner containers: **850px** and **640px**.
- **Article template: 713px body column + 500px sidebar**, giving an 84px gutter. The 713px measure
  at 18px is ≈70 characters — the classic editorial measure.
- **Homepage grid: 12 columns, 32px gutter.** Measured lead package: **302px / 635px / 305px** with
  32px gutters, which is 3 / 6 / 3 columns on a 1297px content width.

### 3.4 Header — three rows, 245px

| Row | Height | Content |
| --- | --- | --- |
| Promo bar | ~34px | "Best Places to Go in 2027" (12px, w600, black) + "Read Now" (gold #9E6D05). Hairline below. |
| Masthead | ~58px | SUBSCRIBE left; logotype centred; search icon, NEWSLETTERS, MENU, hamburger right. Hairline below. |
| Section nav | ~44px | 8 items — INSPIRATION, DESTINATIONS, PLACES TO STAY, STYLE & CULTURE, FOOD & DRINKS, WELLNESS & SPAS, NEWS & ADVICE, CNT TRIPLE CROWN (gold). 11px uppercase, centred. Hairline below. |

`position: fixed`, 245px total, 13 links, **a persistent search input in the header**.

### 3.5 Hero and article anatomy

**Homepage:** no full-bleed hero at all. The first content below the header is a 970 × 250
advertising banner, then the 12-column lead package. The "hero" is a **package**: a 635px 16:9
image with a kicker and a 26px headline beneath it, flanked by a 3-image strip on the left and a
ruled list of stories with 75 × 42 thumbnails on the right.

**Gallery article** (`docH` 19677px):
1. Header (405px with an extra ad row).
2. A 970 × 250 ad on a **black** background.
3. An affiliate-disclosure line, 14px white.
4. **A 1297 × 730 (16:9) hero image at the full content width.**
5. **A black band carrying a white 40px/40px Freight h1**, 854px wide.
6. Body: 713px column, 18px/27px weight-300 Freight, 26px item headings, 20px sub-headings.
7. Footer.

**The article template is dark.** Backgrounds: black ×36. The h1 is white on black. This is the
single most confident editorial decision measured in this study and it is the reason the page reads
as a feature rather than a listing.

### 3.6 Imagery

- Homepage: **32 images**. Aspect ratios: **16:9 ×20**, **1:1 ×12**. Sizes: 633 × 356 (lead),
  299 × 168, 190 × 107, 75 × 42 (list thumbnails), 1297 × 730 (full-width), 466 × 466 and 116 × 116
  (square modules).
- **All `border-radius: 0`.**
- **Every image carries a caption and a separate credit.** The markup has `caption__text` (8) and
  `caption__credit` (8) as distinct elements. Caption: 16px/22.1px weight 300 Farnham Display,
  #131313, 8px above. Credit: 13px/16px weight 300, #767676, 8px above.
- A small circular "60" badge sits on several images (a reader-count emblem).

### 3.7 What makes it feel human

Named bylines on every item. Italic inside headlines. A caption and a photographer's credit on
every photograph. Hairline rules doing the structural work instead of boxes and shadows. The
black article. The refusal to use a hero image on the homepage at all.

### 3.8 Verdict

**Copy:** the one-serif-voice / one-sans-furniture split; the 26px card headline as the single
workhorse; 18px/27px weight-300 long-form body; 713px measure; captions *and* credits as separate
typed elements; the hairline-built page; the 12-column 32px-gutter grid; a dark long-form template;
italic emphasis in headlines; bylines everywhere.

**Do not copy:** the 245px three-row header (too tall for a destination site); the 970 × 250 ad slot
above the fold; the 10px and 11px labels (below comfortable reading size); the 1600px container.

---

## 4. Monocle and Kinfolk — print-derived restraint

Measured: <https://monocle.com/> · <https://www.kinfolk.com/>

### 4.1 Monocle — type

Families: **Plantin** (1638 elements), Helvetica Neue (158), sans-serif (86), monocons (1).

**37 distinct combinations, but two of them carry the page:** 13px/18px weight 400 uppercase
(**130 elements**) and 20px/25px weight 400 (**100 elements**). Everything else is marginal.

| Role | Size / line-height | Weight | Count |
| --- | --- | --- | --- |
| Label | 13px / 18px, uppercase | 400 | 130 |
| **Body and headline** | **20px / 25px** | 400 | 100 |
| Meta | 16px / 18px | 400 | 35 |
| Secondary body | 18px / 23.4px | 400 | 24 (+22 italic) |
| Bold heading | 24px / 30px | 700 | 18 |
| Section heading | 28px / 35px, uppercase | 400 | 10 |
| Wide label | 16px / 24px, ls 0.16px, uppercase | 400 | 9 |
| Small bold label | 14px / 18px, uppercase | 700 | 9 |
| Masthead logotype | ~110px cap height, Plantin | — | 1 |

**The lesson: a 13px label and a 20px text size, in one serif, can carry an entire publication.**
Monocle uses a grotesque only for the masthead logotype's neighbours and the UI chrome.

### 4.2 Monocle — colour

| Hex | Count | Role |
| --- | --- | --- |
| **#000000** | 1127 | Text |
| #FFFFFF | 279 | Reverse |
| **#6E6E6E** | 276 | Secondary text |
| **#D9D9D9** | 88 | Hairline rules |
| #141414 | 81 | Near-black surfaces |
| #B3B3B3 | 23 | — |
| **#FFC500** | 5 (text) / **24** (background) | The single accent — a signal yellow |
| #64D5FF | 18 (background) | A cyan used for one module type |
| `rgb(0,0,238)` | 4 | **Unstyled default link blue — a defect** |

Also present as backgrounds: #2A2929, **#FDFCF3** (warm paper), **#FDFBE4** (pale cream).

**Six colours in practice, one accent.** The yellow is used as a *block* (the SUBSCRIBE button, the
LISTEN LIVE button, the ON AIR label), never as a text colour on white.

### 4.3 Monocle — layout, header and grid

- **Container `max-width: 1296px`** (5 instances), plus 800px and 1002px inner containers, plus a
  1440px full-bleed band with 24px padding.
- **Header: 64px, `position: sticky`, `top: 0`, white.** Left: hamburger + MAGAZINE, RADIO, SHOP
  (13px uppercase). Right: search icon, LOG IN, **SUBSCRIBE as a solid #FFC500 block**, bag icon,
  clock icon. A hairline rule beneath.
- **Masthead band:** a ~110px Plantin logotype centred, flanked by two small *illustrated* promos
  with serif captions. Hairline above and below.
- **Section nav: 9 items, 13px uppercase, centred, separated by vertical pipe rules** (`|`), with
  hairlines above and below. This is a newspaper section bar and it is the most distinctive
  navigation treatment measured.
- **Content grid: 638px / 299px / 329px, with vertical hairline rules between the columns.** The
  rules *are* the gutters.
- **The middle column is an illustration, not a photograph.**
- A black "MONOCLE RADIO" module with a yellow ON AIR label, a yellow LISTEN LIVE button and an
  explicit `SPONSORED BY` line.
- A reading-time meta on every story: a book icon plus `3 MIN READ` at 13px uppercase.

### 4.4 Monocle — imagery

**125 images.** Aspect ratios: **4:3 ×63**, near-square ×36, 0.7–0.9 ×24, 1.5–1.9 ×2.
Sizes: 632 × 474 (lead), 300 × 225 (cards), 268 × 297, 137 × 77, 103 × 85, 80 × 60, 46 × 46.
All `object-fit: cover`, all `border-radius: 0`.

### 4.5 Kinfolk — the most restrained system measured

Families: **Kinfolk-Serif-Text** (632), **Kinfolk-Sans** (288), **Kinfolk-Serif-Deck** (101),
Kinfolk-Serif-Display (2), Arial (13).

**21 distinct type combinations — the fewest of any site in this study — and every single one is
weight 400.** There is no bold on the entire homepage.

| Role | Size / line-height | Weight | Letter-spacing | Count |
| --- | --- | --- | --- | --- |
| Body | 15px / 20px | 400 | 0.15px | 61 |
| Meta | 13px / 17px | 400 | 0.39px | 43 |
| **Headline** | **32px / 38px** | 400 | −0.16px | 30 (+15 capitalised, +12 uppercase) |
| Label | 15px / 20px, uppercase | 400 | 0.15px | 30 |
| Deck | 20px / 30px | 400 | 0.4px | 12 |
| Wide micro label | 13px / 17px, uppercase | 400 | 0.78px | 6 |
| Sub-heading | 25px / 29px | 400 | −0.125px | 10 |
| **Display** | **60px / 60px, uppercase** | 400 | −0.3px | 8 |
| **h1** | **50px / 52px** | 400 | −0.5px | 4 |

**Colour: four values in total.** #000000 (896), #FFFFFF (135), #333333 (4), #898989 (1).
Backgrounds: **#DBDED5 ×42** (a sage grey-green), #FFFFFF ×16, #000000 ×8,
`rgba(255,255,255,0.75)` ×4.

**Layout:** container `max-width: 1296px`, plus 500px and 450px inner containers.
**Header: 54px, `position: fixed`, transparent, one link** — the logotype top-left and a single
hamburger top-right. That is the entire navigation.

### 4.6 Kinfolk — hero and imagery

**The homepage hero is the purest layout measured:**

1. White ground. No image behind the text.
2. A two-line, centred, uppercase heading at **50px / 52px, weight 400, −0.5px** ("ISSUE 61 / THE
   PLAY ISSUE").
3. **One portrait image, 324 × 425 (aspect 0.76), centred — 22% of the viewport width** — with
   generous white space on every side.
4. A single 13px link pair, "Buy | Read".

**Full-bleed sections:** 1425 × 900 (aspect 1.58) and 1425 × 581 (aspect 2.45) images at 100% width,
with text set at the **bottom-left** over them. **There is no scrim** — and on a pale photograph the
white text fails contrast. That is a defect, not a style, and it must not be copied.

**Imagery: 65 images.** Aspect ratios: **0.7–0.9 portrait ×39**, ≥1.9 ×10, <0.7 ×8, 1.5–1.9 ×7,
near-square ×1. **Kinfolk is a portrait-image publication** — 4:5 and 3:4 crops dominate where every
other site in this study is landscape-dominant.

**Motion:** the markup carries `page-transition` and `js-page-transition` classes — a fade between
pages. A fixed black subscribe bar sits at the bottom of the viewport.

### 4.7 Verdict

**Copy from Monocle:** the 1296px container; the 64px sticky header; the 13px uppercase nav; the
section bar with pipe rules; **vertical hairline rules as column gutters**; one accent colour used
as a block rather than as text; an illustration used where a photograph would be expected; the
reading-time meta; the explicit `SPONSORED BY` label; the 4:3 card.

**Copy from Kinfolk:** the four-colour palette; all-weight-400 typography; negative letter-spacing
on display sizes (−0.3px to −0.5px); the 50px/52px two-line uppercase hero on white; **one image at
22% of the viewport width**; portrait 4:5 and 3:4 crops; the page-transition fade; 21 type
combinations as a hard ceiling.

**Do not copy:** white text over a pale image with no scrim; a 54px header with a single hamburger
(no destination site can survive that); 15px body copy; a fixed subscribe bar over the content.

---

## 5. Time Out and AFAR — city guides with commercial placement

Measured: <https://www.timeout.com/> · <https://www.afar.com/>

### 5.1 Time Out — type

Families: **Franklin Gothic** (1025), Arial (28). One grotesque, no serif.

**25 combinations.**

| Role | Size / line-height | Weight | Letter-spacing | Count |
| --- | --- | --- | --- | --- |
| **Card headline** | **25px / 32.5px** | 500 | −0.125px | 63 |
| Body / deck | 20px / 34px | 400 | — | 38 |
| Body | 16px / 24px | 400 | — | 24 |
| Bold sub-head | 20px / 26px | 800 | — | 23 |
| Big headline | 31px / 37px | 800 | — | 13 |
| Label | 12px / 18px, uppercase | 500 | — | 10 |
| Display | 48px / 52px | 800 | −0.1px | 4 |
| Display alt | 39px / 46.8px | 600 | −0.1px | 2 |
| Heavy headline | 31px / 37.2px | **850** | −0.155px | 2 |

The system is a single-size headline (25px, 63 uses) plus a heavy 48px display. It works, and it is
the most *efficient* system measured — but the all-grotesque voice is why it reads as a listings
site rather than a magazine.

### 5.2 Time Out — colour, layout, navigation

Colours: #000000 (530), **`rgb(0,0,238)` ×217 (unstyled default link blue — a serious defect)**,
#1A1A1A (158), #FFFFFF (67), #ECECEC (42), **#E1192C ×33 (the red)**, #B8B8B8, #7D7D7D, #FAFAFA.
Backgrounds: white ×31, **#E1192C ×13**, #1A1A1A ×5, #B8B8B8 ×4, black ×2, #F4F4F4.

Layout: container **1102px** (5 instances), 1440px full-bleed, 1150px, 300px, 518px.

**Header: 121px, `position: relative` — it does not stick.** Row one: the logotype, a WORLDWIDE
selector with a globe icon and chevron, three centre items (EXPLORE CITIES with a red active
underline, TIME OUT MARKETS, SHOP), then SUBSCRIBE, a search icon and a hamburger. Row two: a **red
category bar** (NEWS, THINGS TO DO, …).

**Hero:** full-bleed 1434 × 807 (16:9) with a dark scrim, a **48px weight-800 white headline** set
bottom-left, a red pill CTA, and a city-selector pill ("Paris") plus a bordered "…over All Cities"
pill at the right.

**Imagery: 74 images.** Aspect ratios: **4:3 ×69**, 1.5–1.9 ×5. Cards 544 × 408 and 141 × 106. A
four-column card row sits directly under the hero.

### 5.3 AFAR — type

Families: **cambon** (945, a serif), **Inter** (191), **ayer** (15, a display serif), Arial/Helvetica.

**27 combinations.**

| Role | Size / line-height | Weight | Letter-spacing | Count |
| --- | --- | --- | --- | --- |
| **Body and headline** | **22px / 27.06px** | **300** | — | **90** |
| Label | 13px / 19.5px | 500 | — | 36 |
| Wide label | 13px / 19.5px, uppercase | 500 | 1px | 25 |
| Italic body | 15px / 18.45px, italic | 400 | — | 22 |
| Label | 12px / 18px, uppercase | 500 | — | 17 |
| **Display** | **40px / 40px** | 400 | **2px** | 12 |
| Airy label | 14px / **35px**, uppercase | 500 | — | 11 |
| Sub-head | 25px / 30px | 300 | 0.08px | 5 |
| Large | 43px / 57.62px | 500 | −0.41px | 1 |
| Large alt | 35.83px / 48.02px | 500 | −0.41px | 1 |

**One 22px weight-300 serif size carries 90 elements.** AFAR is the only site in the study whose
*body* size is also its headline size, and it works because the weight is 300 and the face is a
serif. The 14px/35px label — a 14px uppercase string on a 35px line-height — is a distinctive
airy-label device.

### 5.4 AFAR — colour, layout, hero

Colours: #000000 (693), **#EC0000 ×228 (red, used on 228 elements)**, #FFFFFF (125),
**#243A54 ×92 (navy)**, **#4D94DB ×72 (blue)**, #333333, #141414.
Backgrounds: white ×18, #F7F7F7 ×8, **#243A54 ×6**, #E0DDDD ×4, **#F9F2E8 ×2 (warm cream)**,
#F5F3F2, **#EAF3FF** (pale blue), #EEEEEE.

Layout: no global max-width — percentage columns inside 402px / 432px / 800px / 330px containers.
The structural device is a pair of modules: **`TwoColumnContainer7030`** and
**`TwoColumnContainer3070`**, used five times on the homepage.

**Navigation:** 8 items, **each with a chevron** (so every item is a dropdown): DESTINATIONS, TRIP
IDEAS, TRAVEL TIPS, NEWS, HOTELS, JOURNEYS, PODCASTS, MAGAZINE. Set in a **serif at 13px uppercase
with letterspacing** — the only site in the study to set its nav in a serif. A hairline rule sits
beneath. No search input was found in the header.

**The hero is the best single idea in this study:**

1. A **photo mosaic**: eight photographs at mixed aspect ratios (3:2, 4:3, 1:1, 16:9) tiled
   edge-to-edge with **no gutters** into a single 840 × 470 rectangle.
2. A **45°-rotated square badge** overlapping the mosaic at its right edge, white ground, black
   uppercase text, with the year in red: "WHERE TO GO IN 2027".
3. A 321px right-hand column: a 3:2 image with a **tiny uppercase photo credit beneath it**, then two
   22px weight-300 serif headlines separated by a hairline.

**Imagery: 96 images.** Aspect ratios: 1.2–1.5 ×54, 1.5–1.9 ×22, ≥1.9 ×18. Sizes 840 × 470,
387 × 265, 267 × 183, 320 × 192. **All `object-fit: fill` — a defect.**

### 5.5 Verdict

**Copy from Time Out:** the single 25px card headline as the workhorse; the 4:3 card at 544 × 408;
the red category bar under the header; the city-selector pill; the 1102px container as a
narrower, denser option for listing pages.

**Copy from AFAR:** the mosaic hero; the rotated diamond badge; the 22px weight-300 serif as a
single body-and-headline size; the 40px/40px display with 2px tracking; the airy 14px/35px label;
**photo credits under images**; the serif uppercase nav; the 70/30 and 30/70 two-column modules;
the warm cream #F9F2E8 surface.

**Do not copy:** Time Out's 217 unstyled `rgb(0,0,238)` links; Time Out's non-sticky header;
AFAR's `object-fit: fill`; AFAR's lack of a global container width.

---

## 6. Airbnb and Booking.com — photo-first listing presentation

Measured: <https://www.airbnb.com/s/Noosa-Heads--QLD--Australia/homes> (redirected to `.co.uk`) ·
<https://www.booking.com/searchresults.html?ss=Noosa+Heads&checkin=2026-12-18&checkout=2026-12-21&group_adults=2&no_rooms=1>

### 6.1 Airbnb

**Type:** one family — **Airbnb Cereal VF**, a variable font — across 690 elements. Only two
combinations were visible in the loaded state: 14px/18px weight 400 (40 elements) and 14px/18px
weight 500 (7). The system is deliberately minimal: **one size, two weights.**

**Colour:** **#222222** (673 elements — the text colour, not black), #FFFFFF (9),
**#FF385C** (4, the brand red), **#6C6C6C** (4, secondary text). Backgrounds: **#EBEBEB ×142**
(skeleton placeholders), #FFFFFF, #F2F2F2, **#DA1249**, #E5E3DF, #F7F7F7. **Six colours.**

**Layout:** container `max-width: 1440px` with `padding: 12px 48px`; a 1232px container with 48px
padding; a 1600px container. At 1440 the content area is **1330px**.

**Header: 152px, `position: sticky`.** The logotype left; a **pill search bar** centred with three
segments and a **48px circular red submit button**; "Become a host", an avatar and a hamburger right.

**Filter rail:** chips **34px tall, `border-radius: 24px`, `1px solid #DDDDDD`, 24px apart**.

**Results layout — the part worth copying:**

- A **two-column card grid** in a 631px pane: card images **302 × 222 (aspect 1.36)** with
  **`border-radius: 12px`** and a **24px gutter**.
- A **map pane 652px wide, `border-radius: 12px`**, beside it, separated by a 24px gap.
- **Four metadata lines per card** beneath the image, plus a small badge at the top-right of the
  image.

### 6.2 Booking.com

**Type:** a **system font stack** (`Avenir Next, system-ui, -apple-system, Segoe UI, Roboto,
Helvetica, Arial`) across 440 elements. **8 combinations** — the fewest of any site measured:
14px/20px w400 (41), 12px/18px w400 (16), 14px/20px w500 (7), 14px/20px w700 (5), 16px/24px w500 (3),
12px/14px w400 (3), 20px/28px w700 (1).

**Colour:** **#1A1A1A** (335), #FFFFFF (100), **#595959** (15), **#006CE4** (7, the blue),
#0A75C2, #383838. Backgrounds: #FFFFFF, **#F5F5F5**, #595959, **#FFB700 ×2 (gold)**,
**#006CE4 ×2**, **#003B95 (the navy header)**, #E7E7E7, #F7F7F7.

**Layout:** container **1140px** with 16px and 32px padding variants; 1100px, 1110px, 1000px, 948px.

**Header: 124px, `position: static`, background #003B95.** Row one: logotype, currency, flag, help,
"List your property", Register and Sign in as white buttons. Row two: **seven product items with
icons** — Stays (active, with a white outline pill), Flights, Flight + Hotel, Car rental, Cruises,
Activities, Transfers.

**Search bar:** three segments, each with a **small grey label above a bold value** (destination with
a search icon, dates with a calendar icon, occupancy with a person icon), a **#006CE4 "Search"
button** at the right, and — the distinctive detail — **a 2px #FFB700 gold border around the entire
bar**.

**Below the results:** a List/Grid toggle as pills, a map with a "Show on map" button, and a **flat
taxonomy link row of 14 items** — Countries · Regions · Cities · Districts · Airports · Hotels ·
Places of interest · Holiday Homes · Apartments · Resorts · Villas · Hostels · B&Bs · Guest Houses.
That row is the cheapest, most effective IA-at-scale device measured.

**Footer:** five columns (Support, Discover, Terms and settings, Partners, About) on #F5F5F5.

### 6.3 Verdict

**Copy from Airbnb:** the two-column grid + map split; the 24px gutter; the 12px radius **on
transactional cards only**; the 34px pill filter chips with a 1px #DDDDDD border; one type size and
two weights; a six-colour palette with #222222 rather than black; the three-segment pill search bar.

**Copy from Booking.com:** the label-above-value search segments; the flat taxonomy link row; the
List/Grid toggle; the explicit icon-plus-label product nav; the 1140px container as the narrow
"utility" width.

**Do not copy:** Booking's 124px static header; Booking's seven-product nav (we have one product);
Airbnb's 152px header.

---

## 7. Lonely Planet — guide IA at scale

Measured: <https://www.lonelyplanet.com/>

### 7.1 Type — five families, one of them a mono

**ABC Monument Grotesk** (752), **ABC Monument Grotesk Mono** (208), **American Grotesk** (54),
**ABC Arizona Flare** (18), **American Grotesk Compressed** (5).

**27 combinations.**

| Role | Size / line-height | Weight | Letter-spacing | Count |
| --- | --- | --- | --- | --- |
| Label | 12px / 13.8px, uppercase | 400 | 0.36px | 81 |
| Label | 14px / 16.1px, uppercase | 400 | 0.42px | 53 |
| **Card headline** | **24px / 27.6px** | **700** | — | **49** |
| Body | 16px / 24px | 400 | — | 33 |
| Wide label | 16px / 18.4px, uppercase | 400 | 0.64px | 16 |
| Section heading | 48px / 55.2px | 700 | — | 5 |
| Display | 58px / 58px, uppercase | 900 | — | 4 |
| **h1** | **88px / 88px, uppercase** | **900** | — | 1 |
| Eyebrow | 32px / 36.8px, uppercase | 400 | — | 1 |
| Eyebrow alt | 36px / 41.4px, uppercase | 400 | — | 1 |

The 88px/88px weight-900 uppercase h1 is set in **American Grotesk Compressed** — a condensed
grotesque used for exactly one element. That is the poster voice, and it is used once.

### 7.2 Colour — authored in OKLCH

| Value | Hex | Count | Role |
| --- | --- | --- | --- |
| `oklch(0.26 0.0103 229.34)` | **#1F2528** | 893 text / 20 background | Primary text *and* primary dark surface |
| `oklch(0.96 0 0)` | **#F2F2F2** | 12 | Header and light surfaces |
| `oklch(0.89 0.0042 91.45)` | **#DCDBD8** | 5 | Warm light grey |
| `oklch(0.5 0 0)` | **#636363** | 26 | Mid grey |
| `oklch(0.87 0.0481 125.63)` | **#CCDAB8** | 1 | Sage green |
| `oklch(0.44 0.1928 261.11)` | **#0046BA** | 1 | Strong blue |
| `oklch(0.82 0.1446 336.15)` | **#FE9EE7** | 1 | Pink |
| — | #346E4A | 2 | Green |
| — | #3860BE | 1 | Blue |
| `oklab(0.26 -0.0067 -0.0078 / 0.2)` | — | 4 | 20% scrim |

**One colour (#1F2528) does 893 text elements and 20 backgrounds.** That is the tightest
colour discipline of any large site measured.

### 7.3 Layout, header, hero

- Containers: **600px** (4), 768px, 896px, 576px, 512px. Narrow, module-sized.
- **Header: 74px, `position: relative`, background #F2F2F2.** Six nav items (DESTINATIONS, BOOKS,
  TRIPS, TRAVEL ADVICE, BEST IN TRAVEL, APP), then a search icon, CART and SIGN IN — separated by
  **vertical hairline dividers**. Search is a **link to `/search`**, not an input.
- **Hero:** `min-h-[524px]`, rendering 849px. A full-bleed 1425 × 849 image under a **dark scrim**,
  with:
  - a **32px uppercase eyebrow** ("28 BEST MARKETS TO VISIT");
  - an **88px/88px weight-900 uppercase condensed h1** in white, 854px wide;
  - **a sage-green panel carrying the deck** in dark text — the standfirst sits in a coloured box,
    not on the photograph.

### 7.4 Imagery

**52 images.** Aspect ratios: **near-square 0.9–1.2 ×26**, 1.2–1.5 ×23, 1.5–1.9 ×3.
Sizes: 1425 × 849 and 1425 × 888 (full-bleed), 653 × 580, 318 × 264, 318 × 265, 318 × 236, 318 × 291.
All `object-fit: cover`, all `border-radius: 0`.

### 7.5 Verdict

**Copy:** the one-colour-does-everything discipline; the 24px weight-700 card headline as the
workhorse (49 uses); the 12px/14px uppercase label system at two tracking values; the 88px
one-use poster headline; **the deck in a coloured panel rather than on the photograph**; vertical
hairline dividers in the header; narrow module containers.

**Do not copy:** the five-family type stack (we cannot afford it and do not need it); a search link
instead of a search input; the non-sticky header.

---

## 8. The current mynoosaheads build — what v4 is replacing

Measured: `http://localhost:3010/` (the v3 build), 1440 × 900.

This is the baseline the owner rejected. The numbers explain why.

| Measure | v3 (current) | Nearest good reference |
| --- | --- | --- |
| Type families in use | Inter 256, Caveat 6, **Fraunces 2** | Monocle: one serif carries 1638 elements |
| Distinct type combinations | **34** | Kinfolk 21, Visit Noosa 20, CNT 28 |
| Display face on the h1 | **Inter**, 52px, weight 500, letter-spacing 9.36px (0.18em) | CNT: Freight 40px serif |
| Distinct text colours | **12** greens | Kinfolk 4, Monocle 6 |
| Distinct container widths | **10** (1152, 704, 686, 571, 512, 806, 623, 545, 590, 666) | Monocle 3, CNT 3, Visit Noosa 2 |
| **Images on the homepage** | **7** | Visit Noosa 29, CNT 32, Kinfolk 65, LP 52, Time Out 74, AFAR 96, Monocle 125 |
| Homepage document height | 4537px | Visit Noosa 6279, Kinfolk 15768 |
| Characters of copy | 2738 | Visit Noosa 7571, Monocle 12868 |
| Header | 73px sticky, `rgba(255,255,255,0.97)`, **2 links** | Monocle 64px, 5 links |
| Captions / credits | none | CNT 8 + 8 |

**The diagnosis.** v3 is not a rehash because it copied the old site; it is a rehash because it has
**no editorial voice and almost no pictures**. Seven images across a 4537px homepage is the whole
problem in one number. The serif that is already installed (Fraunces) is used on **two elements**.
The type system has drifted to 34 combinations. Ten different container widths means no grid. And
the h1 is a sans-serif at 52px with 0.18em of tracking — the exact treatment Visit Noosa uses, and
the one that reads as dated.

**v4 must invert this:** Fraunces becomes the primary voice (headlines *and* long-form body), Inter
is demoted to labels and chrome, the container count drops to three, the type-combination count
drops to 15, and the homepage image count rises from 7 to at least 24.

---

## 9. Cross-site comparison, and the decisions

### 9.1 Type scale, side by side

| Site | Workhorse headline | Body | Label | Display | Combos |
| --- | --- | --- | --- | --- | --- |
| Visit Noosa | 20px w700 uppercase | 16px / 14px | 12px uppercase, 0.15em | 48–56px uppercase, 0.15em | 20 |
| Condé Nast Traveller | **26px / 28.1px w600** (43×) | **18px / 27px w300** | 12px uppercase (94×) | 40px / 40px w600 | 28 |
| Monocle | **20px / 25px w400** (100×) | 20px / 25px | 13px uppercase (130×) | ~110px logotype | 37 |
| Kinfolk | **32px / 38px w400** (30×) | 15px / 20px | 13px / 17px | 50–60px w400 | **21** |
| Time Out | **25px / 32.5px w500** (63×) | 16px / 24px | 12px uppercase | 48px w800 | 25 |
| AFAR | **22px / 27px w300** (90×) | 22px / 27px w300 | 13px uppercase | 40px / 40px, ls 2px | 27 |
| Airbnb | 14px / 18px | 14px / 18px | — | — | 2 |
| Booking.com | 14px / 20px | 14px / 20px | 12px / 18px | 20px w700 | 8 |
| Lonely Planet | **24px / 27.6px w700** (49×) | 16px / 24px | 12px uppercase (81×) | 88px w900 uppercase | 27 |
| **v3 (current)** | 52px Inter w500, 0.18em | 14–16px | 11px uppercase | — | **34** |

**Every good editorial site has one headline size that carries the page** (43, 100, 30, 63, 90 or 49
uses). v3 has none.

### 9.2 Container width — the sites agree once you normalise

| Site | Declared | Content width at 1440 |
| --- | --- | --- |
| Condé Nast Traveller | 1600px, 64px padding | **1297px** |
| Monocle | 1296px | **1296px** |
| Kinfolk | 1296px | **1296px** |
| Visit Noosa | 1280px | 1280px |
| Time Out | 1102px | 1102px |
| Booking.com | 1140px | 1140px |
| Airbnb | 1440px, 48px padding | 1330px |

**Decision: 1296px.** Three of the four editorial references land on 1296–1297px of content at a
1440px viewport, and 1296 is the only value that is *declared* rather than derived. Visit Noosa's
1280 is 16px narrower and not worth the loss of a clean 12-column division.

### 9.3 Image aspect ratios

| Site | Dominant ratio | Second | Portrait? |
| --- | --- | --- | --- |
| Condé Nast Traveller | 16:9 (20) | 1:1 (12) | no |
| Monocle | 4:3 (63) | near-square (36) | some (24) |
| Kinfolk | **0.7–0.9 portrait (39)** | ≥1.9 (10) | **yes, dominant** |
| Time Out | 4:3 (69) | 1.5–1.9 (5) | no |
| AFAR | 1.2–1.5 (54) | 1.5–1.9 (22) | no |
| Lonely Planet | near-square (26) | 1.2–1.5 (23) | no |
| Visit Noosa | 1.2 (49, mega-menu) | 1.5 (26, filmstrip) | no |
| **v3** | 4:3 (6) | 2.56 (1) | no |

**Decision: 4:3 is the default card ratio** (Monocle 63, Time Out 69 — the two highest counts in the
study), **16:9 for full-bleed heroes and wide cards**, and **4:5 for a tall-card variant**, because
Kinfolk proves a portrait grid reads as more expensive than a landscape one and no other site in the
study offers it. **One ratio per grid, always.**

### 9.4 Header behaviour

| Site | Height | Position | Collapses? | Top-level items |
| --- | --- | --- | --- | --- |
| Visit Noosa | 143px | fixed | yes, to 91px, white | 7 + search + cart |
| Condé Nast Traveller | 245px | fixed | no | 3 rows, 13 links |
| Monocle | 64px | sticky | no | 3 + 5 utilities |
| Kinfolk | 54px | fixed | no | 1 (hamburger only) |
| Time Out | 121px | **relative** | no | 3 + 10 in a second row |
| AFAR | — | — | — | 8, all dropdowns |
| Airbnb | 152px | sticky | no | — |
| Booking.com | 124px | **static** | no | 7 products |
| Lonely Planet | 74px | relative | no | 6 + 3 utilities |
| **v3** | 73px | sticky | no | **2** |

**Decision: 64px, sticky, transparent over a hero and white after 80px of scroll.** Monocle's 64px
is the only height in the table that is both compact and legible. Visit Noosa's 143px→91px collapse
is elegant but 143px is a quarter of a laptop viewport; Condé Nast Traveller's 245px is a newspaper
and we are not one. **Six top-level items** — between Visit Noosa's 7 and Monocle's 3.

### 9.5 Where the sites disagree, and what v4 does

| # | Question | The disagreement | v4 decision | Why |
| --- | --- | --- | --- | --- |
| 1 | Serif or sans for headlines? | CNT, Monocle, Kinfolk, AFAR use a serif. Visit Noosa, Time Out, Booking use a sans. | **Serif** | Four of the five sites that read as expensive use a serif. The two that read as transactional do not. v3 already ships Fraunces and uses it twice. |
| 2 | Body size | Visit Noosa 14px, Kinfolk 15px, CNT 16–18px, Monocle 20px, AFAR 22px | **18px / 28px, weight 400** | 14px is why Visit Noosa's destination copy feels thin. 22px is too large for a site with this much content. 18px is CNT's gallery setting, the best-measured long-form value. |
| 3 | Uppercase letter-spacing | Visit Noosa 0.15em everywhere; CNT 0.03–0.13em; Monocle ~0.05em | **0.15em on labels (11–13px) only; never on display type** | Visit Noosa's rule is the most consistent in the study and it is what makes its labels cohere. Its application to 48px headings is what dates it. |
| 4 | Image corner radius | 0px on all seven editorial sites; 12px on Airbnb | **0px editorial, 12px on stay-booking cards only** | Seven against one. The 12px radius is a transactional signal; using it on editorial images would make the site look like a booking engine. |
| 5 | Hero: text over image, image only, or text beside? | CNT/LP/Time Out overlay; Visit Noosa homepage is image-only; Kinfolk sets text beside | **Homepage: image-only. Destination: text over image with a scrim. Editorial: text beside.** | Three different jobs. The owner's reference is right about the homepage. Overlaying a headline on a hero is right when the page has a subject. |
| 6 | Scrim | Visit Noosa destination: flat `black/20`. Visit Noosa stay: `from-black/40 to-transparent` over the top half. CNT: `black/25`. LP: heavy dark. Kinfolk: **none** | **Gradient, `from-black/55 to-transparent`, bottom half, whenever text sits on an image** | Kinfolk's no-scrim choice fails contrast on pale photographs. Visit Noosa's two variants show the right instinct (protect the text, leave the picture clean) but 20% is too weak for 18px white text. |
| 7 | Captions and credits | CNT: caption + credit on every image. AFAR: tiny credit under the hero. Visit Noosa: none. | **Mandatory on every image** | It is the cheapest available signal of editorial seriousness, it is legally sound, and no competitor in the destination set does it. |
| 8 | Number of colours | Kinfolk 4, Monocle 6, Airbnb 6, CNT ~8, Visit Noosa 14 declared, v3 12 | **9** | Fewer colours is the strongest single lever on perceived quality in this dataset. |
| 9 | Sticky header | Visit Noosa, Monocle, Kinfolk, Airbnb sticky. Time Out, LP, Booking not. | **Sticky** | A destination site is browsed by scrolling through many sections; losing the nav costs more than the pixels do. |
| 10 | Image hover | Visit Noosa `scale-105` over 1000ms. Monocle, Kinfolk: none. | **1.05 over 1000ms, cards only, never the hero** | It is the only motion in the study that reads as deliberate rather than decorative, and 1000ms is slow enough to feel expensive. |
| 11 | Container count | v3 has 10; Monocle 3; CNT 3; Visit Noosa 2 | **3: 1296 (page), 856 (wide module), 640 (text)** | Ten container widths is the clearest symptom of no grid. |
| 12 | Nav type size | Visit Noosa 11px; Monocle 13px; Time Out 13px; CNT 11px; LP 12–14px | **13px, weight 500, uppercase, 0.08em** | 11px is below comfortable reading size and is the most-cited reason Visit Noosa's nav feels dated. |

---

## 10. THE SPEC — mynoosaheads.com v4 design system

**This section is normative.** Build lanes implement it; deviations require a written note in the
PR. Every value is stated in px and rem (16px root).

### 10.1 Type system

#### 10.1.1 Faces

| Token | Family | Role | Status |
| --- | --- | --- | --- |
| `--font-display` | **Fraunces** (variable; use the `opsz` axis) | All headlines, all long-form body, all pull quotes, all numerals in display contexts | already loaded via `next/font/google` in `src/app/layout.tsx` |
| `--font-body` | **Inter** | Navigation, labels, eyebrows, buttons, form controls, metadata, filter chips, prices | already loaded |
| `--font-accent` | **Caveat** | Handwritten accent — **maximum one instance per page** | already loaded |

All three are SIL OFL 1.1. **No new font dependency.** The change is not which fonts are loaded; it
is which font is allowed to speak.

**Rule T1.** Fraunces is the default. `font-family: var(--font-body)` may appear only on: nav,
labels/eyebrows, buttons, inputs, chips, prices, badges, pagination, breadcrumbs, and the footer
link lists. Anywhere a sentence is read for meaning, it is Fraunces.

**Rule T2.** Caveat appears at most once per page, at token `A1` (28px), and only in one of these
positions: an eyebrow above an h1; a signature under a pull quote; a caption flourish on the
homepage hero. Never in navigation, never in a card, never twice in a section.

**Rule T3.** Fraunces `font-variation-settings` must set `opsz` to match the size: `opsz` 9–14 for
body sizes, 14–32 for headline sizes, 32–144 for display sizes. This is what gives a variable serif
its print quality and it is free.

#### 10.1.2 The scale — 15 sizes, and no others

| Token | px | rem | Line-height | Weight | Letter-spacing | Case | Face | Used for |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `D0` | 88 | 5.5 | 0.95 (84px) | 400 | −0.02em | — | Fraunces | Homepage hero statement. **Once per site.** |
| `D1` | 56 | 3.5 | 1.0 | 400 | −0.02em | — | Fraunces | Destination and section h1 |
| `D2` | 40 | 2.5 | 1.05 | 400 | −0.015em | — | Fraunces | Section h2; article h2 |
| `D3` | 32 | 2.0 | 1.15 | 400 | −0.01em | — | Fraunces | Pattern heading; lead story headline |
| `H1` | **26** | 1.625 | 1.15 | 400 | −0.005em | — | Fraunces | **Card headline — the workhorse** |
| `H2` | 22 | 1.375 | 1.25 | 400 | 0 | — | Fraunces | Feature headline; three-up text heading |
| `B1` | 20 | 1.25 | 1.5 | 300 | 0 | — | Fraunces | Lead paragraph, standfirst, deck |
| `B2` | **18** | 1.125 | 1.556 (28px) | 400 | 0 | — | Fraunces | **Body copy** |
| `B3` | 15 | 0.9375 | 1.5 | 400 | 0 | — | Fraunces | Card body, dense list copy |
| `C1` | 14 | 0.875 | 1.43 | 400 | 0.01em | — | Fraunces | Image caption |
| `C2` | 12 | 0.75 | 1.33 | 400 | 0.02em | — | Fraunces | Photo credit |
| `L1` | 12 | 0.75 | 1.0 | 500 | **0.15em** | uppercase | Inter | Eyebrow, section label |
| `L2` | 11 | 0.6875 | 1.0 | 500 | **0.15em** | uppercase | Inter | Micro label, badge, card meta |
| `N1` | 13 | 0.8125 | 1.0 | 500 | 0.08em | uppercase | Inter | Primary navigation |
| `A1` | 28 | 1.75 | 1.0 | 400 | 0 | — | Caveat | Handwritten accent, once per page |

**Rule T4.** These 15 sizes are the complete set. A build-lane check must assert that no computed
`font-size` outside this list appears in the rendered DOM. (v3 has 34 combinations; Kinfolk has 21;
this is the target.)

**Rule T5.** Weights are restricted to **400** (Fraunces body and display), **300** (Fraunces lead
only), and **500** (Inter labels only). **No 600, 700, 800 or 900 anywhere.** Kinfolk uses weight
400 on 100% of its type and it is the most elegant site in the study; v3's 500-weight Inter h1 is
part of what reads as generic.

**Rule T6.** Italic is permitted on `D3`, `H1`, `H2`, `B1` and `B2` only, and only for
emphasis inside a sentence (a place name, a work title, a qualification) — the way Condé Nast
Traveller sets *Pride and Prejudice* inside a headline. Never a whole headline in italic.

**Rule T7.** Numerals in cards (prices, ratings, distances, counts) use
`font-variant-numeric: tabular-nums`.

**Rule T8.** Uppercase is permitted only at `L1`, `L2` and `N1`, and always with the stated
letter-spacing. **Never uppercase a `D*` or `H*` token.** (Visit Noosa uppercases its 48px
display type with 0.15em tracking; that is the specific thing to leave behind.)

#### 10.1.3 Fluid behaviour

Desktop values above apply at ≥1280px. Below that, scale with `clamp()`:

```css
--text-D0: clamp(3.25rem, 2.2rem + 4.4vw, 5.5rem);   /* 52 → 88 */
--text-D1: clamp(2.25rem, 1.8rem + 2.0vw, 3.5rem);   /* 36 → 56 */
--text-D2: clamp(1.75rem, 1.5rem + 1.1vw, 2.5rem);   /* 28 → 40 */
--text-D3: clamp(1.5rem,  1.35rem + 0.7vw, 2rem);    /* 24 → 32 */
--text-H1: clamp(1.375rem, 1.3rem + 0.35vw, 1.625rem);/* 22 → 26 */
--text-H2: clamp(1.25rem, 1.2rem + 0.2vw, 1.375rem); /* 20 → 22 */
--text-B1: clamp(1.0625rem, 1.05rem + 0.15vw, 1.25rem); /* 17 → 20 */
--text-B2: 1.125rem;  /* 18px fixed — body never shrinks */
--text-B3: 0.9375rem; /* 15px fixed */
```

**Rule T9.** `B2` (18px) and `B3` (15px) are fixed. Body copy does not shrink on mobile; only
display and headline tokens are fluid.

### 10.2 Colour system

**Nine colours. Nothing else.**

| Token | Hex | Role | Contrast on #FFFFFF |
| --- | --- | --- | --- |
| `--surface-0` | **#FFFFFF** | Page ground | — |
| `--surface-1` | **#F4F8F7** | Tinted band ground, card ground on a tinted band | — |
| `--surface-2` | **#E0EFEC** | Strong tint, hover ground, active chip | — |
| `--ink-900` | **#0A1F1B** | Body text, headlines | 17.4:1 |
| `--ink-700` | **#26383B** | Secondary text, captions | 12.6:1 |
| `--ink-500` | **#546D69** | Metadata, credits, disabled | 6.1:1 |
| `--rule` | **#D6E2DD** | Hairlines, borders, dividers | — |
| `--brand-700` | **#2F8074** | Links, interactive accent, focus ring | 4.8:1 |
| `--brand-900` | **#0E4A41** | Display accent, dark-band ground alternative | 10.2:1 |
| `--accent-amber` | **#B8742A** | **Maximum one instance per page** | 4.6:1 (graphic only) |

Plus one dark band colour, used only by pattern `P11`:
`--ink-950` **#050F0D** (ground) with `--surface-0` text.

**Rule C1.** These map onto the existing `paper-*`, `ink-*` and `eucalyptus-*` ramps in
`src/app/globals.css` — `#F4F8F7` is `--paper-100`, `#E0EFEC` is `--paper-300`,
`#0A1F1B` is `--ink-900`, `#26383B` is `--ink-700`, `#546D69` is `--ink-500`,
`#D6E2DD` is `--ink-200`, `#2F8074` is `--eucalyptus-700`, `#0E4A41` is
`--eucalyptus-900`, `#050F0D` is `--ink-950`. **No new hex values are introduced.** What
changes is that the *count* is capped at nine and the three alias ramps
(`eucalyptus`/`ocean`/`rainforest`) must be collapsed to one in v4 code.

**Rule C2.** Colour is never the only indicator. Every state that uses colour also uses a label, an
icon, a rule or a position change. (This is a standing requirement, not a preference.)

**Rule C3.** `--accent-amber` appears at most once per page and never on body text. The existing
rule in `globals.css` ("amber appears ONCE only") is retained.

**Rule C4.** Hairlines are `1px solid var(--rule)`. There are no box-shadows on editorial
components. Shadows are permitted only on: the sticky header after scroll, the mega-menu panel, the
search overlay, and the map pane.

**Rule C5.** A photograph may not be tinted, duotoned or overlaid with a brand colour, except for
the scrims defined in §10.6.

> **Flagged for the owner (§13.1).** The four most elegant surfaces in this study are warm or
> tinted: Kinfolk `#DBDED5`, Visit Noosa `#E0D9CE`, Condé Nast Traveller `#FDFDF6`, AFAR
> `#F9F2E8`. The current palette is constrained to white + blue-green by a standing directive
> recorded in `src/app/globals.css`. This spec works inside that constraint using
> `--surface-1` (`#F4F8F7`) where a warm neutral would otherwise sit. **Adding one warm neutral
> (`#F7F5F0`) is the single highest-leverage change available and it is a decision for the owner,
> not the build lane.**

### 10.3 Layout

#### 10.3.1 Container and grid

| Token | Value | Notes |
| --- | --- | --- |
| `--container-page` | **1296px** | Page container. At 1440px viewport this leaves **72px** side margins. |
| `--container-wide` | **856px** | 8 of 12 columns — wide module, hero text block |
| `--container-text` | **640px** | 6 of 12 columns — intro and long-form text |
| `--gutter` | **24px** | Grid gutter, 12 columns |
| `--gutter-text` | **40px** | Gutter between text columns (measured on Visit Noosa's three-up) |
| `--margin-sm` | 20px | ≤ 639px viewport |
| `--margin-md` | 40px | 640–1279px |
| `--margin-lg` | 72px | ≥ 1280px (falls out of the container) |

**Rule L1.** Exactly three container widths exist. (v3 has ten.)

**Rule L2.** Column widths at 1296px with a 24px gutter (`(1296 − 11 × 24) ÷ 12 = 86px`):

| Span | Width |
| --- | --- |
| 3 cols | 306px |
| 4 cols | 416px |
| 5 cols | 526px |
| 6 cols | 636px |
| 8 cols | 856px |
| 9 cols | 966px |
| 12 cols | 1296px |

**Rule L3.** The grid is 12 columns at ≥1024px, 6 at 640–1023px, 1 at <640px. Gutters stay 24px
except at <640px where they become 16px.

#### 10.3.2 Spacing scale

**Only these values may be used for padding, margin and gap:** 4, 8, 12, 16, 20, 24, 32, 40, 48,
64, 80, 120, 160.

**Rule L4.** Section vertical padding is one of exactly three values:

| Token | Value | Used by |
| --- | --- | --- |
| `--pad-section` | **80px** | Default section padding (Visit Noosa `.section--medium`) |
| `--pad-section-lg` | **120px** | Hero-adjacent, closing CTA, dark band (Visit Noosa `.section--large`) |
| `--pad-section-sm` | **48px** | Compact bands, the breadcrumb strip |

**Rule L5.** Text measure: **640px maximum** for intro and body blocks (≈62 characters at 18px
Fraunces); **856px maximum** for a standfirst. Never wider.

**Rule L6.** Vertical rules are permitted as column separators (Monocle uses them as gutters) and
must be `1px solid var(--rule)`. When a grid uses vertical rules, the gutter is 0 and the rule is
centred in a 24px gap.

### 10.4 Image system

#### 10.4.1 Aspect ratios — six, named, and one per grid

| Token | Ratio | Rendered at 1296px | Used by | Evidence |
| --- | --- | --- | --- | --- |
| `--ar-hero` | **16:9** | 1296 × 729 | Full-bleed hero, wide banner | CNT 1297 × 730; Time Out 1434 × 807; LP 1425 × 849 |
| `--ar-hero-tall` | **3:2** | 1296 × 864 | Full-bleed hero when the subject is vertical | Visit Noosa 1800 × 1350 source; LP 1425 × 888 |
| `--ar-card` | **4:3** | 306 × 230 (3 cols) / 416 × 312 (4 cols) | Default card | Monocle 300 × 225 (63×); Time Out 544 × 408 (69×) |
| `--ar-card-wide` | **16:9** | 416 × 234 (4 cols) | Collection card, filmstrip slide | Visit Noosa `pt-[55%]` = 1.82 |
| `--ar-card-tall` | **4:5** | 416 × 520 (4 cols) | Tall card grid | Kinfolk 292 × 393 (0.74), 324 × 425 (0.76) |
| `--ar-square` | **1:1** | 416 × 416 | Avatar, badge, square module | Visit Noosa `pt-[100%]`; CNT 466 × 466 |

**Rule I1.** One aspect ratio per grid. Mixing ratios inside a grid is prohibited, with one
exception: the `P02 Hero Mosaic` pattern, which is a deliberate mosaic.

**Rule I2.** `border-radius: 0` on every image except stay-booking cards, which use **12px**
(Airbnb's measured value). No other radius is permitted on an image.

**Rule I3.** `object-fit: cover` always, with a per-image focal point. `object-fit: fill` is
prohibited (AFAR and parts of Condé Nast Traveller have this bug; we will not).

**Rule I4.** Crop by focal point, not centre. Every image record carries `focalX` and `focalY` in
0–1 (Visit Noosa's imgix `fp-x`/`fp-y` pattern). Default 0.5 / 0.5.

**Rule I5.** Srcset breakpoints are exactly **1800 / 1200 / 992 / 768 / 576w** (Visit Noosa's set),
with `sizes` declared per slot.

**Rule I6.** Minimum rendered width for a full-bleed image at a 1440px viewport is 1800px natural
width. (Visit Noosa serves a 700 × 466 natural image into an 853 × 597 slot; that is the defect to
avoid.)

#### 10.4.2 Image counts per page — minimums

| Page type | v3 | v4 minimum | Reference range |
| --- | --- | --- | --- |
| Homepage | 7 | **24** | Visit Noosa 29, CNT 32, Kinfolk 65, LP 52, Time Out 74, AFAR 96, Monocle 125 |
| Destination page | — | **14** | Visit Noosa 8 (too few), Kinfolk 65 |
| Where to stay | — | **18** | Visit Noosa /stay 26 |
| Editorial / guide article | — | **8** | CNT article 8 (all captioned) |

**Rule I7.** A page that cannot reach its minimum image count does not ship. Content is the
constraint, not the layout.

#### 10.4.3 Captions and credits — mandatory

Every image carries both, as two separate typed elements:

| Element | Token | Colour | Margin-top |
| --- | --- | --- | --- |
| Caption | `C1` (14px / 20px, Fraunces 400, 0.01em) | `--ink-700` | 8px |
| Credit | `C2` (12px / 16px, Fraunces 400, 0.02em) | `--ink-500` | 4px |

**Rule I8.** The credit names the photographer or the source. It is not optional and it is not
hidden behind a hover. (Condé Nast Traveller has 8 captions and 8 credits on one article; Visit Noosa
has none; we beat the owner's reference here.)

**Rule I9.** Captions are omitted only on `P01`/`P02`/`P03` hero images and on stay-booking card
thumbnails. Credits are never omitted.

### 10.5 Navigation

| Element | Value |
| --- | --- |
| Header height | **64px** (Monocle) |
| Position | `sticky`, `top: 0` |
| Background | transparent over a hero; `--surface-0` with a `1px solid var(--rule)` bottom border after 80px of scroll |
| Transition | `background-color` and `border-color` over **300ms** (Visit Noosa `duration-300`) |
| Logo | SVG, **24px tall** (Visit Noosa: 142 × 24), left-aligned at the container edge |
| Top-level items | **6** |
| Nav type | `N1` — 13px, Inter 500, uppercase, 0.08em |
| Active item | a 2px `--brand-700` underline at the item's baseline, 4px below the text |
| Search | a 24px icon button, right of the nav |
| Primary CTA | one button, right-aligned, `--brand-700` ground, white text, 0px radius, 40px tall |
| Cart / saved | a 24px icon button |

**The six items:** Destinations · Stay · See & Do · Eat & Drink · What's On · Plan.

**Rule N1.** Hover opens a mega-menu after a **150ms** intent delay; leaving the header closes it
after **300ms**. Escape closes it. Focus is trapped while it is open.

**Rule N2.** Mega-menu panel: `--surface-0` ground, `padding: 40px`, `1px solid var(--rule)`
bottom border, `box-shadow: 0 8px 24px rgba(10,31,27,0.08)`, minimum height 320px. Inside: a
**4-column** grid of `--ar-card` (4:3) image cards at 306px each with a 24px gutter, plus one
856px text column of links at `B3`. (Visit Noosa uses 5 columns of 168 × 140 — too small to be
useful; 4 columns at 306px is the smallest size at which a destination photograph still reads.)

**Rule N3.** Search opens a **full-screen overlay**: `--surface-2` at 60% opacity with
`backdrop-filter: blur(24px)`, a **640px-wide, 64px-tall input** at `B1` (20px), 0px radius,
`1px solid var(--rule)`, and — the signature borrowed from Visit Noosa — a **giant low-opacity
typographic watermark** behind it: `font-size: 60vw; line-height: 0.75; font-weight: 400;
color: rgba(10,31,27,0.06)`, positioned `top: 5vw; right: 5vw`, `pointer-events: none`, set in
Fraunces. **The watermark is our own word or mark, never theirs.**

**Rule N4.** Mobile (<1024px): a 24px hamburger opens a full-screen panel with the six items at
`D3` (32px Fraunces), 48px between items, the search input at the top, and the CTA at the bottom.

**Rule N5.** Breadcrumbs appear on every page except the homepage, in the `--pad-section-sm`
(48px) tinted strip directly under the hero: `--surface-1` ground, `L2` type, `--ink-500`
separators, a 16px home icon. (Visit Noosa's strip measures 61px tall with `py-5` and
`bg-primary/10`.)

### 10.6 Scrims and overlays

| Token | Value | Used when |
| --- | --- | --- |
| `--scrim-hero` | `linear-gradient(to top, rgba(5,15,13,0.55) 0%, rgba(5,15,13,0.28) 45%, rgba(5,15,13,0) 100%)` | Text sits on the lower half of a hero image |
| `--scrim-nav` | `linear-gradient(to bottom, rgba(5,15,13,0.40) 0%, rgba(5,15,13,0) 100%)`, height 128px | Header is transparent over a hero |
| `--scrim-flat` | `rgba(5,15,13,0.20)` | Decorative only; **never under text** |

**Rule S1.** Any text on a photograph requires `--scrim-hero` or `--scrim-nav` and must still
measure **≥ 4.5:1** for body text and **≥ 3:1** for large text. (Visit Noosa's flat `black/20` and
Kinfolk's no-scrim both fail this.)

**Rule S2.** `--scrim-flat` is never used under text. It exists for the `P09 Filmstrip` top
gradient only.

### 10.7 Motion

| Interaction | Value | Source |
| --- | --- | --- |
| Card image hover | `transform: scale(1.05)`, **1000ms**, `cubic-bezier(0.2,0,0,1)` | Visit Noosa `group-hover:scale-105 duration-1000` |
| Hero image | **no hover effect** | — |
| Link hover | underline 1px, `text-underline-offset: 3px`, 150ms | — |
| Header background | 300ms | Visit Noosa `duration-300` |
| Mega-menu open | opacity 0→1 + `translateY(-8px)`→0, 200ms | — |
| Page transition | opacity fade, 200ms | Kinfolk `page-transition` |
| Carousel arrow | opacity 0.6→1, 150ms | — |
| Filter chip | background 150ms | — |
| Focus ring | 2px `--brand-700`, `outline-offset: 2px`, always visible | — |

**Rule M1.** Nothing animates on scroll except the header background. No parallax, no reveal-on-scroll
text, no counters.

**Rule M2.** `@media (prefers-reduced-motion: reduce)` disables the card zoom, the page transition
and the carousel autoplay. Everything else is instantaneous.

**Rule M3.** Carousel autoplay is off by default. Where a carousel exists, it is user-controlled and
shows its position.

### 10.8 Component inventory

| Component | Anatomy | Tokens |
| --- | --- | --- |
| `Button` | 40px tall, 0px radius, `L1` type, 20px horizontal padding | primary `--brand-700`/white; secondary `--surface-0`/`--ink-900` with 1px `--rule`; ghost text-only |
| `Card` | image (`--ar-card`) + `L2` meta + `H1` headline + `B3` body + `C1` caption + `C2` credit | 24px between image and text; 8px between meta and headline; 12px between headline and body |
| `CardWide` | as `Card` with `--ar-card-wide` | — |
| `CardTall` | as `Card` with `--ar-card-tall` | — |
| `StayCard` | 12px-radius image + `H2` name + `L2` distance + `B3` price + `L2` rating | the only component with a 12px radius |
| `Eyebrow` | `L1`, `--ink-500`, 12px below | — |
| `Rule` | `1px solid var(--rule)`, full container width | — |
| `Chip` | 34px tall, 24px radius, 1px `--rule`, `L2` type, 16px padding | Airbnb |
| `CarouselArrow` | 60 × 60, `--surface-0`, `border-radius: 50%`, 1px `--rule` | Visit Noosa |
| `Badge` | `L2`, `--surface-2` ground, 4px radius, 4px/8px padding | — |
| `Breadcrumb` | `L2`, `--ink-500`, 16px home icon, 8px separators | Visit Noosa |
| `Pagination` | `L1`, 40px targets, 24px gap | — |
| `MapPane` | 12px radius, `1px solid var(--rule)`, sticky | Airbnb |
| `TaxonomyRow` | `L2` links separated by `·`, 8px gaps, full container width | Booking.com |
| `PullQuote` | `D3` Fraunces italic, `--brand-900`, 1px `--rule` top and bottom, 40px vertical padding | — |
| `Figure` | image + `C1` caption + `C2` credit | CNT |

### 10.9 The twelve section patterns

Every page is assembled from these. **No page may use a pattern twice, and no page may invent a
pattern.** Each is stated as: anatomy, geometry at 1296px, type tokens, spacing, and the reference
it comes from.

---

#### `P01` — Hero Bleed
*A full-bleed photograph with a headline at the lower left.*
- Ground: `--ar-hero` (16:9) or `--ar-hero-tall` (3:2), 100% viewport width, height `min(72vh, 720px)`.
- Overlay: `--scrim-nav` at the top, `--scrim-hero` at the bottom.
- Content: container 1296px, text block 8 columns (856px), bottom-anchored, 120px from the bottom.
- Type: `L1` eyebrow (white, 0.15em) → 16px → `D1` (56px, white) → 24px → `B1` (20px, white, max 640px) → 32px → one `Button` (secondary).
- Caption and credit: omitted (Rule I9); credit appears in the page footer.
- Source: Visit Noosa destination hero (60vh, flat scrim); CNT article hero (1297 × 730); Time Out (48px white headline bottom-left); LP (scrim + eyebrow + headline).
- **Use on:** destination pages, editorial features, campaign pages.

#### `P02` — Hero Mosaic
*A grid of photographs tiled edge to edge, with a rotated badge.*
- Ground: a mosaic of **8 images** at mixed ratios (3:2, 4:3, 1:1, 16:9) tiled with **0px gutters** into a single **8-column (856px) × 470px** rectangle.
- Badge: a **45°-rotated square**, 140px side, `--surface-0` ground, `L1` type centred, `--accent-amber` for the year, overlapping the mosaic's right edge by 40px.
- Beside it: a 4-column (416px) block — one `--ar-card-wide` image with `C2` credit, then two `H1` headlines separated by a `Rule`.
- Source: AFAR (840 × 470 mosaic, rotated "WHERE TO GO IN 2027" badge, 321px headline column with a tiny credit).
- **Use on:** the homepage, and any "everything at a glance" page. **Never twice on a site.**

#### `P03` — Hero Still
*One image, one headline, and a great deal of white space.*
- Ground: `--surface-0`. **No image behind the text.**
- Type: `D1` (56px) centred, max 856px, `--ink-900`, two lines maximum.
- Image: **one** `--ar-card-tall` (4:5) image, **324px wide** (25% of the container), centred, 64px below the headline.
- Below: one `L1` link pair separated by a `Rule` 24px tall, 64px below the image.
- Vertical padding: 160px top, 120px bottom.
- Source: Kinfolk (50px/52px uppercase heading on white, a single 324 × 425 portrait at 22% of viewport width, "Buy | Read" at 13px).
- **Use on:** the homepage when the hero is a single strong photograph; issue/season landing pages.

#### `P04` — Editorial Lead
*One large image with a text column beside it.*
- Grid: 8 columns image (856px, `--ar-hero` 16:9) + 4 columns text (416px), 24px gutter, vertically centred.
- Text column: `L1` eyebrow → 12px → `D3` (32px) headline → 16px → `B1` (20px) standfirst → 24px → `L2` byline + reading time.
- Image: `C1` caption + `C2` credit below, 8px and 4px margins.
- Vertical padding: 120px.
- Source: CNT homepage lead package (635px image + 305px text); AFAR's 70/30 module.
- **Use on:** the homepage's second section; the top of any guide.

#### `P05` — Three-Up Text
*Three short text columns under one heading.*
- Grid: 3 × 4 columns (416px each) with **40px gutters** (Rule L6 permits `--gutter-text`), inside a 10-column (1066px) wrapper centred in the container.
- Each column: `H2` (22px) heading → 12px → `B3` (15px) body, max 316px of text.
- Optional `L1` eyebrow above the whole block, 24px below.
- Vertical padding: 80px.
- Source: Visit Noosa destination page (three `lg:basis-4/12` columns, 356px each with 20px padding = 316px of text and 40px gutters; h3 at 20px uppercase).
- **Use on:** "why we love it here" blocks, neighbourhood introductions, FAQ-adjacent copy.

#### `P06` — Numbered Collection
*A ruled, numbered grid of categories.*
- Grid: **3 columns** (416px), **20px gap**, inside a 10-column (1066px) wrapper.
- Each cell: 1px `--ink-900` **top rule** → 20px → a label row (`L1` type: a 32px-wide number in `--ink-500` then the label in `--ink-900`) → 20px → an `--ar-card-wide` (16:9) image.
- Cell bottom margin: 48px. Some cells may span 2 rows for rhythm (no more than one in three).
- Hover: `P06` cells use the card image zoom (Rule M1).
- Vertical padding: 80px.
- Source: Visit Noosa `/stay` (`grid-cols-3 gap-5`, `p-3 mb-12`, `border-t border-aztec pt-5`, `uppercase tracking-wide font-semibold text-xs` with a `w-8` number, `pt-[55%]` image, `group-hover:scale-105 duration-1000`).
- **Use on:** "where to stay" category grids, "things to do" category grids, any taxonomy page.

#### `P07` — Card Grid
*The workhorse. Four cards across.*
- Grid: 4 × 3 columns (306px), **24px gutter**.
- Card: `--ar-card` (4:3) image → 16px → `L2` meta → 8px → `H1` (26px) headline → 12px → `B3` (15px) body, max 3 lines.
- Caption + credit under each image (Rules I8–I9).
- Hover: card image zoom.
- Vertical padding: 80px.
- **Variant `P07m` — Card Grid + Map:** 8 columns of cards (2-up, 416px each, 24px gutter) beside a 4-column (416px) **sticky `MapPane`** with a 12px radius. Source: Airbnb (631px card pane + 652px map, 24px gap, 12px radii).
- Source for the base grid: Monocle (300 × 225 cards, 63 instances), Time Out (544 × 408, 69 instances).
- **Use on:** listings, "more like this", related content, search results.

#### `P08` — Card Grid Tall
*Three portrait cards across.*
- Grid: 3 × 4 columns (416px), 24px gutter.
- Card: `--ar-card-tall` (4:5) image → 16px → `L1` eyebrow → 8px → `H2` (22px) headline → 12px → `B3` body.
- Vertical padding: 80px.
- Source: Kinfolk (292 × 393 and 324 × 425 portrait cards; 39 of 65 images are 0.7–0.9).
- **Use on:** editorial features, "read next", anywhere the content is photography-led rather than scannable.

#### `P09` — Filmstrip
*A horizontal carousel of large images.*
- Ground: `--ink-950` (`#050F0D`) full-bleed band.
- Slides: `--ar-hero-tall` (3:2), **810 × 540** at a 1440px viewport, **20px gap**, 2.4 slides visible.
- Top gradient: `--scrim-flat` over the top 25% (135px).
- Controls: `CarouselArrow` 60 × 60 at the vertical centre, inside the band, 24px from the edges. Position dots at the bottom, 8px, `--surface-0` at 40%/100%.
- Vertical padding: 0 (the band is the image).
- Source: Visit Noosa homepage filmstrip (`bg-aztec`, 540px tall, 21 images, 810 × 540 slides, 20px gap, `h-1/4` top gradient, 60px circular arrows).
- **Use on:** the homepage, gallery sections, "the coast in pictures".
- **Rule:** a filmstrip must contain at least 8 slides. (Visit Noosa uses 21.)

#### `P10` — Longform
*A single text column with figures.*
- Grid: 8 columns (856px) wrapper; the text column is **640px**, left-aligned within it; a 4-column (416px) aside is optional and sticky.
- Type: `B2` (18px/28px Fraunces 400) body, **24px** between paragraphs; `D2` (40px) for h2 with 64px above and 16px below; `H2` (22px) for h3 with 40px above and 12px below; `B1` (20px, weight 300) for the standfirst.
- Figures: `--ar-hero` (16:9) at 856px, `C1` caption 8px below, `C2` credit 4px below that. 40px above and below a figure.
- Pull quote: `D3` italic, `--brand-900`, 1px `--rule` above and below, 40px vertical padding, max 640px.
- Byline: `L1`, `--ink-500`, with a 32px avatar at `--ar-square`.
- Source: CNT article (713px body, 16px/24px EB Garamond w300, 24px paragraph margin, 40px/40px Freight h2 with 16px margin-bottom, 16px/22.1px captions and 13px/16px credits).
- **Use on:** guides, essays, destination long-form, the "about" page.

#### `P11` — Dark Band
*One statement on a near-black ground.*
- Ground: `--ink-950` (`#050F0D`), full-bleed, **120px** vertical padding.
- Content: container 1296px; a `D2` (40px) statement in `--surface-0`, max 856px, centred or left-aligned; one `B1` (20px) supporting line in `--ink-300`; one `Button` (secondary).
- Optional: one `--ar-hero` image at 856px, above the statement, 40px below it.
- Source: CNT's black article template (black ×36 backgrounds, white 40px/40px Freight h1 at 854px); LP's dark surfaces (`#1F2528` ×20).
- **Use on:** at most once per page. The single moment of contrast.

#### `P12` — Tinted Band
*A pale band with an image and text side by side.*
- Ground: `--surface-1` (`#F4F8F7`) or `--surface-2` (`#E0EFEC`), full-bleed, **80px** vertical padding.
- Grid: 6 columns image (636px, `--ar-square` or `--ar-card`) + 6 columns text (636px, max 416px of text), 24px gutter. Image first on desktop; text first on mobile.
- Text: `L1` eyebrow → 12px → `D3` (32px) → 16px → `B2` (18px) body → 24px → one `Button`.
- Source: Visit Noosa's `bg-primary/10` band (10% aqua tint, `pt-[100%]` square image at 355px beside a 427px text column).
- **Use on:** a mid-page change of pace, a single promoted experience, a sustainability or community message.

**Twelve patterns. Every page is a sequence of them.** A page that needs something else is a signal
that the content model is wrong, not that the pattern set is incomplete.

### 10.10 Page recipes

#### 10.10.1 Homepage

```
[HEADER]  64px sticky · logo left · 6 items (N1 13px) · search icon · 1 CTA
────────────────────────────────────────────────────────────────────────────
[P03 Hero Still]                                    160px pad top
   D1  "Noosa Heads"                    56px Fraunces 400, centred, max 856px
       (second line at D3 32px optional)
   64px
   [ ONE 4:5 image · 324px wide · centred ]        ← 25% of container
       C1 caption · C2 credit
   64px
   L1  "Explore  ·  Stay  ·  What's on"            3 links, 24px apart
                                                    120px pad bottom
────────────────────────────────────────────────────────────────────────────
[P02 Hero Mosaic]                                   80px pad
   8 cols (856px) · 8 images tiled, 0 gutters, 470px tall
       ◆ rotated badge "WHERE TO GO IN 2027" (L1, amber year)
   4 cols (416px) · 16:9 image + C2 credit
       H1 headline · Rule · H1 headline
────────────────────────────────────────────────────────────────────────────
[P04 Editorial Lead]                                120px pad
   8 cols · 16:9 image 856×482 · C1 caption · C2 credit
   4 cols · L1 eyebrow / D3 headline / B1 standfirst / L2 byline + read time
────────────────────────────────────────────────────────────────────────────
[P09 Filmstrip]                                     0 pad, full-bleed #050F0D
   810×540 slides · 20px gap · 60px arrows · 8+ slides · top 135px gradient
────────────────────────────────────────────────────────────────────────────
[P06 Numbered Collection]                           80px pad
   L1 "Where to stay"  →  D2 "Six ways to stay in Noosa Heads"
   3 cols × 416px · 20px gap · 1px top rule · number + label · 16:9 image
   6 cells: Hotels & resorts / Apartments / Houses / Caravan & camping /
            Retreats & B&B / Unique stays
────────────────────────────────────────────────────────────────────────────
[P05 Three-Up Text]                                 80px pad
   L1 "Why we love it here"  →  D2 "Three things you only get in Noosa Heads"
   3 × 416px · 40px gutters · H2 heading + B3 body (316px text)
────────────────────────────────────────────────────────────────────────────
[P07 Card Grid]                                     80px pad
   L1 "What's on"  →  D2 "This month"
   4 × 306px · 24px gutter · 4:3 image + C1/C2 · L2 meta · H1 · B3
────────────────────────────────────────────────────────────────────────────
[P12 Tinted Band]                                   80px pad, #F4F8F7
   6 cols square image 636px · 6 cols text (416px measure)
   L1 eyebrow / D3 headline / B2 body / 1 Button
────────────────────────────────────────────────────────────────────────────
[P11 Dark Band]                                     120px pad, #050F0D
   D2 statement, max 856px, white
   B1 supporting line, --ink-300
   1 Button (secondary)
────────────────────────────────────────────────────────────────────────────
[FOOTER]  --ink-950 ground · 4 columns of 320px with 1px left rules
          L1 column headings · B3 links · 120px pad top · taxonomy row (L2)
          C2 "Photography: …" credits line
```

**Image count: 1 (P03) + 8 (P02) + 1 (P04) + 8 (P09) + 6 (P06) + 4 (P07) + 1 (P12) = 29.**
Meets the minimum of 24. **Document height target: 6000–7500px** (v3: 4537px; Visit Noosa: 6279px).

#### 10.10.2 Destination page

```
[HEADER]  64px sticky · transparent over hero · search · CTA
────────────────────────────────────────────────────────────────────────────
[P01 Hero Bleed]                     min(72vh, 720px) · 16:9 or 3:2 full-bleed
   --scrim-nav (top 128px) + --scrim-hero (bottom 55%)
   8 cols (856px) text, bottom-anchored, 120px from bottom
     L1 eyebrow  "Discover Noosa's villages"      (0.15em, white)
     D1          "Noosa Heads"                     56px, white
     B1          one-sentence standfirst, max 640px
     1 Button    secondary
   (credit line in the footer, per Rule I9)
────────────────────────────────────────────────────────────────────────────
[BREADCRUMB]  48px strip · --surface-1 · L2 · home icon · "Destinations / Noosa Heads"
────────────────────────────────────────────────────────────────────────────
[P10 Longform — intro only]                        80px pad
   640px text column, centred in the container
   B1 (20px w300) standfirst paragraph
   B2 (18px/28px) body · 24px between paragraphs · 3 paragraphs max
────────────────────────────────────────────────────────────────────────────
[P09 Filmstrip]                                     0 pad, full-bleed #050F0D
   810×540 slides · 6–10 slides · 60px arrows
────────────────────────────────────────────────────────────────────────────
[P05 Three-Up Text]                                 80px pad
   3 × 416px · 40px gutters
   H2 "Why we love it here" / "Waterfront eats" / "What's on the menu"
   B3 body, 316px measure
────────────────────────────────────────────────────────────────────────────
[P12 Tinted Band]                                   80px pad, #F4F8F7
   6 cols square image 636px · 6 cols text
   L1 "The shopping list" / D3 headline / B2 body / 1 Button
────────────────────────────────────────────────────────────────────────────
[P06 Numbered Collection]                           80px pad
   L1 "Guides"  →  D2 "Nine ways to Noosa Heads"
   3 cols × 416px · 20px gap · 1px top rule · number + label · 16:9 image
   9 cells
────────────────────────────────────────────────────────────────────────────
[P07 Card Grid]                                     80px pad
   L1 "Stay nearby"  →  D2 "Where to base yourself"
   4 × 306px · 24px gutter · 4:3 image + C1/C2 · L2 distance · H1 · B3
────────────────────────────────────────────────────────────────────────────
[P11 Dark Band]                                     120px pad, #050F0D
   D2 "Getting here is easier than you think"  ·  B1  ·  1 Button
────────────────────────────────────────────────────────────────────────────
[FOOTER]
```

**Image count: 1 (P01) + 6–10 (P09) + 1 (P12) + 9 (P06) + 4 (P07) = 21–25.** Meets the minimum of 14.
**Patterns used: 8, no repeats.**

#### 10.10.3 Where to stay

```
[HEADER]  64px sticky · transparent over hero · search · CTA "Check availability"
────────────────────────────────────────────────────────────────────────────
[P01 Hero Bleed]                     min(72vh, 720px) · 3:2 full-bleed
   8 cols text, bottom-anchored
     L1 "Noosa Heads"  ·  D1 "Where to stay"  ·  B1 standfirst (max 640px)
────────────────────────────────────────────────────────────────────────────
[BREADCRUMB]  48px strip · --surface-1 · L2
────────────────────────────────────────────────────────────────────────────
[FILTER RAIL]                        48px pad · --surface-0 · 1px --rule bottom
   Chips: 34px tall · 24px radius · 1px --rule · L2 type · 24px gap
   "All" (active) · "Hotels & resorts" · "Apartments" · "Houses" ·
   "Caravan & camping" · "Retreats & B&B" · "Unique stays" · "Pet friendly" ·
   "Accessible"
   Right-aligned: L1 "Sort: Recommended ▾" · L1 "Map" toggle
────────────────────────────────────────────────────────────────────────────
[P06 Numbered Collection]                           80px pad
   L1 "By type"  →  D2 "Six ways to stay"
   3 cols × 416px · 20px gap · 1px top rule · number + label · 16:9 image
   6 cells, one spanning 2 rows
────────────────────────────────────────────────────────────────────────────
[P07m Card Grid + Map]                              80px pad
   8 cols · 2-up StayCards (416px, 24px gutter)
       StayCard: 12px-radius 4:3 image (416×312) + C2 credit
                 H2 name (22px) · L2 "320 m to Hastings St" · B3 price
                 L2 "★ 4.8 (212)" · 1 Button "Check availability"
   4 cols · sticky MapPane 416px wide · 12px radius · 1px --rule
   8 cards
────────────────────────────────────────────────────────────────────────────
[P05 Three-Up Text]                                 80px pad
   L1 "Before you book"  →  D2 "Three things worth knowing"
   H2 "School holidays" / "Pet friendly" / "Getting around"
   B3 body, 316px measure
────────────────────────────────────────────────────────────────────────────
[P10 Longform — FAQ]                                80px pad
   640px text column
   D2 "Questions we get asked" · H2 question + B2 answer pairs, 40px apart
────────────────────────────────────────────────────────────────────────────
[P11 Dark Band]                                     120px pad, #050F0D
   D2 "Book direct, stay longer"  ·  B1  ·  1 Button
────────────────────────────────────────────────────────────────────────────
[FOOTER]  + TaxonomyRow (L2): Hotels · Apartments · Houses · Caravan & camping ·
          Retreats & B&B · Unique stays · Pet friendly · Accessible · Noosa Heads ·
          Hastings Street · Noosa Junction · Noosaville · Peregian Beach ·
          Sunshine Beach · Tewantin · Noosa Country
```

**Image count: 1 (P01) + 6 (P06) + 8 (P07m) = 15**, plus map tiles. To meet the minimum of 18, add
4 more `StayCards` (12 cards in 6 rows) or a `P09 Filmstrip` of 6 room photographs. **Recommended:
add the filmstrip** — it is the pattern that sells a room.
**Patterns used: 7, no repeats.**

---

## 11. Anti-patterns — what v4 must not do

Each of these is a specific, measured failure. A build lane that reproduces one has built a rehash.

| # | Anti-pattern | The evidence |
| --- | --- | --- |
| 1 | Fewer than 24 images on the homepage | v3 has **7**. Visit Noosa 29, CNT 32, Kinfolk 65, LP 52, Monocle 125. |
| 2 | A sans-serif h1 | v3's h1 is Inter at 52px. Every site that reads as expensive leads with a serif. |
| 3 | Letter-spacing ≥ 0.1em on display type | v3 uses 9.36px (0.18em) on a 52px h1. Visit Noosa uses 0.15em on 48px. Both read as dated. |
| 4 | More than 15 distinct type combinations | v3 has 34. Kinfolk has 21. |
| 5 | More than 3 container widths | v3 has 10. |
| 6 | Body copy below 16px | Visit Noosa's 14px body (84 elements) is its weakest type decision. |
| 7 | A nav below 12px | Visit Noosa's 11px nav; CNT's 10px and 11px labels. |
| 8 | A header taller than 80px | Visit Noosa 143px, CNT 245px, Time Out 121px, Booking 124px, Airbnb 152px. Monocle's 64px is the target. |
| 9 | More than 9 colours | v3 has 12 text colours; Visit Noosa declares 14. Kinfolk has 4. |
| 10 | Rounded image corners on editorial images | Seven of eight sites use 0px. 12px belongs on booking cards only. |
| 11 | `object-fit: fill` | AFAR (96 images) and parts of CNT. It distorts photographs. |
| 12 | Text on a photograph without a scrim | Kinfolk's full-bleed sections fail contrast. Visit Noosa's flat `black/20` is too weak for 18px white text. |
| 13 | No captions or credits | Visit Noosa has none. CNT has 8 + 8 on one article. |
| 14 | An image served smaller than its slot | Visit Noosa serves 700 × 466 into 853 × 597. |
| 15 | A weight above 500 | Kinfolk uses 400 on 100% of its type. v3's 500-weight Inter h1 is part of the generic read. |
| 16 | Unstyled default link blue `rgb(0,0,238)` | Time Out has **217** of them; Monocle 4; Booking 3. A build-lane lint must fail on it. |
| 17 | A non-sticky header | Time Out, LP and Booking all lose their nav on scroll. |
| 18 | Mixing aspect ratios inside one grid | Only `P02 Hero Mosaic` may do it. |
| 19 | A carousel with fewer than 8 slides | Visit Noosa's filmstrip has 21. |
| 20 | Two accents on one page | Monocle has one (yellow). CNT has one (gold) plus one red. |
| 21 | Repeating a section pattern on a page | The brief's core requirement. Twelve patterns exist so that no page repeats one. |
| 22 | A second Caveat instance on a page | v3 uses Caveat 6 times. The rule is one. |

---

## 12. Acceptance checklist

Machine-checkable. Run against the built site at 1440 × 900 and at 390 × 844.

| # | Check | Pass condition |
| --- | --- | --- |
| A1 | Type-combination count | Distinct `(font-size, line-height, font-weight, letter-spacing, text-transform, font-family)` tuples ≤ **15** |
| A2 | Font-size whitelist | Every computed `font-size` ∈ {88, 56, 40, 32, 26, 22, 20, 18, 15, 14, 13, 12, 11} (or the fluid `clamp()` equivalents at that viewport) |
| A3 | Font-weight whitelist | Every computed `font-weight` ∈ {300, 400, 500} |
| A4 | Colour whitelist | Every computed `color` and `background-color` ∈ the 10 tokens in §10.2 (+ white, + scrims, + `rgba` of the tokens) |
| A5 | No default link blue | Count of `rgb(0, 0, 238)` = **0** |
| A6 | Container count | Distinct `max-width` values in the rendered DOM ≤ **3** (1296, 856, 640) |
| A7 | Grid gutter | Every `gap`/`column-gap` ∈ {4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 120, 160} |
| A8 | Section padding | Every section's `padding-top`/`padding-bottom` ∈ {48, 80, 120, 160} |
| A9 | Image radius | `border-radius` on `img`/`picture` = `0px`, except inside `StayCard` where it = `12px` |
| A10 | Object fit | Every `img` has `object-fit: cover` |
| A11 | Aspect ratio purity | Within each grid container, all images share one aspect ratio (except `P02`) |
| A12 | Image count | Homepage ≥ **24**; destination ≥ **14**; where-to-stay ≥ **18** |
| A13 | Caption + credit | Every `figure`/`img` outside a hero or `StayCard` has a caption element at `C1` and a credit element at `C2` |
| A14 | Header | `position: sticky`, height **64px** (±1), background transparent at scrollY 0 and `#FFFFFF` at scrollY ≥ 80 |
| A15 | Nav type | Every top-level nav link computes to 13px, weight 500, uppercase, letter-spacing 1.04px (0.08em) |
| A16 | Nav item count | Exactly **6** top-level items |
| A17 | Scrim contrast | Every text node over an `img` measures ≥ 4.5:1 (body) or ≥ 3:1 (≥ 24px) against the rendered pixels beneath it |
| A18 | Hero height | `P01` height ≤ 720px and ≤ 72vh |
| A19 | Pattern repeats | Each page uses each of the 12 patterns at most once |
| A20 | Caveat count | `font-family` resolving to Caveat appears ≤ **1** time per page |
| A21 | Amber count | `#B8742A` appears ≤ **1** time per page |
| A22 | Motion | No `transform` animation on any hero image; `prefers-reduced-motion` disables the card zoom |
| A23 | Reduced motion | With `prefers-reduced-motion: reduce`, no element has a `transition-duration` above 0ms except colour changes |
| A24 | Focus | Every interactive element has a visible 2px `#2F8074` focus ring at 2px offset |
| A25 | srcset | Every content image has `srcset` with widths from {1800, 1200, 992, 768, 576} |
| A26 | Focal point | Every image record has `focalX`/`focalY`; no image is centre-cropped by default unless declared |
| A27 | Document height | Homepage `scrollHeight` between **6000px and 7500px** at 1440 × 900 |
| A28 | Body size | No body paragraph computes below **16px** |
| A29 | Display uppercase | No element with `font-size` ≥ 22px has `text-transform: uppercase` |
| A30 | Tabular numerals | Every price, rating, distance and count element has `font-variant-numeric: tabular-nums` |

---

## 13. Flagged decisions — for the owner, not the build lane

### 13.1 One warm neutral

**The decision.** Add `#F7F5F0` as a tenth colour, used only as a section ground.

**Why it matters.** The four most elegant surfaces measured are warm or tinted: Kinfolk `#DBDED5`
(42 elements), Visit Noosa `#E0D9CE`, Condé Nast Traveller `#FDFDF6`, AFAR `#F9F2E8`. The
current palette is constrained to white + blue-green by a standing directive recorded in
`src/app/globals.css` (MSN-2959 r2, 2026-08-27). This spec honours that directive and uses
`--surface-1` (`#F4F8F7`) in its place.

**What it costs.** Nothing technically. **What it changes.** A cool-tinted page reads as clinical;
a warm-tinted page reads as paper. This is the largest single perceptual lever identified in the
study and it cannot be decided by a build lane.

### 13.2 Image budget

**The decision.** The minimum image counts in §10.4.2 (24 / 14 / 18) require photography that may
not exist. Either commission it, license it, or accept a lower floor.

**Why it matters.** v3's 7-image homepage is the owner's stated complaint. No layout change fixes a
photography shortage. This is the highest-risk item in the spec.

### 13.3 Fraunces as the body face

**The decision.** Long-form body copy moves from Inter to Fraunces at 18px/28px.

**Why it matters.** It is the change that makes the site read as editorial rather than as software.
It also means Fraunces must be loaded at the body optical size (`opsz` 9–14), which is a
font-loading change in `src/app/layout.tsx`. If the owner prefers a sans body, the alternative is
Inter at 17px/28px with Fraunces reserved for headlines — but then the site will read like Time Out,
not like Monocle, and the "better in every way" brief is harder to meet.

### 13.4 Collapsing the three alias ramps

**The decision.** `eucalyptus-*`, `ocean-*` and `rainforest-*` all resolve to the same sea-glass
ramp and exist only for backwards compatibility. v4 should keep one.

**Why it matters.** Three names for one colour is how a 12-colour palette becomes a 40-colour
palette. A build lane that keeps all three will drift.

### 13.5 Booking integration

**The decision.** Whether the "where to stay" page links out to a booking engine or takes bookings
in-page.

**Why it matters.** It determines whether `P07m`'s `StayCard` needs a live price and availability
(Booking.com's label-above-value pattern) or a static "from $X" (Visit Noosa's pattern). The spec
assumes a link-out with a static price, which is the lower-risk path.

---

## 14. Sources

All measured 2026-12-05 at 1440 × 900, Chromium.

| Site | URLs measured |
| --- | --- |
| Visit Noosa | `https://www.visitnoosa.com.au/` · `/destinations/noosa-heads` · `/stay` · `/assets/app.5a6920.css` · `/assets/custom-style.css` |
| Condé Nast Traveller | `https://www.cntraveller.com/` · `/gallery/best-hotels-dolomites` · `/article/vilnius-christmas-market` |
| Monocle | `https://monocle.com/` |
| Kinfolk | `https://www.kinfolk.com/` |
| Time Out | `https://www.timeout.com/` |
| AFAR | `https://www.afar.com/` |
| Airbnb | `https://www.airbnb.com/s/Noosa-Heads--QLD--Australia/homes` (redirected to `.co.uk`) |
| Booking.com | `https://www.booking.com/searchresults.html?ss=Noosa+Heads&checkin=2026-12-18&checkout=2026-12-21&group_adults=2&no_rooms=1` |
| Lonely Planet | `https://www.lonelyplanet.com/` |
| Current build | `http://localhost:3010/` · `src/app/globals.css` · `src/app/layout.tsx` · `tailwind.config.ts` |

**Not measured, and therefore not claimed:** Booking.com's property card (zero results returned);
Airbnb's loaded listing card (virtualised; skeleton geometry measured instead); Condé Nast
Traveller's gallery body images (not in the DOM at probe time; its article template measured
instead); Visit Noosa's hero *photograph* (bot interstitial; markup measured instead).

