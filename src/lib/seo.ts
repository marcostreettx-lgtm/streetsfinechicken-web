import type { Metadata } from "next";
import { SITE } from "../data/site.ts";

/**
 * Sharing previews for one page: Open Graph (Facebook, iMessage, LinkedIn) and the Twitter/X
 * card, both with the page's own title and description. The Owner SEO report checks these.
 */
export function social(title: string, description: string, path: string): Pick<Metadata, "openGraph" | "twitter"> {
  const full = title.startsWith(SITE.name) ? title : `${title} | ${SITE.name}, Dallas`;
  const image = { url: "/og.png", width: 1200, height: 630, alt: `${SITE.name}, Southern food and fried chicken in Dallas` };
  return {
    openGraph: { title: full, description, url: path, siteName: SITE.name, type: "website", locale: "en_US", images: [image] },
    twitter: { card: "summary_large_image", title: full, description, images: [image.url] },
  };
}
