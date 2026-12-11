import Link from "next/link";
import { PageHero } from "@/components/PageHero.tsx";
import { OrderButton } from "@/components/OrderButton.tsx";

export default function NotFound() {
  return (
    <>
      <PageHero title="Page not found" intro="This page flew the coop. Try one of these instead." />
      <section className="section">
        <div className="container btn-row">
          <Link className="btn" href="/">Home</Link>
          <Link className="btn" href="/menu">Menu</Link>
          <OrderButton from="404" />
        </div>
      </section>
    </>
  );
}
