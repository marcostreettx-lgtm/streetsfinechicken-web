import Link from "next/link";
import { MENU_PAGES, type MenuKey } from "@/data/menu.ts";
import { formatPrice, type LiveSection } from "@/lib/toast-menu.ts";

/** Food / Brunch / Bar switcher shown above every menu. */
export function MenuTabs({ current }: { current: MenuKey }) {
  return (
    <nav className="menu-tabs" aria-label="Menus">
      {(Object.keys(MENU_PAGES) as MenuKey[]).map((k) => (
        <Link key={k} href={MENU_PAGES[k].path} aria-current={k === current ? "page" : undefined}>
          {k === "food" ? "Food" : k === "brunch" ? "Brunch" : "Bar"}
        </Link>
      ))}
    </nav>
  );
}

/** A menu: a jump list of sections, then each section's items with prices. */
export function MenuView({ sections }: { sections: LiveSection[] }) {
  return (
    <>
      {sections.length > 2 ? (
        <nav className="menu-jump" aria-label="Menu sections">
          {sections.map((s) => (
            <a key={s.id} href={`#${s.id}`}>{s.title}</a>
          ))}
        </nav>
      ) : null}
      <div className="menu-sections">
        {sections.map((s) => (
          <section key={s.id} id={s.id} className="menu-section">
            <h2>{s.title}</h2>
            {s.note ? <p className="menu-note">{s.note}</p> : null}
            <ul className="menu-items">
              {s.items.map((i) => (
                <li key={i.name} className={i.image ? "menu-item has-photo" : "menu-item"}>
                  {i.image ? <img src={i.image} alt={i.name} loading="lazy" width={96} height={96} /> : null}
                  <div>
                    <div className="menu-item-head">
                      <h3>{i.name}</h3>
                      <span className="dots" aria-hidden="true" />
                      {i.price !== undefined ? <span className="price">{formatPrice(i.price)}</span> : null}
                    </div>
                    {i.description ? <p>{i.description}</p> : null}
                  </div>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </>
  );
}
