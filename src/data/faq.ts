import { HAPPY_HOUR, SITE } from "./site.ts";

/**
 * Home page FAQ, also sent to Google as FAQPage data. Every answer comes from the site's
 * own facts (site.ts, the menu); change them there and the answers follow.
 */
export const FAQ: { q: string; a: string }[] = [
  {
    q: "Where is Street's Fine Chicken?",
    a: `We're at ${SITE.address.street}, ${SITE.address.city}, ${SITE.address.region} ${SITE.address.postalCode}, on Cedar Springs Road in Oak Lawn, close to Uptown and Turtle Creek.`,
  },
  {
    q: "What are your hours?",
    a: "Monday to Friday 11 am to 9 pm, Saturday 10 am to 10 pm and Sunday 10 am to 9 pm.",
  },
  {
    q: "Do you serve brunch?",
    a: `Yes. Weekend brunch is Saturday and Sunday, 10 am to 3 pm, with chicken and waffles, chicken fried ribeye and eggs, the Show Bird, mimosas and bloody marys.`,
  },
  {
    q: "Is there a happy hour?",
    a: `Happy hour is Monday to Friday, 2 to 6 pm: ${HAPPY_HOUR.deals.join(", ")}. On Tuesdays, bottles of wine are half price.`,
  },
  {
    q: "Can I order online?",
    a: "Yes. Order online for pickup from our kitchen, or choose delivery. Use any Order Now button on this site.",
  },
  {
    q: "Do you cater?",
    a: "Yes. Our catering menu has fried, herb roasted and peri peri chicken packages with two sides and honey butter biscuits, plus bites by the dozen, sides, tea by the gallon and sauces by the quart. Send a request on our catering page or call us.",
  },
  {
    q: "What kind of food do you serve?",
    a: "Southern comfort food made from scratch: French fried and herb roasted chicken, chicken fried steak and ribeye, chicken and waffles, chicken pot pie, catfish and grits, Southern sides, desserts and craft cocktails.",
  },
  {
    q: "Do you sell gift cards?",
    a: "Yes. Digital gift cards can be bought and checked online on our gift cards page.",
  },
];
