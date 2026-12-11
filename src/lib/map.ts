import { SITE } from "../data/site.ts";

/** Google Maps embed for the restaurant (no API key needed). */
export const MAP_EMBED = `https://www.google.com/maps?q=${encodeURIComponent(`Street's Fine Chicken, ${SITE.address.street}, ${SITE.address.city}, ${SITE.address.region} ${SITE.address.postalCode}`)}&output=embed`;
