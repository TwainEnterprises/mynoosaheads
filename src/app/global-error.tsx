"use client";

import * as Sentry from "@sentry/nextjs";
import { useEffect } from "react";

/**
 * global-error.tsx — top-level error boundary for the App Router.
 *
 * MSN-3200: this boundary replaces the root layout, so no stylesheet and
 * no font is loaded when it renders. The v3 look is therefore reproduced
 * with inline styles on the same white + sea-glass palette, rather than
 * depending on src/app/v3-chrome.css being present.
 *
 * Sentry's Next.js SDK hooks this boundary to capture the event.
 */
export default function GlobalError({ error }: { error: Error & { digest?: string } }) {
  useEffect(() => {
    Sentry.captureException(error);
  }, [error]);

  return (
    <html lang="en-AU">
      <body
        style={{
          margin: 0,
          backgroundColor: "#FFFFFF",
          color: "#0A1F1B",
          fontFamily:
            "ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif",
        }}
      >
        <main
          style={{
            minHeight: "100vh",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "3rem 1.25rem",
          }}
        >
          <div style={{ maxWidth: "36rem", textAlign: "center" }}>
            <p
              style={{
                margin: 0,
                fontSize: "0.75rem",
                fontWeight: 700,
                letterSpacing: "0.16em",
                textTransform: "uppercase",
                color: "#0E4A41",
              }}
            >
              Something went wrong
            </p>
            <h1
              style={{
                margin: "0.75rem 0 0",
                fontFamily: "ui-serif, Georgia, serif",
                fontSize: "clamp(1.75rem, 1.3rem + 1.9vw, 2.75rem)",
                lineHeight: 1.14,
                fontWeight: 600,
              }}
            >
              This page didn’t load
            </h1>
            <p style={{ margin: "1rem 0 0", fontSize: "1rem", lineHeight: 1.6, color: "#26383B" }}>
              The error has been recorded. Try again, or head back to the
              homepage — the rest of the guide is unaffected.
            </p>
            <p
              style={{
                margin: "1.5rem 0 0",
                display: "flex",
                flexWrap: "wrap",
                gap: "0.75rem",
                justifyContent: "center",
              }}
            >
              {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
              <a
                href="/"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  borderRadius: "999px",
                  backgroundColor: "#0E4A41",
                  color: "#FFFFFF",
                  fontWeight: 600,
                  fontSize: "0.9375rem",
                  padding: "0.75rem 1.375rem",
                  textDecoration: "none",
                }}
              >
                Back to home
              </a>
              {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
              <a
                href="/contact"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  borderRadius: "999px",
                  border: "1px solid #C3DCD7",
                  color: "#172627",
                  fontWeight: 600,
                  fontSize: "0.9375rem",
                  padding: "0.75rem 1.375rem",
                  textDecoration: "none",
                }}
              >
                Report the error
              </a>
            </p>
          </div>
        </main>
      </body>
    </html>
  );
}

