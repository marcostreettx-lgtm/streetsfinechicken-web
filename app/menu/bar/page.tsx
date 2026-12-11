import type { Metadata } from "next";
import { MenuPage } from "@/components/MenuPage.tsx";

export const revalidate = 900;

export const metadata: Metadata = {
  title: "Bar Menu",
  description: "Craft cocktails, Frozè, Texas beer and wine at Street's Fine Chicken in Dallas. Happy hour Monday to Friday, 2 to 6 pm.",
  alternates: { canonical: "/menu/bar" },
};

export default function Page() {
  return <MenuPage menu="bar" />;
}
