import { MENU_PAGES, type MenuKey } from "@/data/menu.ts";
import { pageMenu } from "@/lib/toast.ts";
import { menuSchema } from "@/lib/schema.ts";
import { JsonLd } from "./JsonLd.tsx";
import { MenuTabs, MenuView } from "./MenuView.tsx";
import { OrderButton } from "./OrderButton.tsx";
import { PageHero } from "./PageHero.tsx";

const ART = { food: "rooster", brunch: "citrus", bar: "peppers" } as const;

/** One menu page (Food, Brunch or Bar), read from Toast with the built-in menu as backup. */
export async function MenuPage({ menu }: { menu: MenuKey }) {
  const page = MENU_PAGES[menu];
  const { sections, source } = await pageMenu(menu);
  return (
    <>
      <PageHero title={page.title} intro={page.intro} art={ART[menu]} />
      <section className="section">
        <div className="container" data-menu-source={source}>
          <MenuTabs current={menu} />
          <MenuView sections={sections} />
          <div className="menu-cta">
            <p>Order online for pickup, straight from our kitchen.</p>
            <OrderButton from={`menu-${menu}`} />
          </div>
          <p className="menu-foot">
            Consuming raw or undercooked meats, poultry, seafood, shellfish, or eggs may increase your risk of foodborne illness.
            If you have a food allergy, please alert your server as not all ingredients are listed on the menu. 18% gratuity on
            parties of 6 or more will be included.
          </p>
        </div>
      </section>
      <JsonLd data={menuSchema(page.title, page.path, sections)} />
    </>
  );
}
