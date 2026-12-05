# MSN-3300 — v4 build decisions (the contract the build lanes follow)

Read this first, then the three research specs:

- `docs/research-visual-system.md` — Albert: the visual system (normative)
- `docs/research-information-architecture.md` — Victor: IA and page templates
- `docs/research-commercial-model.md` — Dexter: the money and the legal rules

## 0. What the owner asked for

> "this site is shit - its just a rehash of what we had - i want a brand new rebuild which is better in every way - do some research and copy what works"

So this is not a reskin. The old chrome, the old page shapes and the old templates are gone. What survives: the URLs we keep, the live data (surf, tide, fishing, webcams), the photographs, and the hard-won honesty and legal rules.

## 1. The three research findings that drive the build

1. **Photography is the product.** Measured: our homepage had 7 images, Visit Noosa 29, Monocle 125. The written spec now requires **homepage >= 24 images, destination >= 14, where-to-stay >= 18**. We are harvesting ~150 more verified Wikimedia photographs; they are the content.
2. **The money is direct referral, not banner ads.** Measured per 1,000 sessions: direct accommodation referral **A$209**, OTA affiliate **A$84**, experiences affiliate **A$14**, display advertising **A$10**. Noosa's visitor economy is **88% overnight spend**. So the site is built around **operator pages with a "Book direct" CTA**, and a stay directory, not around ad slots.
3. **Disclosure is a per-block job.** The ACCC test is the overall impression of the page; a generic footer string fails it. Every commercial block carries its own label and its own one-sentence disclosure.

## 2. Decisions I have taken (the owner said not to make him specify)

### 2.1 The ground is warm, not cold white
The four most elegant surfaces in the study are warm (Kinfolk `#DBDED5`, Visit Noosa `#E0D9CE`, Condé Nast Traveller `#FDFDF6`, AFAR `#F9F2E8`). The old build's directive was white + sea-glass only; that directive belonged to the previous brand and it is the reason the site kept reading cold and generic. **v4 adopts a warm paper neutral** (the `#F7F5F0` family, per the visual spec) with the sea-glass teal kept as the single accent. Reverting is a one-token change if Tim disagrees.

### 2.2 Fraunces is the voice; Inter is the interface
Per Albert's spec: Fraunces carries every headline, every sentence and every caption; Inter appears only in navigation, labels, buttons, inputs, chips and prices; Caveat appears **once per page**, maximum. Weights are 300/400/500 only. **No uppercase display type** — the specific thing to leave behind. Uppercase survives only as small letterspaced labels.

### 2.3 Commercial blocks are built in, not bolted on
Per Dexter's rules C-4 to C-8: commercial units take no more than **8% of page height**; one in-article unit per 1,200–1,500 words, never within 2,400px of the previous one; the first commercial unit is never above the first 300 words; a destination page carries at most one booking widget, below the editorial answer. Every compensated link is `rel="sponsored nofollow noopener"`.

### 2.4 Contrast is fixed where the reference fails
Visit Noosa's own "Book Online" button is white on `#8ECCD1` = **1.8:1** — do not copy it. Time Out's ad label `#7D7D7D` = **4.1:1** — fails AA, do not copy it. We use the sea-glass accent only at contrast-verified pairings.

### 2.5 The site still tells the truth
No invented prices, ratings, opening hours, phone numbers or availability. Every photograph carries its photographer and licence. The affiliate disclosure is on the block, not only in the footer. Ads stay off until `NEXT_PUBLIC_ADSENSE_CLIENT_ID` is set, so the privacy page is true by default.

## 3. The shape of the rebuild

New, named section patterns (P01–P12 in the visual spec) are used at most once per page, so no two pages have the same rhythm. Every page is built from a named template, and the templates are:

- **Home** — the front page, built from patterns that change as you scroll.
- **Destination** — one village or place: why people come, what it is like, photographs, where to eat, where to stay, how to get there.
- **Directory** — a filtered list of operators (stay, eat, do), with a working filter.
- **Operator page** — one operator: photographs, the facts, what it is actually like, a **Book direct** CTA, and the disclosure.
- **Guide** — long-form editorial.
- **Utility** — live data (surf and weather, fishing).
- **Plan / practical** — getting here and around, getting around on foot, access, FAQs.
- **Legal** — privacy, terms, about, contact.

## 4. What is being rebuilt from scratch

- the CSS system and every component (new files, new tokens, new names — the old `v2-chrome`/`v3-chrome` stylesheets and component folders are deleted at the end)
- every page
- the navigation and the footer
- the commercial modules, rebuilt to Dexter's anatomy
- the legal pages, rewritten as the three short plain-English sections in his spec

## 5. What is carried forward unchanged

- the live data module (`lib/live-data.ts`) and the surf, tide, fishing and webcam features
- the photographs and their credits (now ~180 of them, served from our own origin)
- the honesty rules and the statutory references
