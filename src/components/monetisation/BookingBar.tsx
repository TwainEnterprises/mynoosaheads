"use client";

/**
 * <BookingBar /> — a small, quiet search strip.
 *
 * Contract:
 *   <BookingBar />
 *   props: { className?: string; defaultKind?: BookingKind }
 *
 * It hands your search to a partner site. It NEVER shows availability, prices
 * or a quote: we hold no inventory and quote nothing. Every result — including
 * the price — is shown by the partner, live, on their own site.
 *
 * Honesty rules baked in:
 *   - we only send a field to a partner that actually accepts it
 *     (see BookingPartner.query in src/data/monetisation.ts); a field the
 *     partner cannot take is disabled and the reason is printed under the bar;
 *   - the affiliate disclosure sits directly under the strip;
 *   - no partner record carries an affiliate tag until an agreement is
 *     signed, and the strip says so while that is the case.
 */

import { useEffect, useId, useState } from "react";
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
  /** Which kind of partner is selected first. Defaults to "stay". */
  defaultKind?: BookingKind;
}

const KIND_LABELS: { kind: BookingKind; label: string }[] = [
  { kind: "stay", label: "Accommodation" },
  { kind: "activities", label: "Activities" },
];

const MAX_GUESTS = 12;

const TEXT_LINK =
  "text-eucalyptus-800 underline decoration-eucalyptus-300 underline-offset-4 transition hover:text-eucalyptus-900 hover:decoration-eucalyptus-600";

const FIELD =
  "mt-1 w-full rounded border border-paper-300 bg-paper-50 px-3 py-2 text-body text-ink-900 disabled:cursor-not-allowed disabled:bg-paper-100 disabled:text-ink-400";

const LABEL = "block text-caption font-medium text-ink-600";

function firstPartnerOfKind(kind: BookingKind): BookingPartner | undefined {
  return BOOKING_PARTNERS.find((partner) => partner.kind === kind);
}

export function BookingBar({ className = "", defaultKind = "stay" }: BookingBarProps) {
  const uid = useId();
  const [partnerId, setPartnerId] = useState<string>(
    firstPartnerOfKind(defaultKind)?.id ?? BOOKING_PARTNERS[0]?.id ?? "",
  );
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

  const partner =
    BOOKING_PARTNERS.find((item) => item.id === partnerId) ??
    BOOKING_PARTNERS[0] ??
    null;

  if (!partner) return null;

  const takesDestination = Boolean(partner.query.destination);
  const takesDates = Boolean(partner.query.checkIn || partner.query.checkOut);
  const takesGuests = Boolean(partner.query.guests);
  const noteId = `${uid}-note`;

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
      className={[
        "v3-booking-bar border border-paper-300 bg-paper-50",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      data-booking-bar
    >
      <form className="p-5 md:p-6" onSubmit={handleSubmit} noValidate>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)_minmax(0,1fr)_minmax(0,0.7fr)_minmax(0,1.2fr)_auto] lg:items-end">
          <div>
            <label htmlFor={`${uid}-destination`} className={LABEL}>
              Where
            </label>
            <select
              id={`${uid}-destination`}
              className={FIELD}
              value={destination}
              onChange={(event) => setDestination(event.target.value)}
              disabled={!takesDestination}
              aria-describedby={!takesDestination ? noteId : undefined}
            >
              {BOOKING_DESTINATIONS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor={`${uid}-checkin`} className={LABEL}>
              Check-in
            </label>
            <input
              id={`${uid}-checkin`}
              type="date"
              className={FIELD}
              value={checkIn}
              min={today || undefined}
              onChange={(event) => setCheckIn(event.target.value)}
              disabled={!takesDates}
              aria-describedby={!takesDates ? noteId : undefined}
            />
          </div>

          <div>
            <label htmlFor={`${uid}-checkout`} className={LABEL}>
              Check-out
            </label>
            <input
              id={`${uid}-checkout`}
              type="date"
              className={FIELD}
              value={checkOut}
              min={checkIn || today || undefined}
              onChange={(event) => setCheckOut(event.target.value)}
              disabled={!takesDates}
              aria-describedby={!takesDates ? noteId : undefined}
            />
          </div>

          <div>
            <label htmlFor={`${uid}-guests`} className={LABEL}>
              Guests
            </label>
            <input
              id={`${uid}-guests`}
              type="number"
              inputMode="numeric"
              min={1}
              max={MAX_GUESTS}
              className={FIELD}
              value={guests}
              onChange={(event) => setGuests(Number(event.target.value))}
              disabled={!takesGuests}
              aria-describedby={!takesGuests ? noteId : undefined}
            />
          </div>

          <div>
            <label htmlFor={`${uid}-partner`} className={LABEL}>
              Search on
            </label>
            <select
              id={`${uid}-partner`}
              className={FIELD}
              value={partner.id}
              onChange={(event) => setPartnerId(event.target.value)}
            >
              {KIND_LABELS.map((group) => (
                <optgroup key={group.kind} label={group.label}>
                  {BOOKING_PARTNERS.filter(
                    (item) => item.kind === group.kind,
                  ).map((item) => (
                    <option key={item.id} value={item.id}>
                      {item.name}
                    </option>
                  ))}
                </optgroup>
              ))}
            </select>
          </div>

          <div>
            <button
              type="submit"
              className="w-full rounded bg-ink-900 px-5 py-2 text-body font-semibold text-paper-50 transition hover:bg-ink-800 lg:w-auto"
              aria-label={`Search ${partner.name} (opens in a new tab)`}
            >
              Search
            </button>
          </div>
        </div>

        {error ? (
          <p role="alert" className="mt-4 text-body-sm text-ink-900">
            {error}
          </p>
        ) : null}

        <p className="mt-4 text-caption text-ink-600">
          We search partner sites — prices and availability come from them. We
          never show a price or a quote here, and the search opens{" "}
          {partner.name} in a new tab.
        </p>

        {partner.note ? (
          <p id={noteId} className="mt-2 text-caption text-ink-600">
            {partner.note}
          </p>
        ) : null}
      </form>

      <div className="border-t border-paper-200 px-5 py-3 md:px-6">
        <p className="text-caption text-ink-600">{AFFILIATE_DISCLOSURE}</p>
        {partner.placeholder ? (
          <p className="mt-1 text-caption text-ink-600">
            We have no agreement with {partner.name} yet, so this link carries
            no commission.
          </p>
        ) : null}
        <p className="mt-1 text-caption text-ink-500">
          <Link
            href="/terms#advertising-and-affiliate-links"
            className={TEXT_LINK}
          >
            How we make money
          </Link>
        </p>
      </div>
    </div>
  );
}
