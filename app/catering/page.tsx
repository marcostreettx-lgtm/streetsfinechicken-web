import type { Metadata } from "next";
import { social } from "@/lib/seo.ts";
import { SITE } from "@/data/site.ts";
import { cateringMenu } from "@/lib/toast.ts";
import { menuSchema } from "@/lib/schema.ts";
import { JsonLd } from "@/components/JsonLd.tsx";
import { MenuView } from "@/components/MenuView.tsx";
import { PageHero } from "@/components/PageHero.tsx";
import { SiteForm } from "@/components/SiteForm.tsx";

export const revalidate = 900;

export const metadata: Metadata = {
  title: "Fried Chicken Catering in Dallas",
  description: "Fried chicken catering in Dallas from Street's Fine Chicken: chicken packages with two sides and honey butter biscuits, bites by the dozen, sides and sweet tea.",
  alternates: { canonical: "/catering" },
  ...social("Fried Chicken Catering in Dallas", "Fried chicken catering in Dallas from Street's Fine Chicken: chicken packages with two sides and honey butter biscuits, bites by the dozen, sides and sweet tea.", "/catering"),
};

export default async function Page() {
  const { sections, source } = await cateringMenu();
  return (
    <>
      <PageHero
        title="Catering"
        intro="Feed the office, the party or the family with our famous scratch kitchen chicken, Southern sides and honey butter biscuits."
        art="wheat"
      />
      <section className="section">
        <div className="container" data-menu-source={source}>
          <div className="btn-row" style={{ marginBottom: "2rem" }}>
            <a className="btn btn-primary" href="#request">Request Catering</a>
            <a className="btn" href={SITE.phoneHref}>Call {SITE.phone}</a>
          </div>
          <MenuView sections={sections} />
        </div>
      </section>
      <section className="section section-tint" id="request">
        <div className="container split">
          <div>
            <p className="eyebrow">Plan your order</p>
            <h2>Request catering</h2>
            <p>Tell us about your event and we&rsquo;ll confirm your order, pickup time and total. For orders in the next 24 hours, please call us at <a href={SITE.phoneHref}>{SITE.phone}</a>.</p>
          </div>
          <SiteForm
            kind="catering"
            submit="Send Request"
            fields={[
              { name: "name", label: "Name", required: true },
              { name: "email", label: "Email", type: "email", required: true },
              { name: "phone", label: "Phone", type: "tel", required: true },
              { name: "event_date", label: "Event date", type: "date", required: true },
              { name: "pickup_time", label: "Pickup time", type: "time" },
              { name: "guests", label: "Number of guests", type: "number" },
              { name: "order", label: "What would you like?", type: "textarea", required: true, placeholder: "e.g. 2 French Fried Chicken – Mixed packages, a dozen Little Devils, a gallon of sweet tea" },
            ]}
          />
        </div>
      </section>
      <JsonLd data={menuSchema("Catering Menu", "/catering", sections)} />
    </>
  );
}
