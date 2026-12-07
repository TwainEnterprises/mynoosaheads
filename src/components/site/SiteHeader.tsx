"use client";

/**
 * The site header: 64px, sticky, transparent over a hero and paper once the
 * page has scrolled.
 *
 * It carries the wordmark, the six top-level items, a search icon that opens
 * the section finder, and one action. Nothing else: no bars, no pills, no
 * second row.
 *
 * The second level lives in one quiet panel. It opens on hover after a short
 * intent delay and on focus at once, closes 300ms after the pointer leaves
 * the header, and closes on Escape.
 */

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
} from "react";

import { NAV, UTILITY } from "@/data/nav";

type SearchEntry = { label: string; href: string; section: string };

const SEARCH_INDEX: SearchEntry[] = [
  ...NAV.flatMap((item) => [
    { label: item.label, href: item.href, section: "Section" },
    ...item.children.map((child) => ({
      label: child.label,
      href: child.href,
      section: item.label,
    })),
  ]),
  ...UTILITY.map((item) => ({ label: item.label, href: item.href, section: "More" })),
];

const OPEN_DELAY = 150;
const CLOSE_DELAY = 300;

export function SiteHeader() {
  const pathname = usePathname();
  const headerRef = useRef<HTMLElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const openTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState<number | null>(null);
  const [drawer, setDrawer] = useState(false);
  const [search, setSearch] = useState(false);
  const [query, setQuery] = useState("");

  /* Paper after 80px of scroll; transparent above it. */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY >= 80);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* One overlay at a time, and the page behind it does not scroll. */
  useEffect(() => {
    const locked = drawer || search;
    document.body.style.overflow = locked ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [drawer, search]);

  useEffect(() => {
    if (search) searchInputRef.current?.focus();
  }, [search]);

  const clearTimers = useCallback(() => {
    if (openTimer.current) clearTimeout(openTimer.current);
    if (closeTimer.current) clearTimeout(closeTimer.current);
    openTimer.current = null;
    closeTimer.current = null;
  }, []);

  const scheduleOpen = useCallback(
    (index: number) => {
      clearTimers();
      openTimer.current = setTimeout(() => setOpen(index), OPEN_DELAY);
    },
    [clearTimers],
  );

  const openNow = useCallback(
    (index: number) => {
      clearTimers();
      setOpen(index);
    },
    [clearTimers],
  );

  const scheduleClose = useCallback(() => {
    clearTimers();
    closeTimer.current = setTimeout(() => setOpen(null), CLOSE_DELAY);
  }, [clearTimers]);

  const closeAll = useCallback(() => {
    clearTimers();
    setOpen(null);
    setDrawer(false);
    setSearch(false);
  }, [clearTimers]);

  useEffect(() => clearTimers, [clearTimers]);

  const results = useMemo(() => {
    const needle = query.trim().toLowerCase();
    if (!needle) return SEARCH_INDEX.slice(0, 12);
    return SEARCH_INDEX.filter(
      (entry) =>
        entry.label.toLowerCase().includes(needle) ||
        entry.section.toLowerCase().includes(needle),
    );
  }, [query]);

  const onHeaderKeyDown = (event: ReactKeyboardEvent<HTMLElement>) => {
    if (event.key === "Escape") {
      if (open !== null || drawer || search) {
        event.preventDefault();
        closeAll();
      }
      return;
    }

    if (open === null || event.key !== "Tab") return;

    /* While the panel is open, keep focus inside the header. */
    const scope = headerRef.current;
    if (!scope) return;
    const focusable = Array.from(
      scope.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), input:not([disabled])',
      ),
    ).filter((node) => node.offsetParent !== null);
    if (focusable.length === 0) return;

    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  };

  const isCurrent = (href: string) =>
    href === "/" ? pathname === "/" : pathname?.startsWith(href) ?? false;

  const openPanel = open !== null ? NAV[open] : null;

  return (
    <header
      className="site-header"
      ref={headerRef}
      data-scrolled={scrolled ? "true" : "false"}
      onMouseLeave={scheduleClose}
      onKeyDown={onHeaderKeyDown}
    >
      <div className="page site-header__inner">
        <Link className="site-header__brand" href="/" aria-label="My Noosa Heads, home">
          <svg
            className="site-header__mark"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            aria-hidden="true"
            focusable="false"
          >
            <path
              d="M2 15c4 0 5-7 10-7s5 5 10 5"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
            />
            <path d="M2 20h20" fill="none" stroke="currentColor" strokeWidth="1.5" />
          </svg>
          <span className="type-h2">My Noosa Heads</span>
        </Link>

        <nav className="site-header__nav" aria-label="Primary">
          {NAV.map((item, index) =>
            item.children.length > 0 ? (
              <button
                key={item.href}
                type="button"
                className="site-header__item type-n1"
                aria-expanded={open === index}
                aria-controls="site-menu-panel"
                aria-current={isCurrent(item.href) ? "true" : undefined}
                onMouseEnter={() => scheduleOpen(index)}
                onFocus={() => openNow(index)}
                onClick={() => setOpen(open === index ? null : index)}
              >
                {item.label}
              </button>
            ) : (
              <Link
                key={item.href}
                className="site-header__item type-n1"
                href={item.href}
                aria-current={isCurrent(item.href) ? "true" : undefined}
                onMouseEnter={() => scheduleOpen(index)}
                onFocus={() => openNow(index)}
              >
                {item.label}
              </Link>
            ),
          )}
        </nav>

        <div className="site-header__actions">
          <button
            type="button"
            className="site-header__icon"
            onClick={() => {
              setOpen(null);
              setSearch(true);
            }}
            aria-label="Search the guide"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
              <circle cx="10.5" cy="10.5" r="6.5" fill="none" stroke="currentColor" strokeWidth="1.5" />
              <path d="M15.5 15.5 21 21" fill="none" stroke="currentColor" strokeWidth="1.5" />
            </svg>
          </button>

          <Link className="button button--primary site-header__cta" href="/stay">
            Book a stay
          </Link>

          <button
            type="button"
            className="site-header__icon site-header__burger"
            onClick={() => {
              setOpen(null);
              setDrawer(true);
            }}
            aria-label="Open the menu"
            aria-expanded={drawer}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
              <path d="M3 7h18M3 12h18M3 17h18" fill="none" stroke="currentColor" strokeWidth="1.5" />
            </svg>
          </button>
        </div>
      </div>

      <div
        id="site-menu-panel"
        className="menu-panel"
        data-open={openPanel ? "true" : "false"}
        aria-hidden={openPanel ? undefined : "true"}
        onMouseEnter={clearTimers}
      >
        {openPanel ? (
          <div className="page menu-panel__grid">
            <div>
              <div className="menu-panel__head">
                <p className="kicker type-l1">{openPanel.label}</p>
                <Link
                  className="menu-panel__all type-b3"
                  href={openPanel.href}
                  onClick={() => setOpen(null)}
                >
                  See all {openPanel.label.toLowerCase()}
                </Link>
              </div>
              <ul className="menu-panel__links">
                {openPanel.children.map((child) => (
                  <li key={child.href}>
                    <Link
                      className="menu-panel__link type-b3"
                      href={child.href}
                      onClick={() => setOpen(null)}
                    >
                      {child.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <div className="menu-panel__head">
                <p className="kicker type-l1">Elsewhere</p>
              </div>
              <ul className="menu-panel__links">
                {UTILITY.map((item) => (
                  <li key={item.href}>
                    <Link
                      className="menu-panel__link type-b3"
                      href={item.href}
                      onClick={() => setOpen(null)}
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ) : null}
      </div>

      {drawer ? (
        <div className="drawer" role="dialog" aria-modal="true" aria-label="Menu">
          <div className="drawer__head">
            <span className="type-h2">My Noosa Heads</span>
            <button
              type="button"
              className="site-header__icon"
              onClick={() => setDrawer(false)}
              aria-label="Close the menu"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                <path d="M5 5l14 14M19 5 5 19" fill="none" stroke="currentColor" strokeWidth="1.5" />
              </svg>
            </button>
          </div>

          <button
            type="button"
            className="button button--secondary"
            onClick={() => {
              setDrawer(false);
              setSearch(true);
            }}
          >
            Search the guide
          </button>

          <ul className="drawer__items">
            {NAV.map((item) => (
              <li key={item.href}>
                <Link
                  className="drawer__item type-d3"
                  href={item.href}
                  onClick={() => setDrawer(false)}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>

          <ul className="drawer__utility">
            {UTILITY.map((item) => (
              <li key={item.href}>
                <Link
                  className="drawer__child type-b3"
                  href={item.href}
                  onClick={() => setDrawer(false)}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>

          <Link
            className="button button--primary"
            href="/stay"
            onClick={() => setDrawer(false)}
          >
            Book a stay
          </Link>
        </div>
      ) : null}

      {search ? (
        <div className="search" role="dialog" aria-modal="true" aria-label="Search the guide">
          <p className="search__watermark" aria-hidden="true">
            Noosa
          </p>
          <div className="search__inner">
            <div className="search__form">
              <label className="visually-hidden" htmlFor="site-search-input">
                Search the guide
              </label>
              <input
                id="site-search-input"
                className="search__input"
                ref={searchInputRef}
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search the guide"
                autoComplete="off"
              />
              <button
                type="button"
                className="button button--secondary"
                onClick={() => {
                  setQuery("");
                  setSearch(false);
                }}
              >
                Close
              </button>
            </div>

            <p className="search__hint type-c2">
              {query.trim()
                ? `${results.length} of ${SEARCH_INDEX.length} pages`
                : "Type a place or a need. Every page in the guide is here."}
            </p>

            {results.length > 0 ? (
              <ul className="search__results">
                {results.map((entry) => (
                  <li key={entry.href}>
                    <Link
                      className="search__result"
                      href={entry.href}
                      onClick={() => {
                        setQuery("");
                        setSearch(false);
                      }}
                    >
                      <span className="type-b2">{entry.label}</span>
                      <span className="search__result-section type-l2">
                        {entry.section}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="search__empty">
                <p className="type-b2">
                  Nothing in the guide matches that. Start from one of the six
                  sections, or look at what the water is doing today.
                </p>
                <ul className="index-list__items stack-8">
                  {NAV.map((item) => (
                    <li key={item.href}>
                      <Link
                        className="link type-b3"
                        href={item.href}
                        onClick={() => {
                          setQuery("");
                          setSearch(false);
                        }}
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                  <li>
                    <Link
                      className="link type-b3"
                      href="/surf-and-weather"
                      onClick={() => {
                        setQuery("");
                        setSearch(false);
                      }}
                    >
                      Surf &amp; weather
                    </Link>
                  </li>
                  <li>
                    <Link
                      className="link type-b3"
                      href="/contact"
                      onClick={() => {
                        setQuery("");
                        setSearch(false);
                      }}
                    >
                      Contact
                    </Link>
                  </li>
                </ul>
              </div>
            )}
          </div>
        </div>
      ) : null}
    </header>
  );
}
