"use client";

/**
 * <MegaMenu /> — the header's navigation.
 *
 * The desktop grouped menu, the
 * tools cluster (section finder, primary CTA, burger), the mobile drawer
 * and the quick-find dialog. It is one client component because all four
 * share open/close state; SiteHeader stays a server component and hands it
 * the navigation model from src/data/navigation.ts.
 *
 * ACCESSIBILITY CONTRACT
 * ----------------------
 *  - Every group is a real <button> with aria-expanded + aria-controls.
 *  - The panel is hidden (not just visually) when closed, so its links
 *    are never in the tab order while the panel is shut.
 *  - Hover opens with a short delay; keyboard opens on Enter/Space/ArrowDown.
 *  - ArrowLeft / ArrowRight move between triggers; Home / End jump to the
 *    ends; Escape closes and returns focus to the trigger.
 *  - Focus leaving a group closes its panel.
 *  - The drawer and the finder are modal dialogs: focus moves in on open,
 *    Escape closes, focus returns to the opener, and the page behind is
 *    scroll-locked.
 *  - A route change closes everything.
 */

import { useCallback, useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import type {
  FocusEvent as ReactFocusEvent,
  KeyboardEvent as ReactKeyboardEvent,
  MouseEvent as ReactMouseEvent,
} from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { cx } from "./cx";
import { isActivePath, type NavGroup, type NavLink } from "@/data/navigation";

export type MegaMenuProps = {
  groups: NavGroup[];
  /** Items the section finder filters over. */
  findItems: NavLink[];
  /** The header's primary call to action. */
  cta: { label: string; href: string };
  /** Utility-strip links repeated in the drawer. */
  utilityLinks: NavLink[];
  /** Real contact address from src/data/site.ts. */
  contactEmail?: string;
};

const OPEN_DELAY_MS = 70;
const CLOSE_DELAY_MS = 160;

export function MegaMenu({
  groups,
  findItems,
  cta,
  utilityLinks,
  contactEmail,
}: MegaMenuProps) {
  const pathname = usePathname();
  const uid = useId();

  const [openId, setOpenId] = useState<string | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [drawerGroup, setDrawerGroup] = useState<string | null>(null);
  const [findOpen, setFindOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [mounted, setMounted] = useState(false);

  const navRef = useRef<HTMLElement | null>(null);
  const triggerRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const burgerRef = useRef<HTMLButtonElement | null>(null);
  const drawerCloseRef = useRef<HTMLButtonElement | null>(null);
  const findButtonRef = useRef<HTMLButtonElement | null>(null);
  const findInputRef = useRef<HTMLInputElement | null>(null);
  const openTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clearTimers = useCallback(() => {
    if (openTimer.current) clearTimeout(openTimer.current);
    if (closeTimer.current) clearTimeout(closeTimer.current);
    openTimer.current = null;
    closeTimer.current = null;
  }, []);

  const closePanels = useCallback(() => {
    clearTimers();
    setOpenId(null);
  }, [clearTimers]);

  const scheduleOpen = useCallback(
    (id: string) => {
      clearTimers();
      openTimer.current = setTimeout(() => setOpenId(id), OPEN_DELAY_MS);
    },
    [clearTimers],
  );

  const scheduleClose = useCallback(() => {
    clearTimers();
    closeTimer.current = setTimeout(() => setOpenId(null), CLOSE_DELAY_MS);
  }, [clearTimers]);

  // A route change closes every surface.
  useEffect(() => {
    closePanels();
    setDrawerOpen(false);
    setDrawerGroup(null);
    setFindOpen(false);
    setQuery("");
  }, [pathname, closePanels]);

  // Click outside the desktop nav closes an open panel.
  useEffect(() => {
    if (!openId) return;
    function onPointerDown(event: MouseEvent) {
      const nav = navRef.current;
      if (nav && event.target instanceof Node && !nav.contains(event.target)) {
        setOpenId(null);
      }
    }
    document.addEventListener("mousedown", onPointerDown);
    return () => document.removeEventListener("mousedown", onPointerDown);
  }, [openId]);

  // Escape closes whatever is open; the page behind a modal is scroll-locked.
  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      if (findOpen) {
        setFindOpen(false);
        findButtonRef.current?.focus();
        return;
      }
      if (drawerOpen) {
        setDrawerOpen(false);
        burgerRef.current?.focus();
        return;
      }
      if (openId) {
        const trigger = triggerRefs.current[openId];
        setOpenId(null);
        trigger?.focus();
      }
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [findOpen, drawerOpen, openId]);

  useEffect(() => {
    if (!drawerOpen && !findOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [drawerOpen, findOpen]);

  useEffect(() => {
    if (drawerOpen) drawerCloseRef.current?.focus();
  }, [drawerOpen]);

  useEffect(() => {
    if (findOpen) findInputRef.current?.focus();
  }, [findOpen]);

  useEffect(() => clearTimers, [clearTimers]);

  // The drawer and the finder are portalled to <body>: the header uses
  // backdrop-filter, which makes it the containing block for any
  // position:fixed descendant, so a fixed overlay rendered inside it
  // would be trapped in the header box instead of the viewport.
  useEffect(() => setMounted(true), []);

  function triggerId(id: string) {
    return uid + "-trigger-" + id;
  }
  function panelId(id: string) {
    return uid + "-panel-" + id;
  }
  function drawerPanelId(id: string) {
    return uid + "-drawer-" + id;
  }

  function focusPanelLink(id: string) {
    const panel = document.getElementById(panelId(id));
    const link = panel?.querySelector<HTMLAnchorElement>("a[href]");
    link?.focus();
  }

  function handleTriggerKey(event: ReactKeyboardEvent<HTMLButtonElement>, index: number) {
    const last = groups.length - 1;
    const focusTrigger = (next: number) => {
      const group = groups[next];
      if (!group) return;
      triggerRefs.current[group.id]?.focus();
    };

    switch (event.key) {
      case "ArrowRight":
        event.preventDefault();
        focusTrigger(index === last ? 0 : index + 1);
        break;
      case "ArrowLeft":
        event.preventDefault();
        focusTrigger(index === 0 ? last : index - 1);
        break;
      case "Home":
        event.preventDefault();
        focusTrigger(0);
        break;
      case "End":
        event.preventDefault();
        focusTrigger(last);
        break;
      case "ArrowDown":
        event.preventDefault();
        clearTimers();
        setOpenId(groups[index].id);
        // Focus the first link once the panel is in the DOM.
        setTimeout(() => focusPanelLink(groups[index].id), 0);
        break;
      default:
        break;
    }
  }

  function handleGroupBlur(event: ReactFocusEvent<HTMLLIElement>) {
    const next = event.relatedTarget;
    if (next instanceof Node && event.currentTarget.contains(next)) return;
    setOpenId(null);
  }

  function openDrawer() {
    setDrawerOpen(true);
    setOpenId(null);
  }

  function openFinder() {
    setFindOpen(true);
    setOpenId(null);
  }

  function onBackdropClick(
    event: ReactMouseEvent<HTMLDivElement>,
    close: () => void,
  ) {
    if (event.target === event.currentTarget) close();
  }

  const trimmed = query.trim().toLowerCase();
  const results = trimmed
    ? findItems
        .filter((item) => {
          const haystack = (item.label + " " + (item.description ?? "")).toLowerCase();
          return haystack.includes(trimmed);
        })
        .slice(0, 8)
    : findItems.slice(0, 8);

  return (
    <>
      {/* ── Desktop mega menu ─────────────────────────────────────────── */}
      <nav
        className="v3-nav"
        aria-label="Primary"
        ref={navRef}
        onMouseLeave={scheduleClose}
      >
        <ul className="v3-nav__list">
          {groups.map((group, index) => {
            const expanded = openId === group.id;
            return (
              <li
                key={group.id}
                className="v3-nav__item"
                onMouseEnter={() => scheduleOpen(group.id)}
                onBlur={handleGroupBlur}
              >
                <button
                  type="button"
                  className="v3-nav__trigger"
                  id={triggerId(group.id)}
                  aria-expanded={expanded}
                  aria-controls={panelId(group.id)}
                  aria-haspopup="true"
                  data-active={isActivePath(pathname, group.href)}
                  ref={(element) => {
                    triggerRefs.current[group.id] = element;
                  }}
                  onClick={() => {
                    clearTimers();
                    setOpenId(expanded ? null : group.id);
                  }}
                  onKeyDown={(event) => handleTriggerKey(event, index)}
                >
                  {group.label}
                  <span className="v3-nav__caret" aria-hidden="true">
                    ▾
                  </span>
                </button>

                <div
                  className="v3-mega"
                  id={panelId(group.id)}
                  hidden={!expanded}
                  role="group"
                  aria-labelledby={triggerId(group.id)}
                >
                  <div className="v3-mega__inner">
                    <div>
                      <div className="v3-mega__columns">
                        {group.columns.map((column) => (
                          <div key={column.heading}>
                            <p className="v3-mega__colheading">{column.heading}</p>
                            <ul className="v3-mega__list">
                              {column.links.map((link) => (
                                <li key={group.id + column.heading + link.href}>
                                  <Link
                                    href={link.href}
                                    className="v3-mega__link"
                                    data-active={isActivePath(pathname, link.href)}
                                    onClick={closePanels}
                                  >
                                    <span className="v3-mega__linklabel">{link.label}</span>
                                    {link.description ? (
                                      <span className="v3-mega__linkdesc">{link.description}</span>
                                    ) : null}
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>

                      <div className="v3-mega__all">
                        {group.summary ? (
                          <p className="v3-caption">{group.summary}</p>
                        ) : null}
                        <Link href={group.href} className="v3-mega__featurelink" onClick={closePanels}>
                          See all {group.label}
                          <span aria-hidden="true">→</span>
                        </Link>
                      </div>
                    </div>

                    <div className="v3-mega__feature">
                      <p className="v3-eyebrow">{group.feature.eyebrow}</p>
                      <p className="v3-mega__featuretitle">{group.feature.title}</p>
                      {group.feature.body ? (
                        <p className="v3-mega__featurebody">{group.feature.body}</p>
                      ) : null}
                      <Link
                        href={group.feature.href}
                        className="v3-mega__featurelink"
                        onClick={closePanels}
                      >
                        {group.feature.cta}
                        <span aria-hidden="true">→</span>
                      </Link>
                    </div>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* ── Tools: finder, CTA, burger ───────────────────────────────── */}
      <div className="v3-bar__tools">
        <button
          type="button"
          className="v3-iconbtn"
          ref={findButtonRef}
          aria-haspopup="dialog"
          aria-expanded={findOpen}
          aria-label="Find a section of the site"
          onClick={openFinder}
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
            focusable="false"
          >
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-3.5-3.5" />
          </svg>
        </button>

        <Link href={cta.href} className="v3-btn v3-btn--primary v3-btn--sm v3-bar__cta">
          {cta.label}
        </Link>

        <button
          type="button"
          className="v3-iconbtn v3-burger"
          ref={burgerRef}
          aria-haspopup="dialog"
          aria-expanded={drawerOpen}
          aria-controls={uid + "-drawer"}
          aria-label="Open the site menu"
          onClick={openDrawer}
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            aria-hidden="true"
            focusable="false"
          >
            <path d="M4 7h16M4 12h16M4 17h16" />
          </svg>
        </button>
      </div>

      {/* ── Mobile drawer + section finder (portalled to <body>) ─────── */}
      {mounted
        ? createPortal(
            <>
            <div
              className="v3-drawer v3-chrome"
              id={uid + "-drawer"}
              hidden={!drawerOpen}
              role="dialog"
              aria-modal="true"
              aria-label="Site menu"
              onClick={(event) => onBackdropClick(event, () => setDrawerOpen(false))}
            >
              <div className="v3-drawer__panel">
                <div className="v3-drawer__head">
                  <p className="v3-eyebrow">Menu</p>
                  <button
                    type="button"
                    className="v3-iconbtn"
                    ref={drawerCloseRef}
                    aria-label="Close the site menu"
                    onClick={() => setDrawerOpen(false)}
                  >
                    <span aria-hidden="true">✕</span>
                  </button>
                </div>

                <ul className="v3-drawer__list">
                  {groups.map((group) => {
                    const expanded = drawerGroup === group.id;
                    return (
                      <li key={group.id} className="v3-drawer__item">
                        <button
                          type="button"
                          className="v3-drawer__trigger"
                          aria-expanded={expanded}
                          aria-controls={drawerPanelId(group.id)}
                          onClick={() => setDrawerGroup(expanded ? null : group.id)}
                        >
                          {group.label}
                          <span className="v3-drawer__caret" aria-hidden="true">
                            ▾
                          </span>
                        </button>

                        <div className="v3-drawer__group" id={drawerPanelId(group.id)} hidden={!expanded}>
                          {group.columns.map((column) => (
                            <div key={column.heading}>
                              <p className="v3-drawer__colheading">{column.heading}</p>
                              {column.links.map((link) => (
                                <Link
                                  key={group.id + column.heading + link.href}
                                  href={link.href}
                                  className="v3-drawer__link"
                                  data-active={isActivePath(pathname, link.href)}
                                  onClick={() => setDrawerOpen(false)}
                                >
                                  {link.label}
                                </Link>
                              ))}
                            </div>
                          ))}
                          <Link
                            href={group.href}
                            className="v3-drawer__link"
                            onClick={() => setDrawerOpen(false)}
                          >
                            All {group.label}
                          </Link>
                        </div>
                      </li>
                    );
                  })}
                </ul>

                <div className="v3-drawer__foot">
                  <Link
                    href={cta.href}
                    className="v3-btn v3-btn--primary"
                    onClick={() => setDrawerOpen(false)}
                  >
                    {cta.label}
                  </Link>
                  {utilityLinks.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      className="v3-drawer__link"
                      onClick={() => setDrawerOpen(false)}
                    >
                      {link.label}
                    </Link>
                  ))}
                  {contactEmail ? (
                    <a className="v3-drawer__link" href={"mailto:" + contactEmail}>
                      {contactEmail}
                    </a>
                  ) : null}
                </div>
              </div>
            </div>

            {/* ── Quick find (a section finder, honestly labelled) ──────────── */}
            <div
              className="v3-find v3-chrome"
              hidden={!findOpen}
              role="dialog"
              aria-modal="true"
              aria-labelledby={uid + "-find-label"}
              onClick={(event) => onBackdropClick(event, () => setFindOpen(false))}
            >
              <div className="v3-find__panel">
                <p className="v3-find__label" id={uid + "-find-label"}>
                  Find a section
                </p>
                <input
                  className="v3-find__input"
                  ref={findInputRef}
                  type="search"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Surf, stay, plan, what's on…"
                  aria-label="Filter the site's sections"
                />
                {results.length > 0 ? (
                  <ul className="v3-find__results">
                    {results.map((item) => (
                      <li key={item.href}>
                        <Link
                          href={item.href}
                          className="v3-find__link"
                          onClick={() => {
                            setFindOpen(false);
                            setQuery("");
                          }}
                        >
                          <span className="v3-mega__linklabel">{item.label}</span>
                          {item.description ? (
                            <span className="v3-mega__linkdesc">{item.description}</span>
                          ) : null}
                        </Link>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="v3-find__empty">
                    No section matches that. Try “surf”, “stay”, “plan” or “what’s on”.
                  </p>
                )}
                <p className={cx("v3-caption")}>
                  This filters the site’s sections. It does not search page text.
                </p>
              </div>
            </div>
            </>,
            document.body,
          )
        : null}
    </>
  );
}

