/**
 * Reads Street's menu from Toast (Standard API access: read-only), the same way the
 * Liberty Burger site does. Server-side only: the keys come from Vercel's environment
 * variables TOAST_CLIENT_ID, TOAST_CLIENT_SECRET, TOAST_API_HOSTNAME and
 * TOAST_RESTAURANT_GUID, and never reach a browser.
 *
 * Every function returns null instead of throwing, so if Toast is down or the keys are
 * missing, the menu pages show the built-in menu in src/data/menu.ts.
 */
import { BUILT_IN, MENU_PAGES, type MenuKey } from "../data/menu.ts";
import { CATERING } from "../data/catering.ts";
import { menuSections, pickMenu, type LiveSection, type ToastMenusResponse } from "./toast-menu.ts";

/** How often the menu pages re-read Toast, in seconds (15 minutes). */
export const MENU_REFRESH_SECONDS = 900;

const env = () => {
  const { TOAST_CLIENT_ID: id, TOAST_CLIENT_SECRET: secret, TOAST_API_HOSTNAME: host, TOAST_RESTAURANT_GUID: guid } = process.env;
  return id && secret && host && guid ? { id, secret, guid, host: host.replace(/\/+$/, "") } : null;
};

export const toastConnected = () => env() !== null;

let cached: { token: string; expires: number } | null = null;

async function token(e: NonNullable<ReturnType<typeof env>>): Promise<string> {
  if (cached && cached.expires > Date.now() + 60_000) return cached.token;
  const res = await fetch(`${e.host}/authentication/v1/authentication/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ clientId: e.id, clientSecret: e.secret, userAccessType: "TOAST_MACHINE_CLIENT" }),
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`Toast sign-in failed: HTTP ${res.status}`);
  const body = (await res.json()) as { token?: { accessToken?: string; expiresIn?: number } };
  const t = body.token?.accessToken;
  if (!t) throw new Error("Toast sign-in returned no token");
  cached = { token: t, expires: Date.now() + (body.token?.expiresIn ?? 3600) * 1000 };
  return t;
}

async function menus(): Promise<ToastMenusResponse | null> {
  const e = env();
  if (!e) return null;
  const res = await fetch(`${e.host}/menus/v2/menus`, {
    headers: { Authorization: `Bearer ${await token(e)}`, "Toast-Restaurant-External-ID": e.guid },
    next: { revalidate: MENU_REFRESH_SECONDS },
  });
  if (!res.ok) throw new Error(`Toast menus failed: HTTP ${res.status}`);
  return (await res.json()) as ToastMenusResponse;
}

export interface PageMenu {
  sections: LiveSection[];
  /** "toast" when read live from Toast, "built-in" when showing src/data. */
  source: "toast" | "built-in";
}

const ORDER: MenuKey[] = ["food", "brunch", "bar"];

/** The sections for one menu page: Toast's when it can be read, otherwise the built-in menu. */
export async function pageMenu(key: MenuKey): Promise<PageMenu> {
  const fallback: PageMenu = { sections: BUILT_IN[key], source: "built-in" };
  try {
    const res = await menus();
    if (!res) return fallback;
    // The Food page never takes the Brunch, Bar or Catering menu, even if its name matches too.
    const exclude = key === "food" ? [MENU_PAGES.brunch.toastMenu, MENU_PAGES.bar.toastMenu, /catering/i] : [/catering/i];
    const menu = pickMenu(res, MENU_PAGES[key].toastMenu, exclude);
    const sections = menu ? menuSections(menu) : [];
    return sections.length ? { sections, source: "toast" } : fallback;
  } catch (err) {
    console.error(`[toast] ${key} menu unavailable, showing the built-in menu:`, err instanceof Error ? err.message : err);
    return fallback;
  }
}

/** The Toast menu named like "Catering", or the built-in catering menu. */
export async function cateringMenu(): Promise<PageMenu> {
  const fallback: PageMenu = { sections: CATERING, source: "built-in" };
  try {
    const res = await menus();
    const menu = res ? pickMenu(res, /catering/i) : null;
    const sections = menu ? menuSections(menu) : [];
    return sections.length ? { sections, source: "toast" } : fallback;
  } catch (err) {
    console.error("[toast] catering menu unavailable, showing the built-in one:", err instanceof Error ? err.message : err);
    return fallback;
  }
}

/**
 * Names only: which Toast menus and groups exist and which site page each one feeds.
 * For checking the mapping after the keys are added. Answered on preview deployments only.
 */
export async function menuOutline(): Promise<unknown> {
  if (!env()) return { error: "TOAST_* environment variables are missing on this deployment" };
  try {
    const res = await menus();
    const pages = Object.fromEntries(
      await Promise.all([...ORDER.map(async (k) => [k, (await pageMenu(k)).source] as const), ["catering", (await cateringMenu()).source] as const]),
    );
    return {
      menus: (res?.menus ?? []).map((m) => ({ menu: m.name, visibility: m.visibility, groups: (m.menuGroups ?? []).map((g) => g.name) })),
      pages,
    };
  } catch (err) {
    return { error: err instanceof Error ? err.message : String(err) };
  }
}
