import type { Metadata } from "next";
import { MenuPage } from "@/components/MenuPage.tsx";

export const revalidate = 900;

export const metadata: Metadata = {
  title: "Weekend Brunch",
  description: "Weekend brunch at Street's Fine Chicken in Dallas, Saturday and Sunday 10 am to 3 pm: chicken and waffles, chicken fried ribeye and eggs, mimosas and more.",
  alternates: { canonical: "/menu/brunch" },
};

export default function Page() {
  return <MenuPage menu="brunch" />;
}
