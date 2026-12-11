import { readFileSync } from "node:fs";
import { join } from "node:path";

/** Old Popmenu origin. Paths are matched without it. */
export const OLD_ORIGIN = "https://www.streetsfinechicken.com";

export interface RedirectRow {
  oldUrl: string;
  oldPageType: string;
  newPath: string;
  action: string;
  notes: string;
}

export interface Redirect {
  source: string;
  destination: string;
}

/** Minimal RFC 4180 CSV parser (quoted fields, escaped quotes, commas in quotes). */
export function parseCsv(text: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let field = "";
  let inQuotes = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (inQuotes) {
      if (c === '"' && text[i + 1] === '"') {
        field += '"';
        i++;
      } else if (c === '"') {
        inQuotes = false;
      } else {
        field += c;
      }
    } else if (c === '"') {
      inQuotes = true;
    } else if (c === ",") {
      row.push(field);
      field = "";
    } else if (c === "\n" || c === "\r") {
      if (c === "\r" && text[i + 1] === "\n") i++;
      row.push(field);
      if (row.some((f) => f !== "")) rows.push(row);
      row = [];
      field = "";
    } else {
      field += c;
    }
  }
  row.push(field);
  if (row.some((f) => f !== "")) rows.push(row);
  return rows;
}

export function readRedirectMap(csvPath = join(process.cwd(), "docs", "redirect-map.csv")): RedirectRow[] {
  const [header, ...rows] = parseCsv(readFileSync(csvPath, "utf8"));
  const idx = (name: string) => {
    const i = header.indexOf(name);
    if (i < 0) throw new Error(`redirect-map.csv is missing the "${name}" column`);
    return i;
  };
  const cols = {
    oldUrl: idx("old_url"),
    oldPageType: idx("old_page_type"),
    newPath: idx("new_path"),
    action: idx("action"),
    notes: idx("notes"),
  };
  return rows.map((r) => ({
    oldUrl: r[cols.oldUrl],
    oldPageType: r[cols.oldPageType],
    newPath: r[cols.newPath],
    action: r[cols.action],
    notes: r[cols.notes],
  }));
}

export function oldPath(oldUrl: string): string {
  const p = oldUrl.replace(OLD_ORIGIN, "").replace(/\/+$/, "");
  return p === "" ? "/" : p;
}

/** The 301 rules the site serves. Rows whose action is "keep (same URL)" need no rule. */
export function loadRedirects(csvPath?: string): Redirect[] {
  const seen = new Map<string, string>();
  for (const row of readRedirectMap(csvPath)) {
    if (row.action !== "301") continue;
    const source = oldPath(row.oldUrl);
    if (!row.newPath) throw new Error(`No new_path for ${row.oldUrl}`);
    const prev = seen.get(source);
    if (prev && prev !== row.newPath) {
      throw new Error(`Conflicting redirects for ${source}: ${prev} vs ${row.newPath}`);
    }
    seen.set(source, row.newPath);
  }
  return [...seen].map(([source, destination]) => ({ source, destination }));
}
