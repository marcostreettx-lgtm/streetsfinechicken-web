/**
 * Restaurant details for Google (JSON-LD): name, address, hours, phone, menu and ordering
 * links. Google uses these for the business panel and rich results.
 */
import { HOURS, SITE } from "../data/site.ts";

const DAY_NAMES = { Mo: "Monday", Tu: "Tuesday", We: "Wednesday", Th: "Thursday", Fr: "Friday", Sa: "Saturday", Su: "Sunday" } as const;

export function restaurantSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    "@id": `${SITE.url}/#restaurant`,
    name: SITE.name,
    url: SITE.url,
    logo: `${SITE.url}/brand/logo.png`,
    image: `${SITE.url}/brand/logo.png`,
    telephone: "+1-469-917-7140",
    email: SITE.email,
    servesCuisine: ["Southern", "Fried Chicken", "Comfort Food"],
    priceRange: "$$",
    acceptsReservations: false,
    menu: `${SITE.url}/menu`,
    hasMenu: `${SITE.url}/menu`,
    address: {
      "@type": "PostalAddress",
      streetAddress: SITE.address.street,
      addressLocality: SITE.address.city,
      addressRegion: SITE.address.region,
      postalCode: SITE.address.postalCode,
      addressCountry: SITE.address.country,
    },
    openingHoursSpecification: HOURS.map((h) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: h.days.map((d) => DAY_NAMES[d]),
      opens: h.opens,
      closes: h.closes,
    })),
    sameAs: [SITE.social.instagram, SITE.social.facebook],
    potentialAction: {
      "@type": "OrderAction",
      target: { "@type": "EntryPoint", urlTemplate: SITE.orderUrl, actionPlatform: ["http://schema.org/DesktopWebPlatform", "http://schema.org/MobileWebPlatform"] },
      deliveryMethod: ["http://purl.org/goodrelations/v1#DeliveryModePickUp"],
    },
  };
}

export function menuSchema(name: string, path: string, sections: { title: string; items: { name: string; description?: string; price?: number | string }[] }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "Menu",
    name: `${SITE.name} ${name}`,
    url: `${SITE.url}${path}`,
    hasMenuSection: sections.map((s) => ({
      "@type": "MenuSection",
      name: s.title,
      hasMenuItem: s.items.map((i) => ({
        "@type": "MenuItem",
        name: i.name,
        ...(i.description ? { description: i.description } : {}),
        ...(typeof i.price === "number" ? { offers: { "@type": "Offer", price: i.price.toFixed(2), priceCurrency: "USD" } } : {}),
      })),
    })),
  };
}

/** Only the live site is shown to search engines; Vercel previews are hidden. */
export const isProduction = () => process.env.VERCEL_ENV === "production";

export function faqSchema(faq: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
}
