# Information architecture and content architecture — mynoosaheads.com v4

**MSN-3300 · Victor · 2026-12-05**

This document specifies what the site **is** — the navigation, the URL space, the page
templates, the block inventory, the credibility pattern, the writing rules and the page
inventory. It does not specify how it looks.

## 0. How to read this document

| Section | Status | Who it binds |
| --- | --- | --- |
| §1–§4 | Evidence and reasoning | Nobody. Read it, argue with it. |
| §5 | **Normative** | Every build lane. A deviation needs a written note in the PR. |
| §6 | **Normative** | The content lane and the build lane jointly. |
| §7 | Flagged decisions | The owner. Not the build lane. |

Two sibling documents are normative in their own domains and this document does not
restate them:

- `docs/research-visual-system.md` (Albert) — type, colour, layout, image ratios, the twelve
  section patterns `P01`–`P12`, the three page recipes, the anti-pattern list and the
  acceptance checklist `A1`–`A30`. **Every template in §5.4 is a sequence of those twelve
  patterns and nothing else.**
- `docs/research-commercial-model.md` (Dexter) — the placement map, Rules C-2 to C-17, the
  price law L-15 to L-17, the label vocabulary L-18, the per-block disclosure sentences §6.6,
  and the ranked placement list §8.3. **Every template in §5.4 carries the placements that
  ranking allows, in the positions it allows.**

Where this document and a sibling disagree, the sibling wins in its own domain and this
document is corrected. Where this document is silent, the sibling governs.

Three constraints from the owner's brief shape everything below:

1. **"Better in every way"** — the reference sites are the floor, not the target. Where a
   reference does something badly (and several do), §4 records what we refuse.
2. **The site is photo-led.** Albert's minimums are hard: homepage ≥ 24 images, destination
   ≥ 14, where-to-stay ≥ 18, guide ≥ 8. §5.4 and §5.9 therefore name the photographs each
   template consumes.
3. **We publish no invented facts.** No prices, ratings, hours, phone numbers or availability
   that we have not sourced. This is why the operator template (§5.4 T4) has a hard
   photograph gate: an operator page without operator photographs does not ship.

---

## 1. Method, and what the method cannot tell you

### 1.1 How the measurements were taken

- **Browser:** Chromium via the OpenClaw browser tool, headless, managed `openclaw` profile,
  `screenshotFidelity: rendered`.
- **Viewport:** **1280 × 720**, device pixel ratio 1, via `emulate` with the Playwright
  `Desktop Chrome` device descriptor. The tool's default viewport is 800 × 513, which renders
  several of these sites in a tablet or mobile layout; 1280 × 720 was chosen so that the
  desktop navigation is the thing being measured. **All pixel values below are at 1280 × 720
  unless a different viewport is named.**
- **Technique:** `navigate` then `act:evaluate` with a JavaScript function that reads
  `getBoundingClientRect()`, `innerText` and the DOM. No value in this document was estimated
  from a screenshot. Section geometry is reported as `y` (top of the element, document
  coordinates) and `h` (rendered height).
- **Date:** all measurements 2026-12-05, 13:20–13:50 GMT.
- **Word counts** are `document.body.innerText` split on whitespace. They include navigation,
  footer and cookie text. They are a **whole-page** measure, not a body-copy measure, and are
  labelled as such.
- **Image counts** are `<img>` elements. Where a site hides images in off-screen mega-menu
  panels, both numbers are given, because the difference is large enough to mislead.

### 1.2 What could not be measured — do not claim these

| Site | What failed | Consequence |
| --- | --- | --- |
| **Atlas Obscura** | `atlasobscura.com` returns a Cloudflare block (HTTP 403) to both the browser tool and `web_fetch`. | **Nothing about Atlas Obscura is claimed.** The curated-list role it was to play is filled by **Eater** (`eater.com`) and by Time Out's listicle architecture, both measured. |
| **"Broccoli (Queensland)"** | No publication of that name could be identified. Three searches returned a US magazine (`broccolimag.com`), a software product (`broccoli.com`) and agricultural research. | **Nothing is claimed.** The "Australian regional guide people actually read" role is filled by **The Urban List** (which publishes a Sunshine Coast city guide), **Visit Sunshine Coast**, **Experience Gold Coast** and **Eater**. |
| **A local paper's travel section** | `noosanews.com.au` redirects to `couriermail.com.au/news/queensland`; the local masthead is a News Corp property and no separate travel vertical was reachable. | The Queensland news page was measured instead (§2.9). No claim is made about a local paper's travel section. |
| **Sunshine Coast** | `www.sunshinecoast.com.au` does not resolve (`ENOTFOUND`). The official site is `www.visitsunshinecoast.com`. | Measured at `visitsunshinecoast.com`. |
| **Airbnb listing page** | The listing page renders its booking panel lazily; at probe time the panel showed `loading` and the page reported `scrollHeight` 886px. | Only the elements that had rendered are claimed: the H1, the photo grid, the "Show all photos" control, the "Guest favourite" badge and the 317px booking column. **No claim is made about the listing page's full length or its price display.** |
| **Visit Noosa destination hero** | The hero photograph is a CSS background, not an `<img>`, so it does not appear in image counts. | Image counts for Visit Noosa pages are `<img>` counts and **understate** the hero. Stated wherever it matters. |
| **Visit Noosa "Guides" collection** | One `<img>` element in the DOM at probe time in a 923px-tall section. | The remaining guide cards did not expose an `<img>` at probe time. **Not claimed as nine images.** |
| **Booking.com currency** | The browser locale resolved to `en-gb`, so prices rendered in pounds. | Prices are quoted as rendered (£) and the currency effect is stated. No AUD figure is claimed. |

### 1.3 A measurement trap worth naming

Visit Noosa's five mega-menu panels carry **46 images between them** (10 + 10 + 10 + 9 + 7),
all in the DOM, all with a real `src`, all off-screen. A naive `document.images.length` on the
homepage returns **80**, of which **34** are in the page body. The same trap exists on every
page of that site: `/destinations/noosa-heads` reports 59 images, of which 46 are menu panels
and 13 are page content.

**This matters for our own acceptance check.** A mega-menu with photographs is a good thing,
and we are building one (Albert's Rule N2), but **menu images must never be counted toward a
page's image minimum.** Albert's checklist item A12 must be re-worded to count images inside
`main` only. See §6.

---

## 2. The measurement ledger

Every row is a page that was opened and measured. "Images" is `<img>` count; where a figure
in brackets follows, it is the count excluding off-screen mega-menu panels.

### 2.1 Visit Noosa — the owner's own reference

| Page | URL | Height | Words | Images | Notes |
| --- | --- | --- | --- | --- | --- |
| Home | `/` | 5,807px | 1,481 | 80 (34) | 6 nav items + 1 external CTA |
| Destinations hub | `/destinations` | 5,097px | 1,062 | 62 (16) | 10 destination links |
| Destination | `/destinations/noosa-heads` | 5,277px | 1,200 | 59 (13) | hero is a CSS background |
| Stay hub | `/stay` | not captured | 502 in body | 26 in the category grid | 10 stay types |
| Stay directory | `/stay/hotels-resorts` | 3,917px | 496 | 67 (21) | 15 result cards |
| What's On | `/whats-on` | 5,586px | 1,416 | 86 (40) | 4 promo cards + 30 event cards |
| Plan | `/plan` | 7,096px | 1,546 | 60 (14) | includes a "Beach safety" heading |
| Event detail | `/events/noosa-summer-swim` | 2,498px | 533 | — | one date, no price, no byline |
| Operator | `/directory/costa-nova` | 3,847px | 715 | 74 (23 in `main`) | 21 of the 23 are a hero gallery |

**Top-level navigation — 6 items plus one external CTA:**

`Destinations` · `Stay` · `See & Do` · `Plan` · `Tread Lightly` · `What's On` · `Book Now` → `bookings.visitnoosa.com.au/book`

**Second level, counted from the rendered mega-menu panels:**

| Item | Children | Names |
| --- | --- | --- |
| Destinations | **10** | Noosa Heads, Hastings Street, Noosa Junction, Noosaville, Peregian Beach, Sunshine Beach, Other Beaches, Tewantin, Noosa Country, Noosa Surrounds |
| Stay | **10** | Hotels & Resorts, Self Contained Apartments, Houses & Holiday Letting, Caravan & Camping, Youth Hostels & Budget, Retreats Bed & Breakfast, Noosa Bespoke Packages, Accessible Accommodation, Pet Friendly, Unique Noosa Accommodation |
| See & Do | **10** | Adventure, Water Activities, Family Experiences, Eat & Drink, Nature & Wildlife, Tours & Sights, Shopping, Health Wellbeing & Sports, Trails & Road Trips, Arts & Culture |
| Plan | **9** | Getting Here, Getting Around, Noosa Guides & Maps, Noosa Weddings, Accessible Noosa, Noosa Food & Wine Festival, Travel For Good, Discover Noosa's Villages, Blog |
| Tread Lightly | **7** | Noosa Biosphere Reserve, Our Eco-Certified Network, Sustainable Tourism Accreditations, Tread Lightly Programs, Tread Lightly Experiences & Events, Noosa National Park Audio Tour, Tread Lightly Travel Tips |
| What's On | **0** | the panel contains no second-level links |

Two structural observations. First, **"Eat & Drink" is a child of "See & Do"**, not a top-level
item — which is why a destination site can carry a dining vertical without spending a
top-level slot on it. Second, **"What's On" has no second level at all**: the calendar is a
single page with promo cards. Both are decisions we take differently (§4).

### 2.2 Destination page anatomy — `/destinations/noosa-heads`, in order

| # | Section | y | Height | `<img>` | Words | What it is |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Header | 0 | 143px | 1 | 12 | logo + 6 nav items + CTA; the hero starts underneath it at y=60 |
| 2 | Hero | 60 | 660px | 0 | 154 | full-bleed **CSS background** photograph, title bottom-left |
| 3 | Breadcrumb | 573 | 133px | 0 | 3 | "Destinations / Noosa Heads" |
| 4 | Intro | 653 | 336px | 0 | 88 | one text block |
| 5 | Gallery | 989 | 633px | **6** | 0 | six photographs, **no text at all** |
| 6 | Three-up text | 1,622 | 522px | 0 | **275** | "Why we love it here" / "Waterfront eats" / "What's on the menu" |
| 7 | Tinted band | 2,144 | 489px | 1 | 46 | "The shopping list" |
| 8 | Guides collection | 2,673 | 923px | 1 | 33 | numbered category grid |
| 9 | Newsletter + footer | 4,074 | ~1,200px | — | — | "Stay in touch", then the footer |

**The proportion.** Of a 5,277px page, the six-image gallery (633px) and the hero (660px) are
image-only: **1,293px, 24% of the page, carries 0 words of the 1,200 on the page.** The
text-led sections (intro 336px + three-up 522px + band text) are 858px, **16% of the page,
and carry 409 words — 34% of the words.** The rest is chrome: header, breadcrumb, collection,
newsletter, footer.

**This is the single most useful thing we learned from the owner's reference.** Visit Noosa
gets its photographic weight from *text-free* sections, not from decorating text with images.
A page can be photo-led without being image-heavy inside paragraphs. Our templates do the
same, deliberately, and the guide template is the exception (§5.4 T5).

### 2.3 Where to stay — three different answers

**Visit Noosa, `/stay` (the hub).** A breadcrumb strip, a 61-word intro, then one
**1,676px-tall section containing 26 images and 49 words** — ten stay types as a numbered
image grid, plus featured cards. There is no operator list on this page at all.

**Visit Noosa, `/stay/hotels-resorts` (the directory).** 3,917px, 496 words, 15 results.

| Element | Measured |
| --- | --- |
| Breadcrumb | 133px |
| Intro | 166px, 30 words |
| Results section | 1,930px, 15 images, 109 words |
| Result card | 263 × 330px; inner block 223 × 282px; image 154 × 140px at the top |
| Card text | **the operator's name in uppercase, and nothing else** |
| Prices | **0** on the page |
| Ratings | **0** |
| Distances | **0** |
| Booking action on the card | **none** |
| Search | Algolia (`ais-Hits-item` class on each result) |

The card is an image and a name. Everything a traveller needs to choose — price, distance,
what it is like — is deferred to the operator page, and the operator page defers it again to
the operator's own site. That is a deliberate editorial choice and it is the reason the page
is only 496 words. It is also, for a site whose revenue depends on a stay referral, a
missed opportunity: there is nothing on the card to act on.

**Airbnb, `/s/Noosa-Heads--QLD--Australia/homes`.** 4,592px, 1,459 words, 38 images,
**18 listing cards at 332 × 370px**. The card's text, in the order it renders:

`Photo 1 of 6` → badge (`Top Guest favourite` / `Guest favourite`) → property type and
location (`Apartment in Noosa Heads`) → rating (`4.96 out of 5 average rating, 250 reviews`,
repeated in short form as `4.96 (250)`) → listing title → room facts. 104 price strings on
the page. A map pane announces `Google map Showing 20 stays.` Filter controls are
`Filters`, `Guests`, `Check in / Check out`.

**Booking.com, search results.** 5,591px, 1,731 words, 23 images, **16 filter groups** in the
rail: budget, popular filters, meals, reservation policy, property type, bedrooms and
bathrooms, facilities, room facilities, review score, neighbourhood, property rating, bed
preference, distance from centre, beach access, travel group. The result card is
**815 × 312px** and carries, in order: `Compare` → name → `Opens in new window` →
neighbourhood → `Show on map` → `0.7 miles from centre` → `Beachfront` → `Scored 8.7` →
`8.7 Fabulous` → `556 reviews`.

**The three answers, side by side:**

| | Visit Noosa | Airbnb | Booking.com |
| --- | --- | --- | --- |
| Card content | image + name | image, badge, type, rating, title, facts, price | image, name, area, map, distance, feature, score, review count, price |
| Price on the card | never | yes, total | yes, total |
| Rating on the card | never | yes, with review count | yes, with review count and a word |
| Distance | never | never | yes |
| Filters | type only | dates, guests, filters | 16 groups |
| Map | no | yes, sticky | yes, toggle |
| Action on the card | none | click through | click through |

We are not Booking.com and we must not pretend to be: we cannot show a price we have not
verified (Dexter's L-15 to L-17), and we have no review corpus. What we can take is the
**shape** of the answer — distance, what kind of place it is, one honest line, one action —
and leave out the two things we cannot stand behind.

### 2.4 What's On — `/whats-on`, in order

| # | Section | y | Height | `<img>` | Words |
| --- | --- | --- | --- | --- | --- |
| 1 | Header + hero | 0 | 645px | 0 | 154 |
| 2 | Breadcrumb | 280 | 133px | 0 | 2 |
| 3 | Intro | 413 | 362px | 0 | 103 |
| 4 | Promo card — "Festive Season Guide" | 775 | 409px | 1 | 57 |
| 5 | Promo card — "This Week in Noosa" | 1,184 | 409px | 1 | 33 |
| 6 | Promo card — "Noosa Events Calendar" | 1,593 | 409px | 1 | 39 |
| 7 | Promo card — "Noosa Markets Guide" | 2,002 | 409px | 1 | 21 |
| 8 | Event cards | ~2,411 | ~2,500px | 30 | ~1,000 |

**How a reader knows what is current.** Each event card is 336 × 360px and leads with a
**date range in the page's own uppercase style** — `20 – 21 FEBRUARY NOOSA SUMMER SWIM`,
followed by a two-line description. There is **no year on the card**. Currency is carried by
the four promo cards above the list, one of which is literally "This Week in Noosa", and by
the fact that the page's own heading is "What's On" rather than a month. The only trust
markers found on the whole page were two occurrences of the word "Updated".

**Experience Gold Coast, `/events`.** 5,980px, 544 words, 103 images (28 in `main`). The
sections are: `What's On` (H1) → `Be Eventertained` (y698) → `Find Your Event` (y980, a
search) → `Upcoming Events` (y1,412) → `Browse by Category` (y2,013, six categories) →
`Accessibility Audio Guide` (y3,245) → `News` (y3,893) → `Newsletter` (y4,974). Dates are
**absolute and dated**: 27 date strings of the form `05 Dec 2026`, `24 Dec 2026`,
`21 Dec 2026`. A `PARTNER` label appears once.

**Visit Sunshine Coast, home.** Event cards carry a **rating**: `4.8 Sat Dec 05 2026`,
`4.1 Sat Dec 12 2026`. A star rating on an event is a trust signal of the wrong kind — it
tells a reader nothing about whether the event is on.

**Nobody separates recurring from one-off.** Visit Noosa's markets live behind a promo card
("Noosa Markets Guide"), not in the list. That is the one structural idea here worth taking.

### 2.5 The operator page — four implementations

**Visit Noosa, `/directory/costa-nova`** — 3,847px, 715 words, 23 images in `main`.

| # | Section | y | Height | `<img>` | Words | Note |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Gallery strip | 0 | 432px | **21** | 0 | tiles at 648×432 and 288×432; **no captions, no credits** |
| 2 | H1 | 573 | — | — | — | "COSTA NOVA HOLIDAY APARTMENTS" |
| 3 | Body | 493 | 1,692px | 1 | 346 | includes "Why we love it" and "Supporting Noosa" |
| 4 | Sidebar CTA | 763 | 216 × 50px | — | — | "BOOK ONLINE", **above the fold** |
| 5 | Address link | 839 | 183 × 38px | — | — | "1 Belmore Terrace, Sunshine…" |
| 6 | "Book Online" band | 2,185 | 140px | 0 | 2 | the second, larger CTA |
| 7 | "Around me" rail | 2,405 | 722px | 3 | 12 | three related operators, 320 × 390px cards |
| 8 | Footer | 3,127 | 720px | 2 | 47 | |

Present: an email address (`info@costanova.com.au`), a street address, a website link, two
CTAs, a related rail. **Absent: any price, any rating, any phone number, any byline, any
update date, any source, any caption or credit on 21 photographs.** At 1280 × 720 the
sidebar button measures 216 × 50px; Dexter measured the same button at 240 × 50px at
1440 × 900. Both are correct at their own viewport.

**The Urban List, `/sunshinecoast/directory/avani-mooloolaba-beach-hotel`** — 2,280px,
599 words, 6 images (5 in `main`). One H1 at y478, one content block of 1,489px holding
5 images and 369 words, **one CTA** (510 × 43px at y1,009, labelled "Visit Website"), one
address (`10 Brisbane Rd`), and the word "Partner" three times. No byline, no date, no
price, no phone. It is the shortest operator page measured and the closest to what a small
guide can actually maintain.

**Booking.com, `/hotel/au/netanya`** — 10,037px, 2,983 words, 57 images (14 in `main`).
The most complete operator page in the study, and the order is the lesson:

| # | Section | y | Height | What it does |
| --- | --- | --- | --- | --- |
| 1 | Tab nav | 252 | 6 tabs, 185 × 52px | Overview · Info & prices · Facilities · House rules · Important & legal info · Guest reviews (556) |
| 2 | H1 + **Reserve** | 327 | 85 × 36px | the booking action is top-right, above the fold |
| 3 | "We Price Match" | 375 | 143 × 36px | a trust badge beside the CTA |
| 4 | Photo grid | 433 | 547×359 + 2×273×176 + 5×159×103 | eight photographs, one large |
| 5 | Rating block | 446 | 240 × 38px | "8.7 Rated: Fabulous 8." |
| 6 | "Show on map" | 823 | 113 × 36px | |
| 7 | Most popular facilities | 1,027 | 558px, 225 words | |
| 8 | Members-only prices | 1,634 | 138px | commercial interlude |
| 9 | **Availability** | 1,786 | 2,242px, 616 words | the room table and the prices |
| 10 | Guest reviews | 4,150 | 4,761px, 1,237 words, 20 images | |
| 11 | Travellers are asking | 4,922 | | |
| 12 | Property surroundings | 5,430 | | |
| 13 | Restaurants | 5,994 | | |
| 14 | Resort facilities | 6,408 | | |
| 15 | House rules | 7,013 | | |
| 16 | The fine print | 8,344 | | |
| 17 | FAQs | 8,943 | 349px, 93 words | six questions |

Address `71 Hastings Street`; prices `£1,776` and `£1,421` (three-night totals, in the
browser's `en-gb` locale). **The booking action sits at y=327, in the first screen, next to
the name — and the page still gives the reader 2,983 words before it asks for anything else.**

**Airbnb listing** — H1 at y102; photo grid 553 × 368 + four 268 × 184 tiles; "Show all
photos" (140 × 32px at y470); a "Guest favourite" badge 645 × 89px at y640; a 317px-wide
booking column at y633 with CHECK-IN and CHECK-OUT fields. 250 reviews.

**The pattern that survives all four:** name and photographs first, the action beside the
name, the facts in the middle, the rules and the fine print at the end. **The pattern that
only Booking.com has:** the practical answers — surroundings, rules, fine print, FAQs — are
sections of the operator page, not a separate help centre.

### 2.6 Practical information — where it sits and how it is shaped

**Visit Noosa.** Practical information is a **top-level item** (`Plan`) with nine children, of
which four are practical: `Getting Here`, `Getting Around`, `Accessible Noosa`, `Noosa Guides
& Maps`. The `/plan` page itself is 7,096px and 1,546 words: a 218px intro (62 words), an
824px section with 2 images and 151 words, and a 2,320px section with 8 images and 171 words,
plus 15 text blocks of 329 × 744px. A "Beach safety" heading appears in the body. **There is
no parking page, no pets page and no accessibility page in the top-level structure** —
accessibility is a child of Plan, parking is a sentence inside Getting Around, and pets is a
*stay filter* (`Pet Friendly`) rather than a planning page.

**Experience Gold Coast, `/plan/travel-information`.** 3,182px, 356 words, 8 images in `main`.
The page is a **card hub, not an article**: `Travel info` (H1, y166) → `Everything You Need To
Know` (y529) → `Travel essentials` (y979: four cards — Passports & Visas, Currency & Money,
Accessibility, Health & Safety, each ~224 × 188px) → `Once you're here…` (y1,533: three cards
— Travel Tips, Getting Here & Around, Practical Info, each 300 × 316px) → `Frequently Asked
Questions` (y2,154). 356 words for the whole page. **The practical answer is one click away
and the page says almost nothing itself.** A `PARTNER` label appears once.

**Lonely Planet** puts the practical answer nowhere on the destination page: the Noosa page
carries no getting-there, parking, access or safety content at all (§2.7).

**The finding.** Two workable shapes, one bad one. The card hub (Gold Coast) is right for a
site with a small editorial team: it is cheap to keep accurate and it never goes stale in
prose. The article (Visit Noosa) is right when the answer needs judgement. What is missing
everywhere is **parking, pets and access as first-class pages** — the three things that decide
whether a trip works, and the three that go stale fastest.

### 2.7 Trust and credibility — what each site actually carries

Measured by scanning each page's text for byline, date, verification and commercial-label
vocabulary, and by reading the rendered page.

| Site / page | Byline | Update date | "Checked" marker | Sources cited | Commercial label | Ratings |
| --- | --- | --- | --- | --- | --- | --- |
| Visit Noosa — destination | none | none | none | none | none | none |
| Visit Noosa — operator | none | none | none | none | none | none |
| Visit Noosa — what's on | none | "Updated" ×2 on the page | none | none | none | none |
| Visit Noosa — event detail | none | none | none | none | none | none |
| Lonely Planet — Noosa | none | none | none | none | **"Advertising"** | none |
| Time Out — listicle | none in the DOM text scanned | **"4 December 2026"** | none | none | "partner", "independent", "curated" | none |
| Time Out — category | "Editor" appears once | none | none | none | none | none |
| Eater — home | **"By FRANCKY", "By EATER", "By HILARY"** (31 byline matches) | none | none | none | none | none |
| The Urban List — venue | none | none | none | none | **"Partner" ×3** | none |
| The Urban List — sponsored listicle | none | none | none | none | "partner", "independent" | none |
| The Urban List — city guide | "by Urban…" | none | none | none | "curated" | none |
| Experience Gold Coast | none | none | none | none | **"PARTNER"** | none |
| Visit Sunshine Coast | none | none | none | none | none | **event cards carry 4.8 / 4.1** |
| Airbnb — card | none | none | "Guest favourite", "Top Guest favourite" | none | none | **4.96 (250)** |
| Booking.com — property | none | none | "We Price Match" | none | none | **8.7 Fabulous, 556 reviews** |

**The honest reading.** Of fourteen page types measured, **one** carries a byline in a form a
reader can act on (Eater), **one** carries a date (Time Out), and **none** carries a source
list, a "checked by" marker or a statement of what was verified. The trust signals that do
exist are almost entirely **commercial** (Partner, Advertising) or **platform** (ratings,
review counts, price-match badges).

**That is the gap this site can own.** A local guide that says *who wrote this, when it was
last checked, what was checked, and where each fact comes from* is doing something none of
the eleven sites measured does. It costs nothing but discipline, and it is the only trust
signal available to a site with no review corpus and no ratings. §5.6 specifies it.

### 2.8 Page length, image count, and templates observed

| Site | Pages measured | Height range | Words range | Images in `main` | Distinct templates observed |
| --- | --- | --- | --- | --- | --- |
| Visit Noosa | 9 | 2,498–7,096px | 496–1,546 | 13–40 | **6** — home, hub, destination, category directory, event detail, operator |
| Visit NSW | 1 | 9,609px | 866 | 42 | 1 — home |
| Visit Sunshine Coast | 1 | 6,408px | 862 | 27 | 1 — home |
| Experience Gold Coast | 3 | 3,182–9,291px | 356–747 | 8–81 | **3** — home, practical card hub, events |
| Lonely Planet | 1 | 6,136px | 642 | 9 | 1 — destination |
| Time Out | 3 | 9,428–97,419px | 854–11,206 | 19–190 | **3** — home, category-of-collections, listicle |
| Eater | 1 | 7,370px | 1,119 | 155 | 1 — home |
| The Urban List | 5 | 2,280–33,068px | 243–6,200 | 5–152 | **5** — home, city guide, directory, operator, sponsored listicle |
| Airbnb | 2 | 886–4,592px | 149–1,459 | 5–38 | **2** — search, listing |
| Booking.com | 2 | 5,591–10,037px | 1,731–2,983 | 14–23 | **2** — search, property |

**Template counts are lower bounds**: they are the templates that appeared in the pages
measured, not a census of each site.

Two numbers stand out. **The 97,419px Time Out listicle** is 11,206 words and 190 images —
roughly 1,500px, 780 words and 13 images per venue entry across 27 entries. That is the
shape of a listicle that ranks, and it is far beyond what a local guide can maintain.
**The 642-word Lonely Planet destination page** is the opposite failure: a destination page
with less text than our current homepage, and most of that text is a carousel caption.

### 2.9 The site we are replacing — measured, live

The deployed site is **not** the code in this repository. `mynoosaheads.vercel.app` serves an
older build; the repository is on branch `feat/MSN-3300-groundup` at `5e3ba05`.

| Live URL | Status | Height | Words | Images | Note |
| --- | --- | --- | --- | --- | --- |
| `/` | 200 | 3,957px | 714 | 3 (1 in `main`) | H1 "By the headland, by the bar."; sections "What the coast is doing right now" (y930), "Pick where you want to start" (y1,831), "Editorial first. Disclosure second." (y2,806) |
| `/accommodation` | 200 | 5,923px | 882 | 7 | |
| `/things-to-do` | 200 | 7,099px | 896 | 8 | |
| `/terms` | 200 | 3,366px | 732 | 3 | |
| `/stay` | **404** | 1,213px | 229 | 2 | "Page not found" |
| `/see-do` | **404** | 1,213px | 229 | 2 | "Page not found" |
| `/destinations` | **404** | 1,213px | 229 | 2 | "Page not found" |
| `/whats-on` | **404** | 1,213px | 229 | 2 | "Page not found" |
| `/plan` | **404** | 1,213px | 229 | 2 | "Page not found" |

**This is the most consequential finding in the whole study for the URL work.** The five hubs
the repository builds (`/stay`, `/see-do`, `/destinations`, `/whats-on`, `/plan`) **have never
been deployed and have never been indexed.** The URLs that carry whatever search equity this
site has are the eight v2 pages: `/`, `/surf-and-weather`, `/noosa-national-park`,
`/accommodation`, `/things-to-do`, `/fishing-reports`, `/boats-and-watercraft`,
`/travel-and-transport`, `/webcams`, plus `/about`, `/contact`, `/hello-noosa`, `/privacy`,
`/terms` and `/styleguide`.

The redirect map in §5.3 is built from the **live** list, not the repository list.

---

## 3. What the evidence supports

### 3.1 Navigation: six items is right, and the second level is where the work is

Every destination guide measured uses five to seven top-level items. Visit Noosa has six plus
a CTA; Visit NSW has six; Experience Gold Coast has seven; Time Out's city level has
nineteen, which is a city guide at a scale we will never have. Albert's Rule N fixes our top
level at **six**, and the six he names are the right six: **Destinations · Stay · See & Do ·
Eat & Drink · What's On · Plan**.

The second level is where the sites differ, and the differences are instructive:

- **10 / 10 / 10 / 9 / 7 / 0** — Visit Noosa's distribution. A flat, wide second level, with
  one item (What's On) deliberately empty.
- **11 / 11 / 9** — Visit NSW, plus `Events`, `Deals` and `Travel Inspiration` as top-level
  items. A state guide needs those; a village guide does not.
- **10 / 4 / 8 / 7 / 8** — Experience Gold Coast, which spends a top-level item on `Study`.

**What we take:** a wide, flat second level; a "See all" link in every panel (Visit NSW does
this and it is the difference between a menu and a trap); no second level under What's On.
**What we refuse:** a top-level item for sustainability or for deals. Ours is a
single-destination site; the second level is for *places and needs*, not for campaigns.

### 3.2 A destination page is a photograph sequence with three short text blocks

Measured on Visit Noosa: hero (image only), intro (88 words), gallery (6 images, 0 words),
three-up text (275 words), one tinted band (46 words + 1 image), one collection (33 words).
Six sections, five of them under 350 words.

**The proportion that matters:** 24% of the page is image-only and carries 0% of the words;
16% of the page is text and carries 34% of the words. A destination page is not an article
with pictures. It is a sequence of photographs with three short pieces of writing between
them.

### 3.3 "Where to stay" is a directory, and the card is the product

The three implementations disagree about what a card is for. Visit Noosa's card is a
**label** (image + name). Airbnb's and Booking.com's cards are **decisions** (image, what it
is, where it is, how good it is, what it costs, one action).

We cannot show a rating or a price we have not verified. We can show **what kind of place it
is, where it is, how far it is from the thing the reader came for, one honest line, and one
action**. That is a decision card with the two unverifiable rows removed — and it is more
useful than Visit Noosa's label at a fraction of Booking.com's complexity.

### 3.4 An event page's job is currency, not description

Visit Noosa leads with a date range and no year. Gold Coast leads with an absolute date.
Sunshine Coast adds a star rating to an event, which tells a reader nothing. Nobody separates
recurring from one-off.

**What we take:** absolute dates with a year, an explicit "checked on" stamp, and a separate
home for recurring things (markets, weekly events) so they are never confused with one-offs.
**What we refuse:** a rating on an event; a date without a year; an event card that does not
say who runs it.

### 3.5 The operator page is where the money is, and it is the thinnest page in the study

Visit Noosa's operator page is 715 words. The Urban List's is 599. Booking.com's is 2,983.
Dexter's ranked list puts the operator page's "Book direct" CTA at **rank 2 by value per
session (A$209 per 1,000 sessions)** — the same value as the stay referral rail, and 20× a
display ad.

**A 715-word operator page carrying a rank-2 revenue surface is a mismatch.** The template in
§5.4 T4 fixes it: the operator page gets the photographs, the facts, the honest description,
the practical answers (parking, access, pets, cancellation), the action and the disclosure —
and it is the one template with a hard photograph gate.

### 3.6 Practical information is the content most likely to be wrong, and nobody treats it as a page

Parking, access, pets and safety decide whether a trip works. Across the sites measured:
parking is a sentence, pets is a stay filter, access is a child of Plan, safety is a heading
inside a 1,546-word page. **None of them is a page with an owner and a check date.** Our
`Plan` section gives each one a URL, a check date and a source (§5.2, §5.4 T7).

### 3.7 Nobody publishes provenance. We will.

Fourteen page types measured; one byline, one date, zero source lists, zero "checked"
markers. The trust signals that exist are commercial labels and platform ratings. For a site
with no ratings and no review corpus, **provenance is the only trust signal available** — and
it is the one the whole category has left empty. §5.6.

---

## 4. What we take, and what we refuse

| # | Source | What they do | Our decision |
| --- | --- | --- | --- |
| 1 | Visit Noosa | Six top-level items, wide flat second level (10/10/10/9/7/0) | **Take.** Six items; second level 10/9/8/4/4/0 (§5.1). |
| 2 | Visit Noosa | "Eat & Drink" is a child of See & Do | **Refuse.** Albert's six include Eat & Drink at the top level; a destination site with a dining vertical should spend the slot. |
| 3 | Visit Noosa | Text-free image sections carry the photographic weight | **Take.** Every template has at least one image-only section. |
| 4 | Visit Noosa | Directory card = image + name | **Refuse.** See §3.3. |
| 5 | Visit Noosa | Operator page with 21 photographs, no captions, no credits | **Refuse the photographs' treatment, take the count.** Albert's Rules I8–I9 require a caption and a credit on every non-hero image; we beat the owner's reference here. |
| 6 | Visit Noosa | Event cards with a date range and no year | **Refuse.** Absolute dates with a year and a check stamp. |
| 7 | Visit Noosa | No prices, no ratings, no display advertising anywhere | **Take the honesty, refuse the emptiness.** We publish no price we cannot source, and we say what we do not know. |
| 8 | Visit NSW | A "See all" link in every mega-menu panel | **Take.** |
| 9 | Visit NSW | Events, Deals and Travel Inspiration at the top level | **Refuse.** Six items, fixed by Albert's Rule N. |
| 10 | Experience Gold Coast | Practical information as a card hub, 356 words | **Take the hub, add the judgement.** Each practical page is short, sourced and dated. |
| 11 | Experience Gold Coast | `PARTNER` label on a page | **Take the label discipline.** Dexter's L-18 vocabulary, not the word "Partner". |
| 12 | Visit Sunshine Coast | Star rating on an event card | **Refuse.** |
| 13 | Visit Sunshine Coast | Five place pages, five things-to-do categories, five stay types | **Take the symmetry.** Our second level is balanced the same way. |
| 14 | Lonely Planet | A destination page of 642 words, mostly carousels | **Refuse.** Our destination template has a 450–700 word floor and named sections. |
| 15 | Lonely Planet | Booking widget below the editorial, disclosed | **Take the position.** Dexter's Rule C-6 already requires it. |
| 16 | Time Out | A listicle of 27 entries at ~780 words each | **Refuse the length, take the architecture.** Our guides cap at 1,800 words; the numbered-entry structure stays. |
| 17 | Time Out | A city-level navigation of 19 items | **Refuse.** |
| 18 | Eater | Named bylines on every story | **Take.** |
| 19 | Eater | Map-led curated lists | **Take the idea, defer the build.** A map pane exists in the Directory template; a map-led guide is a phase-2 page. |
| 20 | The Urban List | A city guide that is a feed of numbered collections | **Take the numbered-collection headline, refuse the feed.** Our hubs are edited, not chronological. |
| 21 | The Urban List | A directory of venues with a "Visit Website" CTA and a Partner label | **Take.** It is the smallest operator page that works. |
| 22 | The Urban List | Sponsored listicles in the normal stream | **Refuse.** Dexter's Rule L-18 labels paid content and it never sits in an unpaid list. |
| 23 | Airbnb | Card order: badge → type → rating → title → facts → price | **Take the order, drop the rating and the price.** |
| 24 | Airbnb | 12px radius on booking cards only | **Take.** Already Albert's Rule I2. |
| 25 | Booking.com | Booking action beside the name, above the fold | **Take the position.** Dexter's C-3 caps it at two conversion surfaces above the fold. |
| 26 | Booking.com | Practical answers as sections of the operator page | **Take.** |
| 27 | Booking.com | 16 filter groups | **Refuse.** We have no inventory to filter that finely; eight chips is our ceiling. |
| 28 | Booking.com | "We Price Match", review scores, review counts | **Refuse.** We have no review corpus and no price-match promise. |

---

## 5. THE SPEC — mynoosaheads.com v4 information architecture

**This section is normative.** Build lanes implement it. A deviation requires a written note
in the PR.

### 5.1 Top-level navigation

**Six items. Exactly six** (Albert's Rule N and checklist A16).

`Destinations` · `Stay` · `See & Do` · `Eat & Drink` · `What's On` · `Plan`

Header anatomy is Albert's §10.5: 64px sticky, logo left, six items at `N1` (13px Inter 500,
uppercase, 0.08em), a 24px search icon, **one** primary CTA, and a saved-items icon. The
primary CTA is **`Where to stay` → `/stay`**, because Dexter's rank-1 placement is the stay
referral rail and the header is the most valuable position on the site.

#### Second level

Every panel opens with a **`See all`** link to the hub (Visit NSW's pattern), then the
children, then a `TaxonomyRow`.

**1 · Destinations** → `/destinations` · 10 children

| Label | URL |
| --- | --- |
| Noosa Heads | `/destinations/noosa-heads` |
| Hastings Street | `/destinations/hastings-street` |
| Noosa Junction | `/destinations/noosa-junction` |
| Noosaville | `/destinations/noosaville` |
| Sunshine Beach | `/destinations/sunshine-beach` |
| Peregian Beach | `/destinations/peregian-beach` |
| The park bays and the Spit | `/destinations/other-beaches` |
| Tewantin | `/destinations/tewantin` |
| Noosa Country | `/destinations/noosa-country` |
| Noosa Surrounds | `/destinations/noosa-surrounds` |

The ten ids are the ten already in `src/data/destinations.ts`. **They are kept.** Only one
label changes: "Other beaches" becomes "The park bays and the Spit", because the existing
standfirst already describes exactly that and the old label tells a reader nothing.

**2 · Stay** → `/stay` · 8 children

| Label | URL |
| --- | --- |
| Hotels and resorts | `/stay/hotels-resorts` |
| Apartments | `/stay/apartments` |
| Houses and holiday letting | `/stay/houses` |
| Caravan and camping | `/stay/caravan-camping` |
| Retreats and bed and breakfast | `/stay/retreats-bed-breakfast` |
| Unique stays | `/stay/unique-stays` |
| Pet friendly | `/stay/pet-friendly` |
| Accessible | `/stay/accessible` |

**3 · See & Do** → `/see-do` · 8 children

| Label | URL |
| --- | --- |
| The beaches | `/see-do/beaches` |
| Noosa National Park | `/see-do/national-park` |
| Walks | `/see-do/walks` |
| On the water | `/see-do/water` |
| Surf | `/see-do/surf` |
| Fishing | `/see-do/fishing` |
| With kids | `/see-do/with-kids` |
| When it rains | `/see-do/rainy-day` |

**4 · Eat & Drink** → `/eat-drink` · 4 children

| Label | URL |
| --- | --- |
| Hastings Street | `/eat-drink/hastings-street` |
| Noosa Junction | `/eat-drink/noosa-junction` |
| Noosaville | `/eat-drink/noosaville` |
| Coffee and breakfast | `/eat-drink/coffee-and-breakfast` |

**5 · What's On** → `/whats-on` · **0 children**

Deliberately empty, as Visit Noosa's is. A calendar with a second level is a calendar nobody
can keep current. The hub carries the date rail, the markets and the year's pattern.

**6 · Plan** → `/plan` · 8 children

| Label | URL |
| --- | --- |
| Getting here | `/plan/getting-here` |
| Getting around | `/plan/getting-around` |
| Parking | `/plan/parking` |
| Accessibility | `/plan/accessibility` |
| Travelling with a dog | `/plan/pets` |
| Beach and water safety | `/plan/safety` |
| When to come | `/plan/seasons` |
| Questions we get asked | `/plan/faq` |

**Rules for the second level.**

- **N-IA-1.** The second level is **places and needs**. It is never a campaign, a season, an
  award or a partnership. If something needs a slot in the menu it must be a place or a
  recurring need.
- **N-IA-2.** No child appears under two parents. `/stay/pet-friendly` and `/plan/pets` are
  different pages doing different jobs: the first is a filtered directory, the second is the
  rules (leash laws, beach restrictions, permits). Each links to the other in its body.
- **N-IA-3.** Every child URL is a real page in the inventory (§5.8). A menu link to a page
  that does not exist is a defect, not a placeholder.
- **N-IA-4.** Utility pages (`/conditions`, `/webcams`, `/search`) are **not** in the six.
  They are reached from the header search, from a `ConditionsStrip` on the homepage, from the
  footer, and from the mobile drawer's utility row. The live data is the most-used feature the
  site carries and it must not cost a navigation slot to reach.

### 5.2 URL structure

**Rules.**

- **U-1.** Lowercase, hyphenated, no trailing slash, no dates, no file extensions, no
  query strings in canonical URLs. `trailingSlash: false` is already set in `next.config.mjs`.
- **U-2.** The URL says what the page **is**, not where it sits in the menu. `/see-do/fishing`
  is a fishing page; it is not `/category/see-do/fishing`.
- **U-3.** A page has exactly **one** canonical URL. Where a page appears in two categories it
  is the same URL with one canonical, and both listings link to it.
- **U-4.** Slugs are stable. When a title changes, the slug does not. When a slug must change,
  a 301 is added in the same commit.
- **U-5.** No URL contains a word that is not in the page's H1 or its standfirst.
- **U-6.** Pagination is `?page=2` on the same canonical URL with `rel="prev"`/`rel="next"`;
  the filter state is never in the path.

**The namespaces.**

| Prefix | Contains | Example |
| --- | --- | --- |
| `/` | The front page only | `/` |
| `/destinations/[slug]` | One place | `/destinations/noosa-heads` |
| `/stay` and `/stay/[slug]` | The stay hub, then one stay type or attribute | `/stay/apartments` |
| `/see-do/[slug]` | One activity | `/see-do/national-park` |
| `/eat-drink/[slug]` | One eating area or need | `/eat-drink/hastings-street` |
| `/whats-on` and `/whats-on/[slug]` | The calendar, then one event shape | `/whats-on/markets` |
| `/plan/[slug]` | One practical answer | `/plan/parking` |
| `/guides/[slug]` | Long-form editorial | `/guides/coastal-walk` |
| `/operators/[slug]` | One operator | `/operators/netanya-noosa` |
| `/conditions` | Live data | `/conditions`, `/conditions/webcams` |
| `/search` | Search results | `/search?q=hastings` |
| `/[slug]` (top level) | Legal, policy, about, contact | `/privacy`, `/advertising-policy` |

**Why operators get their own namespace.** An operator can belong to two categories — a resort
with a restaurant, a surf school that also hires boards. Under a category-prefixed scheme that
operator needs two URLs and therefore two pages, one of which duplicates the other. Under
`/operators/[slug]` it has one URL, one canonical, and every category links to it. The cost is
a longer path and a weaker category signal in the URL; the benefit is that the site never
publishes the same operator twice. **This is the decision; it is reversible only by a full
redirect pass.**

**Facet URLs.** Directory filters are query parameters (`/stay?type=apartments&pets=1`), never
paths. The eight type pages in §5.1 are **real pages with their own copy**, not filter states —
that is the difference between an indexable category page and a duplicate of the hub.

### 5.3 Redirects

**Source of truth: the live deployment, not the repository.** §2.9 establishes that the five
v3 hubs have never been deployed. The redirect map is therefore built from the fourteen URLs
that are live and indexed today, plus the five that exist only in the repository.

**301, permanent, one hop, no chains.**

| Live URL (v2, indexed) | Redirects to | Why |
| --- | --- | --- |
| `/accommodation` | `/stay` | the stay hub replaces it |
| `/things-to-do` | `/see-do` | the see-and-do hub replaces it |
| `/travel-and-transport` | `/plan/getting-here` | one page becomes two; this is the larger half |
| `/surf-and-weather` | `/conditions` | live data moves to its own namespace |
| `/noosa-national-park` | `/see-do/national-park` | the park is an activity, not a top-level section |
| `/fishing-reports` | `/see-do/fishing` | |
| `/boats-and-watercraft` | `/see-do/water` | |
| `/webcams` | `/conditions/webcams` | |
| `/hello-noosa` | `/about` | a welcome page with no job once the front page is rebuilt |
| `/styleguide` | `/styleguide` | kept, `noindex`, not in the sitemap |
| `/about`, `/contact`, `/privacy`, `/terms` | unchanged | |

**Repository-only URLs (never deployed, never indexed).** `/stay`, `/see-do`, `/destinations`,
`/whats-on`, `/plan` are **kept as-is** and become real v4 pages. No redirect is required, but
each must resolve 200 at launch so that any internal or accidental external link does not 404.

**New URLs that must not 404 at launch** (they are linked from the menu): every child in §5.1,
`/conditions`, `/conditions/webcams`, `/search`, `/editorial-policy`, `/advertising-policy`,
`/image-credits`.

**Rules.**

- **R-1.** A redirect is a 301 with a `Location` header and no body. Never a 302, never a
  meta refresh, never a client-side router push.
- **R-2.** No redirect chains. If a target moves again, the original source is updated to
  point at the final target.
- **R-3.** The `/404` page offers the six hubs, the search field and the conditions link. It
  does not apologise at length.
- **R-4.** The sitemap is regenerated from the route table, not hand-written. The current
  `src/app/sitemap.ts` hard-codes 18 URLs and **must be replaced** with a generator, or every
  new page will be invisible to search.
- **R-5.** The canonical host is an open decision (§7.4). Today the site canonicalises to
  `https://mynoosaheads.vercel.app` while `mynoosaheads.com` is a parked lander. **This must be
  settled before launch**, because every redirect, canonical and sitemap entry depends on it.

### 5.4 The eight page templates

Every template is a sequence of Albert's twelve patterns (§10.9 of the visual spec) and
nothing else. **No page may use a pattern twice, and no page may invent a pattern.** Blocks
(§5.5) live inside patterns; a block is never a section.

Every template below states: purpose, ordered sections, the block types used, the word target
and image target for each section, and which photographs it consumes. Word targets are
**body copy**, excluding navigation, footer, labels and captions.

#### T1 · Front

*Purpose.* The front page answers three questions in order: what is this place, what is it
like right now, and where do I start. It is a photograph sequence with six short pieces of
writing, not an article.

*Patterns, in order:* `P03` → `P02` → `P04` → `P09` → `P06` → `P05` → `P07` → `P12` → `P11`
(nine patterns, no repeats — Albert's §10.10.1 recipe).

| # | Section | Pattern | Blocks | Words | Images | Photographs |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Header | — | `Breadcrumb` (omitted on the front page), `SearchField` trigger, `Button` | 0 | 0 | — |
| 2 | Hero still | `P03` | `Eyebrow`, `H1`, `Figure`, `LinkRow` | 20–30 | 1 | one 4:5 portrait of the headland: `coastHeadlandFromSunshine`, `headlandView` or `coastAerialHeads1` |
| 3 | Hero mosaic | `P02` | `Figure`×8, `Badge` (rotated, amber year), `H1`×2, `Rule` | 30–40 | 8 + 1 | eight tiles at mixed ratios across the whole shire: 2 `beach*`, 2 `coast*`, 2 `river*`, 1 `wild*`, 1 `surf*`; the side image is one `town*` or `hastings*` |
| 4 | Editorial lead | `P04` | `Eyebrow`, `H3`, `B1` standfirst, `ArticleMeta` | 45–60 | 1 | the season's lead photograph — `wildHumpback` (winter), `beachSunsetoverNoosa` (summer), `riverCootharabaPink` (shoulder) |
| 5 | Filmstrip | `P09` | `Figure`×8–12, `CarouselArrow`×2, position dots | 0 (captions only) | 8–12 | "the coast in pictures": a mix of `beach*`, `coast*`, `river*`, `wild*` with no two adjacent from the same family |
| 6 | Where to stay | `P06` | `Eyebrow`, `H2`, `Rule`, `Figure`×6, numbered labels | 40–55 | 6 | one per stay type, all place photographs: `hastings`, `beachPeregianBeach`, `riverMarinaTewantin`, `wildTeewahCamping`, `wildCooroyButterFactory`, `town*` |
| 7 | Why we love it | `P05` | `Eyebrow`, `H2`, `H2`×3, `B3`×3 | 165–190 | 0 | — |
| 8 | This month | `P07` | `Eyebrow`, `H2`, `Card`×4, `EventCard`×4 | 110–140 | 4 | four event or season photographs, one per card |
| 9 | Tinted band | `P12` | `Eyebrow`, `H3`, `B2`, `Button` | 60–80 | 1 | one square image: `parkWalk`, `wildCoastalWalk` or `riverUpperCanoe` |
| 10 | Dark band | `P11` | `D2` statement, `B1`, `Button` | 35–50 | 0 | — |
| 11 | Footer | — | `TaxonomyRow`, `SourceList` (photography credits line) | 0 | 0 | — |

**Totals: 29–34 images (minimum 24 ✓), 505–645 words, document height 6,000–7,500px
(Albert's A27).** The low figure is Albert's recipe count, which treats the `P02` side image
as part of the mosaic; the literal sum of the table above is 30.

*Commercial placement.* One `PartnerRail` is permitted **below** the "This month" grid and
above the tinted band, and only when a signed stay agreement exists (Dexter rank 1). No
display advertising on the front page at launch: Dexter's Rule C-16 requires ranks 1–5 to be
built first, and a leaderboard under the hero would put the first commercial unit above the
first 300 words (Rule C-7).

*Conditions strip.* The live data is reached from a `ConditionsStrip` block placed inside the
dark band: "Surf, tide and wind right now →". It is a link, not a widget; the widget lives at
`/conditions`.

#### T2 · Place

*Purpose.* One village, beach or region. It answers: why people come, what it is actually
like, what it looks like, where to eat, where to stay, and how to get there. It is the second
most important template on the site and the one the owner's reference does best.

*Patterns, in order:* `P01` → `P10` → `P09` → `P05` → `P12` → `P06` → `P07` → `P11`
(eight patterns, no repeats — Albert's §10.10.2 recipe).

| # | Section | Pattern | Blocks | Words | Images | Photographs |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Hero bleed | `P01` | `Eyebrow`, `H1`, `B1` standfirst, `Button` | 25–35 | 1 | the place's signature view, 3:2, full-bleed. Noosa Heads: `coastAerialHeads1` or `headlandView`; Hastings Street: `hastings`; Noosa Junction: a `town*` frame; Noosaville: `riverNoosavilleFromShore`; Sunshine Beach: `sunshine`; Peregian: `beachPeregianBeach`; park bays: `coastAlexandriaHellsGate`; Tewantin: `tewantinMain`; Noosa Country: `wildTinbeerwahView`; Surrounds: `wildRainbowBeach` or `wildDoubleIslandPoint` |
| 2 | Breadcrumb | — | `Breadcrumb` | 0 | 0 | — |
| 3 | Intro | `P10` (intro only) | `B1` standfirst, `B2`×2–3, `ArticleMeta`, `CheckStamp` | 120–180 | 0 | — |
| 4 | Filmstrip | `P09` | `Figure`×6–10, `CarouselArrow`×2 | 0 (captions only) | 6–10 | 6–10 photographs of this place only, from one family where possible |
| 5 | Three-up text | `P05` | `Eyebrow`, `H2`, `H2`×3, `B3`×3 | 165–190 | 0 | — |
| 6 | Tinted band | `P12` | `Eyebrow`, `H3`, `B2`, `Button` | 60–80 | 1 | one square image of the place |
| 7 | Guides collection | `P06` | `Eyebrow`, `H2`, `Rule`, `Figure`×9, numbered labels | 55–75 | 9 | nine guide thumbnails, one per linked guide |
| 8 | Stay nearby | `P07` | `Eyebrow`, `H2`, `Card`×4 | 110–140 | 4 | operator-supplied where available; otherwise place photographs captioned as the street or beach, never as the property |
| 9 | Dark band | `P11` | `D2`, `B1`, `Button`, `FactStrip` | 60–90 | 0 | — |
| 10 | Footer | — | `TaxonomyRow`, `SourceList` | 0 | 0 | — |

**Totals: 21–25 images (minimum 14 ✓), 595–790 words.**

*The `FactStrip`* in the dark band carries four links — parking, access, dogs, safety — each
to the relevant `/plan` page. It is the practical hook that every reference site omits
(§3.6).

*Commercial placement.* At most **one** booking widget, below the editorial answer and below
the filmstrip (Dexter's Rule C-6). Never above the intro. The stay cards in section 8 carry
the referral link and the per-block disclosure; they are a directory rail, not a commercial
block, and are labelled as a rail.

#### T3 · Directory

*Purpose.* A filtered list of things of one kind, with a working filter, an honest card and a
map. Three variants: **T3a Operators** (stay, and later eat and do), **T3b Events**, and
**T3c Index** (a section hub).

##### T3a · Directory — Operators

*Patterns, in order:* `P01` → `P06` → `P09` → `P07m` → `P05` → `P10` → `P11` (seven patterns,
no repeats — Albert's §10.10.3 recipe plus the filmstrip the image minimum requires).

| # | Section | Pattern | Blocks | Words | Images | Photographs |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Hero bleed | `P01` | `Eyebrow`, `H1`, `B1` | 25–35 | 1 | a place photograph that sets the category: `hastings` for the hub, `beachPeregianBeach` for apartments, `wildTeewahCamping` for caravan and camping |
| 2 | Breadcrumb | — | `Breadcrumb` | 0 | 0 | — |
| 3 | Filter rail | — | `Chip`×8, `SortSelect`, `MapToggle` | 0 | 0 | — |
| 4 | By type | `P06` | `Eyebrow`, `H2`, `Rule`, `Figure`×6, numbered labels | 40–55 | 6 | one per type, all place photographs |
| 5 | Results and map | `P07m` | `StayCard`×8–12, `MapPane`, `Pagination`, `NoPhotoCard` where needed | 240–360 | 8–12 | **operator-supplied only.** A card with no operator photograph uses `NoPhotoCard` (see the gate below) |
| 6 | Before you book | `P05` | `Eyebrow`, `H2`, `H2`×3, `B3`×3 | 165–190 | 0 | — |
| 7 | Questions | `P10` | `H2`, `FaqList` (5–8), `SourceList` | 300–420 | 0 | — |
| 8 | Dark band | `P11` | `D2`, `B1`, `Button` | 35–50 | 0 | — |
| 9 | Footer | — | `TaxonomyRow` (all types, attributes and places) | 0 | 0 | — |

**Totals: 7 place images (15 with the required filmstrip) + 8–12 card images = 15–27.
Words 805–1,110.**

**The launch gate (this is a rule, not a note).** The stay hub must reach 18 images
(Albert's §10.4.2). Its place photographs supply 7 (hero 1 + by-type collection 6). Therefore:

> **The stay directory does not ship until at least three operators have supplied a
> photograph.** Until then `/stay` ships as **T3c Index** — a category page of 11–15 place
> images with no operator rows — and the site does not describe itself as having a stay
> directory. This is the same condition as Dexter's rank-1 placement: the directory is the
> product of a signed agreement, not of a layout.

*Required addition for the directory variant:* a `P09` filmstrip of 8 room or place
photographs between sections 4 and 5. It is what lifts the page from 7 place images to 15, and
it is the pattern that sells a room. **It is required, not recommended**, because without it
the page cannot reach 18 images even with operator cards. With it, the arithmetic is
15 place + 8–12 card = 23–27 images.

*Commercial placement.* Ranks 1, 3 and 4 from Dexter's §8.3 live here: the direct referral
rail (rank 1), the OTA fallback rail (rank 3) and at most one booking widget below the results
(rank 4). The widget is never above the results. Every card that carries a compensated link
carries its own disclosure sentence (Dexter §6.6) inside the card, within 24px of the link.

##### T3b · Directory — Events

*Patterns, in order:* `P01` → `P07` → `P06` → `P05` → `P10` → `P11` (six patterns, no
repeats).

| # | Section | Pattern | Blocks | Words | Images | Photographs |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Hero bleed | `P01` | `Eyebrow`, `H1`, `B1` | 25–35 | 1 | `hastingsLights`, `market` or a `beach*` frame with people in it |
| 2 | Breadcrumb | — | `Breadcrumb` | 0 | 0 | — |
| 3 | Date rail | — | `EventDateRail`, `CheckStamp`, `Chip`×4 (This week / This month / Later / Recurring) | 20–30 | 0 | — |
| 4 | Events | `P07` | `EventCard`×8–12, `Pagination` | 400–600 | 8–12 | one per event, supplied by the organiser or a place photograph of the venue, captioned as the venue |
| 5 | Browse by kind | `P06` | `Eyebrow`, `H2`, `Rule`, `Figure`×6, numbered labels | 40–55 | 6 | markets, sport, music, food, art, community |
| 6 | How to know what is on | `P05` | `Eyebrow`, `H2`, `H2`×3, `B3`×3 | 165–190 | 0 | — |
| 7 | Questions | `P10` | `H2`, `FaqList` (4–6), `SourceList` | 250–350 | 0 | — |
| 8 | Dark band | `P11` | `D2`, `B1`, `Button` | 35–50 | 0 | — |
| 9 | Footer | — | `TaxonomyRow` | 0 | 0 | — |

**Totals: 15–19 images, 935–1,310 words.**

*Rules for this page.*

- **E-1.** Every event card carries an **absolute date with a year** (`Sat 5 December 2026`),
  never a bare day and month. Visit Noosa's cards carry no year (§2.4) and go stale silently.
- **E-2.** Every event card names **who runs it** and links the organiser's own page. The
  organiser is the only authority; if the organiser's page and a third-party listing disagree,
  the organiser is right.
- **E-3.** Every event card carries the **`CheckStamp`**: "Checked 5 December 2026". An event
  whose stamp is older than 14 days is removed from the list, not left to rot.
- **E-4.** Recurring events (markets, weekly sessions) live in their own page (`/whats-on/markets`)
  and are **never** mixed into the dated list. This is the one structural idea we take from
  Visit Noosa, and we make it a rule rather than a promo card.
- **E-5.** No rating on an event card. Visit Sunshine Coast puts a star rating on events
  (§2.4); it tells a reader nothing about whether the event is on.
- **E-6.** No price on an event card unless it is a total, sourced and dated (Dexter L-15 to
  L-17). Where we hold no price we say "Price on the organiser's page".

#### T3c · Directory — Index

*Purpose.* A section hub: the page a reader lands on when they click a top-level item. It
lists the section's children, says what the section is for, and gets out of the way. Four of
the six hubs use it (`/destinations`, `/see-do`, `/eat-drink`, `/plan`); `/stay` uses T3a and
`/whats-on` uses T3b. `/search` uses it with a results list in place of the collection.

*Patterns, in order:* `P01` → `P10` → `P06` → `P07` → `P05` → `P11` (six patterns, no
repeats).

| # | Section | Pattern | Blocks | Words | Images | Photographs |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Hero bleed | `P01` | `Eyebrow`, `H1`, `B1` | 25–35 | 1 | the section's signature photograph |
| 2 | Breadcrumb | — | `Breadcrumb` | 0 | 0 | — |
| 3 | What this section is | `P10` (intro only) | `B1`, `B2`×2, `CheckStamp` | 90–140 | 0 | — |
| 4 | The children | `P06` | `Eyebrow`, `H2`, `Rule`, `Figure`×6–10, numbered labels | 55–90 | 6–10 | one per child, all different |
| 5 | Featured | `P07` | `Eyebrow`, `H2`, `Card`×4 | 110–140 | 4 | four from the section |
| 6 | Three things to know | `P05` | `Eyebrow`, `H2`, `H2`×3, `B3`×3 | 165–190 | 0 | — |
| 7 | Dark band | `P11` | `D2`, `B1`, `Button` | 35–50 | 0 | — |
| 8 | Footer | — | `TaxonomyRow` | 0 | 0 | — |

**Totals: 11–15 images, 480–645 words.**

*Rule.* A hub is **edited, not chronological**. The Urban List's city guide is a feed of
whatever was published last (§2.8); ours is a fixed set of children in a fixed order that
changes only when the content model changes.

#### T4 · Operator

*Purpose.* One hotel, restaurant or tour. It is the page the money is attached to (Dexter's
rank 2, A$209 per 1,000 sessions) and the page every reference site does worst. It must
answer: what is it, what is it actually like, what does it cost, where is it, what are the
rules, and how do I book — in that order, with the action beside the name.

*Patterns, in order:* `P01` → `P10` → `P09` → `P05` → `P12` → `P07` → `P11`
(seven patterns, no repeats).

| # | Section | Pattern | Blocks | Words | Images | Photographs |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Hero bleed | `P01` | `Eyebrow` (type + place), `H1` (trading name), `B1` standfirst, **`Button` (primary: "Book direct")**, `Disclosure` | 25–40 | 1 | the operator's own best photograph, 3:2, full-bleed |
| 2 | Breadcrumb | — | `Breadcrumb` (Place / Type / Name) | 0 | 0 | — |
| 3 | Facts strip | — | `FactTable`, `Disclosure`, `SourceList` | 60–90 | 0 | — |
| 4 | What it is actually like | `P10` | `B1`, `B2`×4–6, `Figure`, `PullQuote`, `FactList`, `FaqList` (4–6), `SourceList` | 550–750 | 1 | one interior or detail photograph, captioned and credited |
| 5 | Gallery | `P09` | `Figure`×8–12, `CarouselArrow`×2 | 0 (captions only) | 8–12 | the operator's photographs |
| 6 | Three things worth knowing | `P05` | `Eyebrow`, `H2`, `H2`×3, `B3`×3 | 165–190 | 0 | — |
| 7 | Around it | `P12` | `Eyebrow`, `H3`, `B2`, `Button` | 60–80 | 1 | one photograph of the street, beach or view, captioned as the location |
| 8 | More like this | `P07` | `Eyebrow`, `H2`, `Card`×4 | 110–140 | 4 | operator-supplied |
| 9 | Dark band | `P11` | `D2`, `B1`, `Button` (secondary CTA), `Disclosure` | 40–60 | 0 | — |
| 10 | Footer | — | `TaxonomyRow` | 0 | 0 | — |

**Totals: 15–19 images, 1,010–1,350 words.**

**The photograph gate.** A filmstrip must contain at least 8 slides (Albert's §10.9 `P09` rule
and anti-pattern 19). Therefore:

> **An operator page does not ship with fewer than 8 operator-supplied photographs.** An
> operator with fewer photographs gets a directory row and no page. A placeholder, a stock
> photograph, a photograph of a different property or an AI-generated image is not an operator
> photograph.

**The facts strip (`FactTable`) carries, in this order, and nothing else:**

1. Type (hotel / apartment / house / caravan park / restaurant / tour)
2. Address, as published by the operator
3. Distance to the nearest named anchor ("320 m to Hastings Street"), with the source of the
   measurement stated in `SourceList`
4. Price — **only** if it satisfies Dexter's L-15 to L-17 (a total, inclusive, sourced, dated,
   removed after 30 days). Otherwise the row reads "Price on the operator's own page".
5. Check-in and check-out times — only if published by the operator
6. Contact — the operator's own website and, if they publish one, their phone number. We
   publish no phone number the operator does not publish.
7. The last date we checked the above

**Rules.**

- **O-1.** Two conversion surfaces above the fold at most (Dexter C-3): the hero CTA and the
  disclosure line beside it. The facts strip's link is a third surface and sits below the fold.
- **O-2.** The CTA says what it does: **"Book direct"** for a signed operator, **"Check
  availability"** for an OTA fallback. Never "Book now", never "Enquire", never a bare arrow.
- **O-3.** Every compensated link carries `rel="sponsored nofollow noopener"` (Dexter C-8) and
  the per-block disclosure sentence from Dexter's §6.6, inside the block, within 24px of the
  link.
- **O-4.** We describe; we do not rate. No star rating, no score, no "best", no "top", no
  "must-do" (Dexter's Rule 2 and §4.3). If we were given something free, the page says so
  (Dexter's §6.6 "Gifted experience" sentence).
- **O-5.** The "three things worth knowing" block is the honest one: parking, minimum stay,
  cancellation. It is the block that earns the page its keep, and it is the block no reference
  site has.
- **O-6.** A page is not published until the operator has confirmed the facts in writing. The
  confirmation date is the `CheckStamp`.

#### T5 · Guide

*Purpose.* Long-form editorial: the coastal walk, the river, the hinterland, "nine ways to
Noosa Heads". It is the only template where the writing is the product, and it is where the
site's voice is won or lost.

*Patterns, in order:* `P01` → `P10` → `P08` → `P11` (four patterns, no repeats).

| # | Section | Pattern | Blocks | Words | Images | Photographs |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Hero bleed | `P01` | `Eyebrow`, `H1`, `B1` standfirst, `ArticleMeta` | 30–45 | 1 | the guide's subject, 3:2, full-bleed |
| 2 | Breadcrumb | — | `Breadcrumb` | 0 | 0 | — |
| 3 | Body | `P10` | `B1` standfirst, `B2` paragraphs, `D2`/`H2` headings, `Figure`×5–7, `PullQuote`×1–2, `Checklist`, `SourceList`, `CheckStamp` | 1,100–1,800 | 5–7 | one figure per major section, each captioned and credited; no two figures from the same photo family in a row |
| 4 | Read next | `P08` | `Eyebrow`, `H2`, `CardTall`×3 | 90–120 | 3 | three portrait (4:5) photographs from other guides |
| 5 | Dark band | `P11` | `D2`, `B1`, `Button` | 35–50 | 0 | — |
| 6 | Footer | — | `TaxonomyRow` | 0 | 0 | — |

**Totals: 9–11 images (minimum 8 ✓), 1,255–2,015 words.**

**The numbered-collection variant.** A guide may be a numbered collection ("Nine ways to
Noosa Heads"). The structure does not change: the entries are `D2` headings inside the same
`P10` body, each with one `Figure` and 120–180 words. **Rules for the variant:**

- **G-1.** The number in the headline is the number of entries. Never "9 of the best" with
  seven entries, and never a number the body does not deliver.
- **G-2.** Entries are ordered by an editorial rule that is written in the standfirst and
  does not reference payment (Dexter's Rule 4). "In the order you would walk them" is a rule;
  "our favourites" is not.
- **G-3.** An entry is 120–180 words. Time Out's listicle runs ~780 words per entry across
  27 entries (§2.8); that is 11,206 words and it is unmaintainable. **A guide that would
  exceed 1,800 words is split into two guides.**
- **G-4.** No entry may be a commercial block in disguise. If an operator pays for an enhanced
  listing, the entry is labelled `Sponsored` and sits in a fixed slot; it does not move up the
  order.

*Commercial placement.* One in-article unit per 1,200–1,500 words, never within 2,400px of
the previous one, never above the first 300 words (Dexter C-5, C-7). A `PartnerRail` may sit
between the body and "Read next" if a signed agreement exists.

#### T6 · Conditions

*Purpose.* The live data: surf, tide, wind, UV, and the webcams. This is the feature the site
already has (`lib/live-data.ts`) and the one readers return for. It must load fast, state its
sources, and never look like a dashboard.

*Patterns, in order:* `P03` → `P07` → `P09` → `P05` → `P10` → `P11` (six patterns, no
repeats).

| # | Section | Pattern | Blocks | Words | Images | Photographs |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Title block | `P03` | `Eyebrow`, `H1`, `Figure`, `CheckStamp` | 15–25 | 1 | one 4:5 portrait: `surfPoint2020`, `surfMainBeachSurfer` or `beachSunriseFisherman` |
| 2 | Breadcrumb | — | `Breadcrumb` | 0 | 0 | — |
| 3 | Now | — | `ConditionsPanel` (swell, wind, tide, UV, water temperature), `SourceList`, `CheckStamp` | 60–90 | 0 | — |
| 4 | The four views | `P07` | `Eyebrow`, `H2`, `Card`×4 | 110–140 | 4 | `surfFirstPoint`, `beachLagunaBay`, `riverMouth02`, `marineBlueBottle` |
| 5 | Webcams | `P09` | `WebcamTile`×8, `CarouselArrow`×2, `SourceList` | 0 | 8 | live webcam frames, each credited to the operator of the feed |
| 6 | What the numbers mean | `P05` | `Eyebrow`, `H2`, `H2`×3, `B3`×3 | 165–190 | 0 | — |
| 7 | How we get the numbers | `P10` | `H2`, `B2`×2–3, `SourceList`, `FaqList` (3–4) | 220–320 | 0 | — |
| 8 | Dark band | `P11` | `D2`, `B1`, `Button` | 35–50 | 0 | — |
| 9 | Footer | — | `TaxonomyRow` | 0 | 0 | — |

**Totals: 13 images, 605–815 words.**

**Rules.**

- **C-1.** Every number on this page names its source and its retrieval time. The Bureau of
  Meteorology, Open-Meteo and the tide table are named in `SourceList` with the time of the
  last fetch.
- **C-2.** A webcam is credited to whoever operates the feed, with a link to their page. We
  embed or link; we do not re-host a feed we do not have rights to.
- **C-3.** The page states plainly that conditions change and that the flags on the beach are
  the authority, not the page. This is a safety statement, not a disclaimer.
- **C-4.** No commercial unit on this page above the fold. A surf-lesson or hire `PartnerRail`
  may sit below "What the numbers mean" if a signed agreement exists.

#### T7 · Practical

*Purpose.* One practical answer: getting here, getting around, parking, access, dogs, safety,
seasons, FAQ. These are the pages most likely to be wrong and the ones nobody else maintains
(§3.6). Each is short, sourced, dated and owned.

*Patterns, in order:* `P01` → `P10` → `P05` → `P07` → `P11` (five patterns, no repeats).

| # | Section | Pattern | Blocks | Words | Images | Photographs |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Hero bleed | `P01` | `Eyebrow`, `H1`, `B1` | 25–35 | 1 | the subject: `boatFerryMidRiver` (getting around), `beachGroynes` or a `town*` frame (parking), `walkway` (access), `wildDingo` or `beachNorthShoreHorses` (dogs), `beachNoosaHeadsSLSC` (safety), `riverMorning` (seasons) |
| 2 | Breadcrumb | — | `Breadcrumb` | 0 | 0 | — |
| 3 | The answer | `P10` | `B1`, `B2`×3–6, `Figure`×1–2, `FactTable`, `Checklist`, `AlertLink`, `SourceList`, `CheckStamp` | 350–600 | 1–2 | one or two photographs that show the thing itself |
| 4 | Three things people get wrong | `P05` | `Eyebrow`, `H2`, `H2`×3, `B3`×3 | 165–190 | 0 | — |
| 5 | Other practical questions | `P07` | `Eyebrow`, `H2`, `Card`×4 | 110–140 | 4 | one per linked practical page |
| 6 | Dark band | `P11` | `D2`, `B1`, `Button` | 35–50 | 0 | — |
| 7 | Footer | — | `TaxonomyRow` | 0 | 0 | — |

**Totals: 6–7 images, 685–1,015 words.**

**Rules.**

- **P-1.** Every practical page carries an `AlertLink` to the authority's own live page
  (QPWS park alerts, QLD Traffic, BOM warnings, Noosa Council). The site's own copy is the
  durable part; the authority holds the current part. **We never restate a live alert.**
- **P-2.** Every practical page carries a `CheckStamp` and a **`NextCheck` date**. Practical
  pages are re-checked on a schedule: safety and access every 90 days, parking every 180 days,
  seasons annually. A page past its `NextCheck` date is flagged in the build and cannot ship.
- **P-3.** No fares, timetables, permit fees or opening hours. Where a figure would sit, the
  page links the authority that publishes it. This is the existing house rule and it is
  retained.
- **P-4.** Accessibility content uses the word "accessible" only with the specific thing named:
  "step-free entry", "a beach access mat at Main Beach", "a beach wheelchair hired through the
  Visitor Information Centre". The word is not standardised and we say so.

#### T8 · Notice

*Purpose.* The pages that carry the site's obligations and its character: about, contact,
editorial policy, advertising policy, privacy, terms, image credits. They are short, plain
English, and never a wall of legalese.

*Patterns, in order:* `P03` (title block only) → `P10` → footer. **Two patterns.** No hero
photograph, no filmstrip, no dark band. A legal page with a full-bleed photograph is a page
trying to be something else.

| Page | Words | Images | Blocks |
| --- | --- | --- | --- |
| `/about` | 500–700 | 1 | `B1`, `B2`, `Figure`, `SourceList`, `ArticleMeta` |
| `/contact` | 150–250 | 0 | `B2`, `FactTable` (email, postal address if any), `SubmitForm` |
| `/editorial-policy` | 500–700 | 0 | `B2`, `Checklist`, `SourceList`, `CheckStamp` |
| `/advertising-policy` | 500–700 | 0 | `B2`, `FactTable` (the four label words), `SourceList` |
| `/privacy` | 600–900 | 0 | `B2`, `FactTable`, `SourceList` |
| `/terms` | 600–900 | 0 | `B2`, `SourceList` |
| `/image-credits` | 0 (generated) | 0 | `CreditLedger` — rendered from the photograph manifest |

**Rules.**

- **N-1.** `/advertising-policy` and `/editorial-policy` are linked from the footer **and from
  every commercial block** (Dexter's checklist). A disclosure that cannot be traced to a policy
  is a disclosure that fails the ACCC's overall-impression test.
- **N-2.** `/privacy` must describe what is actually served. Ads stay off until
  `NEXT_PUBLIC_ADSENSE_CLIENT_ID` is set, so the page is true by default; if ads are switched
  on, the page must be updated in the same release.
- **N-3.** `/image-credits` is generated from the manifest, never hand-written. See §5.9 for
  the manifest gap that currently blocks it.

### 5.5 Element inventory — every block type

A **block** is a component that sits inside a pattern. Blocks do not create sections and do
not have vertical padding of their own beyond the pattern's. Every block below has a word
budget and an image budget; a block that exceeds its budget is a content defect, not a layout
defect.

**Blocks that already exist in Albert's component inventory (§10.8) and are used unchanged:**
`Button`, `Card`, `CardWide`, `CardTall`, `StayCard`, `Eyebrow`, `Rule`, `Chip`,
`CarouselArrow`, `Badge`, `Breadcrumb`, `Pagination`, `MapPane`, `TaxonomyRow`,
`PullQuote`, `Figure`.

**New blocks this document adds.**

| Block | What it is for | Words | Images | Used by |
| --- | --- | --- | --- | --- |
| `ArticleMeta` | Byline, role and the three dates (§5.6). One line, `L1`/`L2` type. | 12–20 | 0 (optional 32px avatar) | T2, T5, T8 |
| `CheckStamp` | "Checked 5 December 2026". The single most important block on the site. `L2`, `--ink-500`. | 4–8 | 0 | T2, T3, T4, T5, T6, T7, T8 |
| `NextCheck` | "Next check due March 2027". Only on pages with a check schedule. | 4–8 | 0 | T7 |
| `SourceList` | "Where this comes from": 2–6 named authorities with links, and the retrieval date. Rendered as a list at `B3`. | 20–50 | 0 | every template |
| `FactTable` | A two-column table of durable facts (type, address, distance, times, contact). No prices unless L-15 to L-17 are satisfied. | 40–90 | 0 | T3, T4, T7, T8 |
| `FactList` | A short list of checkable statements inside long-form copy ("the coastal walk is 10.8 km return"). Each item names its source in `SourceList`. | 40–80 | 0 | T4, T5, T7 |
| `Checklist` | What to check before you commit — parking, minimum stay, cancellation window, what is included. | 40–80 | 0 | T4, T5, T7 |
| `FaqList` | Question and answer pairs, `H2` question + `B2` answer, 40px apart. Each answer may carry a source link. | 250–420 | 0 | T3, T4, T6, T7 |
| `EventCard` | `Card` with an absolute date, the organiser's name, a one-line description, a `CheckStamp` and a link to the organiser. **No rating.** | 45–60 | 1 | T1, T3b |
| `EventDateRail` | The date window control: This week / This month / Later / Recurring, plus the checked-on stamp. | 20–30 | 0 | T3b |
| `ConditionsPanel` | The live data table: swell, wind, tide, UV, water temperature, each with its source and fetch time. | 60–90 | 0 | T6 |
| `WebcamTile` | One live frame with the operator's name and a link to their page. | 8–14 | 1 (live) | T6 |
| `FactStrip` | Four practical links (parking, access, dogs, safety) inside a dark or tinted band. | 16–24 | 0 | T2 |
| `ConditionsStrip` | One line linking to `/conditions` with the current state in words. | 12–20 | 0 | T1 |
| `Disclosure` | Dexter's per-block sentence (§6.6), inside the block, within 24px of the link, ≥13px, ≥4.5:1. | 15–25 | 0 | every commercial surface |
| `PartnerRail` | A labelled rail of 2–4 commercial blocks. A rail is labelled as a rail and carries its own disclosure (Dexter's Rule 2). | 60–120 | 2–4 | T1, T2, T3, T5, T6 |
| `NoPhotoCard` | A directory card for an operator with no photograph: name, type, distance and one line on `--surface-1`, no image. **Never a grey box, never a stock photograph.** | 25–40 | 0 | T3a |
| `AlertLink` | A link to the authority's live alert page, with the authority's name and the date we last looked. | 12–20 | 0 | T7, T2 |
| `SubmitForm` | A four-field form (name, email, message, what it is about). No phone field, no address field. | 0 | 0 | T8 |
| `SearchField` | The 640 × 64px overlay input (Albert's Rule N3) and the inline results list. | 0 | 0 | header, `/search` |
| `NoResults` | What the search says when it finds nothing: the six hubs, the conditions link, and the contact link. | 25–40 | 0 | `/search` |
| `Correction` | A dated correction note: what was wrong, what it says now, when it changed. | 20–60 | 0 | any page |
| `EditorialNote` | A short aside in the site's voice: "If the organiser's site and a third-party listing disagree, the organiser is right." | 15–40 | 0 | T2, T3, T5, T7 |
| `CreditLedger` | The generated photography credit table: file, caption, author, licence, source page. | 0 (generated) | 0 | T8 |
| `UpdateNote` | A dated note that a page's facts changed ("Parking on Hastings Street changed in November 2026"). | 20–50 | 0 | T2, T7 |

**Rules for blocks.**

- **B-1.** A block never introduces a new section. If a page needs a section that no pattern
  provides, the content model is wrong (Albert's §10.9).
- **B-2.** A block's word budget is a maximum, not a target. A `FactTable` with 200 words is a
  table that should have been two tables or a guide.
- **B-3.** `Disclosure`, `PartnerRail` and `NoPhotoCard` are the only blocks with legal or
  honesty obligations. They are not optional and they are not styled to recede.

### 5.6 The credibility pattern

**The finding this is built on:** of fourteen page types measured across eleven sites, one
carries a usable byline, one carries a date, and none carries a source list, a "checked"
marker or a statement of what was verified (§2.7). The category has left the most available
trust signal empty. This is ours.

**The five parts, and where each appears.**

| Part | What it says | Where | Type |
| --- | --- | --- | --- |
| **Byline** | Who wrote it. A named person where a person wrote it; "The My Noosa Heads editors" where it is a compilation. **Never a invented name.** | Every T2, T5 and T8 page | `ArticleMeta`, `L1` |
| **Published** | The date it first went out. | Metadata and sitemap; not shown on the page | — |
| **Checked** | "Checked 5 December 2026" — the last time a human verified the facts on this page. | Every page except the front page and `/search` | `CheckStamp`, `L2` |
| **Next check** | "Next check due March 2027". | T7 only | `NextCheck` |
| **Sources** | "Where this comes from": 2–6 named authorities, linked, with the retrieval date. | Every page | `SourceList` |

**What we check, and how we say it.** `/editorial-policy` states the list. In summary:

1. **Names** — every operator, place and authority name is checked against the authority's own
   page on the date shown.
2. **Distances** — every distance is measured or taken from the authority, and the method is
   named ("straight-line from the Hastings Street jetty").
3. **Rules** — every rule (leash laws, beach driving permits, fishing limits, park alerts) is
   quoted from the authority and linked, never paraphrased into a different rule.
4. **Prices** — only under Dexter's L-15 to L-17. Otherwise the page says where the price is.
5. **Photographs** — every photograph carries its author, licence and source page. A
   photograph with no credit does not ship (§5.9).
6. **What we did not do** — where we have not visited, have not verified, or hold no answer, the
   page says so in a sentence. "We have not stayed here" is a better sentence than a paragraph
   of hedging.

**The vocabulary of honesty.** These words mean one thing each and are used nowhere else:

| Word | Means | Never used for |
| --- | --- | --- |
| **Checked** | A human read this page against its sources on the date shown | Machine-generated or unreviewed content |
| **Verified** | Confirmed against the authority's own page on the date shown | Something we inferred |
| **Indicative** | A price or figure that is not live (Dexter L-16) | A current price |
| **Sponsored** | An operator paid for this placement (Dexter L-18) | An affiliate link |
| **Affiliate link** | A link that may earn us a commission (Dexter L-18) | A sponsored placement |
| **Advertisement** | A display ad (Dexter L-18) | Anything we chose |
| **Paid content** | An article written to an operator's brief (Dexter L-18) | Our own editorial |

**Local credibility.** `/about` states that the editors are in Noosa Heads, Queensland, what
the site is for, what it refuses to do, and who pays for it. The footer carries one line:
"Independent. Written in Noosa Heads." The claim is modest and it is true; it is the only local
claim the site makes, and it is the one the reader can test by reading the copy.

**Corrections.** A `Correction` block on the page, dated, saying what was wrong and what it
says now. A corrections address on `/contact`. **We do not silently edit a fact that was
wrong** — we correct it and leave the note, for at least 90 days.

### 5.7 Writing rules

These rules exist so the pages do not read as generated. They are checkable, and the ones
marked **✗** are build-lane lint failures.

**Voice.** Dry, specific, mildly opinionated, and never selling. The house voice already exists
in the repository and it is kept: *"The common mistake is treating the shire as one place."*
*"Where a fare or a timetable would sit, we link the authority that publishes it."* Write
like a person who lives there and is not trying to impress you.

**Sentence and paragraph.**

- **W-1 ✗** Median sentence length ≤ 20 words. No sentence over 32 words.
- **W-2 ✗** No paragraph over 90 words. No paragraph of one word.
- **W-3 ✗** No more than two sentences in a row begin with the same word.
- **W-4** Active voice by default. Passive only when the actor is genuinely unknown.
- **W-5** Second person ("you") is allowed in practical pages and nowhere else. Places and
  guides are written in the third person.

**Banned vocabulary ✗.** These words and constructions are build-lane lint failures:

`nestled` · `boasts` · `hidden gem` · `must-visit` · `must-do` · `vibrant` · `bustling` ·
`curated` · `elevate` · `unlock` · `seamless` · `ultimate` · `perfect blend` · `look no
further` · `in conclusion` · `delve` · `tapestry` · `testament to` · `rich history` ·
`whether you're` · `there's something for everyone` · `a feast for the senses` · `bucket
list` · `game-changer` · `nestled in the heart of` · `offers something for` · `is sure to` ·
`will not disappoint` · `in today's world` · `at the end of the day`

**Banned constructions ✗.**

- The tricolon of adjectives: "a vibrant, bustling, must-visit strip".
- "Not just X, but Y".
- A rhetorical question as a heading (except in `FaqList`).
- A standfirst that restates the headline.
- A closing paragraph that summarises the headings.
- A "key takeaways" box.
- An introduction that says what the page will say ("In this guide, we'll explore…",
  "Here's everything you need to know about…", "Let's dive in").
- A heading with a colon and a subtitle ("Noosa Heads: a guide").
- Exclamation marks. Emoji. Ellipses.
- All-caps for emphasis (uppercase is reserved for `L1`, `L2` and `N1` labels — Albert's T8).

**Specificity.**

- **W-6 ✗** Every paragraph contains at least one checkable particular — a name, a distance, a
  time, a rule, a source — or it is cut. "The beaches are beautiful" fails. "Main Beach is
  patrolled all year, with the boardwalk behind it" passes.
- **W-7** No number appears without a source in `SourceList`. If the number cannot be sourced,
  it is removed, not rounded.
- **W-8** Superlatives are claims and need evidence. "The best coffee in Noosa" is a claim we
  cannot support; "The coffee on Hastings Street is expensive and good" is not.
- **W-9** We say what we do not know. "We have not verified the current fee" beats a confident
  guess.

**Headlines.**

- **W-10 ✗** Sentence case. No uppercase display type (Albert's T8).
- **W-11** Card headline ≤ 9 words. `H1` ≤ 14 words. Front-page statement ≤ 10 words.
- **W-12** A headline names the thing and says something about it. "The coastal walk" is a
  label; "The coastal walk is 10.8 kilometres and nobody tells you about the last kilometre" is
  a headline.
- **W-13** No headline may be reused as a page title on another page.

**Captions.**

- **W-14 ✗** A caption is a sentence a person would say out loud, in the present tense, ≤ 18
  words. The repository already states this rule and it is kept.
- **W-15** A caption describes what is in the photograph, not what the page is about. "Surfers
  at the point, where the swell first hits the headland" passes. "Noosa's world-class surf
  scene" fails.
- **W-16** Every photograph carries a caption **and** a credit (Albert's I8). The credit names
  the photographer or source and is never hidden behind a hover.

**Originality.**

- **W-17 ✗** No sentence appears on two pages. The navigation already enforces a version of this
  (a description that restates its own link label is deleted); it applies to body copy too.
- **W-18** We borrow structure from other sites and never their words, images or distinctive
  design. Every sentence on this site is written for it.

### 5.8 Page inventory

**Phase 1 ships 47 pages. Phase 2 adds 24 more. Operator pages are counted separately because
they are gated on agreements, not on build capacity.**

#### Phase 1 — launch (47 pages)

| # | URL | Template | Words | Images | Note |
| --- | --- | --- | --- | --- | --- |
| 1 | `/` | T1 Front | 505–645 | 29–34 | minimum 24 |
| 2 | `/destinations` | T3c Index | 480–645 | 11–15 | |
| 3 | `/destinations/noosa-heads` | T2 Place | 595–790 | 21–25 | minimum 14 |
| 4 | `/destinations/hastings-street` | T2 Place | 595–790 | 21–25 | |
| 5 | `/destinations/noosa-junction` | T2 Place | 595–790 | 21–25 | |
| 6 | `/destinations/noosaville` | T2 Place | 595–790 | 21–25 | |
| 7 | `/destinations/sunshine-beach` | T2 Place | 595–790 | 21–25 | |
| 8 | `/destinations/peregian-beach` | T2 Place | 595–790 | 21–25 | |
| 9 | `/stay` | T3c Index → T3a Directory | 480–645 → 805–1,110 | 11–15 → 15–27 | **gated** — T3c until 3 operators have photographs |
| 10 | `/see-do` | T3c Index | 480–645 | 11–15 | |
| 11 | `/see-do/beaches` | T5 Guide | 1,255–2,015 | 9–11 | numbered collection |
| 12 | `/see-do/national-park` | T5 Guide | 1,255–2,015 | 9–11 | |
| 13 | `/see-do/walks` | T5 Guide | 1,255–2,015 | 9–11 | |
| 14 | `/see-do/water` | T5 Guide | 1,255–2,015 | 9–11 | |
| 15 | `/see-do/surf` | T5 Guide | 1,255–2,015 | 9–11 | |
| 16 | `/see-do/fishing` | T5 Guide | 1,255–2,015 | 9–11 | |
| 17 | `/see-do/with-kids` | T5 Guide | 1,255–2,015 | 9–11 | |
| 18 | `/see-do/rainy-day` | T5 Guide | 1,255–2,015 | 9–11 | |
| 19 | `/eat-drink` | T3c Index | 480–645 | 11–15 | |
| 20 | `/eat-drink/hastings-street` | T5 Guide | 1,255–2,015 | 9–11 | |
| 21 | `/eat-drink/noosa-junction` | T5 Guide | 1,255–2,015 | 9–11 | |
| 22 | `/eat-drink/noosaville` | T5 Guide | 1,255–2,015 | 9–11 | |
| 23 | `/eat-drink/coffee-and-breakfast` | T5 Guide | 1,255–2,015 | 9–11 | |
| 24 | `/whats-on` | T3b Events | 935–1,310 | 15–19 | |
| 25 | `/whats-on/markets` | T3b Events | 935–1,310 | 15–19 | recurring only |
| 26 | `/whats-on/signature-events` | T5 Guide | 1,255–2,015 | 9–11 | the year's pattern, no dates |
| 27 | `/whats-on/school-holidays` | T7 Practical | 685–1,015 | 6–7 | dates belong to the Department of Education |
| 28 | `/plan` | T3c Index | 480–645 | 11–15 | |
| 29 | `/plan/getting-here` | T7 Practical | 685–1,015 | 6–7 | |
| 30 | `/plan/getting-around` | T7 Practical | 685–1,015 | 6–7 | |
| 31 | `/plan/parking` | T7 Practical | 685–1,015 | 6–7 | |
| 32 | `/plan/accessibility` | T7 Practical | 685–1,015 | 6–7 | |
| 33 | `/plan/pets` | T7 Practical | 685–1,015 | 6–7 | |
| 34 | `/plan/safety` | T7 Practical | 685–1,015 | 6–7 | |
| 35 | `/plan/seasons` | T7 Practical | 685–1,015 | 6–7 | |
| 36 | `/plan/faq` | T7 Practical | 685–1,015 | 6–7 | |
| 37 | `/conditions` | T6 Conditions | 605–815 | 13 | |
| 38 | `/conditions/webcams` | T6 Conditions | 605–815 | 13 | live frames |
| 39 | `/about` | T8 Notice | 500–700 | 1 | |
| 40 | `/contact` | T8 Notice | 150–250 | 0 | |
| 41 | `/editorial-policy` | T8 Notice | 500–700 | 0 | |
| 42 | `/advertising-policy` | T8 Notice | 500–700 | 0 | |
| 43 | `/privacy` | T8 Notice | 600–900 | 0 | |
| 44 | `/terms` | T8 Notice | 600–900 | 0 | |
| 45 | `/image-credits` | T8 Notice | 0 (generated) | 0 | **blocked** — see §5.9 |
| 46 | `/search` | T3c Index | 0–40 | 0 | `NoResults` block |
| 47 | `/404` | T8 Notice | 40–80 | 0 | |

**Phase 1 totals: 47 pages, ≈ 35,000–53,000 words of body copy, ≈ 485 image slots.**

#### Phase 2 (24 pages)

| # | URL | Template | Words | Images |
| --- | --- | --- | --- | --- |
| 48–51 | `/destinations/other-beaches`, `/tewantin`, `/noosa-country`, `/noosa-surrounds` | T2 Place | 595–790 each | 21–25 each |
| 52–59 | `/stay/hotels-resorts`, `/apartments`, `/houses`, `/caravan-camping`, `/retreats-bed-breakfast`, `/unique-stays`, `/pet-friendly`, `/accessible` | T3c Index at first; T3a Directory when ≥3 operators in that type have supplied a photograph | 480–645 (Index) / 805–1,110 (Directory) | 11–15 / 15 + cards |
| 60–71 | `/guides/[slug]` × 12 | T5 Guide | 1,255–2,015 each | 9–11 each |

**Phase 2 totals: 24 pages, ≈ 21,000–36,000 words, ≈ 332 image slots.**

#### Operator pages — gated, uncounted

Each operator page is T4 (1,010–1,350 words, 15–19 images, **≥8 operator photographs**). The
count is a function of signed agreements, not of build capacity. **The site launches with
zero operator pages.** Dexter's ranked list requires ranks 1–5 to exist before display
advertising ships; operator pages are ranks 2 and 5.

#### The stay gate, stated once more

`/stay` ships as **T3c Index** (11–15 images, all place photographs, no operator rows) until
at least three operators have supplied a photograph. At that point it becomes **T3a
Directory**. The same rule applies to each of the eight stay type pages individually. The site
never describes a page as a directory when it holds no operators.

### 5.9 Photography — the arithmetic, and the blocker

**Supply — and it is moving.** `public/photos` held **253** files at 13:20 GMT, **533** at
13:45 and **596** at 13:53 on 2026-12-05: the harvest is still running while this document is
being written. **Every number in this section is a snapshot and must be re-counted before the
build starts.** At 13:45 the file-name families were `wild*` 157, `beach*` 136, `town*` 75,
`water*` 49, `coast*` 36, `river*` 26, `boat*` 11, `surf*` 9, `marine*` 7, plus 32 individually
named frames (`hastings`, `hastings2`, `hastingsLights`, `mainBeach`, `surfers`,
`headlandView`, `laguna`, `hellsGate`, `walkway`, `parkWalk`, `parkSunset`, `graniteBay`,
`alexandriaBay`, `wildCoast`, `coastCliffs`, `noosaBeachWide`, `noosa2008`, `riverTown`,
`riverBoats`, `sunset`, `market`, `tewahant`, `tewantinMain`, `tinbeerwah`, `cooroy`,
`cooroyTown`, `peregian`, `peregianShops`, `sunshine`, `sunshineClub`, `longboards`).

**Demand.** Phase 1 needs **≈ 485 image slots**; the full 71-page inventory needs **≈ 817**.

**The reuse rule (new, and necessary).**

> **A photograph may appear on at most two pages. It may never appear twice on one page, and
> never in two adjacent slots.** Where a photograph is reused, the second use must be a
> different crop or a different aspect ratio, and the caption must be rewritten for the second
> context.

With that rule and a 596-file library, capacity is 1,192 slots against 817 of demand. **The
full inventory is feasible; the phase-1 inventory is feasible without reuse at all.** That
arithmetic assumes every photograph in the library is usable. It is not — see below.

**The manifest exists. It is not yet trustworthy.** A harvest manifest appeared in the
repository while this document was being written: `src/data/photo-library-harvest.ts`,
2,639 lines, **375 entries**, each with author, licence and Commons page. Measured against
the directory at 13:53:

| Measure | Value |
| --- | --- |
| Files in `public/photos` | **596** |
| Distinct files named by the two manifests | **406** |
| Files on disk with **no** attribution record | **191** (32%) |
| Manifest entries whose file is **not** on disk | **1** (`wildFraserisland.jpg`) |
| Harvest entries | 375 |
| **Distinct captions across those 375 entries** | **277** |

**Three defects, in order of severity.**

1. **Photographs of places that are not the Noosa Shire.** At least 23 harvest captions name a
   place outside the shire: `townQueenslandRailICE` ×7 (an InterCity Express train),
   `wildDaintreeRainforest` ×7 (the Daintree), `townSlamSummerLaunch` ×2 and four neighbouring
   entries captioned **Bondi Beach, Sydney**, plus Brisbane (6), Gold Coast (1), Cairns (1) and
   Townsville (1). Captions naming K'Gari (13) and Rainbow Beach (7) are **in scope** — the
   site covers Noosa Surrounds — but the rest are not. **A photograph of Bondi Beach on a Noosa
   page is a factual error, not a styling defect.**
2. **Named individuals.** 110 harvest captions begin with a capitalised first-and-last-name
   pattern, and at least three of the Sydney entries name identifiable people (Cheyenne Tozzi,
   David Jones Roberts, Lauren Brant). A photograph of an identifiable person used to sell a
   destination is a different legal question from a landscape, and it is not one this site has
   answered.
3. **Duplicate captions.** 375 entries carry 277 distinct captions; the most repeated are
   "Beach at Noosa Heads, Queensland" (7×), "Sunset over Noosa Beach, Noosa Heads, Queensland
   2020" (6×) and "The InterCity Express class of electric multiple units began service in
   1988" (7×). A caption that appears seven times is not a caption; it is a placeholder. This
   fails the caption rule (W-14, W-15) and the no-duplicate-sentence rule (W-17).

**What this blocks.**

- **Albert's Rule I8** — 191 photographs have no author, licence or source page, so they
  cannot be credited and therefore cannot ship.
- **`/image-credits`** — specified as generated from the manifest (§5.4 T8). The manifest
  exists but is 32% short and contains entries whose file is missing.
- **The licence position** — a CC BY-SA photograph used without attribution is a licence
  breach. The existing house rule ("every photograph carries its photographer and licence",
  `docs/v4-decisions.md` §2.5) is not yet met.

> **This is the highest-priority item in this document.** The usable library today is not 596
> photographs and it is not 32: it is **406 credited files, of which at least 23 are of the
> wrong place and 110 carry captions that need a human**. The front page alone needs 29–34
> photographs and the phase-1 inventory needs ≈ 485 slots. **The build can start; it cannot
> finish until the library has been reviewed by a person.**

**What the manifest must contain, per file:** file name, caption (written to the caption rule,
W-14), **the place the photograph actually shows**, author, licence short name, source page URL,
retrieval date, and the page(s) it is used on. It is a data file in `src/data`, not a document.
The `place` field is what makes the review possible: a photograph whose place is not the place
of the page it sits on fails the build.

**What we do not do.** We do not use a stock photograph, a photograph of a different place, a
screenshot, an AI-generated image or a grey box. Where a page has no honest photograph it gets
a typographic treatment (`NoPhotoCard`, `P03` title block, or a text-only section). The
repository already states this rule and it is retained.

---

## 6. Acceptance checklist — information architecture

Machine-checkable, complementing Albert's `A1`–`A30`. Run against the built site at
1440 × 900 and 390 × 844.

| # | Check | Pass condition |
| --- | --- | --- |
| IA-1 | Top-level nav count | Exactly **6** items, in the order Destinations · Stay · See & Do · Eat & Drink · What's On · Plan |
| IA-2 | Second-level count | 10 / 8 / 8 / 4 / **0** / 8 |
| IA-3 | Every menu link resolves | Every href in the navigation returns 200 (or 301 to a 200) |
| IA-4 | No orphan pages | Every page in the inventory is reachable from the navigation, the footer, or a hub within **3 clicks** of the front page |
| IA-5 | One H1 per page | Exactly one `h1`, and it matches the page's `<title>` and its canonical slug |
| IA-6 | Template conformance | Every page's section sequence matches one of T1–T8 exactly; no extra sections, no missing sections |
| IA-7 | Pattern repeats | Each page uses each of `P01`–`P12` at most once (Albert's A19) |
| IA-8 | Image count, `main` only | Front ≥ **24**; Place ≥ **14**; Stay ≥ **18**; Guide ≥ **8**; **menu images are not counted** |
| IA-9 | Word budget | Every section's body copy is within its template's stated range ±10% |
| IA-10 | CheckStamp | Every page except `/`, `/search` and `/404` renders a `CheckStamp` with a parseable date |
| IA-11 | SourceList | Every page renders a `SourceList` with ≥1 entry and ≥1 resolvable link |
| IA-12 | Photo credit | Every `img` outside a hero or a `StayCard` has a caption element at `C1` and a credit element at `C2`; **no image ships without an author and licence in the manifest** |
| IA-13 | Event dates | Every `EventCard` renders an absolute date **with a year**, an organiser name and a `CheckStamp` no older than 14 days |
| IA-14 | Event ratings | Count of rating elements inside an `EventCard` = **0** |
| IA-15 | Operator gate | No operator page ships with fewer than **8** operator-supplied photographs |
| IA-16 | Stay gate | `/stay` renders as T3c Index while fewer than 3 operators have photographs; it never renders an empty directory |
| IA-17 | Price law | Every price element is a total, carries a source and a retrieval date, and is no older than 30 days (Dexter L-15 to L-17) |
| IA-18 | Label vocabulary | Every commercial surface uses exactly one of Advertisement / Sponsored / Affiliate link / Paid content (Dexter L-18); count of the words "Partner", "Promoted", "Featured" in a commercial context = **0** |
| IA-19 | Disclosure proximity | Every compensated link has its disclosure within **24px**, ≥13px, ≥4.5:1 (Dexter's checklist) |
| IA-20 | Compensated links | Every outbound link with a tracking parameter carries `rel="sponsored nofollow noopener"` |
| IA-21 | Redirects | Every URL in §5.3 returns 301 to a 200 in **one hop** |
| IA-22 | Sitemap | `/sitemap.xml` is generated from the route table and lists every indexable page; `/styleguide` is absent |
| IA-23 | Banned vocabulary | Count of the §5.7 banned words in body copy = **0** |
| IA-24 | Sentence length | Median sentence length ≤ 20 words; count of sentences over 32 words = **0** |
| IA-25 | Duplicate sentences | No sentence of body copy appears on two pages |
| IA-26 | Practical check dates | Every T7 page renders a `NextCheck` date; no page ships past its `NextCheck` |
| IA-27 | Alert links | Every T7 page renders at least one `AlertLink` to the relevant authority |
| IA-28 | Canonical host | Every canonical, sitemap entry and redirect uses the single agreed host (§7.4) |

---

## 7. Flagged decisions — for the owner, not the build lane

### 7.1 The photograph library — **this is a blocker, not a decision**

The harvest manifest now exists (`src/data/photo-library-harvest.ts`, 375 entries) but it is
not yet fit to build on (§5.9). Measured at 13:53 on 2026-12-05: **191 of 596 files have no
attribution record**, **1 manifest entry points at a file that is not on disk**, **at least 23
entries are photographs of places outside the Noosa Shire** (Bondi Beach, the Daintree, an
InterCity Express train, Brisbane, Cairns, Townsville), **110 captions begin with a
first-and-last-name pattern** including at least three identifiable people, and **375 entries
carry only 277 distinct captions**.

**What is needed, in order:** (1) a human review that removes every photograph that is not of
the shire or its surrounds; (2) attribution records for the 191 uncredited files; (3) one
caption per photograph, written to the caption rule; (4) a decision on the photographs of
identifiable people, which should almost certainly be deletion.

This is not a design problem and it is not a build-lane task. It is the single item most
likely to stop the photo-led rebuild, and the front page alone needs 29–34 photographs.

### 7.2 The stay directory gate

`/stay` cannot become a directory until three operators have supplied photographs, and an
operator page cannot ship until one has supplied eight (§5.4 T4, §5.8). That is a sales task,
not a build task, and it is the same task Dexter's rank-1 placement requires. **The decision:
do we launch with a category-only `/stay`, or delay the launch until the first three
agreements are signed?** The recommendation is to launch with the category page and let the
directory arrive when the agreements do — the page is honest either way.

### 7.3 Launch inventory: 47 pages or 71

Phase 1 (47 pages) needs ≈ 485 image slots and ≈ 35,000–53,000 words. The full inventory (71)
needs ≈ 817 slots and ≈ 57,000–89,000 words. **The decision is about writing capacity, not
layout.** Twelve guides at 1,255–2,015 words each is 15,000–24,000 words of new editorial.
The recommendation is phase 1, with the four remaining places and the guides added as they are
written.

### 7.4 The canonical host

The site currently canonicalises to `https://mynoosaheads.vercel.app` while
`mynoosaheads.com` is a parked lander. Every redirect, canonical tag and sitemap entry in
§5.3 depends on which host is canonical. **This must be decided before the redirect pass is
written**, not after.

### 7.5 Operator URL namespace

`/operators/[slug]` gives one URL per operator regardless of category, at the cost of a
weaker category signal in the path (§5.2). The alternative — `/stay/hotels-resorts/[slug]` —
is better for search and worse for operators that span categories. **Reversing it later means
a full redirect pass.** The recommendation is `/operators/[slug]`.

### 7.6 "Other beaches" becomes "The park bays and the Spit"

One label in the Destinations menu changes; the slug does not (§5.1). The existing standfirst
already describes the park bays and the Spit, so the label was the only thing that did not
match. Flagged because it is a visible change to a live label.

### 7.7 The photograph reuse rule

A photograph may appear on at most two pages, with a different crop and a rewritten caption
(§5.9). Without it the full inventory needs 817 distinct photographs against a library of 533.
**The alternative is to harvest another ~285 photographs.** The recommendation is the reuse
rule plus continued harvesting.

### 7.8 Who writes the guides

Twelve guides are specified and none is written. The template, the word budget and the
photographs are settled; the writing is not. **This is a resourcing decision and it is the
second-largest risk after the manifest.**

---

## 8. Sources

All measured 2026-12-05, 13:20–13:50 GMT, Chromium headless, 1280 × 720, device pixel ratio 1,
via the OpenClaw browser tool. Every page below was opened and measured with JavaScript; no
value was estimated from a screenshot.

| Site | URLs measured |
| --- | --- |
| **Visit Noosa** | `https://www.visitnoosa.com.au/` · `/destinations` · `/destinations/noosa-heads` · `/stay` · `/stay/hotels-resorts` · `/whats-on` · `/plan` · `/events/noosa-summer-swim` · `/directory/costa-nova` |
| **Visit NSW** | `https://www.visitnsw.com/` |
| **Visit Sunshine Coast** | `https://www.visitsunshinecoast.com/` |
| **Experience Gold Coast** | `https://www.visitgoldcoast.com.au/` (redirects to `https://experiencegoldcoast.com/`) · `/plan/travel-information` · `/events` |
| **Lonely Planet** | `https://www.lonelyplanet.com/destinations/australia/queensland/noosa` |
| **Time Out** | `https://www.timeout.com/` · `https://www.timeout.com/sydney/restaurants` (redirects to `/sydney/restaurants-cafes`) · `https://www.timeout.com/sydney/restaurants/the-best-restaurants-in-sydney` |
| **Eater** (substitute for Atlas Obscura) | `https://www.eater.com/` |
| **The Urban List** | `https://www.theurbanlist.com/` · `/sunshinecoast` · `/sunshinecoast/directory/search` · `/sunshinecoast/directory/avani-mooloolaba-beach-hotel` · `/sunshinecoast/a-list/best-airbnbs-on-the-sunshine-coast` · `/sunshinecoast/a-list/myer-gifting-guide-2025` |
| **Airbnb** | `https://www.airbnb.com.au/s/Noosa-Heads--QLD--Australia/homes` · `https://www.airbnb.com.au/rooms/1451325100215272286` (partial render) |
| **Booking.com** | `https://www.booking.com/searchresults.html?ss=Noosa+Heads&checkin=2026-12-18&checkout=2026-12-21&group_adults=2&no_rooms=1` · `https://www.booking.com/hotel/au/netanya.en-gb.html` |
| **Current site (live)** | `https://mynoosaheads.vercel.app/` · `/accommodation` · `/things-to-do` · `/terms` · `/stay` (404) · `/see-do` (404) · `/destinations` (404) · `/whats-on` (404) · `/plan` (404) |
| **Current site (repository)** | `src/app/**/page.tsx` (19 routes) · `src/data/*.ts` · `src/app/sitemap.ts` · `src/app/robots.ts` · `next.config.mjs` · `public/photos/` (counted 253, 533 and 596 times between 13:20 and 13:53 GMT — the harvest was running) · `src/data/photo-library.ts` (32 entries) · `src/data/photo-library-harvest.ts` (375 entries, appeared at 13:48) · git branch `feat/MSN-3300-groundup` at `5e3ba05` |

**Not measured, and therefore not claimed:** Atlas Obscura (Cloudflare 403 to both the browser
tool and `web_fetch`); "Broccoli (Queensland)" (no such publication could be identified); a
local paper's travel section (`noosanews.com.au` redirects into the Courier-Mail's Queensland
section, and no separate travel vertical was reachable); `www.sunshinecoast.com.au` (does not
resolve); the Airbnb listing page's full length, price display and review section (the page
renders its booking panel lazily and reported `scrollHeight` 886px at probe time); Visit
Noosa's hero photographs (CSS backgrounds, so absent from `<img>` counts); the images in Visit
Noosa's "Guides" collection (one `<img>` in the DOM at probe time in a 923px section).

**Searches used to resolve the unresolvable references:** `"Broccoli" Queensland magazine food
travel site`; `broccoli.com.au`; `Broccoli Queensland regional guide publication`;
`Sunshine Coast official tourism website visit sunshine coast`; `The Urban List Australia city
guide`. All via Brave, 2026-12-05.




