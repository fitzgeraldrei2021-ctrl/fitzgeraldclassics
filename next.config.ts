import type { NextConfig } from "next";

// Old Wix addresses that moved. Everything else keeps its original address.
const redirects = [
  // The old eBay store page was combined into the Vintage Parts page.
  { source: "/ebay-ecommerce", destination: "/vintage-hard-to-find-parts" },
  // The short address people naturally type for the Vintage Parts page.
  { source: "/vintage-parts", destination: "/vintage-hard-to-find-parts" },
  { source: "/blank", destination: "/how-to-videos" },
  { source: "/blank-0cusaw", destination: "/" },
  { source: "/portfolio-collections/portfolio", destination: "/portfolio" },
  // Old Wix sitemaps
  ...["pages", "blog-posts", "blog-categories", "portfolio-projects", "portfolio-collections", "dynamic-how-to-videos_p_1xxbfwz_0_5000"].map((s) => ({
    source: `/${s}-sitemap.xml`,
    destination: "/sitemap.xml",
  })),
  // Old auto-generated How-To Videos addresses from the early imports
  // (Search Console 404 list, Dec 2026). Two of the videos live on under
  // cleaner addresses; the other four are no longer in the catalog, so
  // they land on the How-To Videos index.
  { source: "/how-to-videos/1971-pontiac-gto-455---ragged-out-to-restored-revival-part-3", destination: "/how-to-videos/1971-gto-ragged-out-to-restored-episode-3" },
  { source: "/how-to-videos/1971-pontiac-gto-455---holley-sniper-efi-parts-arrived-why-vintage-air", destination: "/how-to-videos/holley-sniper-2-hyperspark-guide-plus-vintage-air-wiring" },
  { source: "/how-to-videos/my-first-flight-✈-can-flight-simulator-prepare-you-for-a-real-cessna-172", destination: "/how-to-videos" },
  { source: "/how-to-videos/1971-pontiac-gto-455-restoration-begins---arizona-survivor-story-episode-1", destination: "/how-to-videos" },
  { source: "/how-to-videos/valve-cover-restoration-on-71¹-gto", destination: "/how-to-videos" },
  { source: "/how-to-videos/4th-of-july-cars-coffee-1966-gt-40-1970-ford-torino-cj-and-of-course-a-few-pontiac's🚗", destination: "/how-to-videos" },
];

const nextConfig: NextConfig = {
  // The Ask Fitz chat endpoint reads the site content in /content at
  // request time; make sure those files travel with it when deployed.
  outputFileTracingIncludes: {
    "/api/ask-fitz": ["./content/**/*"],
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "static.wixstatic.com",
        pathname: "/media/**",
      },
    ],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async redirects() {
    return redirects.map((r) => ({ ...r, permanent: true }));
  },
};

export default nextConfig;
