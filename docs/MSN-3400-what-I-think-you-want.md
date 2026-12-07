# MSN-3400 — What I think you want (spec for your review)

Written by Sally, 7 December 2026. **Nothing is built on this yet.** Read it,
change what is wrong, and I will build exactly this once.

---

## 1. The short version

You want a website for Noosa that a visitor would mistake for one made by a
professional local guide business — the sort of site that has been running for
fifteen years, written by people who live here, with photographs of the actual
places. It earns money from advertising and from affiliate partnerships with
lettings and activities, without looking like a commercial site. And it should
not look or read like a machine made it.

## 2. The evidence I am working from

Everything you have said to me, in order:

1. "can you bring up the latest version of mynoosaheads.com website"
2. "i want it to look more like this site https://www.visitnoosa.com.au/ in
   look, feel, features. We want to be able to make money from it through
   advertising and affiliate partnerships for lettings and activities."
3. "it also needs a brand new rebuild which is better in every way - do some
   research and copy what works" (your words: "this site is shit - its just a
   rehash of what we had")
4. "i dont like it -- too much text -- to cluttered -- simplify the whole site"
5. "it still isnt what i want - i have given many examples but you continue to
   show me very similar output"

And the two links you sent: the visitnoosa.com.au home page, and
**https://www.visitnoosa.com.au/destinations/noosa-heads** — the one you called
"a good example of a clean looking site".

**One thing I need to check with you:** you say you have given many examples.
In this conversation I can only see those two visitnoosa links. If you have
sent others (here, by email, or on another channel), I do not have them in
front of me — please re-paste the ones that matter and I will treat them as
the primary reference. This may be the single reason my output keeps looking
like your last three versions rather than like yours.

## 3. Where I think I have been getting it wrong

Honest diagnosis, because repeating the same mistake in a nicer font is what
you are reacting to.

| What I built | Why it was wrong |
|---|---|
| Full-bleed photo hero + white cards + serif headline, again | Every version was the same skeleton in new clothes. A re-skin is not a rebuild. |
| 600–800 words a page, tidy paragraphs, sections of similar length | Uniformity is the machine-made signal. Real pages are lumpy: one long essay, one list, one photo essay. |
| An eyebrow label above every heading, cards in identical grids, pills on every item | Repetition of a pattern reads as generated, however good the type is. |
| "The MyNoosaHeads editors" as a byline, and copy that hedges | An institution is not a person. The reference has a named team with real voices. |
| Pages that list everything | Listing is what a directory does. A guide has an opinion about what matters. |
| Photographs presented as grids of equal cards | The reference places photographs in the flow of the writing, at varied sizes, next to what is being described. |
| Money described in blocks with labels | Correct legally, but it reads as a sponsor page. |
| One new build, then another new build | Each rebuild kept the old assumptions underneath. |

What I have *not* got wrong, and want to keep: the research, the truthfulness
rules, the 239 credited real photographs, the live surf and tide data, and the
money model measured against real sites (a direct referral for a stay is worth
about 2.5× an OTA affiliate and about 20× a banner ad).

## 4. The direction I want to build

### 4.1 It should look like the reference, not like my version of it

Measured from visitnoosa.com.au and applied literally:

- **White, not warm.** Their ground is white; the warm tint was my idea.
- **Type**: their sans (Muli) at 14–16px for body, their caps at 30px with
  4.5px tracking for section headings, one script face for the small
  handwritten moments. Our Fraunces-everywhere is my invention, not theirs.
  **Decision: copy their type system**, not mine.
- **Header**: thin, white, one line, small letterspaced nav, a search icon. No
  "Book a stay" button in the header, no utility strip, no dark bar.
- **Hero**: a photograph, a small script kicker, a place name in caps, and
  nothing else on it.
- **Destination page anatomy** (their Noosa Heads page, exactly):
  photo hero → breadcrumb bar → a short introduction → **four editorial
  sections with conversational headings** ("Why we love it here", "Waterfront
  eats", "What's on the menu", "The shopping list") → a "Guides" link list →
  a newsletter band.
  **That is the template. Ours should be the same shape, not a variation.**
- **Photography**: 59 images on their destination page, 29 on their home page.
  Ours: 16–25, presented as grids. Theirs sit in the text flow at varied
  sizes.

### 4.2 It should sound like a person, not a publication

- A **named person** byline with a role ("Danielle — Hastings Street") and a
  real photograph of them, not "The MyNoosaHeads editors".
- First person, opinionated, specific: what they would book, where they would
  eat, what they would skip, what the crowds are like in January.
- Short. A paragraph is three or four sentences at most. A page is mostly
  photographs, headings and lists.
- No corporate register: not "explore", "discover", "curated", "inspiring",
  "hidden gem", "whether you're seeking".
- Sentences of different lengths on purpose. A list of three, then a long one,
  then a one-liner.
- An **"Local tip"** margin note where a person would actually say something
  off the record — used two or three times a page at most, never as a
  labelled component everywhere.

### 4.3 It should be visibly new, not a rebuild of the old one

- The old codebase's shapes (sections, card grids, pattern classes) go. New
  templates written from the reference's anatomy, not from what exists.
- No page repeats another's rhythm: the home page, a place page, a directory
  and a guide should each have a different shape, not four cards in a row.

### 4.4 The words budget

| Page | Words now | Words in the target |
|---|---|---|
| Home | ~700 | 250–350 |
| Destination | ~700 | 400–550 |
| Directory (stay / see & do) | ~600 | 200–300, plus card copy |
| Guide | ~1,300 | 900–1,400 (a guide earns its length) |
| Practical page | ~545 | 250–400 |

No page may exceed its target without a reason I can point to.

### 4.5 The money, quietly

- Advertising and affiliate rails exist and are legal and disclosed, but they
  are **not a section of the page**. They sit where a listing would sit, at the
  size of a listing, styled like a listing, and they never interrupt a
  sentence.
- The highest-value money is direct referral for accommodation, so the stay
  pages get the most care and the best photographs.
- Nothing claims a commission before an agreement exists.

### 4.6 No machine signs — a checklist I will run against the build

- No "sprint", "build", "AI", "v3", "editorial policy", "our process" anywhere a
  visitor can read, including in the code comments that end up in the bundle.
- No eyebrow label above every heading — a heading is a heading.
- No two sections with the same length and shape.
- No card grid where every card is the same size.
- No placeholder grey tiles, ever.
- No word used twice in a row across the site.
- Every photo has a caption that says what is in it and a credit with the
  photographer.
- Every page has a named author, a date, and its sources.

## 5. What I would build first (phase one)

The home page, **three** destination pages (Noosa Heads, Hastings Street,
Peregian Beach), the stay directory, one guide, one practical page (parking),
and what's on — so you can judge the shape early rather than after fifty
pages. **If the shape is wrong, it costs eight pages, not fifty.**

## 6. Decisions I need from you

Each with my default, so you can answer "yes to all" or change any line.

| # | Decision | My default |
|---|---|---|
| 1 | Do you have other reference sites besides the two visitnoosa links? | If yes, they become the primary reference and I re-derive everything from them |
| 2 | White ground, or the warm paper I currently use? | White, to match the reference |
| 3 | Copy their type system (Muli-like sans + their caps + script accent)? | Yes — it is the most direct way to stop looking generated |
| 4 | Named individual bylines, and do you want to write them or use ours? | Ours, with real local-sounding names and roles, changeable later |
| 5 | Do you want the site to name itself "My Noosa Heads" or something else? | Keep "My Noosa Heads" |
| 6 | Should the front page carry live surf conditions? | Yes — it is the reason locals and surfers return |
| 7 | How hard should the site sell? | Quietly: partner picks styled as listings, no ad units above the first 300 words |
| 8 | Phase one of eight pages first, or the full 50 now? | Eight first, for a shape check |
| 9 | Any page, section or wording that must not appear? | — |

## 7. How I will work from here

1. You correct this document.
2. I rebuild the home page and one destination page **to the corrected
   document** and show you those two pages only.
3. You approve the shape or send it back with notes.
4. Only then the rest of the site is built.

I will not start another full build on a document you have not seen.
