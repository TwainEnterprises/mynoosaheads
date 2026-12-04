"use client";

import * as Sentry from "@sentry/nextjs";
import { useEffect } from "react";

/**
 * Top-level error boundary. It replaces the root layout, so no stylesheet and
 * no font is loaded when it renders; the page is styled inline on the same
 * white and ink palette instead.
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
          color: "#16211F",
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
                fontSize: "0.6875rem",
                fontWeight: 600,
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                color: "#6B7B78",
              }}
            >
              Something went wrong
            </p>
            <h1
              style={{
                margin: "0.75rem 0 0",
                fontSize: "clamp(1.5rem, 1.25rem + 1.2vw, 2.25rem)",
                lineHeight: 1.2,
                fontWeight: 500,
              }}
            >
              This page didn’t load
            </h1>
            <p style={{ margin: "1rem 0 0", fontSize: "1rem", lineHeight: 1.7, color: "#3A4A48" }}>
              The error has been recorded. Try again, or head back to the front
              page — the rest of the guide is unaffected.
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
                  borderRadius: "3px",
                  backgroundColor: "#16211F",
                  color: "#FFFFFF",
                  fontWeight: 600,
                  fontSize: "0.8125rem",
                  letterSpacing: "0.14em",
                  textTransform: "uppercase",
                  padding: "0.875rem 1.5rem",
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
                  borderRadius: "3px",
                  border: "1px solid #CDD2CE",
                  color: "#16211F",
                  fontWeight: 600,
                  fontSize: "0.8125rem",
                  letterSpacing: "0.14em",
                  textTransform: "uppercase",
                  padding: "0.875rem 1.5rem",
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
