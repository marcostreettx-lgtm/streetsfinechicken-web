import Link from "next/link";
import { SITE } from "@/data/site.ts";
import { OrderButton } from "./OrderButton.tsx";

/** Phones only: Order and Call stay at the bottom of the screen. */
export function StickyOrderBar() {
  return (
    <div className="sticky-order" role="region" aria-label="Quick actions">
      <a className="btn btn-outline" href={SITE.phoneHref}>Call</a>
      <Link className="btn btn-outline" href="/menu">Menu</Link>
      <OrderButton from="sticky-bar" />
    </div>
  );
}
