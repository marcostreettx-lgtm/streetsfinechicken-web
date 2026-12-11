import type { Metadata } from "next";
import { social } from "@/lib/seo.ts";
import { MenuPage } from "@/components/MenuPage.tsx";

export const revalidate = 900;

export const metadata: Metadata = {
  title: "Bar Menu & Happy Hour",
  description: "Craft cocktails, Frozè, Texas beer and wine at Street's Fine Chicken in Oak Lawn, Dallas. Happy hour Monday to Friday, 2 to 6 pm, with $8 Dallas Martinis.",
  alternates: { canonical: "/menu/bar" },
  ...social("Bar Menu & Happy Hour", "Craft cocktails, Frozè, Texas beer and wine at Street's Fine Chicken in Oak Lawn, Dallas. Happy hour Monday to Friday, 2 to 6 pm, with $8 Dallas Martinis.", "/menu/bar"),
};

export default function Page() {
  return <MenuPage menu="bar" />;
}
