import { NextResponse } from "next/server";
import { menuOutline } from "@/lib/toast.ts";

/**
 * Shows which Toast menus exist and which site page each one feeds (names only, no prices).
 * For checking the setup after the Toast keys are added. Answers on preview deployments
 * and local development only, never on the live site.
 */
export const dynamic = "force-dynamic";

export async function GET() {
  if (process.env.VERCEL_ENV === "production") return new NextResponse("Not found", { status: 404 });
  return NextResponse.json(await menuOutline());
}
