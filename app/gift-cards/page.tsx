import type { Metadata } from "next";
import { SITE } from "@/data/site.ts";
import { PageHero } from "@/components/PageHero.tsx";

export const metadata: Metadata = {
  title: "Gift Cards",
  description: "Buy a Street's Fine Chicken digital gift card or check your balance.",
  alternates: { canonical: "/gift-cards" },
};

export default function Page() {
  return (
    <>
      <PageHero title="Gift Cards" intro="Give the gift of fine chicken. Digital gift cards are sent by email and can be used in the restaurant or online." art="citrus" />
      <section className="section">
        <div className="container cards">
          <div className="card">
            <h2>Buy a gift card</h2>
            <p>Choose an amount, add a note and send it by email.</p>
            <a className="btn btn-primary" href={SITE.giftCardUrl}>Buy Digital Gift Cards</a>
          </div>
          <div className="card">
            <h2>Check your balance</h2>
            <p>Look up what&rsquo;s left on a Street&rsquo;s gift card.</p>
            <a className="btn" href={SITE.giftCardUrl}>Check Balance</a>
          </div>
        </div>
      </section>
    </>
  );
}
