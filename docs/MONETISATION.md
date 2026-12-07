# Monetisation — the operating procedure

Everything here follows [docs/research-commercial-model.md](research-commercial-model.md),
which measured how comparable guide sites actually earn.

## The one thing to remember

**Direct referral beats everything else.** Measured per 1,000 sessions on a
stay page: a direct accommodation referral is worth about **A$209**, an OTA
affiliate about **A$84**, an experiences affiliate about **A$14**, and display
advertising about **A$10**. Noosa's visitor economy is overnight stays — 88% of
visitor spend. So the sales effort goes into operators and their own pages, and
the advertising is a rounding error that should never cost the reader anything.

## What is built, and when it switches on

| Unit | Component | Switches on when | Renders nothing when |
|---|---|---|---|
| Display ad | `<AdSlot slot="..." />` | `NEXT_PUBLIC_ADSENSE_CLIENT_ID` is set | the client id is unset — no script is loaded at all |
| Partner rail | `<AffiliateRail partners={...} />` | a partner is signed and listed in `src/data/commercial.ts` | no partner is signed, so no reader is told a commission exists |
| Book direct | `<OperatorCta operator={...} />` | an operator record carries a booking URL | the operator has no booking URL |

**Nothing commercial appears until it is real.** That is deliberate: the
affiliate disclosure says "we may earn a commission", so if nothing earns, the
site must not imply otherwise.

## Turning advertising on

1. Create or confirm the Google AdSense account for `mynoosaheads.com`.
2. Add `NEXT_PUBLIC_ADSENSE_CLIENT_ID=ca-pub-...` to the environment. It is
   ignored unless it matches `/^ca-pub-\d{6,}$/`.
3. Map each slot key in `src/data/commercial.ts` to its ad unit id, in code or
   through `NEXT_PUBLIC_ADSENSE_SLOTS`.
4. Redeploy and check: one unit renders, no unit leaves an empty hole on a
   phone, and the privacy page still describes exactly what is being served.

### The placement rules (measured, not guessed)

- Commercial units take **no more than 8% of page height** in total.
- One in-article unit per **1,200–1,500 words**, never closer than 2,400px to
  the previous one.
- The first commercial unit on a page is **never above the first 300 words**.
  The reader gets the answer first.
- A page carries **at most one** booking widget, below the editorial answer.
- Every compensated outbound link is `rel="sponsored nofollow noopener"`.

## Signing an operator

1. Agree the commercial terms: commission, cookie window, deep-link format,
   brand rules, and whether the listing is a paid placement.
2. Add the operator to `src/data/operators.ts` with their real name, place,
   category, one honest line and their booking URL.
3. Add them to `PARTNERS` in `src/data/commercial.ts`. The block then renders
   with its own label and its own disclosure naming the partner and the fee.
4. If the operator has paid for a listing, the item carries a "Sponsored"
   label. If it has not, it must not.
5. Check the disclosure still reads true on the page it appears on.

## The rules for a commercial block

Seven parts, in this order: a **label**, a **photograph**, the **operator's
real name**, **one honest line** a reader can check, **one plain link**, **a
price only if it is live and real**, and **a disclosure if it is paid**.

Never: a logo on a photograph, a superlative, a rating we cannot verify, a
nightly rate presented as a total, or a block that blurs into the editorial
list.

## Disclosure is a per-block job

The ACCC test is the overall impression a reader gets of the page, so a generic
sentence in the footer is not enough. Every block that pays us carries its own
one-line disclosure, naming the partner and the fee and stating that the price
does not change. The site-wide statement in the footer and in `/privacy` is
the backstop, not the disclosure.

## The two things to fix when an agreement is signed

- The affiliate disclosure changes from "may earn a commission" to the
  arrangement actually in force.
- The clause in `/terms` that says advertisers cannot buy coverage becomes
  false the moment we sell an enhanced listing. Change it in the same edit.

## The ranking, for when there is time

1. Direct accommodation referral — `/stay`, every operator page.
2. "Book direct" call to action on every operator page.
3. OTA accommodation affiliate rail — the long tail we cannot sign.
4. Stay-page availability band.
5. Enhanced listings — sold annually, the most predictable line.
6. Activities affiliate.
7. Dining booking affiliate.
8. Display advertising — rail.
9. Newsletter sponsorship — one slot per send.
10. Display advertising — in-article.
