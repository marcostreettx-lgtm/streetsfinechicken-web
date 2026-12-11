import type { MetadataRoute } from "next";
import { SITE } from "@/data/site.ts";
import { isProduction } from "@/lib/schema.ts";

/** Only the live site is open to search engines; Vercel preview links are kept out. */
export default function robots(): MetadataRoute.Robots {
  if (!isProduction()) return { rules: { userAgent: "*", disallow: "/" } };
  return { rules: { userAgent: "*", allow: "/", disallow: "/api/" }, sitemap: `${SITE.url}/sitemap.xml` };
}
