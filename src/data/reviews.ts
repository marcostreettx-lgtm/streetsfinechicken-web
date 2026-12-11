/**
 * Guest reviews left on Street's own website (the old Popmenu reviews page, read Dec 2026).
 * Shown word for word, long ones shortened with "…". No star ratings or review schema are
 * added for these: Google doesn't allow a business to mark up reviews of itself.
 */
export const REVIEWS: { name: string; dish: string; text: string }[] = [
  { name: "Christina", dish: "Brie Mac & Cheese", text: "The Brie Mac & cheese is to die for! It is amazingly creamy and warm. The taste is a perfect blend of buttery and cheesy. Then they top it with breadcrumbs that add just the littlest bit of crunch…" },
  { name: "Nelly", dish: "Puffed Chicken Pot Pie", text: "I've had my fair share of chicken pot pies, but the one at Streets Fine Chicken? It's a game-changer. The crust is perfectly flaky… It's comfort food elevated, and every bite feels like a warm hug." },
  { name: "Susan", dish: "Chicken Fried Chicken", text: "Delicious, moist and wonderful!" },
  { name: "Richard", dish: "Honey Lemon Pepper Brussel Sprouts", text: "I have never been a fan of Brussels sprouts but I really love the honey lemon pepper sprouts! We order them to go 2-3 times per month!" },
  { name: "Brooklyne", dish: "Buttermilk Chicken Fried Steak", text: "Amazing..!!! I love this place, brought my whole family..!" },
  { name: "Gorgeous", dish: "Jumbo Chicken Tender", text: "The food is always fresh and really good! Would recommend to others" },
];

/** Google reviews for the restaurant (opens its Google Maps listing). */
export const GOOGLE_REVIEWS_URL = "https://www.google.com/maps/search/?api=1&query=Street%27s%20Fine%20Chicken%2C%203857%20Cedar%20Springs%20Rd%2C%20Dallas%2C%20TX%2075219";
