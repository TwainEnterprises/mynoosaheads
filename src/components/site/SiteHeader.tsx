"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

import { NAV } from "@/data/nav";

/**
 * A thin, quiet header: the wordmark, the sections, a search circle.
 * No utility strip, no dark bar, no call to action.
 */
export function SiteHeader() {
  const pathname = usePathname() ?? "";
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header className="s-head">
      <div className="s-shell s-head__inner">
        <Link href="/" className="s-head__mark">
          My Noosa Heads
        </Link>

        <nav className="s-head__nav" aria-label="Main">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="s-head__link"
              aria-current={pathname === item.href ? "page" : undefined}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="s-headrow">
          <span className="s-head__search" aria-hidden="true">
            <svg width="15" height="15" viewBox="0 0 15 15" fill="none" stroke="currentColor" strokeWidth="1.4">
              <circle cx="6.5" cy="6.5" r="4.5" />
              <path d="M10 10l4 4" />
            </svg>
          </span>
          <button
            type="button"
            className="s-burger"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((value) => !value)}
          >
            <svg width="15" height="12" viewBox="0 0 15 12" fill="none" stroke="currentColor" strokeWidth="1.4">
              {open ? <path d="M1 1l13 10M14 1L1 11" /> : <path d="M0 1h15M0 6h15M0 11h15" />}
            </svg>
          </button>
        </div>
      </div>

      {open ? (
        <div className="s-drawer" role="dialog" aria-modal="true" aria-label="Menu">
          <div className="s-drawer__panel">
            {NAV.map((item) => (
              <Link key={item.href} href={item.href} className="s-drawer__link">
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      ) : null}
    </header>
  );
}
