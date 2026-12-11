import type { Metadata } from "next";
import { social } from "@/lib/seo.ts";
import Link from "next/link";
import { SITE, withUtm } from "@/data/site.ts";
import { PageHero } from "@/components/PageHero.tsx";
import { OrderButton } from "@/components/OrderButton.tsx";

export const metadata: Metadata = {
  title: "Order Fried Chicken Online",
  description: "Order Street's Fine Chicken online for pickup from Cedar Springs Rd. in Oak Lawn, Dallas, or get Southern food and fried chicken delivered to your door.",
  alternates: { canonical: "/order" },
  ...social("Order Fried Chicken Online", "Order Street's Fine Chicken online for pickup from Cedar Springs Rd. in Oak Lawn, Dallas, or get Southern food and fried chicken delivered to your door.", "/order"),
};

export default function Page() {
  return (
    <>
      <PageHero title="Order Online" intro="Pickup straight from our kitchen on Cedar Springs Rd." art="rooster" />
      <section className="section">
        <div className="container cards">
          <div className="card">
            <h2>Pickup</h2>
            <p>Order and pay online, then pick up at {SITE.address.street}, {SITE.address.city}.</p>
            <OrderButton from="order-page">Order for Pickup</OrderButton>
          </div>
          {SITE.deliveryUrl ? (
            <div className="card">
              <h2>Delivery</h2>
              <p>Get Street&rsquo;s delivered to your door.</p>
              <a className="btn" href={withUtm(SITE.deliveryUrl, "order-page")}>Order Delivery</a>
            </div>
          ) : null}
          <div className="card">
            <h2>Catering</h2>
            <p>Chicken packages, bites by the dozen, sides and tea by the gallon.</p>
            <Link className="btn" href="/catering">Catering Menu</Link>
          </div>
        </div>
      </section>
    </>
  );
}
