import type { MetadataRoute } from "next";
import { SITE } from "@/data/site.ts";
import { PAGES } from "@/lib/routes.ts";

export default function sitemap(): MetadataRoute.Sitemap {
  return PAGES.map((p) => ({ url: `${SITE.url}${p === "/" ? "" : p}`, changeFrequency: p.startsWith("/menu") ? "weekly" : "monthly", priority: p === "/" ? 1 : 0.8 }));
}
