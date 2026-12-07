# My Noosa Heads

> A guide to Noosa Heads and the Noosa Shire — what the water is doing, where to
> walk, and where to sleep.

**Status:** MSN-3300 — the ground-up rebuild (branch
`feat/MSN-3300-groundup`). Built to a researched specification rather than to
taste: see [docs/research-visual-system.md](docs/research-visual-system.md),
[docs/research-information-architecture.md](docs/research-information-architecture.md)
and [docs/research-commercial-model.md](docs/research-commercial-model.md).

## What this site is

A photo-led guide to the shire, written by people who live here. It is built
around three things the research measured as decisive:

1. **Photography is the content.** The reference site carries 29 photographs on
   its home page; we carry 29 on ours, drawn from a library of 239 credited
   Wikimedia Commons photographs of the Noosa Shire — every one checked, every
   one carrying its photographer, its licence and a link to the file.
2. **The money is direct referral, not banner ads.** Measured per 1,000
   sessions, a direct accommodation referral is worth about A$209, an OTA
   affiliate about A$84 and display advertising about A$10. The site is
   therefore built around operator pages with a "Book direct" action, and the
   advertising is capped at 8% of any page's height.
3. **Credibility is the difference.** Of 14 page types measured across 11
   guide sites, one had a usable byline, one had a date and none had sources.
   Ours carries a byline, a "checked on" date, a "next check due" date and a
   source list on every page.

## The system

| Concern | Choice |
|---|---|
| Framework | Next.js 14.2.15 (App Router) |
| Language | TypeScript 5.6 (strict) |
| Styling | `src/app/site.css` — one stylesheet, 13 section patterns, 15 type sizes |
| Type | Fraunces for every sentence, Inter for the interface, Caveat once a page |
| Photographs | `public/photos` + `src/data/photo-index.ts` (239 credited, served locally) |
| Live data | `lib/live-data.ts` — Bureau of Meteorology, Open-Meteo, tides, sun and moon |
| Money | `src/components/commercial` — ad slots and partner rails, off until configured |

## Running it

    npm install
    npm run dev            # development, port 3010
    npm run build && npm start

## Making money from it

Advertising and affiliate partnerships are built in but **switched off** until
configured, so the privacy page is true by default:

- `NEXT_PUBLIC_ADSENSE_CLIENT_ID` — when set, the ad script and its slots are
  served; when unset, no third-party script is loaded at all.
- `NEXT_PUBLIC_ADSENSE_SLOTS` — optional JSON mapping a slot key to an ad unit
  id.
- Affiliate partners live in `src/data/commercial.ts`; each block carries its
  own label and its own one-sentence disclosure, and every compensated link is
  `rel="sponsored nofollow noopener"`.

The operating procedure — turning ads on, signing an operator, keeping the
disclosures honest — is in [docs/MONETISATION.md](docs/MONETISATION.md).

## The documents

| File | What it is |
|---|---|
| [docs/v4-decisions.md](docs/v4-decisions.md) | the decisions taken, and why |
| [docs/v4-build-contract.md](docs/v4-build-contract.md) | the frozen contract the build followed |
| [docs/research-visual-system.md](docs/research-visual-system.md) | nine sites measured; the type scale, patterns and 30 acceptance checks |
| [docs/research-information-architecture.md](docs/research-information-architecture.md) | the IA, the page templates and the credibility pattern |
| [docs/research-commercial-model.md](docs/research-commercial-model.md) | where the money is, and the ACCC disclosure rules |
| [docs/MONETISATION.md](docs/MONETISATION.md) | the operating procedure for ads and affiliate partners |
