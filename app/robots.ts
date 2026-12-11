import type { MetadataRoute } from "next";
import { SITE } from "@/data/site.ts";
import { isProduction } from "@/lib/schema.ts";

/**
 * Only the live site is open to search engines; Vercel preview links are kept out.
 * Search engines and AI assistants are all welcome on the live site (the Owner report
 * flagged that AI tools couldn't read the old one). /llms.txt summarizes it for them.
 */
export default function robots(): MetadataRoute.Robots {
  if (!isProduction()) return { rules: { userAgent: "*", disallow: "/" } };
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: "/api/" },
      { userAgent: ["GPTBot", "OAI-SearchBot", "ChatGPT-User", "ClaudeBot", "Claude-SearchBot", "PerplexityBot", "Google-Extended", "Applebot-Extended"], allow: "/", disallow: "/api/" },
    ],
    sitemap: `${SITE.url}/sitemap.xml`,
  };
}
