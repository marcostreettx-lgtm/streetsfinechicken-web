import type { Metadata } from "next";
import { social } from "@/lib/seo.ts";
import { MenuPage } from "@/components/MenuPage.tsx";

export const revalidate = 900;

export const metadata: Metadata = {
  title: "Weekend Brunch in Oak Lawn",
  description: "Weekend brunch in Oak Lawn, Dallas, Saturday and Sunday 10 am to 3 pm: chicken and waffles, chicken fried ribeye and eggs, the Show Bird and mimosa carafes.",
  alternates: { canonical: "/menu/brunch" },
  ...social("Weekend Brunch in Oak Lawn", "Weekend brunch in Oak Lawn, Dallas, Saturday and Sunday 10 am to 3 pm: chicken and waffles, chicken fried ribeye and eggs, the Show Bird and mimosa carafes.", "/menu/brunch"),
};

export default function Page() {
  return <MenuPage menu="brunch" />;
}
