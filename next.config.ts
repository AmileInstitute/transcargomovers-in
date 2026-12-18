import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [75],
    minimumCacheTTL: 60 * 60 * 24 * 30,
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  // Old URLs that still get traffic, links or are in Google's index (SITE-PLAN.md section 1b).
  // `permanent: true` sends a 308, which search engines treat the same as a 301.
  async redirects() {
    return [
      { source: "/index.php", destination: "/", permanent: true },
      { source: "/nalagrh", destination: "/nalagarh", permanent: true },
      { source: "/about.aspx", destination: "/about-us", permanent: true },
      {
        source: "/blog/packers-and-movers-price-in-zirakpur-trusted-movers-since-2005",
        destination: "/blog/packers-and-movers-price-in-zirakpur-trusted-movers-since-2018",
        permanent: true,
      },
      // Common alternative names for the llms-full.txt file.
      { source: "/full-llms.txt", destination: "/llms-full.txt", permanent: true },
      { source: "/llms_full.txt", destination: "/llms-full.txt", permanent: true },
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
