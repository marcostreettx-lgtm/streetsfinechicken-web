import { NextResponse } from "next/server";
import { menuOutline } from "@/lib/toast.ts";

/**
 * Shows whether Toast is connected: which Toast menus exist and which site page each one
 * feeds (menu and group names only, no prices, no keys). Open /api/toast-menu after adding
 * the Toast keys in Vercel to check the setup. Kept out of search results.
 */
export const dynamic = "force-dynamic";

export async function GET() {
  return NextResponse.json(await menuOutline(), { headers: { "X-Robots-Tag": "noindex", "Cache-Control": "no-store" } });
}
