import type { NextConfig } from "next";

// Old URLs that still get traffic, links or are in Google's index (SITE-PLAN.md section 1b).
const OLD_PATHS = [
  { source: "/index.php", destination: "/" },
  { source: "/nalagrh", destination: "/nalagarh" },
  { source: "/about.aspx", destination: "/about-us" },
  {
    source: "/blog/packers-and-movers-price-in-zirakpur-trusted-movers-since-2005",
    destination: "/blog/packers-and-movers-price-in-zirakpur-trusted-movers-since-2018",
  },
  // Pet relocation is no longer offered (removed 2026-12-26).
  { source: "/pet-moving-services", destination: "/household-shifting-services" },
  // Common alternative names for the llms-full.txt file.
  { source: "/full-llms.txt", destination: "/llms-full.txt" },
  { source: "/llms_full.txt", destination: "/llms-full.txt" },
];

// Same value as SITE.url in src/lib/site.ts. Written out here because `next start` loads this file
// on the server, where src/ may not exist.
const SITE_URL = "https://www.transcargomovers.in";

// Matches the bare domain only, so www, localhost and preview hosts are left alone.
const APEX_HOST = [{ type: "host" as const, value: "transcargomovers\\.in" }];

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [75],
    minimumCacheTTL: 60 * 60 * 24 * 30,
  },
  // `next dev` uses Turbopack. `npm run build` uses webpack (`next build --webpack`) because the
  // Hostinger build server has glibc older than 2.30: Next's native SWC binary won't load there,
  // Next falls back to WASM bindings, and Turbopack refuses to run on WASM. Tailwind is wired
  // into both bundlers so dev and production CSS come out the same.
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  webpack(config) {
    // "pre" runs Tailwind on the raw CSS before Next's own postcss-loader and css-loader.
    // Matched with `resource`, not `test`: Next turns its built-in CSS handling off when it finds
    // a user rule whose `test` or `include` matches .css, and this rule only pre-processes.
    config.module.rules.push({ resource: /\.css$/i, enforce: "pre", use: ["@tailwindcss/webpack"] });
    return config;
  },
  async redirects() {
    return [
      // One host only: transcargomovers.in -> https://www.transcargomovers.in (the canonical host).
      // Old paths come first and go straight to their final www URL, so they never take two hops.
      ...OLD_PATHS.map(({ source, destination }) => ({
        source,
        has: APEX_HOST,
        destination: `${SITE_URL}${destination}`,
        statusCode: 301 as const,
      })),
      { source: "/:path*", has: APEX_HOST, destination: `${SITE_URL}/:path*`, statusCode: 301 },
      // `permanent: true` sends a 308, which search engines treat the same as a 301.
      ...OLD_PATHS.map((r) => ({ ...r, permanent: true })),
    ];
  },
  async headers() {
    return [
      {
        source: "/images/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=2592000, stale-while-revalidate=86400" }],
      },
      {
        source: "/:path*",
        headers: [
          // HTTPS only for a year. No includeSubDomains/preload: other subdomains (mail etc.) are not ours to force.
          { key: "Strict-Transport-Security", value: "max-age=31536000" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ];
  },
};

export default nextConfig;
