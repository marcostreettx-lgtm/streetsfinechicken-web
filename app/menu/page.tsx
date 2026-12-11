import type { Metadata } from "next";
import { MenuPage } from "@/components/MenuPage.tsx";

export const revalidate = 900; // re-read Toast every 15 minutes

export const metadata: Metadata = {
  title: "Menu",
  description: "Street's Fine Chicken menu in Dallas: French fried chicken, chicken fried ribeye, bowls of comfort, sandwiches, salads and Southern sides.",
  alternates: { canonical: "/menu" },
};

export default function Page() {
  return <MenuPage menu="food" />;
}
