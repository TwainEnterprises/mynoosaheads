"use client";

/**
 * MSN-3200 — <BookingBar /> (v3 rework).
 *
 * OWNER: dexter (monetisation lane). Frozen contract:
 *   <BookingBar />
 *   props: { className?: string }
 *
 * A search bar that hands your search to a partner site. It NEVER shows
 * availability, prices or a quote: we hold no inventory and quote nothing.
 * Every result — including the price — is shown by the partner, live, on
 * their own site.
 *
 * Honesty rules baked in:
 *   - we only send a field to a partner that actually accepts it
 *     (see BookingPartner.query in src/data/monetisation.ts); a partner that
 *     cannot take your dates gets a plain note saying so;
 *   - the affiliate disclosure sits directly under the bar;
 *   - no partner record carries an affiliate tag until an agreement is
 *     signed, and the bar says so while they are placeholders.
 */

import { useEffect, useId, useMemo, useState } from "react";
import Link from "next/link";

import {
  AFFILIATE_DISCLOSURE,
  BOOKING_DESTINATIONS,
  BOOKING_PARTNERS,
  buildBookingSearchUrl,
  type BookingKind,
  type BookingPartner,
} from "@/data/monetisation";

export interface BookingBarProps {
  className?: string;
  /** Which tab opens first. Defaults to "stay". */
  defaultKind?: BookingKind;
}

const KINDS: { value: BookingKind; label: string }[] = [
  { value: "stay", label: "Accommodation" },
  { value: "activities", label: "Activities" },
];

const MAX_GUESTS = 12;

function partnersFor(kind: BookingKind): BookingPartner[] {
  return BOOKING_PARTNERS.filter((partner) => partner.kind === kind);
}

export function BookingBar({ className = "", defaultKind = "stay" }: BookingBarProps) {
  const uid = useId();
  const [kind, setKind] = useState<BookingKind>(defaultKind);
  const partners = useMemo(() => partnersFor(kind), [kind]);
  const [partnerId, setPartnerId] = useState<string>(partnersFor(defaultKind)[0]?.id ?? "");
  const [destination, setDestination] = useState<string>(
    BOOKING_DESTINATIONS[0]?.value ?? "Noosa Heads",
  );
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState(2);
  const [error, setError] = useState<string | null>(null);
  const [today, setToday] = useState<string>("");

  // Set the date floor after mount so the server and client markup match.
  useEffect(() => {
    setToday(new Date().toISOString().slice(0, 10));
  }, []);

  // Keep the selected partner inside the active tab.
  useEffect(() => {
    if (!partners.some((partner) => partner.id === partnerId)) {
      setPartnerId(partners[0]?.id ?? "");
    }
  }, [partners, partnerId]);

  const partner =
    partners.find((item) => item.id === partnerId) ?? partners[0] ?? null;

  if (!partner) return null;

  const takesDestination = Boolean(partner.query.destination);
  const takesDates = Boolean(partner.query.checkIn || partner.query.checkOut);
  const takesGuests = Boolean(partner.query.guests);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);

    if (takesDates) {
      if ((checkIn && !checkOut) || (!checkIn && checkOut)) {
        setError("Add both dates, or leave both blank.");
        return;
      }
      if (checkIn && checkOut && checkOut <= checkIn) {
        setError("Check-out has to be after check-in.");
        return;
      }
    }

    const safeGuests = Math.min(MAX_GUESTS, Math.max(1, Math.floor(guests) || 1));
    const url = buildBookingSearchUrl(partner as BookingPartner, {
      destination,
      checkIn: takesDates ? checkIn : undefined,
      checkOut: takesDates ? checkOut : undefined,
      guests: takesGuests ? safeGuests : undefined,
    });

    const opened = window.open(url, "_blank", "noopener,noreferrer");
    if (!opened) {
      // Pop-up blocked — fall back to the same tab rather than losing the search.
      window.location.assign(url);
    }
  }

  return (
    <div
      className={["v3-booking-bar card", className].filter(Boolean).join(" ")}
      data-v3-booking-bar
    >
      <form className="card-body" onSubmit={handleSubmit} noValidate>
        <fieldset>
          <legend className="eyebrow">What are you booking?</legend>
          <div className="mt-2 flex flex-wrap gap-2">
            {KINDS.map((option) => (
              <label
                key={option.value}
                className={[
                  "cursor-pointer rounded-pill border px-4 py-2 text-body-sm transition",
                  "focus-within:ring-2 focus-within:ring-ocean-500 focus-within:ring-offset-2 focus-within:ring-offset-paper-50",
                  kind === option.value
                    ? "border-eucalyptus-500 bg-eucalyptus-100 text-ink-900"
                    : "border-paper-300 bg-paper-50 text-ink-700 hover:bg-paper-100",
                ].join(" ")}
              >
                <input
                  type="radio"
                  name={`${uid}-kind`}
                  value={option.value}
                  checked={kind === option.value}
                  onChange={() => setKind(option.value)}
                  className="sr-only"
                />
                {option.label}
              </label>
            ))}
          </div>
        </fieldset>

        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <label
              htmlFor={`${uid}-partner`}
              className="block text-caption font-medium text-ink-700"
            >
              Search on
            </label>
            <select
              id={`${uid}-partner`}
              className="mt-1 w-full rounded-md border border-paper-300 bg-paper-50 px-3 py-2 text-body text-ink-900"
              value={partner.id}
              onChange={(event) => setPartnerId(event.target.value)}
            >
              {partners.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.name}
                </option>
              ))}
            </select>
          </div>

          {takesDestination ? (
            <div>
              <label
                htmlFor={`${uid}-destination`}
                className="block text-caption font-medium text-ink-700"
              >
                Where
              </label>
              <select
                id={`${uid}-destination`}
                className="mt-1 w-full rounded-md border border-paper-300 bg-paper-50 px-3 py-2 text-body text-ink-900"
                value={destination}
                onChange={(event) => setDestination(event.target.value)}
              >
                {BOOKING_DESTINATIONS.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>
          ) : null}

          {takesDates ? (
            <>
              <div>
                <label
                  htmlFor={`${uid}-checkin`}
                  className="block text-caption font-medium text-ink-700"
                >
                  Check-in
                </label>
                <input
                  id={`${uid}-checkin`}
                  type="date"
                  className="mt-1 w-full rounded-md border border-paper-300 bg-paper-50 px-3 py-2 text-body text-ink-900"
                  value={checkIn}
                  min={today || undefined}
                  onChange={(event) => setCheckIn(event.target.value)}
                />
              </div>
              <div>
                <label
                  htmlFor={`${uid}-checkout`}
                  className="block text-caption font-medium text-ink-700"
                >
                  Check-out
                </label>
                <input
                  id={`${uid}-checkout`}
                  type="date"
                  className="mt-1 w-full rounded-md border border-paper-300 bg-paper-50 px-3 py-2 text-body text-ink-900"
                  value={checkOut}
                  min={checkIn || today || undefined}
                  onChange={(event) => setCheckOut(event.target.value)}
                />
              </div>
            </>
          ) : null}

          {takesGuests ? (
            <div>
              <label
                htmlFor={`${uid}-guests`}
                className="block text-caption font-medium text-ink-700"
              >
                Guests
              </label>
              <input
                id={`${uid}-guests`}
                type="number"
                inputMode="numeric"
                min={1}
                max={MAX_GUESTS}
                className="mt-1 w-full rounded-md border border-paper-300 bg-paper-50 px-3 py-2 text-body text-ink-900"
                value={guests}
                onChange={(event) => setGuests(Number(event.target.value))}
              />
            </div>
          ) : null}
        </div>

        {error ? (
          <p role="alert" className="mt-4 text-body-sm text-ink-900">
            {error}
          </p>
        ) : null}

        <div className="mt-5 flex flex-wrap items-center gap-4">
          <button type="submit" className="btn-primary btn-md">
            Search {partner.name}
            <span aria-hidden="true">↗</span>
          </button>
          <p className="text-caption text-ink-600">
            Opens {partner.name} in a new tab. We show no prices and no
            availability here — you’ll see live results on their site.
          </p>
        </div>

        {partner.note ? (
          <p className="mt-3 text-caption text-ink-600">{partner.note}</p>
        ) : null}
      </form>

      <div className="border-t border-paper-200 bg-paper-100 px-5 py-3 md:px-6">
        <p className="text-caption text-ink-700">{AFFILIATE_DISCLOSURE}</p>
        {partner.placeholder ? (
          <p className="mt-1 text-caption text-ink-700">
            We have no signed agreement with {partner.name} yet, so this link
            carries no commission.
          </p>
        ) : null}
        <p className="mt-1 text-caption text-ink-600">
          <Link href="/terms#advertising-and-affiliate-links" className="link">
            How we make money
          </Link>
        </p>
      </div>
    </div>
  );
}
