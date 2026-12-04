# MSN-3200 — Monetisation & v3 operating notes

**Status:** v3 rework in progress (branch `feat/MSN-3200-visitnoosa-rework`, base commit `9d8d9e9`).
**Goal:** rework the site to the look, feel and feature set of
[visitnoosa.com.au](https://www.visitnoosa.com.au/), and make it commercially
viable through (a) display advertising and (b) affiliate partnerships for
accommodation/lettings and activities.

## 1. Commercial model

| Lever | What it is | Where it appears |
|---|---|---|
| Display advertising | Google AdSense units, reserved layout slots so there is no CLS | leaderboard under the homepage hero, in-article units, rails on `/stay` and `/see-do`, footer band |
| Affiliate — accommodation | Hotel, resort, self-contained apartment, holiday-letting and caravan partners | `/stay` rails, homepage affiliate rail, booking bar |
| Affiliate — activities | Tours, surf lessons, whale watching, water activities, hinterland drives | `/see-do` rails, `/whats-on` |
| Affiliate — transport & dining | Parking, airport transfer, coach, restaurant booking | `/plan`, `/see-do` |

Every affiliate surface renders the canonical disclosure string
(`AFFILIATE_DISCLOSURE` in `src/data/monetisation.ts`) and every outbound
affiliate link carries `rel="sponsored nofollow noopener"`.

## 2. Environment

| Variable | Required | Effect |
|---|---|---|
| `NEXT_PUBLIC_ADSENSE_CLIENT_ID` | no | Ads are OFF when unset. No ad script and no tracker is served. When set, the AdSense loader and the slot units are rendered. |
| `NEXT_PUBLIC_ADSENSE_SLOTS` | no | Optional JSON map of slot key -> network slot id, for wiring real ad units before an account exists. |

Nothing commercial ships without Tim setting the client id. The default build
is therefore tracker-free, which keeps the existing privacy page truthful.

## 3. Turning ads on

1. Create/confirm the Google AdSense account for `mynoosaheads.com`.
2. Add `NEXT_PUBLIC_ADSENSE_CLIENT_ID=ca-pub-...` to the Vercel project
   (Production + Preview).
3. Map each slot key in `AD_SLOTS` to the ad unit id in the AdSense console,
   either in code or via `NEXT_PUBLIC_ADSENSE_SLOTS`.
4. Redeploy. Confirm one ad unit renders, that no unit is empty-but-tall on
   mobile, and that the privacy page still matches what is actually served.

## 4. Signing affiliate partners

1. Agree the commercial terms (commission, cookie window, deep-link format,
   brand rules) and record the partner in `AFFILIATE_PARTNERS` with its
   tracking URL.
2. Set `placeholder: false` and remove the placeholder copy.
3. Confirm the disclosure wording still matches the AU ACCC "clear and
   conspicuous" expectation on every surface that shows the link.

## 5. Commercial-data rules for this site

- No invented prices, ratings, phone numbers, addresses, availability or
  "official" claims — a wrong quote on a travel site is a trust and legal
  problem, not a copy problem.
- Prices shown must be labelled as indicative and sourced.
- Ad and affiliate labels are visible, never disguised as editorial.

## 6. Routes added in v3

`/stay`, `/see-do`, `/destinations`, `/whats-on`, `/plan`.

## 7. Rollout

v3 is developed on `feat/MSN-3200-visitnoosa-rework`. Promotion to `main`
is a separate, explicit decision by Tim after review of the local build.
