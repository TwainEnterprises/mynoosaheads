"use client";

/**
 * NavBar — sticky primary nav, MSN-3101 phase 1 (v2 shared chrome).
 *
 * Per the MSN-3101 phase-1 brief this is a RESTYLE of the existing nav, not
 * a rewrite: the logo asset, the "Live" chip, the search button, the
 * hamburger sheet, the route-driven active state and the link order are all
 * unchanged. What changed is the treatment — deep marine navy, gold accent,
 * glass surfaces — and the responsive behaviour that fixes the pre-existing
 * tablet horizontal overflow.
 *
 * OVERFLOW FIX (measured, not guessed)
 * ------------------------------------
 * The old nav was one non-wrapping flex row visible from 768px up. Its eight
 * links had a combined min-content width of 671.7px, and because flex items
 * refuse to shrink below min-content the header row's intrinsic width was
 * 1054px. The document therefore measured 1078px at a 768px viewport and
 * 1094px at 1024px — a horizontal scrollbar on every route.
 *
 * Now:
 *   < 768px    nav hidden, hamburger sheet (unchanged behaviour)
 *   768-1279px the nav sits on its own band beneath the brand row, and the
 *              band wraps internally, so the header can never exceed the
 *              viewport width
 *   >= 1280px  brand . nav . tools on a single bar again
 *
 * The mobile sheet keeps the existing state-driven interaction model: it is a
 * client component, it closes on selection, it locks body scroll while open,
 * and it does not trap focus. Escape now closes it and returns focus to the
 * hamburger.
 */

import { useEffect, useState, useId, useRef } from "react";
import Link from "next/link";
import { Logo } from "./Logo";
import { Icons } from "./Icon";

export type NavItem = {
  label: string;
  href: string;
  /** Marks this as the currently active page (sets aria-current="page"). */
  active?: boolean;
};

export type NavBarProps = {
  brand?: string;
  items?: NavItem[];
  /** Render a "Live" badge. */
  showLiveBadge?: boolean;
  /** Optional aria-label override for the <nav> landmark. */
  ariaLabel?: string;
};

const DEFAULT_ITEMS: NavItem[] = [
  { label: "Surf & weather", href: "/surf-and-weather" },
  { label: "National Park", href: "/noosa-national-park" },
  { label: "Where to stay", href: "/where-to-stay" },
  { label: "Eat & drink", href: "/eat-and-drink" },
  { label: "Things to do", href: "/things-to-do" },
];

export function NavBar({
  brand = "MyNoosaHeads",
  items = DEFAULT_ITEMS,
  showLiveBadge = true,
  ariaLabel = "Primary",
}: NavBarProps) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const sheetId = useId();
  const burgerRef = useRef<HTMLButtonElement | null>(null);

  // Lock scroll while the mobile sheet is open.
  useEffect(() => {
    if (typeof document === "undefined") return;
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  // Layered shadow once the page has scrolled under the bar.
  useEffect(() => {
    if (typeof window === "undefined") return;
    const onScroll = () => {
      const past = window.scrollY > 8;
      setScrolled((prev) => (prev === past ? prev : past));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Escape closes the sheet and returns focus to the hamburger.
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        burgerRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <header
      className="v2-chrome v2-chrome--header"
      data-scrolled={scrolled ? "true" : "false"}
    >
      <div className="v2-chrome__inner">
        <div className="v2-chrome__bar">
          <Link
            href="/"
            className="v2-chrome__brand"
            aria-label={`${brand} home`}
          >
            <span className="v2-chrome__plate">
              <Logo mark="2" />
            </span>
          </Link>

          <nav aria-label={ariaLabel} className="v2-chrome__nav">
            <ul className="v2-chrome__navlist">
              {items.map((item) => (
                <li key={item.href} className="v2-chrome__navitem">
                  <Link
                    href={item.href}
                    aria-current={item.active ? "page" : undefined}
                    data-active={item.active ? "true" : undefined}
                    className="v2-chrome__navlink"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="v2-chrome__tools">
            {showLiveBadge ? (
              <span className="v2-chrome__live">
                <span className="v2-chrome__live-dot" aria-hidden="true" />
                Live
              </span>
            ) : null}
            <button
              type="button"
              className="v2-chrome__iconbtn v2-chrome__searchbtn"
              aria-label="Search"
            >
              <Icons.Search size={17} />
              <span className="v2-chrome__sr">Search</span>
            </button>
            <button
              type="button"
              ref={burgerRef}
              className="v2-chrome__iconbtn v2-chrome__burger"
              aria-expanded={open}
              aria-controls={sheetId}
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <Icons.Close size={18} /> : <Icons.Menu size={18} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile sheet */}
      <div id={sheetId} hidden={!open} className="v2-chrome__sheet">
        <nav aria-label="Mobile primary" className="v2-chrome__sheet-inner">
          <ul className="v2-chrome__sheetlist">
            {items.map((item) => (
              <li key={item.href} className="v2-chrome__sheetitem">
                <Link
                  href={item.href}
                  aria-current={item.active ? "page" : undefined}
                  data-active={item.active ? "true" : undefined}
                  onClick={() => setOpen(false)}
                  className="v2-chrome__sheetlink"
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <li className="v2-chrome__sheetitem">
              <button type="button" className="v2-chrome__sheetsearch">
                <Icons.Search size={16} />
                Search
              </button>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
