import type { NextConfig } from "next";
import { loadRedirects } from "./src/lib/redirects.ts";

const nextConfig: NextConfig = {
  // Every old Popmenu URL that moved gets a 301 (not Next's default 308),
  // generated from docs/redirect-map.csv so the map stays the single source of truth.
  async redirects() {
    return loadRedirects().map(({ source, destination }) => ({
      source,
      destination,
      statusCode: 301 as const,
    }));
  },
  poweredByHeader: false,
};

export default nextConfig;
