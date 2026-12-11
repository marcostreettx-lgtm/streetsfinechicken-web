import type { Metadata } from "next";
import { social } from "@/lib/seo.ts";
import { SITE } from "@/data/site.ts";
import { Hours } from "@/components/Hours.tsx";
import { PageHero } from "@/components/PageHero.tsx";
import { SiteForm } from "@/components/SiteForm.tsx";
import { MAP_EMBED } from "@/lib/map.ts";

export const metadata: Metadata = {
  title: "Contact, Hours & Directions",
  description: "Street's Fine Chicken is at 3857 Cedar Springs Rd. in Oak Lawn, Dallas, TX 75219. Hours, directions, phone number and a contact form for questions.",
  alternates: { canonical: "/contact" },
  ...social("Contact, Hours & Directions", "Street's Fine Chicken is at 3857 Cedar Springs Rd. in Oak Lawn, Dallas, TX 75219. Hours, directions, phone number and a contact form for questions.", "/contact"),
};

export default function Page() {
  return (
    <>
      <PageHero title="Contact Us" intro="Please use our form to send us a message and we'll be in touch shortly." art="peppers" />
      <section className="section">
        <div className="container split">
          <SiteForm
            kind="contact"
            fields={[
              { name: "name", label: "Name", required: true },
              { name: "email", label: "Email", type: "email", required: true },
              { name: "phone", label: "Phone", type: "tel", wide: true },
              { name: "message", label: "Message", type: "textarea", required: true },
            ]}
          />
          <div className="visit-card">
            <h2>Cedar Springs</h2>
            <p>
              <a href={SITE.mapsUrl}>
                {SITE.address.street}
                <br />
                {SITE.address.city}, {SITE.address.region} {SITE.address.postalCode}
              </a>
            </p>
            <p>
              <a href={SITE.phoneHref}>{SITE.phone}</a>
              <br />
              <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
            </p>
            <Hours />
          </div>
        </div>
        <div className="container" style={{ marginTop: "2.5rem" }}>
          <iframe className="map-frame" style={{ aspectRatio: "16 / 7" }} title="Map to Street's Fine Chicken on Cedar Springs Rd." src={MAP_EMBED} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
        </div>
      </section>
    </>
  );
}
