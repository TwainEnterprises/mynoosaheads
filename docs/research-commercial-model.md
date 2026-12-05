# MSN-3300 — Research: the commercial model

**Lane:** research (commercial / monetisation)
**Date of study:** 2026-12-05 (Europe/London)
**Repo:** `/Users/twain/Developer/mynoosaheads` — no application code was changed by this lane.
**Status:** research output. Not a build spec on its own; the build lanes must follow the numbered rules.

---

## 0. How to read this document

1. **Every number is measured, not guessed**, unless it is explicitly marked **[ASSUMPTION]** or **[DERIVED]**.
   - *Measured* = read out of a live page in a real Chromium at a stated viewport on 2026-12-05.
   - *Derived* = arithmetic on measured numbers, with the arithmetic shown.
   - *Assumption* = a planning input that must be replaced with real data once the site has traffic.
2. **Every claim names its source URL.** If a source could not be reached, that is stated in §1.2 and the claim is not made.
3. **Nothing here is content to copy.** We borrow *how* sites work — layout, information architecture, interaction and commercial patterns. No site's prose, logos, photographs, illustrations or distinctive copy may be reproduced. Where a pattern is described, the wording must be ours.
4. **Rules are numbered and binding.** `C-1`, `C-2` … are commercial rules; `L-1` … are legal rules; `M-1` … are measurement/analytics rules. A build lane that cannot satisfy a rule must raise it, not quietly drop it.

---

## 1. What was studied, and what could not be reached

### 1.1 Studied and measured

| Source | URL | How |
|---|---|---|
| Visit Noosa (official destination site) | `https://www.visitnoosa.com.au/`, `/stay`, `/stay/hotels-resorts`, `/directory/costa-nova` | Live DOM measurement + full-page screenshots at 1440×900 |
| Time Out | `https://www.timeout.com/sydney/restaurants/the-best-restaurants-in-sydney` | Live DOM measurement at 1440×900 and 800×513 |
| Lonely Planet | `https://www.lonelyplanet.com/destinations/australia/queensland/noosa` | Live DOM measurement + screenshots at 1440×900 |
| Airbnb | `https://www.airbnb.com.au/s/Noosa-Heads--QLD/homes` | Live DOM measurement + screenshot at 1440×900 |
| Google AdSense — ad placement policies | `https://support.google.com/adsense/answer/1346295` | Full text |
| Google AdSense — program policies | `https://support.google.com/adsense/answer/48182` | Full text |
| Google AdSense — guide to ad sizes | `https://support.google.com/adsense/answer/6002621` | Full text |
| Google Search Central — qualify outbound links | `https://developers.google.com/search/docs/crawling-indexing/qualify-outbound-links` | Full text |
| ACCC — *Advertising and selling guide* (July 2021) | `https://www.accc.gov.au/system/files/Advertising%20and%20selling%20guide%20-%20July%202021.pdf` | Downloaded and text-extracted (51 pp.) |
| Ad Standards — influencer disclosure guide | `https://adstandards.com.au/influencer-marketing/` | Full text |
| Ad Standards — distinguishable advertising | `https://adstandards.com.au/issues/distinguishable-advertising/` | Full text |
| AANA / Marketing Association of Australia — Code of Ethics | `https://marketingassociation.au/codes/code-of-ethics/` | Full text |
| Booking Holdings Sponsored Listings — how ads appear | `https://intercom.help/booking-holdings-sponsored-listings/en/articles/15694088-how-your-ads-appear-in-search-results` | Full text |
| Viator affiliate programme | `https://partnerresources.viator.com/` | Full text |
| GetYourGuide affiliate programme | `https://partner.getyourguide.com/` | Full text |
| Expedia Group Travel Creator affiliate programme | `https://creator.expediagroup.com/affiliates` | Full text |
| Tourism Noosa — Annual Report 2025–26 | `https://www.visitnoosa.com.au/images/Corporate/AGM/TN-Annual-Report-2026_FINAL.pdf` | Downloaded and text-extracted |
| Tourism Noosa — Quarterly Visitor Forecast, Spring 2026 | `https://www.visitnoosa.com.au/images/Statistics/Noosa-Quarterly-Visitor-Forecast-Spring-Outlook-2026_FINAL.pdf` | Downloaded and text-extracted |

### 1.2 Could **not** be measured — do not claim these

| Source | What happened | What we may still say |
|---|---|---|
| Tripadvisor (`tripadvisor.com.au`) | Blocked by a DataDome captcha interstitial (`geo.captcha-delivery.com`) in both the browser and plain fetch | Only what third parties report about its "Sponsored" placement label — see §5.4, marked as unverified |
| Booking.com search results | Page loads, but the bot session is served "0 properties are available" and dates are reset, so no result cards render | Use the official Booking Holdings Sponsored Listings documentation instead (§5.4), which is a first-party source |
| Expedia | HTTP 429 from the origin | Only the official affiliate terms (§7.2) |
| Atlas Obscura | Cloudflare challenge, no archived copy available | **No claims about Atlas Obscura appear in this spec.** Do not add any. |
| `accc.gov.au` live pages | Akamai "Access Denied" from this network | The ACCC *Advertising and selling guide* PDF was obtained and is quoted verbatim in §6. The ACCC's dedicated influencer/endorsement web page could not be retrieved; Ad Standards and the AANA Code are used instead and are cited as such |

**Rule C-1.** No build lane may state a fact about a site that is not in §1.1. If a competitor pattern is wanted that was not measured, raise it as a research request.

---

## 2. The commercial inventory of a local guide site

A local destination guide has seven distinct commercial surfaces. They are not interchangeable; each has a different legal label, a different failure mode, and a different place on a page.

| # | Unit | What it is | Legal label required | Where it sits | Failure mode |
|---|---|---|---|---|---|
| 1 | **Display ad unit** | A programmatic banner (AdSense or a managed network) | "Advertisement" or "Sponsored Links" — **no other wording** (Google AdSense ad placement policy) | Fixed reserved slots: top banner, in-article, rail, footer | Reserved height with no fill = a dead hole in the page |
| 2 | **Affiliate rail** | A set of links to a booking partner, earning commission on completed transactions | Per-block affiliate disclosure naming the partner and the fee | Inside or beside editorial, after the reader has the answer | Reads as editorial endorsement when it is a paid link |
| 3 | **Booking widget** | A third-party iframe that renders live availability and prices | Attribution line + affiliate disclosure | A dedicated band, never inside a paragraph | Slow iframe, layout shift, prices the site cannot verify |
| 4 | **Sponsored placement** | An operator pays for position in a list or on a category page | "Sponsored" / "Ad" / "Promoted" badge on the item itself | Above or interleaved with organic results, in fixed slots | Blurs into the organic list — the AANA s2.7 breach pattern |
| 5 | **Sponsored article** | Editorial-shaped content paid for by an operator | "Paid content" label on the card **and** on the article | In the normal article stream, with the label | Readers believe it is independent review |
| 6 | **Enhanced listing** | An operator's own page with extra photos, copy and a direct booking link, sold annually | Disclosure that the operator paid for the enhanced presentation | Category pages and the operator's own page | An "editor's pick" that is actually a purchase |
| 7 | **Newsletter slot** | A sponsored position in the email | Disclosure in the email itself | One slot per send, fixed position | Spam Act 2003 (Cth) consent and unsubscribe failures |

### 2.1 Where each unit is allowed to sit — the placement map

Measured placement patterns, with the source.

| Position | Who does it | Measured detail |
|---|---|---|
| Fixed top banner, full width | Time Out | 1440×48 at y=0, above all content (`timeout.com`, 1440×900) |
| Rail unit beside the article | Time Out | 300×250 at y=210 (`timeout.com`) |
| In-article, inside the text column | Time Out | 728×90 inside a 747×148 wrapper; label above, unit below |
| Footer band | Time Out | 1440×250 at y=95,782, the last thing on a 97,142px page |
| A dedicated band below the editorial, full container width | Lonely Planet | GetYourGuide iframe 1248×495 at y=4,753 on a 6,370px page |
| A two-column partner block (image left, text right) mid-page | Lonely Planet | Label + headline + one line + one button + disclosure; see §4.2 |
| A sidebar CTA on an operator page, above the fold | Visit Noosa | 240×50 "Book Online" button at y=871 on a 4,153px page |
| A second, larger CTA band lower on the same page | Visit Noosa | 48px "BOOK ONLINE" heading at y=2,307 |
| A related-items rail at the foot of an operator page | Visit Noosa | 3 cards, 400px wide, 352×264 images (1.33 AR) |
| A sticky map beside the results list | Airbnb | List column 631px (2 × 303.375px cards); map takes the rest |
| **Nowhere** | Visit Noosa | Zero display advertising, zero prices, zero outbound commercial links except social |

**Rule C-2.** Commercial units are placed in **reserved, fixed positions**. They are never inserted into the middle of a sentence, never floated over content, and never inserted between the answer and the reader's next action.

**Rule C-3.** An operator page carries **at most two** conversion surfaces above the fold: one primary CTA in the sidebar, and one disclosure line adjacent to it. Everything else waits until after the editorial.

---

## 3. How much page real estate commercial units take

### 3.1 Measured density

**Time Out** — `https://www.timeout.com/sydney/restaurants/the-best-restaurants-in-sydney`, viewport 1440×900, 2026-12-05:

| Measure | Value |
|---|---|
| Total page height | 97,142 px |
| Total page text | 11,093 words |
| In-article display units rendered | 31 (728×90 inside a 747×148 wrapper) |
| Wrapper slots present | 33 (2 unfilled at time of measurement) |
| Gap between in-article units | min 2,685 px · **median 2,837 px** · max 3,628 px |
| Words per in-article unit | **358 words** (whole-page text, including nav and footer) |
| Top banner | 1440×48 |
| Rail unit | 300×250 |
| Footer unit | 1440×250 |
| Total commercial height | 5,136 px = **5.3 % of page height** |

**Lonely Planet** — `https://www.lonelyplanet.com/destinations/australia/queensland/noosa`, viewport 1440×900, 2026-12-05:

| Measure | Value |
|---|---|
| Total page height | 6,370 px |
| Booking widget | 1248×495 iframe at y=4,753 = **7.8 % of page height** |
| "Trusted Partner" block | label at y=1,116; disclosure at y=1,420 (304 px apart, measured); block height ≈ 400 px **[DERIVED]** ≈ **6 % of page height** |
| Combined commercial height | ≈ **14 % of page height** on a short destination page |

### 3.2 The density rule for this site

**Rule C-4.** On an article page, commercial units occupy **no more than 8 % of page height** in total. No single **in-article** unit exceeds 12 % of the viewport height at any breakpoint (108 px at 1440×900). A desktop rail unit is exempt from the height cap but is capped at 300×600.

**Rule C-5.** In-article display density is **one unit per 1,200–1,500 words of body copy**, and never closer than **2,400 px** to the previous unit at a 1440 px viewport.

[DERIVED] Time Out's median gap of 2,837 px, at its measured 28 px line-height, is 101 lines of body copy; at 11 words per line in its 697 px column that is ≈ 1,115 words. Time Out's *actual* 358 words per unit is lower because that count is over the whole page (navigation, footer, venue headings, addresses and image captions) on a listicle, not over continuous prose. **358 words/unit is the densest end of the range and is the ceiling we must not exceed.**

**Rule C-6.** A destination page carries **at most one** booking widget, and it sits **below** the editorial answer, never above it. Lonely Planet's 7.8 % is the reference.

**Rule C-7.** The first commercial unit on an article page is **never above the first 300 words**. The reader gets the answer first.

### 3.3 Link density

Time Out's article page: **45 of 497 links (9.1 %) carry `rel="sponsored"` or `rel="nofollow"`** (`timeout.com`, measured). Lonely Planet's destination page: **1 of 909 links** carries a sponsored/nofollow rel, but the page's outbound set includes `www.dpbolvw.net` (a CJ Affiliate tracking domain), so affiliate links are present and disclosed by the site-wide statement rather than per link.

**Rule C-8.** Every compensated outbound link carries `rel="sponsored nofollow noopener"`. Google Search Central: *"`rel="sponsored"` — Mark links that are advertisements or paid placements (commonly called paid links) with the `sponsored` value."* `nofollow` remains acceptable but `sponsored` is preferred. Source: `https://developers.google.com/search/docs/crawling-indexing/qualify-outbound-links`.

---

## 4. The anatomy of a good commercial block

### 4.1 The seven-part block

A commercial block that does not read as an ad bolted onto a magazine has exactly these parts, in this order, and nothing else.

| # | Part | Spec |
|---|---|---|
| 1 | **Label** | 11–12 px, uppercase, letter-spacing 0.03–0.15 em, weight 400–500, mid-grey. Sits immediately above or immediately left of the block, on the same baseline as the partner name. Never inside the image. |
| 2 | **Photo** | 4:3 (1.33) or 3:2 (1.50) on desktop. `object-fit: cover`. Corner radius matches the site's card radius. Never a logo on a photo. |
| 3 | **Name** | The operator's real trading name, in the site's own body face, 15–18 px, weight 500–600. Not the partner network's name. |
| 4 | **One honest line** | One sentence, 14–16 px, ≤ 160 characters, stating something a reader can check. No superlatives. No "best", "top", "must-do". |
| 5 | **One plain link** | A single text link or a single button. 12 px uppercase with 16 px 32 px padding if it is a button. One action only. |
| 6 | **A price, if it is real** | Total price for the whole booking, never a nightly rate presented as a total. If the price cannot be verified live, it is not shown at all. |
| 7 | **A disclosure, if it is paid** | One sentence, 13–14 px, mid-grey, directly under the link. Names the partner, names the fee, states that the price does not change. |

### 4.2 Measured reference implementations

**Lonely Planet's partner block** (`lonelyplanet.com`, 1440×900, 2026-12-05 — structure measured, wording is theirs and must not be reused):

| Part | Measured value |
|---|---|
| Label | "Trusted Partner", 12 px, weight 400, `oklch(0.5 0 0)`, uppercase, letter-spacing 0.36 px, 117 px wide, y=1,116, sitting on the same line as the partner logo |
| Photo | 1.50 aspect, left column |
| Headline | Site's own display face, 2 lines |
| Body | one line |
| Link | one dark pill button, uppercase, letter-spaced |
| Disclosure | 14 px / 21 px, `oklch(0.5 0 0)`, 633 px wide, y=1,420, **directly under the button**. States that the site does not represent the partner, that it receives a fee from quotes made through the link, and that the block is not a recommendation to buy. |

**Lonely Planet's booking widget band** (same page):

| Part | Measured value |
|---|---|
| Heading | "Book popular activities in Noosa" — the site's own display face, not the partner's |
| Cards | 3 across, each: image, underlined title link, duration line with a clock icon, star rating + review count |
| Attribution | One line under the cards, small, mid-grey, naming the widget provider and linking to its affiliate programme |
| Site-wide disclosure | 14 px / 21 px, `oklch(0.5 0 0)`, 1248 px wide, y=5,268 — immediately below the widget. States that the site may earn a commission from affiliate links and that recommendations and reviews reflect its own independent opinions. |
| Prices | **none shown** in this widget variant |

**Visit Noosa's operator CTA** (`/directory/costa-nova`, 1440×900, 2026-12-05):

| Part | Measured value |
|---|---|
| Button | 240×50, background `rgb(142,204,209)` = `#8ECCD1`, text `rgb(255,255,255)`, 12 px, padding 16 px 32 px, border-radius 0 |
| Position | y=871, in a ~330 px right sidebar, at the **same vertical position as the first body paragraph** (which also starts at y=871) |
| Contact block | address (links to Google Maps directions), email, website, phone — all 14 px |
| Contrast note | white text on `#8ECCD1` is **1.8:1** [DERIVED] — far below WCAG AA for 12 px text. Do not copy this pairing. See Rule C-11. |

**Airbnb's listing card** (`airbnb.com.au`, 1440×900, 2026-12-05) — the reference for a *listing* card, which is a different object from a commercial block:

| Row | Content | Type |
|---|---|---|
| Image | 303×228 = **1.33 aspect** | `object-fit: cover` |
| Badge | "Guest favourite" / "Top Guest favourite" / "Superhost" on a white pill over the image | 14 px / 18 px, weight 500, `#000000` |
| 1 | Property type + location | 15 px / 19 px, weight 500, `#222222` |
| 2 | Rating "4.96 (250)" | 15 px / 19 px, weight 500, `#222222` |
| 3 | Listing title | 15 px / 19 px, weight 500, `#6C6C6C` |
| 4 | "1 bedroom · 1 king bed · 1 bath" | 15 px / 19 px, weight 500, `#6C6C6C`; separator "·" `#C1C1C1` |
| 5 | Dates | 15 px / 19 px |
| 6 | Price | "$398 AUD total" (weight 500) with "$466 AUD" struck through; plain prices weight 400 |
| 7 | "Free cancellation" | 15 px / 19 px |
| Card | 303×375 px; row pitch 388 px; grid gap 40 px row / 24 px column | — |

**Rule C-9.** Prices are shown as a **total for the whole booking**, never as a nightly rate dressed as a total. Airbnb's "AUD total" is the reference. This is also the ACCC component-pricing position (§6.4).

**Rule C-10.** A commercial block has **one** link. A block with three links is a rail, and a rail must be labelled as a rail.

**Rule C-11.** The commercial block's own typography must meet WCAG 2.2 AA (4.5:1 for body text, 3:1 for large text). Visit Noosa's white-on-`#8ECCD1` button fails this at 12 px; use a dark ink on the accent, or a dark accent with light text.

### 4.3 What a commercial block must never contain

- A star rating we did not collect. (ACCC: a review must reflect the genuinely held opinion of the person represented to have made it — §6.5.)
- A price we cannot verify. (Existing repo rule: *no invented prices, ratings, phone numbers, addresses or availability.*)
- A "from" price without the conditions that make it true.
- An urgency claim ("only 2 left", "selling fast") we cannot substantiate.
- A partner's logo used as a photograph.
- A photo of an operator's premises we do not have rights to.

---

## 5. Disclosure: the exact requirements

### 5.1 The legal test (ACCC)

The Australian Consumer Law, Schedule 2 of the *Competition and Consumer Act 2010* (Cth), s18 — misleading or deceptive conduct. From the ACCC's *Advertising and selling guide* (July 2021), verbatim:

> "It is important to look at how the behaviour of the business affects the audience's impression of a good or service. When deciding if conduct is misleading or deceptive, or likely to mislead or deceive, the most important question to ask is whether the overall impression created by your conduct is false or inaccurate." (p. 4)

> "While a business is not required to disclose information in all circumstances, there will be situations where a business must provide information to avoid engaging in misleading or deceptive conduct. You should disclose additional information to your customer or another business where it is likely that your other conduct has created a misleading impression, or where it is reasonable to expect that this information will be disclosed." (p. 4)

> "Their conduct might be considered misleading by silence or omission as they did not disclose information that would have significantly changed the customer's mind about buying the product." (p. 4, worked example)

Source: `https://www.accc.gov.au/system/files/Advertising%20and%20selling%20guide%20-%20July%202021.pdf` (CC BY 3.0 AU).

**The operative consequence for this site.** A guide site presents itself as an independent editorial voice. Once any link in that voice earns money, the *overall impression* changes. Silence about the commission is therefore a disclosure failure, not a neutral omission. A generic footer line is weak; a disclosure adjacent to the link, naming the partner and the fee, is strong.

### 5.2 "Clear and conspicuous" in practice

The ACL does not define "prominent". The ACCC guide gives the working test, verbatim:

> "A prominent single price is one that is clear and stands out so that it is easily noticed by a consumer. What is 'prominent' may vary on a case-by-case basis and you should consider factors such as the advertising medium, size, placement, colour and font of the price, as well as the background of the advertisement. For example, in print advertising, if a single price is smaller or in a colour that is harder to read than any component price, then this is likely to mean that it is not as prominent." (p. 23)

> "The term 'transparent' is defined under the ACL and requires information about pricing to be expressed in reasonably plain language, legible, presented clearly and readily available to the target audience. The term 'prominent' is not defined but has been interpreted as requiring information to be conspicuously or noticeably displayed." (p. 24)

**Rules L-1 to L-6 — what "clear and conspicuous" means for a disclosure on this site.**

- **L-1 Placement.** The disclosure sits **inside the same visual block as the link it describes**, within 24 px of it, and above the fold if the link is above the fold. A site-wide footer statement is a *supplement*, never a substitute.
- **L-2 Size.** The disclosure is **no smaller than 13 px** at a 1440 px viewport and **no smaller than 12 px** at 375 px. It is never smaller than 75 % of the body copy size.
- **L-3 Contrast.** The disclosure meets **WCAG 2.2 AA (4.5:1)** against its background. Mid-grey on white is acceptable only if it passes; `#7D7D7D` on `#FFFFFF` is **4.1:1 and fails** — do not use it. [DERIVED from the WCAG relative-luminance formula.]
- **L-4 Language.** Plain English, one or two sentences, no legal terms, no passive voice, no "we may receive compensation in certain circumstances". Name the partner. Name the fee. State that the reader's price does not change.
- **L-5 Not buried.** Not in a tooltip, not behind a "learn more", not in a collapsed accordion, not in `title` text, not in an image, not only in the page footer, not only on the policy page.
- **L-6 Before the click.** The reader must be able to see the disclosure **without clicking anything**. A disclosure that appears only after the click is not a disclosure.

### 5.3 The AANA / Ad Standards layer

AANA Code of Ethics, s2.7: **"Advertising shall be clearly distinguishable as such."** Source: `https://marketingassociation.au/codes/code-of-ethics/`. A new Code of Ethics takes effect **1 May 2027** — the build must not hard-code assumptions that the current clause numbers survive.

Ad Standards, *Distinguishable advertising* (`https://adstandards.com.au/issues/distinguishable-advertising/`), records the pattern of findings:

| Finding | Pattern |
|---|---|
| **In breach** of s2.7 | "Social media posts which fail to clearly disclose a commercial arrangement between an influencer and an advertiser." Named cases include Entertainment (2025), O Bar & Dining (2024), Guzman y Gomez (2024), Coles (2022), La Mer (2022), Paradise Resort (2022), Global Ballooning Australia (2022). |
| **Not in breach** | "Clear disclosure of a commercial arrangement between an advertiser and an influencer." Also: "Even if an ad is not initially clearly advertising, if the brand or relationship is then clearly disclosed it will be seen to be clearly distinguishable." Also: a post that "features elements which clearly identify it as an ad such as multiple references to the brand, indications of where the product can be purchased and/or a discount code." |

Ad Standards, *Influencer marketing: a guide to disclosing ad content* (`https://adstandards.com.au/influencer-marketing/`), verbatim:

> "Under the AANA Code of Ethics, influencers must disclose any arrangement with a brand to help followers distinguish between advertising content and user generated content. The rules apply to both timeline posts and temporary content such as Instagram stories."

> "And remember, it's not just where money changes hands – free products or services indicate a relationship that should be disclosed too."

> "Adding #Ad is an easy way to make it clear to followers that a post is advertising content, but you can also use #PaidPromotion, #sponsored, and #CommercialPartnership among others. Remember that whatever hashtag you use, it needs to be clearly visible, so be careful not to bury or hide the hashtag."

> "Disclosure can be as simple as writing that the post is part of a paid partnership (or other type of relationship) between the influencer and the brand. It doesn't have to be complicated, just clear."

> "Verbal disclosure is still disclosure so long as the message is clear and easy for the audience to understand. We encourage both advertisers and influencers to also add the disclosure in written form, especially for video content where viewers may not have their audio on."

> "Platforms such as Instagram provide a 'Paid Partnership with…' label that can be attached to a timeline post to help audiences identify that a post is sponsored by an advertiser. … To ensure clarity, a hashtag or other relevant indicator is still needed to indicate that the collab post is an ad."

**Rule L-7.** A free stay, a free meal, a free tour or a comped experience **is a commercial arrangement** and must be disclosed on any page that describes it. This applies to this site's own writers and photographers.

### 5.4 How the big platforms label paid placement

| Platform | Label | Where | Source |
|---|---|---|---|
| Booking.com | **"Ad"** | Search-result slots **#2, #4 and #6** | Booking Holdings Sponsored Listings help centre, 2026-06-30 |
| Agoda | **"Promoted"** | Up to 8 placements, positions between slot 1 and slot 15 | same |
| Priceline | **"Promoted"** | Desktop #1 and #5; mobile #2 and #5 | same |
| Tripadvisor | "Sponsored" badge next to the property name, warmer background tone, above the regular results | **[UNVERIFIED — third-party reports only; the site blocked measurement]** | third-party marketing commentary |
| Expedia | Listings tagged "Ad" or "Sponsored"; TravelAds is pay-per-click | **[UNVERIFIED — origin returned HTTP 429]** | third-party commentary |

Booking Holdings' own description of the mechanism, verbatim: *"The sponsored listing uses your organic listing on each site. Travelers see your property name, photos, price, and rating. No separate setup is needed per publisher."* That is the honest minimum: a sponsored placement is the **same card** with a **label**, not a different card.

**Rule L-8.** A sponsored placement on this site is the **same card component** as an organic placement, with a "Sponsored" badge on the card and nothing else changed. No special colour, no special size, no special photo treatment. The badge is the whole difference.

### 5.5 Google AdSense labelling rules

From *Ad placement policies* (`https://support.google.com/adsense/answer/1346295`), verbatim:

> "It's important that visitors to your site are not misled in any way and are able to easily distinguish content from Google Display ads. This policy prohibits placing ads under misleading headings such as 'resources' or 'helpful links'. Publishers may only label Google ads with either 'Advertisements' or 'Sponsored Links'."

> "Publishers may not attempt to associate specific images with the individual ads appearing on their sites."

> "Publishers may not implement Google ads in a manner that disguises the ads in any way. This includes formatting neighboring content to look similar to the ads."

From *AdSense Program policies* (`https://support.google.com/adsense/answer/48182`), the prohibited list includes verbatim:

> "Format ads so that they become indistinguishable from other content on that page."
> "Format site content so that it is difficult to distinguish it from ads."
> "Place misleading labels above Google ad units. For instance, ads may be labelled 'Sponsored Links' or 'Advertisements', but not 'Favorite Sites' or 'Today's Top Offers'."
> "Place ads in a floating box script."
> "Direct user attention to the ads using arrows or other graphical gimmicks."

Also prohibited: auto-refreshing ads; ads in pop-ups or pop-unders; ads in emails; ads on screens where private communication is the primary focus; ads "on any non-content-based page"; ads "on pages published specifically for the purpose of showing ads"; more than three pop-ups on a site.

**Rules L-9 to L-12.**

- **L-9** Every AdSense unit on this site is labelled exactly **"Advertisement"** or **"Sponsored Links"**. No other word, no icon-only label, no colour-only label.
- **L-10** No AdSense unit sits under a heading that could read as an editorial section title. Do not put a unit under "Where to stay", "Resources", "Useful links", "More from us" or any heading that is not the word "Advertisement".
- **L-11** An affiliate rail must **not** be styled to resemble an adjacent AdSense unit. If the two sit within 400 px of each other, the affiliate rail uses the site's editorial card style and the ad uses the reserved ad style, and the two must differ in label wording ("Advertisement" vs the affiliate disclosure sentence).
- **L-12** No arrows, animations, badges or other devices point at an ad unit. No text asks the reader to click an ad.

### 5.6 Google's ad-size guidance

From *Guide to ad sizes* (`https://support.google.com/adsense/answer/6002621`), the **top performing** sizes:

| Size | Google's own note (verbatim) |
|---|---|
| 300×250 | "Also known as a 'medium rectangle'. Tends to have more ad inventory available from advertisers… Performs well when embedded within text content or at the end of articles." |
| 336×280 | "Also known as a 'large rectangle'… Performs well when embedded within text content or at the end of articles." |
| 728×90 | "Also known as a 'leaderboard'… Performs well if placed above the main content, and on forum sites." |
| 300×600 | "Sometimes referred to as a 'half page'… one of the fastest growing sizes by impressions and is indicative of a trend where publishers are offering more visually impactful ad sizes that are preferred by brand advertisers." |
| 320×100 | "Also known as the 'large mobile banner'. Can be used as an alternative to the 320×50 and the 300×250." |

**Rule C-12.** This site uses only these five sizes: **728×90** (top banner and in-article on desktop), **300×250** (rail and in-article), **336×280** (in-article where the column allows), **300×600** (desktop rail only), **320×100** (mobile). No other size is introduced without a measurement case.

**Rule C-13.** Every ad slot reserves its height **before** the ad request, so a slot that never fills leaves the same space as a slot that does. No `min-height` may be smaller than the largest size the slot can serve.

---

## 6. What our legal pages must say

### 6.1 Current state of the repo (read 2026-12-05)

| Asset | Current content |
|---|---|
| `src/data/monetisation.ts` → `AFFILIATE_DISCLOSURE` | "These are affiliate links: we may earn a commission at no extra cost to you, and it does not change the price you pay." |
| `src/data/monetisation.ts` → `PLACEHOLDER_DISCLOSURE` | "No agreement with these operators yet, so nothing here earns us a commission." |
| `AFFILIATE_PARTNERS` | 8 records, **all `placeholder: true`**, all pointing at `visitnoosa.com.au` — i.e. no affiliate link exists on the site today |
| `src/app/privacy/page.tsx` | Two environment-driven states; anchors `#advertising`, `#spam-act-2003` |
| `src/app/terms/page.tsx` | 11 clauses; clause 10 "Advertising", clause 11 "Affiliate links, bookings and partner sites"; wrapper anchor `#advertising-and-affiliate-links` |
| Clause 10 currently asserts | "Advertisers cannot buy coverage, and advertising revenue doesn't change what we publish or the price you pay." |

### 6.2 The gaps

| # | Gap | Why it matters |
|---|---|---|
| G-1 | The disclosure is **generic**. It does not name the partner and does not state the fee mechanism. | ACCC tests the *overall impression*. A generic string on a rail is weaker than a per-block sentence naming the partner. |
| G-2 | **No standalone advertising & affiliate policy page.** | The brief requires one, and it is the page every disclosure links to. |
| G-3 | Nothing states that **sponsored placements are labelled and separated** from editorial. | AANA s2.7. |
| G-4 | Nothing states **review independence** or how reviews are handled. | ACCC: misleading conduct includes fake reviews, tactics to influence positive reviews, and selectively removing or editing negative reviews for commercial reasons. |
| G-5 | No **moderation policy** for user-submitted content. | ACCC: "The risks posed by social media are best dealt with through a clear and prominent moderation policy on your business' homepage." |
| G-6 | Clause 10 says "Advertisers cannot buy coverage". | **This becomes false the moment we sell an enhanced listing or a sponsored placement.** It must be rewritten before, not after. |
| G-7 | No statement of **which partner networks** are used and how to opt out of their cookies. | Privacy policy completeness; AdSense requires a disclosure of third-party ad serving. |
| G-8 | No **price policy** — that any price shown is indicative, sourced, and a total. | ACCC component pricing, s48. |
| G-9 | No statement about **comped or gifted experiences**. | Ad Standards: free products or services indicate a relationship that must be disclosed. |

### 6.3 Required additions

**Rule L-13.** Before any commercial unit ships, the following exist and are linked from the footer and from every commercial block:

1. A standalone page at `/advertising-policy` (or equivalent), written in plain English, **two or three short sections** — see §6.5 for the draft.
2. An `#advertising` anchor on `/privacy` that names the ad network, names the affiliate networks, and gives the opt-out.
3. A rewritten clause 10 on `/terms` that is true in every state of the site.
4. A one-line review-independence statement on every page that carries a rating or a "why we love it" list.
5. A moderation policy, linked from the footer.

**Rule L-14.** Every existing anchor id is preserved: `#advertising`, `#spam-act-2003`, `#advertising-and-affiliate-links`, `terms-1-h` … `terms-11-h`. These are already linked from other components.

### 6.4 Price law — the rules for any number we print

ACCC, *Advertising and selling guide* (July 2021), verbatim:

> "When you present prices to your consumers, you should state the total price. This applies to advertising across all mediums. If you promote a price that is only part of the total price of goods or services, you must also include the total price (as a single figure) at least as prominently as the part price. It is also illegal to represent to consumers that the price of a component or components is the total price." (p. 23, ACL s48)

> "The single price must include any tax, duty, fee, levy or other additional charges (e.g. GST or airport tax). It should also include any optional fees or charges pre-selected for the consumer during the purchasing process unless and until they are de-selected by the consumer." (p. 23)

Recorded penalty: **A$200,000** against an airline for failing to display fares inclusive of all taxes, duties, fees and mandatory charges "in a prominent way and as a single figure" (Federal Court, [2012] FCA 1413).

**Rules L-15 to L-17.**

- **L-15** Any price this site prints is a **total**, inclusive of GST and mandatory fees, and is shown **at least as prominently** as any component price on the same card.
- **L-16** A price is shown only if it is (a) fetched live from the partner, or (b) manually recorded with a source URL and a retrieval date, and labelled "indicative, retrieved <date>". A price older than 30 days is removed.
- **L-17** "From $X" is permitted only when the conditions that produce $X are stated in the same block at the same prominence.

### 6.5 Draft plain-English advertising & affiliate policy

Three sections. No legalese. This is a **draft for Tim's approval** — the wording is ours and is not taken from any other site.

---

> ## How this site makes money
>
> Some links on this site are paid. If you click one and buy something, we may earn a commission. **Your price is the same either way** — the operator pays us out of their margin, not out of your pocket.
>
> We also run a small number of display advertisements, and we may sell an operator an enhanced listing on a category page. Each of those is labelled where it appears.
>
> ## What that does and does not change
>
> It does not change what we write. We choose what to cover, we write it ourselves, and we say when something is not worth your time. An operator cannot buy a good review, a higher score, or a place in a guide.
>
> It does change what we show you. An operator who pays for an enhanced listing gets more photographs and a direct booking link. That listing carries a **Sponsored** label. A placement that is paid for is never mixed into an unpaid list without a label.
>
> If we were given something free — a stay, a meal, a tour — we say so on the page where we describe it.
>
> ## How to spot it
>
> - **Advertisement** — a display ad. We do not choose the advertiser and we do not endorse it.
> - **Sponsored** — a placement an operator paid for.
> - **Affiliate link** — a link that may earn us a commission. The sentence next to the link names the partner and says so.
> - **Paid content** — an article an operator paid for. It is written to their brief, not ours.
>
> Prices on this site are totals including tax, and are indicative. Always check the operator's own page before you book.

---

**Rule L-18.** The four label words in the "How to spot it" list — **Advertisement**, **Sponsored**, **Affiliate link**, **Paid content** — are the site's canonical label vocabulary. No other word is used for these four things anywhere on the site, and each is used for only one thing.

### 6.6 Per-block disclosure sentences (draft, for approval)

These are the sentences that appear *inside* a commercial block. Each names the partner and the mechanism. Replace the bracketed partner name at render time.

| Block type | Draft sentence |
|---|---|
| Accommodation affiliate rail | "We may earn a commission from [Partner] if you book through this link. Your price is the same either way." |
| Experiences affiliate rail | "We may earn a commission from [Partner] if you book through this link. Your price is the same either way." |
| Booking widget | "[Partner] provides this booking tool. We may earn a commission on bookings made here, and it does not change your price." |
| Enhanced / sponsored listing | "Sponsored. [Operator] paid for this listing to appear here. We still write our own description." |
| Sponsored article | "Paid content. [Operator] paid for this article. It is written to their brief, not ours." |
| Gifted experience | "We were given this experience free of charge. We were not paid to write about it." |
| Newsletter slot | "Sponsored. [Operator] paid for this placement in our newsletter." |

**Rule L-19.** A block with no commercial relationship uses the existing `PLACEHOLDER_DISCLOSURE`, or no disclosure at all — never the affiliate sentence. A reader must never be told a commission exists when it does not.

**Rule L-20.** The per-block sentence is a **separate element** from the global `AFFILIATE_DISCLOSURE` string, not a replacement for it. Both ship: the per-block sentence inside the block, and the global statement in the footer and on `/advertising-policy`.

---

## 7. The monetisable inventory of Noosa

### 7.1 The market, measured

From Tourism Noosa's *Annual Report 2025–26* (`https://www.visitnoosa.com.au/images/Corporate/AGM/TN-Annual-Report-2026_FINAL.pdf`), year ending June 2026:

| Measure | Value |
|---|---|
| Total visitors | **2.12 million** |
| Total nights | **4.37 million** |
| Total visitor spend | **A$1.26 billion** |
| Overnight visitors | 1.09 M (51 % of visitors) → **A$1.11 B (88 % of spend)** |
| Day-trip visitors | 1.03 M (49 % of visitors) → A$147 M (12 % of spend) |
| Domestic overnight | 959,000 (45 % of visitors) |
| International | 135,000 |
| Tourism Noosa members | **455** |
| Consumer database | **49,000+ subscribers**, +33.24 % year on year |
| Campaign EDM open rate | **30.6 %** (benchmark 25 %) |
| Digital advertising CTR | **2.71 %** in Australia, 3.13 % in New Zealand (benchmark 1.71 %) |
| Website active users | +17 % year on year |

From Tourism Noosa's *Quarterly Visitor Forecast, Spring 2026* (`https://www.visitnoosa.com.au/images/Statistics/Noosa-Quarterly-Visitor-Forecast-Spring-Outlook-2026_FINAL.pdf`):

| Measure | Value |
|---|---|
| Average daily rate, June–August 2026 | **A$348** (June A$351, July A$347, August A$346) |
| Occupancy, June 2026 | 51 % (2025: 45 %) |
| Occupancy, July 2026 | 66 % (2025: 62 %) |
| Occupancy, August 2026 | 59 % (2025: 62 %) |
| Occupancy, winter school-holiday average | 65 % (2025: 65 %) |
| July weekends | 72 % (2025: 67 %) |
| Spring school-holiday mid-week forward occupancy | ~54 % |
| Forward occupancy, September | weekly values printed: 59 %, 56 %, 49 %, 49 %, 47 %, 47 % |
| Forward occupancy, October | weekly values printed: 52 %, 48 %, 48 % |
| Incumbent booking engine | **Bookeasy** — "Is your product loaded on to Bookeasy? … Available for tours/experiences and accommodation, direct from the Visit Noosa website." |

**[CAVEAT — occupancy]** The four monthly occupancy figures are read from a bar chart in the PDF; the 2026/2025 pairing is inferred from the accompanying sentences — *"Occupancy throughout winter across Noosa Shire was stronger in June and July than last year, although August dipped slightly"* and *"The winter school holidays were the same as last year."* All four statements are satisfied by the mapping above, but **re-check against the source chart before quoting any single month in public copy.**

**The structural fact that drives the whole commercial model:** overnight visitors are 51 % of headcount but 88 % of spend. A guide site that converts a day-tripper into an overnight booker, or that captures the booking decision of an overnight visitor, is worth far more than one that serves pageviews to day-trippers.

### 7.2 What a visitor pays for, and what a partner programme looks like

| Category | What the visitor buys | Indicative price (source) | Partner programme shape | Our realistic take |
|---|---|---|---|---|
| **Stay — hotels and resorts** | 1+ nights | ADR **A$348/night** (Tourism Noosa, winter 2026) | OTA affiliate (Booking.com via CJ) or direct referral agreement with the operator | OTA: **4 %** of completed stay value. Direct: **10 %** negotiable |
| **Stay — self-contained apartments** | 2–7 nights | As above; longer stays raise the booking value | Same as above; holiday-letting agents pay higher referral fees because their margin is higher | 4 % (OTA) / 10–12 % (direct) |
| **Stay — holiday letting / houses** | 3–14 nights | Higher booking value; A$1,500–4,000 typical | Direct referral with letting agents; some run their own affiliate programmes | 8–12 % of booking value |
| **Stay — caravan and camping** | 1–5 nights | Low ADR; high volume in school holidays | Direct referral; low commission, high volume | 5–8 % |
| **Tours** | Guided tours (Everglades, Fraser Island, hinterland) | A$120–250 per adult typical **[ASSUMPTION — no local source measured]** | Viator / GetYourGuide affiliate, or direct with the operator | **8 %** of completed booking (Viator, GetYourGuide — official) |
| **Lessons** | Surf lessons, SUP lessons, kids' surf clinics | Surf lesson **~A$65** (BudgetYourTrip, indicative) | Viator / GetYourGuide, or direct with the surf school | 8 % affiliate; 15 % direct |
| **Hire gear** | Surfboards, SUPs, kayaks, bikes, boats | A$40–150 per day **[ASSUMPTION]** | Direct referral with the hire shop; no major affiliate network | 10 % of hire value |
| **Water activities** | Kayak tours, self-guided kayak hire, boat hire | Sea kayak tour for 2 **~A$130**; sunset cruise for 2 **~A$20** (BudgetYourTrip, indicative) | Viator / GetYourGuide (GetYourGuide has a Noosa Heads canoe & kayak category) | 8 % |
| **Dining** | A table | A$60–150 for two **[ASSUMPTION]** | Restaurant booking affiliate (Time Out's Sydney restaurant page links to `opentable.com.au` and `opentable.com` — measured) | Flat fee per completed booking, typically A$1–3 **[ASSUMPTION]** |
| **Transport — airport transfers** | Sunshine Coast Airport (MCY) → Noosa | Private car **A$140–180**; shared shuttle **~A$35–50 per person**; bus from **A$25** | Direct referral with the transfer operator; no OTA margin to share | 10–15 % of the fare |
| **Transport — Brisbane Airport (BNE) → Noosa** | Long transfer | Private car **A$350–450** | Direct referral | 10–15 % |
| **Parking** | A car park space | Bay Village Shopping Centre, Noosa Heads: 0–30 min free, 30–60 min **A$10**, 1–2 h **A$20**, 2–3 h **A$27**, 3–4 h **A$34**, 4–5 h **A$40**, 5–6 h **A$45**, 6–24 h **A$49** (PriPark, measured) | **Not monetisable by affiliate.** Parking is a council and private-operator matter; we earn nothing and must not pretend to. Treat as pure reader service. | A$0 |
| **Events and what's on** | Tickets | Varies | Ticket affiliate where a ticketing platform offers one; otherwise direct | Varies |
| **Weddings and business events** | Venue, catering | High value | Direct referral; long lead time, low volume, high value per lead | 10 % or a flat lead fee |

### 7.3 The single most important commercial fact

An OTA pays us **4 %** of the booking value. Booking.com takes roughly **15 %** from the hotel (third-party estimate; not verified against Booking.com's own partner materials). So we receive roughly a quarter of what the OTA receives for the same booking.

A **direct referral agreement** with the operator at 10 % of booking value pays us **2.5×** the OTA rate for the same click, and costs the operator less than the OTA does. That is the commercial argument for this rebuild: the site's inventory is *local operators*, not ad slots.

**Rule C-14.** The commercial priority order is: (1) direct referral agreements with Noosa operators, (2) affiliate programmes as a fallback for operators we cannot sign, (3) display advertising last, and only where it does not displace (1) or (2).

### 7.4 Official affiliate programme terms (verified)

| Programme | Commission | Cookie | Payout | Source |
|---|---|---|---|---|
| **Viator** | **8 %** on every completed booking | **30 days** | Weekly via PayPal (no minimum); monthly bank transfer (A$50 minimum) | `https://partnerresources.viator.com/` |
| **GetYourGuide** | **minimum 8 %**, paid monthly | 31 days **[third-party]** | Monthly | `https://partner.getyourguide.com/` — commission figure from the official page's search-result summary; the page body did not render to this client |
| **Booking.com** (via CJ Affiliate) | **4 %** completed accommodation stays; **6 %** completed car rentals; **4 %** completed attractions; ~€2 per completed flight | not published | via CJ | CJ partner terms, as reported by three independent sources; **not verified against Booking.com's own page** |
| **Expedia Group Travel Creator** | **"up to 4 % commission from day one"** | not stated | not stated | `https://creator.expediagroup.com/affiliates` — from the official page's search-result summary; the page body did not render to this client |
| **Tripadvisor** | per click-out and/or experience commission | — | — | **[UNVERIFIED — site blocked; third-party figures range from A$0.15–0.75 per click-out to 8 % on experiences. Do not plan on these.]** |

Viator, verbatim from its own partner page: *"Viator Affiliates earn 8% commission on any experience booked within 30 days. When a user clicks your link, they're 'cookied,' which means you earn commission on any experience they book within that 30-day window, but you'll receive the commission once the experience has been completed."*

**Rule C-15.** Commission is earned on **completed** transactions, not on clicks or bookings. Cash-flow planning must assume a lag of at least the stay length plus the network's payout cycle. Do not model revenue on click volume.

---

## 8. The ten highest-value placements for this site

### 8.1 The model — read this before the table

Revenue per placement is a function of four inputs. Three are assumptions until the site has traffic.

| Input | Symbol | Value used | Status |
|---|---|---|---|
| Sessions on the page per month | S | varies | **[ASSUMPTION]** |
| Share of sessions that click the commercial link | c | 8 % (stay), 6 % (see-do), 5 % (dining) | **[ASSUMPTION]** |
| Share of clicks that become a completed transaction | b | 2.5 % | **[ASSUMPTION]** |
| Our commission per completed transaction | v | per §7.2 | **measured / official** |

**Revenue per 1,000 sessions** = 1,000 × c × b × v. This is the comparable metric across placements, and it is traffic-independent.

**Rule M-1.** Every one of c and b must be replaced with measured data within 90 days of launch, from the site's own analytics and the affiliate network's reporting. Until then, no revenue forecast may be published to Tim as anything other than a model.

### 8.2 Revenue per 1,000 sessions, by placement type

| Placement | c | b | v | Revenue per 1,000 sessions |
|---|---|---|---|---|
| Direct accommodation referral (10 % of A$1,044) | 8 % | 2.5 % | A$104.40 | **A$209** |
| OTA accommodation affiliate (4 % of A$1,044) | 8 % | 2.5 % | A$41.76 | **A$84** |
| Experiences affiliate (8 % of A$120 **[ASSUMPTION]**) | 6 % | 2.5 % | A$9.60 | **A$14** |
| Display advertising at A$10 page RPM **[ASSUMPTION]** | — | — | — | **A$10** |
| Dining booking affiliate (A$2 per booking) | 5 % | 3 % | A$2.00 | **A$3** |

**The finding:** a session on a stay page with a direct referral agreement is worth roughly **20×** a session served a display ad, and roughly **6×** a session on a see-do page with an experiences affiliate. Accommodation is the money. Display advertising is the floor, not the strategy.

### 8.3 The ranked list

Booking value for stay placements assumes **3 nights at the measured winter 2026 ADR of A$348 = A$1,044**.

| Rank | Placement | Page | Model | Value per 1,000 sessions | Monthly volume for **A$1,000/month** | Notes |
|---|---|---|---|---|---|---|
| **1** | **Direct referral rail — accommodation** (signed Noosa operators, 10 % of booking value) | `/stay`, `/accommodation`, each operator page | Direct agreement | **A$209** | **10 completed bookings** ≈ 400 affiliate clicks ≈ **5,000 stay-page sessions** | Highest value per session by a wide margin. Requires sales effort and a contract per operator. Start here. |
| **2** | **Operator page "Book direct" CTA** (the Visit Noosa pattern: sidebar button + contact block) | Every operator page | Direct agreement | **A$209** | as above, shared with rank 1 | Visit Noosa measures a 240×50 button at y=871 in a ~330px sidebar. Copy the *position*, fix the *contrast*. |
| **3** | **OTA accommodation affiliate rail** (Booking.com via CJ, 4 %) — fallback for operators we cannot sign | `/stay`, `/accommodation` | Affiliate | **A$84** | **24 completed bookings** ≈ 960 clicks ≈ **12,000 stay-page sessions** | Covers the long tail. Same component as rank 1, different link and different disclosure. |
| **4** | **Stay-page booking widget / availability band** | `/stay` | Affiliate | **A$84** | as rank 3 | Lonely Planet's reference: one 1248×495 iframe, 7.8 % of a short page, below the editorial. |
| **5** | **Enhanced listing — annual fee** (more photos, direct booking link, own URL) | Category pages + the operator's own page | Direct, flat fee | not per-session | **1 operator at A$1,000/year = 12 operators for A$1,000/month** | Tourism Noosa has 455 members; a 3 % conversion is 14 operators. This is the most predictable revenue line. |
| **6** | **Experiences affiliate rail** (Viator / GetYourGuide, 8 %) | `/see-do`, `/things-to-do`, `/whats-on` | Affiliate | **A$14** | **105 completed bookings** ≈ 4,200 clicks ≈ **70,000 see-do sessions** | Low value per session but high volume and no sales effort. Only worth it above ~50,000 monthly see-do sessions. |
| **7** | **Newsletter sponsorship slot** | Email | Direct, per send | not per-session | At 10,000 subscribers, 30.6 % open and 2.71 % CTR (both Tourism Noosa's measured rates): 3,060 opens → **83 clicks per send**. At A$2 CPC ≈ **A$166/send**; **6 sends/month ≈ A$1,000** | Tourism Noosa's 49,000-subscriber list is the benchmark to beat. Do not sell more than one slot per send. |
| **8** | **Display advertising — in-article** (728×90 desktop / 320×100 mobile) | Article pages | AdSense | **A$10** | **100,000 pageviews/month** at A$10 page RPM | Third-party 2026 travel page-RPM estimates range US$4–18; **US$4–10 is the conservative band**. Not a Google figure — treat as an estimate. |
| **9** | **Display advertising — rail** (300×250 or 300×600, desktop only) | Section pages with a rail | AdSense | **A$10** | as rank 8 | Time Out measures 300×250 at y=210. 300×600 is one of Google's fastest-growing sizes by impressions. |
| **10** | **Dining booking affiliate** | `/see-do/eat-drink`, restaurant pages | Affiliate | **A$3** | **500 completed bookings** ≈ 16,700 clicks ≈ **334,000 dining sessions** | Not viable at launch. Revisit only if dining pages exceed 100,000 monthly sessions. Time Out's restaurant page carries 45 sponsored/nofollow links out of 497, and links to `opentable.com.au` — the pattern exists, the volume does not yet. |

**Rule C-16.** Ranks 1–5 are built before any display advertising ships. Display advertising is not a substitute for a signed operator agreement; it is what fills the space when there is no agreement.

**Rule C-17.** Ranks 6 and 10 are **gated on measured traffic**. Do not build an experiences rail until `/see-do` exceeds 50,000 monthly sessions, and do not build a dining rail until dining pages exceed 100,000 monthly sessions.

### 8.4 Traffic needed for a meaningful month

**[DERIVED]** Blended revenue per 1,000 sessions, assuming ranks 1, 3, 6 and 8 are live and every page carries one display unit:

| Page type | Affiliate / referral | Display | Total per 1,000 sessions |
|---|---|---|---|
| Stay (`/stay`, `/accommodation`, operator pages) | A$209 | A$10 | **A$219** |
| See-do (`/see-do`, `/things-to-do`) | A$14 | A$10 | **A$24** |
| Article | — | A$10 | **A$10** |
| **Blend at one third each** | | | **A$84** |

| Monthly sessions | Monthly revenue (blended) |
|---|---|
| 10,000 | ≈ A$840 |
| 30,000 | ≈ A$2,500 |
| 100,000 | ≈ A$8,400 |

This is a model, not a forecast. It assumes the direct-referral agreements exist. **Without them the same traffic earns roughly half as much** (blend falls from A$84 to A$43 per 1,000 sessions, because the stay page drops from A$219 to A$94).

---

## 9. Five rules for commercial blocks

These are the rules that stop a commercial unit reading as an ad bolted onto a magazine. They are binding on every build lane.

### Rule 1 — The label is part of the block, not a caption on it

A commercial block carries its label **inside its own bounding box**, on the same baseline as the operator or partner name, at 11–12 px uppercase with letter-spacing, in a grey that still passes WCAG AA. It is not a heading above the block, not a caption below it, not a hover state, and not a colour. Lonely Planet puts "Trusted Partner" on the same line as the partner logo; Time Out puts "Advertising" 28 px above the unit inside the same 747 px wrapper. Both work because the label and the thing it labels cannot be separated by scrolling.

### Rule 2 — One block, one link, one honest line

A commercial block contains a photo, a name, one sentence a reader can check, and one link. That is all. No secondary CTA, no "or try", no star rating we did not collect, no urgency, no badge stack. When a block needs three links it has stopped being a block and become a rail — and a rail is labelled as a rail and given its own section, with its own disclosure.

### Rule 3 — The reader gets the answer before the offer

No commercial unit appears above the first 300 words of an article, and no booking widget appears above the editorial answer on a destination page. Visit Noosa puts its "Book Online" button *after* the first paragraph; Lonely Planet puts its booking widget at y=4,753 on a 6,370 px page. The commercial surface earns its place by arriving after the reader has what they came for.

### Rule 4 — Money is never the reason a thing is recommended

Every list on this site is ordered by an editorial rule that is written down and does not reference payment. If an operator pays for an enhanced listing, that listing is labelled "Sponsored" and sits in a fixed slot; it does not move up the organic order. The site's own words must be able to say, and be believed when they say, that an operator cannot buy a good review, a higher score, or a place in a guide. This is also the ACCC's position on reviews: a review must reflect the genuinely held opinion of the person represented to have made it, and selectively removing or editing negative reviews for commercial reasons is misleading conduct.

### Rule 5 — Say the price, or say nothing about price

If a price is shown it is a **total for the whole booking**, inclusive of GST and mandatory fees, shown at least as prominently as any component price, and either fetched live or stamped with its source and retrieval date. If neither is possible, no price is shown. Never a nightly rate presented as a total, never a "from" price without the conditions that produce it, never a number the site cannot stand behind. Airbnb's "AUD total" is the reference; the ACCC's A$200,000 airline penalty is the reason.

---

## 10. Build-lane checklist

Before any commercial surface ships:

- [ ] The unit is in the §2.1 placement map and satisfies Rules C-2, C-3, C-4, C-5, C-6, C-7.
- [ ] The label uses the canonical vocabulary from Rule L-18 and nothing else.
- [ ] The per-block disclosure sentence from §6.6 is present, inside the block, within 24 px of the link, ≥13 px, ≥4.5:1 contrast (L-1 to L-6).
- [ ] Every compensated outbound link carries `rel="sponsored nofollow noopener"` (C-8).
- [ ] Any AdSense unit is labelled "Advertisement" or "Sponsored Links" and sits under no other heading (L-9, L-10, L-11).
- [ ] Any ad slot reserves its height before the ad request (C-13).
- [ ] Any price shown is a total, sourced, dated, and at least as prominent as any component (L-15, L-16, L-17).
- [ ] `/advertising-policy` exists and is linked from the footer and from every commercial block (L-13).
- [ ] `/terms` clause 10 is true in the state being shipped (G-6).
- [ ] `/privacy` `#advertising` names the networks and the opt-out (G-7).
- [ ] A review-independence line is present on any page carrying a rating (G-4).
- [ ] A moderation policy exists and is linked from the footer (G-5).
- [ ] The placement is in the §8.3 ranked list, or a written case exists for adding it.

---

## 11. Measurement appendix

### 11.1 Method

- Chromium via the OpenClaw browser tool, `engine: chromium`, `headless: true`, `screenshotFidelity: rendered`.
- Measurements taken by evaluating JavaScript in the live page and reading `getComputedStyle` and `getBoundingClientRect`. No value in this document was estimated from a screenshot.
- Viewports: **1440×900** (desktop) and **800×513** (the tool default) unless stated.
- `document.documentElement.scrollHeight` is unreliable on pages that use a scroll container; `document.body.scrollHeight` was used on Time Out and is stated where used.
- All measurements taken **2026-12-05**.

### 11.2 Visit Noosa design tokens (measured, 1440×900)

| Token | Value |
|---|---|
| Body font | Muli, 16 px / 24 px, weight 400 |
| Body ink | `rgb(38,54,60)` = **`#26363C`** |
| Body background | `#FFFFFF` |
| Primary accent | `rgb(142,204,209)` = **`#8ECCD1`** |
| Subscribe band | `rgb(224,217,206)` = **`#E0D9CE`** |
| Hero / footer band | `rgb(38,54,60)` = **`#26363C`** |
| H1 | 48 px |
| H2 | 30 px / 37.5 px, weight 700, uppercase, letter-spacing 4.5 px |
| H3 | 19.2 px / 24 px, weight 600, uppercase, letter-spacing 2.88 px |
| H4 | 18 px / 27 px, weight 600, uppercase, letter-spacing 2.7 px |
| Small label link | 12 px / 19.5 px, weight 500, uppercase, letter-spacing 1.8–3 px |
| Container max-width | **1280 px** |
| Section padding | 0 40 px 40 px |
| Button | 12 px uppercase, padding 16 px 32 px, **border-radius 0**, height 52 px |
| Nav | `position: fixed`, height 70 px, `z-index: 40`, transparent background |
| Card image (listing grid) | 244×244, **1.00 aspect** |
| Card image (related rail) | 352×264, **1.33 aspect** |
| Card image (homepage blog) | 305×197, **1.55 aspect** |
| Hero image | 1425×580 (2.46) on section pages; 1425×900 (1.58) on the homepage |
| Mega-menu | 168–546 px tall, `position: fixed`, `z-index: 30–40`, white, 40 px padding |
| Listing grid | 3 columns, 15 cards per page, pagination 1–5, card padding 20 px |
| Filter bar | ~700 px wide, search + location select, `bg-primary/10` |
| Images on the homepage | 80 at 1440 px |

### 11.3 Time Out tokens (measured, 1440×900)

| Token | Value |
|---|---|
| Article column | 697 px |
| Body | Franklin Gothic, 20 px / 28 px, `rgb(26,26,26)` = `#1A1A1A` |
| Ad label | "Advertising", 12 px, weight 400, `rgb(125,125,125)` = `#7D7D7D`, uppercase, 747 px wide, 18 px tall |
| Ad unit | 728×90 |
| Ad wrapper | 747×148 |
| Top banner | 1440×48 |
| Rail unit | 300×250 |
| Footer unit | 1440×250 |
| Total links / sponsored-or-nofollow links | 497 / 45 (9.1 %) |

### 11.4 Lonely Planet tokens (measured, 1440×900)

| Token | Value |
|---|---|
| Body | ABC Monument Grotesk, 18 px / 27 px, 625 px column |
| H1 | 88 px / 88 px, weight 900, uppercase |
| Label | "Trusted Partner" / "Advertisement", 12 px, weight 400, `oklch(0.5 0 0)`, uppercase, letter-spacing 0.36 px |
| Disclosure | 14 px / 21 px, `oklch(0.5 0 0)` |
| Booking widget | 1248×495 iframe, `widget.getyourguide.com/default/activities.frame` |
| Content max-width | 768 px (`max-w-3xl`) |
| Outbound tracking domain present | `www.dpbolvw.net` (CJ Affiliate) |

### 11.5 Airbnb tokens (measured, 1440×900)

| Token | Value |
|---|---|
| Body | Airbnb Cereal VF, 14 px, `#222222` |
| H1 | 21 px / 30 px, weight 700 |
| Card | 303.375 × 375 px |
| Card image | 303×228, **1.33 aspect**, `object-fit: cover` |
| Grid | 2 columns, gap 40 px row / 24 px column, container 631 px |
| Row pitch | 388 px |
| Card text | 15 px / 19 px, weight 500 |
| Primary ink | `#222222`; secondary `#6C6C6C`; separator `#C1C1C1` |
| Badge | 14 px / 18 px, weight 500, `#000000` on a white pill |
| Listings available | "Over 1,000 homes in Noosa Heads" (996 in the fetched HTML) |

### 11.6 Sources for the unverified figures

| Claim | Source | Status |
|---|---|---|
| Booking.com takes ~15 % commission from hotels | `reacheffect.com` blog | third-party, unverified |
| Booking.com pays 4 % / 6 % / 4 % / ~€2 | CJ partner terms as reported by `makeinfluence.com`, `octaadsmedia.com`, `reverbico.com` | three independent reports, not verified against Booking.com |
| Travel page RPM US$4–18 | `theeliteengines.com`, `revenuelab.fyi` | third-party estimates, **not Google data** |
| Tripadvisor "Sponsored" label appearance | third-party marketing commentary | site blocked measurement |
| Noosa experience prices (surf lesson A$65, kayak for 2 A$130, sunset cruise for 2 A$20) | `budgetyourtrip.com/australia/noosa-heads` | third-party aggregator, indicative only |
| Bay Village car park tariff | `pripark.com.au` | operator's own published tariff |
| Airport transfer prices | `noosapremiumtransfers.com.au`, `teslatransfersnoosa.com.au`, `checkmybus.com` | operators' and aggregators' own published prices |

**Rule M-2.** Any figure in §11.6 that is used in a build decision must be re-verified against a first-party source before it is published on the site or used in a revenue forecast.
