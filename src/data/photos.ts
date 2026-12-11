/**
 * Dish photos from the current site. They are still served from Popmenu's image host, so
 * they must be copied into public/photos before Popmenu is cancelled (launch checklist).
 * When the menu is read from Toast, each item's Toast photo is used on the menu pages.
 */
const POPMENU = "https://popmenucloud.com/htxlrybw";

export const HERO_PHOTO = { src: `${POPMENU}/801c3a61-b571-4143-bea0-4f3f04d1a503.jpg`, alt: "French fried chicken with mashed potatoes and a biscuit" };

/** Featured dishes on the home page. Each links to the menu page it is on. */
export const DISH_PHOTOS: { src: string; alt: string; name: string; href: string }[] = [
  { src: `${POPMENU}/a24293d8-c115-4886-beb1-e76083b591ee.jpg`, alt: "Hell's Chicken sandwich, Nashville style fried breast with jalapeño pickles", name: "Hell's Chicken", href: "/menu#sandwiches" },
  { src: `${POPMENU}/4436c2f1-88a8-4c69-a51c-9b2d2dfe1903.jpg`, alt: "Bourbon sriracha glazed meatloaf", name: "Glazed Meatloaf", href: "/menu#mains" },
  { src: `${POPMENU}/bd6988a6-fc1e-4757-8555-ec4e80b9a81e.jpg`, alt: "Chicken fried bacon drizzled in maple syrup", name: "Chicken Fried Bacon", href: "/menu/brunch" },
  { src: `${POPMENU}/bfb898a8-8046-4e3a-86f4-123cbfdb7a59.jpg`, alt: "Fried green tomatoes with remoulade", name: "Fried Green Tomatoes", href: "/menu#appetizers" },
  { src: `${POPMENU}/6119b01e-2b29-4d55-9ed3-7a6217611fe0.jpg`, alt: "Brioche bread pudding", name: "Brioche Bread Pudding", href: "/menu#desserts" },
  { src: `${POPMENU}/78a9fb7f-0c73-4df6-8adb-f5046945e945.jpg`, alt: "Maple dijon Brussels sprouts", name: "Brussel Sprouts", href: "/menu#sides" },
  { src: `${POPMENU}/3911dcdd-f37f-4ab8-86cd-2113fd1fc95f.jpg`, alt: "Chicken salad sandwich with sliced apples and herb aioli", name: "Chicken Salad Sandwich", href: "/menu#sandwiches" },
];
