import { BRUNCH_HOURS, HAPPY_HOUR, HOURS, SITE, formatTime } from "@/data/site.ts";
import { FAQ } from "@/data/faq.ts";

/**
 * /llms.txt: a plain-text summary of the restaurant for AI assistants (ChatGPT, Perplexity,
 * Google's AI answers). The Owner report noted AI tools couldn't read the old site.
 */
export const dynamic = "force-static";

export function GET() {
  const hours = HOURS.map((h) => `- ${h.label}: ${formatTime(h.opens)} – ${formatTime(h.closes)}`).join("\n");
  const body = `# ${SITE.name}

> ${SITE.description}

Southern comfort food and fried chicken restaurant at ${SITE.address.street}, ${SITE.address.city}, ${SITE.address.region} ${SITE.address.postalCode} (Oak Lawn, near Uptown and Turtle Creek). Phone ${SITE.phone}.

## Hours
${hours}
- Weekend brunch: ${BRUNCH_HOURS}
- Happy hour: ${HAPPY_HOUR.when} (${HAPPY_HOUR.deals.join(", ")}). ${HAPPY_HOUR.extra}.

## Pages
- [Food menu](${SITE.url}/menu): French fried chicken, mains, sandwiches, salads, bowls of comfort, sides, desserts
- [Brunch menu](${SITE.url}/menu/brunch)
- [Bar menu](${SITE.url}/menu/bar): cocktails, Frozè, beer, wine
- [Catering](${SITE.url}/catering): chicken packages, bites by the dozen, sides, beverages, sauces
- [Order online](${SITE.orderUrl}): pickup through Toast
- [Gift cards](${SITE.url}/gift-cards)
- [Contact and directions](${SITE.url}/contact)
- [Careers](${SITE.url}/hiring)

## FAQ
${FAQ.map((f) => `- ${f.q} ${f.a}`).join("\n")}
`;
  return new Response(body, { headers: { "content-type": "text/plain; charset=utf-8" } });
}
