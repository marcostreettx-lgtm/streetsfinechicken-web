/**
 * Everything about the restaurant that shows on more than one page. Change it here and
 * every page, the footer and Google's restaurant details follow.
 * Source: the current streetsfinechicken.com (Dec 2026) and the Dec 2026 printed menu.
 */
export const SITE = {
  name: "Street's Fine Chicken",
  url: "https://www.streetsfinechicken.com",
  tagline: "Southern Comfort Food & Fried Chicken in Dallas",
  description:
    "Experience the best Southern comfort food in Dallas at Street's Fine Chicken. From our famous fried chicken to classic sides, view our menu and order online today!",
  /** The brand's own colors, read from the current site and the logo files. No others are used. */
  colors: {
    blue: "#255E76",
    blueHover: "#1D4B5E",
    blueDeep: "#193F4F",
    gold: "#CB9038",
  },
  address: {
    street: "3857 Cedar Springs Rd.",
    city: "Dallas",
    region: "TX",
    postalCode: "75219",
    country: "US",
  },
  phone: "(469) 917-7140",
  phoneHref: "tel:+14699177140",
  email: "sfc.team.cedarsprings@gmail.com",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Street%27s%20Fine%20Chicken%2C%203857%20Cedar%20Springs%20Rd.%2C%20Dallas%2C%20TX%2075219",
  social: {
    instagram: "https://www.instagram.com/streetsfinechicken/",
    facebook: "https://www.facebook.com/StreetsFineChicken",
  },
  /** Toast online ordering (pickup). Already on Street's own address, so it doesn't change at launch. */
  orderUrl: "https://order.streetsfinechicken.com/",
  /** DoorDash storefront linked as "Delivery" on the current site. Set to null to hide it. */
  deliveryUrl: "https://order.online/store/-53654" as string | null,
  /**
   * Toast gift cards. The current site links the old Forest Lane store's page, which is
   * kept until Marco gives the Cedar Springs link (open question in the plan).
   */
  giftCardUrl: "https://www.toasttab.com/streets-fine-chicken-forest-lane/giftcards",
} as const;

export type Day = "Mo" | "Tu" | "We" | "Th" | "Fr" | "Sa" | "Su";

/** Opening hours, 24-hour clock. */
export const HOURS: { days: Day[]; label: string; opens: string; closes: string }[] = [
  { days: ["Mo", "Tu", "We", "Th", "Fr"], label: "Monday – Friday", opens: "11:00", closes: "21:00" },
  { days: ["Sa"], label: "Saturday", opens: "10:00", closes: "22:00" },
  { days: ["Su"], label: "Sunday", opens: "10:00", closes: "21:00" },
];

/** From the Dec 2026 printed menu. */
export const BRUNCH_HOURS = "Saturday & Sunday, 10 am – 3 pm";
export const HAPPY_HOUR = {
  when: "Monday – Friday, 2 – 6 pm",
  deals: ["$8 Frozè", "$8 Dallas Martinis", "½ price wine by the glass"],
  extra: "Tuesday: half price bottles of wine",
};

export const formatTime = (t: string) => {
  const [h, m] = t.split(":").map(Number);
  const hour = h % 12 || 12;
  return `${hour}${m ? `:${String(m).padStart(2, "0")}` : ""} ${h < 12 ? "am" : "pm"}`;
};

/** Adds tracking tags so Toast's reports show orders that came from the website. */
export const withUtm = (url: string, content: string) => {
  const u = new URL(url);
  u.searchParams.set("utm_source", "website");
  u.searchParams.set("utm_medium", "referral");
  u.searchParams.set("utm_content", content);
  return u.toString();
};
