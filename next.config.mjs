// next.config.mjs
// Next.js config — wraps with @sentry/nextjs when SENTRY_DSN is set.

import { withSentryConfig } from "@sentry/nextjs";

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    // The visual spec's acceptance check A25: every content image carries a
    // srcset drawn from this exact set of widths.
    deviceSizes: [576, 768, 992, 1200, 1800],
    imageSizes: [180, 360, 576],
    // Sprint 1.5 (MSN-2958 / TSK-2958-02): photo wire-up via next/image.
    // Wikimedia Commons is the source of truth for category-page imagery
    // (per Albert's `photo_inventory.md`). Allow `upload.wikimedia.org`
    // thumbnails at known widths.
    //
    // We do NOT set `unoptimized: true` anymore — next/image's optimizer
    // is now in play, so the remotePatterns allowlist is required for
    // every external host we pull from.
    remotePatterns: [
      {
        protocol: "https",
        hostname: "upload.wikimedia.org",
        port: "",
        pathname: "/wikipedia/commons/**",
      },
      {
        // Wikimedia also serves some thumbnails from this host.
        protocol: "https",
        hostname: "thumb.wikimedia.org",
        port: "",
        pathname: "/wikipedia/commons/**",
      },
    ],
  },
  trailingSlash: false,
  poweredByHeader: false,

  /**
   * The old URLs the rebuild keeps (docs/v4-build-contract.md §2).
   *
   * Redirects are evaluated before the filesystem, so an old route that still
   * has a page file behind it still redirects. Two lane-local aliases are
   * included so both spellings of the access and dogs pages resolve.
   */
  async redirects() {
    return [
      { source: "/accommodation", destination: "/stay", permanent: true },
      { source: "/things-to-do", destination: "/see-do", permanent: true },
      {
        source: "/noosa-national-park",
        destination: "/destinations/noosa-national-park",
        permanent: true,
      },
      { source: "/boats-and-watercraft", destination: "/see-do/boating", permanent: true },
      { source: "/travel-and-transport", destination: "/plan", permanent: true },
      { source: "/webcams", destination: "/plan/webcams", permanent: true },
      { source: "/fishing-reports", destination: "/fishing", permanent: true },
      { source: "/hello-noosa", destination: "/about", permanent: true },
      { source: "/styleguide", destination: "/", permanent: true },
      { source: "/plan/dogs", destination: "/plan/pets", permanent: true },
      { source: "/plan/access", destination: "/plan/accessibility", permanent: true },
    ];
  },
};

// Sentry build-time config is only applied when SENTRY_DSN is set; this
// keeps dev builds fast and avoids prompt-blocking Sentry CLI auth in
// local dev. See: https://docs.sentry.io/platforms/javascript/guides/nextjs/manual-setup/
const sentryBuildOptions = {
  // Suppresses the Sentry CLI upload during build. Source maps still get
  // generated locally (for debugging), but we don't push them to Sentry
  // on every preview deploy — production-only push is controlled via
  // SENTRY_AUTH_TOKEN env var on Vercel.
  dryRun: !process.env.SENTRY_AUTH_TOKEN,
  // Hide Sentry's internal build logs by default.
  silent: !process.env.SENTRY_DEBUG,
  widenClientFileUpload: true,
  hideSourceMaps: true,
  disableLogger: true,
};

const exported = process.env.SENTRY_DSN || process.env.NEXT_PUBLIC_SENTRY_DSN
  ? withSentryConfig(nextConfig, sentryBuildOptions)
  : nextConfig;

export default exported;
