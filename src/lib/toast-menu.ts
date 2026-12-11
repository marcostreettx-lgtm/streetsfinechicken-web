/**
 * Turns Toast's menus API (v2) response into the sections the menu pages show. Pure
 * functions, no network, so tests/toast-menu.test.ts can run them on a sample response.
 * Toast is the source of truth for names, descriptions and prices.
 */
import type { MenuSection } from "../data/menu.ts";

/** The slice of Toast's /menus/v2/menus response the site reads. Toast sends much more. */
export interface ToastMenusResponse {
  restaurantGuid?: string;
  lastUpdated?: string;
  menus?: ToastMenu[];
}
export interface ToastMenu {
  name?: string;
  visibility?: string[];
  menuGroups?: ToastGroup[];
}
export interface ToastGroup {
  name?: string;
  description?: string | null;
  visibility?: string[];
  menuGroups?: ToastGroup[];
  menuItems?: ToastItem[];
}
export interface ToastItem {
  guid: string;
  name?: string;
  description?: string | null;
  price?: number | null;
  image?: string | null;
  visibility?: string[];
}

export type LiveSection = MenuSection;

const clean = (s?: string | null) => (s && s.trim() ? s.trim() : undefined);

/** Lowercase, no accents, letters and digits only: for matching names. */
export const nameKey = (s: string) =>
  s.normalize("NFKD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z0-9]/g, "");

/** No visibility list counts as visible; an empty list means hidden everywhere in Toast. */
const shown = (v?: string[]) => !v || v.length > 0;

/** Toast often sends names in capitals ("HELL'S CHICKEN"). Shown in title case on the site. */
export function titleCase(s: string): string {
  if (s !== s.toUpperCase()) return s;
  const small = new Set(["a", "an", "and", "or", "of", "the", "with", "to", "in", "on", "by", "n'"]);
  return s
    .toLowerCase()
    .split(/(\s+)/)
    .map((w, i) => (i > 0 && small.has(w) ? w : w.replace(/^(\p{L})/u, (c) => c.toUpperCase())))
    .join("");
}

/**
 * The first Toast menu whose name matches, tried in order: for the Food page that is
 * /food|main|.../, for Brunch /brunch/. A menu already taken by an earlier page is skipped,
 * so "Brunch" never fills the Food page.
 */
export function pickMenu(res: ToastMenusResponse, pattern: RegExp, exclude: RegExp[] = []): ToastMenu | null {
  return (res.menus ?? []).find((m) => m.name && shown(m.visibility) && pattern.test(m.name) && !exclude.some((x) => x.test(m.name!))) ?? null;
}

/** One Toast menu flattened into sections (one per menu group, nested groups included). */
export function menuSections(menu: ToastMenu): LiveSection[] {
  const out: LiveSection[] = [];
  const used = new Set<string>();
  const walk = (g: ToastGroup) => {
    const title = clean(g.name);
    if (!title || !shown(g.visibility)) return;
    const items = (g.menuItems ?? [])
      .filter((i) => shown(i.visibility) && clean(i.name))
      .map((i) => ({
        name: titleCase(clean(i.name)!),
        description: clean(i.description),
        price: typeof i.price === "number" && i.price > 0 ? i.price : undefined,
        image: clean(i.image),
      }));
    if (items.length) {
      let id = nameKey(title) || "section";
      while (used.has(id)) id += "-2";
      used.add(id);
      out.push({ id, title: titleCase(title), note: clean(g.description), items });
    }
    (g.menuGroups ?? []).forEach(walk);
  };
  (menu.menuGroups ?? []).forEach(walk);
  return out;
}

export const formatPrice = (p: number | string) =>
  typeof p === "string" ? p : Number.isInteger(p) ? `${p}` : p.toFixed(2);
