import type { MenuSection } from "./menu.ts";

/**
 * The built-in catering menu, copied from the current site's catering page (Dec 2026).
 * Items without a price there have none here. When Toast is connected and has a menu
 * named "Catering", the catering page shows that instead.
 */
export const CATERING: MenuSection[] = [
  {
    id: "packages",
    title: "Chicken Packages",
    note: "Choose from our famous scratch kitchen chicken recipes. Served with two sides and honey butter biscuits.",
    items: [
      { name: "Fried Jumbo Tenders", price: 140 },
      { name: "French Fried Chicken – Mixed", price: 150 },
      { name: "French Fried Chicken – All White", price: 130 },
      { name: "French Fried Chicken – All Dark", price: 120 },
      { name: "Herb Roasted Chicken – Mixed", price: 150 },
      { name: "Herb Roasted Chicken – All White", price: 130 },
      { name: "Herb Roasted Chicken – All Dark", price: 120 },
      { name: "Peri Peri Chicken Breasts", price: 150 },
      { name: "Peri Peri Chicken Thighs", price: 140 },
      { name: "Grilled Chicken Tenderloins", price: 140 },
    ],
  },
  {
    id: "a-la-carte",
    title: "À La Carte",
    items: [
      { name: "French Fried Chicken: Legs & Thighs" },
      { name: "French Fried Chicken: Breasts" },
      { name: "Chicken Tender", price: 4 },
      { name: "Herb Roasted & Toasted: Legs & Thighs" },
      { name: "Herb Roasted & Toasted: Breasts" },
      { name: "Peri Peri Chicken: Boneless Breasts" },
      { name: "Peri Peri Chicken: Boneless Thighs" },
    ],
  },
  {
    id: "bites",
    title: "Bites by the Dozen",
    items: [
      { name: "Little Devils", price: 24 },
      { name: "Pimiento Cheese Fritters", price: 28 },
      { name: "Honey Butter Biscuits", price: 18 },
    ],
  },
  {
    id: "sides",
    title: "Sides",
    items: [
      { name: "Brie Mac & Cheese" },
      { name: "Garlic Green Beans" },
      { name: "Mashed Potatoes & Cream Gravy" },
      { name: "Collard Greens" },
      { name: "Maple Roasted Brussel Sprouts" },
      { name: "Tabasco Cheddar Grits" },
      { name: "Southwestern Black Eyed Peas" },
      { name: "Cajun Cream Corn" },
    ],
  },
  {
    id: "beverages",
    title: "Beverages by the Gallon",
    items: [
      { name: "Iced Tea", price: 10 },
      { name: "Sweet Tea", price: 10 },
      { name: "Lemonade", price: 12 },
    ],
  },
  {
    id: "sauces",
    title: "Sauces by the Quart",
    items: [
      { name: "Ranch", price: 10 },
      { name: "Jalapeño Ranch", price: 10 },
      { name: "Cream Gravy", price: 15 },
      { name: "Jalapeño Cream Gravy", price: 15 },
      { name: "Bird Sauce", price: 10 },
      { name: "Smoked Maple Dijon", price: 10 },
      { name: "Peri Peri Sauce", price: 10 },
      { name: "BBQ", price: 10 },
      { name: "Honey Mustard", price: 10 },
    ],
  },
];
