import { test } from "node:test";
import assert from "node:assert/strict";
import { menuSections, pickMenu, titleCase, type ToastMenusResponse } from "../src/lib/toast-menu.ts";
import { MENU_PAGES } from "../src/data/menu.ts";

const sample: ToastMenusResponse = {
  menus: [
    { name: "Brunch", menuGroups: [{ name: "BRUNCH", menuItems: [{ guid: "b1", name: "SHOW BIRD", price: 14 }] }] },
    {
      name: "Food",
      menuGroups: [
        { name: "APPETIZERS", menuItems: [{ guid: "a1", name: "LITTLE DEVILS", description: "4 sriracha spiked deviled eggs", price: 11 }, { guid: "a2", name: "Hidden", visibility: [] }] },
        { name: "Mains", menuGroups: [{ name: "French Fried", menuItems: [{ guid: "f1", name: "Half Chicken", price: 15, image: "https://example.com/h.jpg" }] }] },
        { name: "Empty", menuItems: [] },
      ],
    },
    { name: "Catering", menuGroups: [{ name: "Packages", menuItems: [{ guid: "c1", name: "Fried Jumbo Tenders", price: 140 }] }] },
  ],
};

test("each page picks its own Toast menu", () => {
  assert.equal(pickMenu(sample, MENU_PAGES.food.toastMenu, [MENU_PAGES.brunch.toastMenu, /catering/i])?.name, "Food");
  assert.equal(pickMenu(sample, MENU_PAGES.brunch.toastMenu)?.name, "Brunch");
  assert.equal(pickMenu(sample, MENU_PAGES.bar.toastMenu), null);
  assert.equal(pickMenu(sample, /catering/i)?.name, "Catering");
});

test("groups become sections; hidden items and empty groups are left out", () => {
  const s = menuSections(pickMenu(sample, /food/i)!);
  assert.deepEqual(s.map((x) => x.title), ["Appetizers", "French Fried"]);
  assert.deepEqual(s[0].items, [{ name: "Little Devils", description: "4 sriracha spiked deviled eggs", price: 11, image: undefined }]);
  assert.equal(s[1].items[0].image, "https://example.com/h.jpg");
});

test("capitals become title case, mixed case is left alone", () => {
  assert.equal(titleCase("HELL'S CHICKEN AND WAFFLES"), "Hell's Chicken and Waffles");
  assert.equal(titleCase("Chicken n' Dumplings"), "Chicken n' Dumplings");
});
