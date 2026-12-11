import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { loadRedirects, oldPath, readRedirectMap } from "../src/lib/redirects.ts";
import { PAGES } from "../src/lib/routes.ts";

const rows = readRedirectMap();
const sitemap = readFileSync("docs/popmenu-sitemap-urls.txt", "utf8").split("\n").filter(Boolean);

test("every URL in the old sitemap has a row", () => {
  const mapped = new Set(rows.map((r) => r.oldUrl));
  for (const u of sitemap) assert.ok(mapped.has(u), `missing ${u}`);
  assert.equal(sitemap.length, 373);
});

test("every redirect lands on a real page, and nothing chains", () => {
  const sources = new Set(loadRedirects().map((r) => r.source));
  for (const r of rows) {
    assert.ok(PAGES.includes(r.newPath), `${r.oldUrl} -> ${r.newPath} is not a page`);
    assert.ok(!sources.has(r.newPath), `${r.newPath} is itself redirected`);
  }
});

test("kept pages are kept, moved pages are 301s", () => {
  for (const r of rows) {
    if (r.action === "keep (same URL)") assert.equal(oldPath(r.oldUrl), r.newPath);
    else assert.equal(r.action, "301");
  }
  const map = new Map(loadRedirects().map((r) => [r.source, r.destination]));
  assert.equal(map.get("/menu-cedar-springs"), "/menu");
  assert.equal(map.get("/menus/brunch-menu"), "/menu/brunch");
  assert.equal(map.get("/items/the-chop"), "/menu");
  assert.equal(map.get("/items/dallas-martini"), "/menu/bar");
  assert.equal(map.get("/order-online"), "/order");
});
