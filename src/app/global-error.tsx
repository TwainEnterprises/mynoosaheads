"use client";

import Link from "next/link";

import "./globals.css";
import "./site.css";

/**
 * The last-resort page. It replaces the whole document, so it carries its own
 * html and body and cannot use the site chrome.
 */
export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en-AU">
      <body>
        <div className="page-shell">
          <div className="page">
            <header className="page-head stack-16">
              <p className="kicker type-l1">Something went wrong</p>
              <h1 className="type-d1">This page did not load</h1>
              <p className="type-b1">
                The guide is still there. Try the page again, or start from
                the front page.
              </p>
              <div className="stack-16">
                <button type="button" className="button button--primary" onClick={reset}>
                  Try again
                </button>
              </div>
            </header>
          </div>

          <section className="pat-index">
            <div className="page">
              <ul className="index-list__items stack-8">
                <li>
                  <Link className="link type-b3" href="/">
                    Front page
                  </Link>
                </li>
                <li>
                  <Link className="link type-b3" href="/destinations">
                    Destinations
                  </Link>
                </li>
                <li>
                  <Link className="link type-b3" href="/stay">
                    Stay
                  </Link>
                </li>
                <li>
                  <Link className="link type-b3" href="/surf-and-weather">
                    Surf &amp; weather
                  </Link>
                </li>
                <li>
                  <Link className="link type-b3" href="/contact">
                    Contact
                  </Link>
                </li>
              </ul>
            </div>
          </section>
        </div>
      </body>
    </html>
  );
}
