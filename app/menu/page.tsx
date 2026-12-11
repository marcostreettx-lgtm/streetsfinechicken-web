import type { Metadata } from "next";
import { social } from "@/lib/seo.ts";
import { MenuPage } from "@/components/MenuPage.tsx";

export const revalidate = 900; // re-read Toast every 15 minutes

export const metadata: Metadata = {
  title: "Fried Chicken & Southern Food Menu",
  description: "Street's Fine Chicken menu in Oak Lawn, Dallas: French fried chicken, jumbo tenders, chicken fried ribeye, bowls of comfort and scratch-made Southern sides.",
  alternates: { canonical: "/menu" },
  ...social("Fried Chicken & Southern Food Menu", "Street's Fine Chicken menu in Oak Lawn, Dallas: French fried chicken, jumbo tenders, chicken fried ribeye, bowls of comfort and scratch-made Southern sides.", "/menu"),
};

export default function Page() {
  return <MenuPage menu="food" />;
}
