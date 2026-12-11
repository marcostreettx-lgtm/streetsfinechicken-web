/**
 * The built-in menu, typed from the Cedar Springs printed menu (Dec 2026). The menu pages
 * show Toast's live menu whenever Toast is connected; this is what they show until then,
 * or if Toast can't be reached. Prices are in dollars.
 */
export interface MenuItem {
  name: string;
  description?: string;
  /** One price, or a label such as "9 / 36" (glass / bottle). */
  price?: number | string;
  /** Toast's photo of the item, when the menu is read from Toast. */
  image?: string;
}

export interface MenuSection {
  id: string;
  title: string;
  note?: string;
  items: MenuItem[];
}

export type MenuKey = "food" | "brunch" | "bar";

export const MENU_PAGES: Record<MenuKey, { path: string; title: string; intro: string; toastMenu: RegExp }> = {
  food: {
    path: "/menu",
    title: "Food Menu",
    intro: "Scratch-made Southern comfort food: French fried chicken, mains, bowls of comfort and classic sides.",
    // Which Toast menu feeds this page, by name. Checked in order: food, brunch, bar.
    toastMenu: /food|main|dinner|lunch|all day/i,
  },
  brunch: {
    path: "/menu/brunch",
    title: "Weekend Brunch",
    intro: "Saturday & Sunday, 10 am – 3 pm.",
    toastMenu: /brunch/i,
  },
  bar: {
    path: "/menu/bar",
    title: "Bar Menu",
    intro: "Craft cocktails, Texas beer and wine. Happy hour Monday – Friday, 2 – 6 pm.",
    toastMenu: /bar|drink|cocktail|beverage/i,
  },
};

export const FOOD: MenuSection[] = [
  {
    id: "appetizers",
    title: "Appetizers",
    items: [
      { name: "Little Devils", description: "4 sriracha spiked deviled eggs, shaved jalapeño", price: 11 },
      { name: "Pimiento Cheese Fritters", description: "spiced pimento cheese, tabasco jam", price: 11 },
      { name: "Chickarones", description: "fried chicken skins, tajin, lime", price: 10 },
      { name: "Fried Green Tomatoes", description: "parmesan panko crust, basil, remoulade", price: 10 },
    ],
  },
  {
    id: "sandwiches",
    title: "Sandwiches",
    note: "Served with house fries",
    items: [
      { name: "Crispy Chicken", description: "fried breast, apple cabbage slaw, smoked maple dijon dressing", price: 14 },
      { name: "Sin Killer Thigh", description: "grilled peri peri marinated thigh, havarti cheese, greens, roasted tomato, pickled onion, spicy aioli", price: 14 },
      { name: "Hell's Chicken", description: "Nashville style fried breast, jalapeño pickles", price: 14 },
      { name: "Chicken Salad", description: "pulled chicken, sliced apples, herb aioli, greens", price: 13 },
    ],
  },
  {
    id: "salads",
    title: "Entrée Salads",
    note: "Add grilled or fried chicken tenders to any salad: 1 for $3.50 / 2 for $7",
    items: [
      { name: "Hen House", description: "TX hydroponic greens, candied pecans, apples, goat cheese, tomato, cilantro vinaigrette", price: 13 },
      { name: "Eagle", description: "TX hydroponic greens, bacon, cheddar jack cheese, tomato, jalapeño ranch", price: 12 },
      { name: "Wedge", description: "iceberg wedge, bacon, tomato, everything bagel seasoning, gorgonzola, blue cheese", price: 12 },
    ],
  },
  {
    id: "french-fried",
    title: "French Fried Chicken",
    note: "Served with one side and a biscuit. Anticipate 25 minutes to cook bone-in pieces.",
    items: [
      { name: "Breast Quarter", price: 12 },
      { name: "Leg and Thigh", price: 11 },
      { name: "Half Chicken", price: 15 },
      { name: "Two Jumbo Tenders", price: 12 },
      { name: "Three Jumbo Tenders", price: 15 },
      { name: "Chicken & Waffles", description: "Belgian waffle, crispy tenders, whipped butter, syrup", price: 14 },
    ],
  },
  {
    id: "mains",
    title: "Mains",
    note: "Served with one side and a biscuit",
    items: [
      { name: "The Chop", description: "grilled bone-in pork chop, apple brandy compound butter", price: 22 },
      { name: "Chicken Fried Ribeye", description: "certified angus beef ribeye, jalapeño cream gravy, green onions", price: 18 },
      { name: "Herb Roasted & Toasted Chicken", description: "slow roasted half chicken rubbed in a blend of provencial herbs", price: 16 },
      { name: "Chicken Fried Chicken", description: "boneless skinless fried breast, topped with black pepper cream gravy", price: 15 },
      { name: "Sin Killer Thighs", description: "marinated in peri peri, topped with garlic roasted tomato", price: 15 },
      { name: "Glazed Meatloaf", description: "grilled over fire, glazed in house made bourbon sriracha sauce", price: 15 },
    ],
  },
  {
    id: "bowls",
    title: "Bowls of Comfort",
    items: [
      { name: "Catfish and Grits", description: "cornmeal fried domestic catfish, white cheddar grits, tomato beurre blanc, green onions", price: 16 },
      { name: "Puffed Chicken Pot Pie", description: "rich cream broth, peas, carrots, potatoes, pulled chicken, puff pastry top", price: 14 },
      { name: "Chicken n' Dumplings", description: "light cream broth, celery, pulled chicken, yeast dumplings", price: 13 },
    ],
  },
  {
    id: "sides",
    title: "Classic Sides",
    items: [
      { name: "House Fries", price: 4 },
      { name: "Skin On Mashed Potatoes", price: 4 },
      { name: "Garlic Green Beans", price: 4 },
      { name: "Southwest Black Eyed Peas", price: 4 },
      { name: "Collard Greens", price: 4 },
      { name: "Cajun Cream Corn", price: 5 },
      { name: "Stone Ground Cheddar Grits", price: 4 },
      { name: "Maple Dijon Brussel Sprouts", price: 4 },
      { name: "Brie Mac and Cheese", price: 5 },
    ],
  },
  {
    id: "desserts",
    title: "Desserts",
    items: [
      { name: "Brioche Bread Pudding", price: 10 },
      { name: "Seasonal Pie", price: 8 },
      { name: "Fried Apple Fritters", price: 8 },
    ],
  },
];

export const BRUNCH: MenuSection[] = [
  {
    id: "brunch",
    title: "Weekend Brunch",
    note: "Saturday & Sunday, 10 am – 3 pm",
    items: [
      { name: "Bacon Deviled Eggs", description: "four sriracha spiked deviled eggs topped with candied bacon and chives", price: 11 },
      { name: "Chicken Fried Bacon", description: "applewood smoked bacon, battered and fried, drizzled in maple syrup", price: 11 },
      { name: "Southern Breakfast Plate", description: "two fresh eggs your way, toast or biscuit, breakfast potatoes or fresh fruit, bacon or ham", price: 13 },
      { name: "Chicken n Waffle", description: "belgian waffle, crispy tenders, butter, syrup", price: 14 },
      { name: "Chicken Fried Ribeye and Eggs", description: "8oz ribeye, jalapeño cream gravy, two eggs your way, biscuit, potatoes or fresh fruit", price: 20 },
      { name: "Show Bird", description: "chicken fried chicken breast, stacked on Texas Toast, jalapeño gravy, fried sweet potato strings, sunny side up egg, pickled onions, scallions", price: 14 },
      { name: "Strawberry Velvet French Toast", description: "brioche french toast, peanut butter cream cheese mousse, strawberry compote, candied pecans", price: 11 },
      { name: "Brunch Burger", description: "6oz smash patty, caramelized onions, white american cheese, candied peppered bacon, sunny side up egg, chives, brioche bun", price: 13 },
    ],
  },
  {
    id: "brunch-drinks",
    title: "Brunch Drinks",
    items: [
      { name: "Mimosa", price: 6 },
      { name: "Mimosa Carafe", price: 22 },
      { name: "Bloody Mary", price: 7 },
    ],
  },
];

export const BAR: MenuSection[] = [
  {
    id: "froze",
    title: "The Frozè",
    items: [{ name: "Frozè", description: "Our signature frozen rosè wine cocktail. Give it a swirl for +$5.", price: 11 }],
  },
  {
    id: "cocktails",
    title: "Cocktails",
    items: [
      { name: "That Tea", description: "house made sweet tea vodka, peach moonshine, lemonade, black tea", price: 9 },
      { name: "Staycation", description: "El Jimador tequila, triple sec, pineapple, lime, cinnamon demerara syrup", price: 10 },
      { name: "Riverboat Sipper", description: "Devil's Grin gin, Gran Gala, fresh lemon, blueberry basil syrup", price: 13 },
      { name: "Carajillo", description: "Licor 43, house made cold brew, orange", price: 10 },
      { name: "White Chocolate Espresso Martini", description: "vanilla vodka, coffee liqueur, crème de cacao, house made white chocolate sauce", price: 12 },
      { name: "Dublin Old Fashioned", description: "Buffalo Trace bourbon, house made Dr Pepper syrup, Peychaud bitters, luxardo cherry", price: 12 },
      { name: "Dallas Martini", description: "Tito's, shaken intensely, a touch of olive juice, choice of olive", price: 13 },
    ],
  },
  {
    id: "beer",
    title: "Draft and Bottled Beer",
    items: [
      { name: "Aluminum Cowboy Lager (draft)", price: 6.5 },
      { name: "Northeast IPA (draft)", price: 8 },
      { name: "Modelo Especial (draft)", price: 6.5 },
      { name: "Altstadt Hefeweizen (draft)", price: 7 },
      { name: "Coors Light", price: 5 },
      { name: "Lone Star Tallboy", price: 7 },
      { name: "Shiner Bock", price: 6.5 },
      { name: "Michelob Ultra", price: 7.5 },
      { name: "Austin East Cider Original", price: 5 },
    ],
  },
  {
    id: "wine",
    title: "Wine",
    note: "Glass / bottle",
    items: [
      { name: "Clos Du Bois, Cabernet, California", price: "8 / 32" },
      { name: "Hess, Pinot Noir, California", price: "12 / 48" },
      { name: "Franciscan, Cabernet, California", price: "bottle 45" },
      { name: "Hess, Chardonnay, California", price: "9 / 36" },
      { name: "White Haven, Sauvignon Blanc, California", price: "13 / 50" },
      { name: "Ecco Domani, Pinot Grigio, Veneto", price: "9 / 36" },
      { name: "Chalk Hill, Chardonnay, California", price: "bottle 48" },
      { name: "Super Texan, Flat Creek, Marble Falls (Texas)", price: "bottle 60" },
      { name: "Palomino, Flat Creek, Marble Falls (Texas)", price: "bottle 60" },
      { name: "Brut", price: "8 / 28" },
      { name: "Valdo, Prosecco, Italy", price: "9 / 32" },
      { name: "Studio Miraval, Dry Rosè, France", price: "14 / 50" },
    ],
  },
];

export const BUILT_IN: Record<MenuKey, MenuSection[]> = { food: FOOD, brunch: BRUNCH, bar: BAR };
