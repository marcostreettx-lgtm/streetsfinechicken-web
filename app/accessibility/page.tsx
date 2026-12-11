import type { Metadata } from "next";
import { social } from "@/lib/seo.ts";
import { SITE } from "@/data/site.ts";
import { PageHero } from "@/components/PageHero.tsx";

export const metadata: Metadata = {
  title: "Website Accessibility",
  description: "Street's Fine Chicken in Oak Lawn, Dallas is committed to an accessible website. Contact us to report a problem or request an accommodation online.",
  alternates: { canonical: "/accessibility" },
  ...social("Website Accessibility", "Street's Fine Chicken in Oak Lawn, Dallas is committed to an accessible website. Contact us to report a problem or request an accommodation online.", "/accessibility"),
};

export default function Page() {
  return (
    <>
      <PageHero title="Website Accessibility" />
      <section className="section">
        <div className="container prose">
          <p>
            We are committed to making our website accessible to everyone, including individuals with disabilities. To report a
            problem or to request an accommodation to access online materials, information, resources, and/or services, please
            contact <a href={`mailto:${SITE.email}`}>{SITE.email}</a> or call <a href={SITE.phoneHref}>{SITE.phone}</a>.
          </p>
          <p>
            In your message, please include the web address (URL) and the specific problems you have encountered. We take your
            feedback seriously and will consider it as we evaluate ways to accommodate all of our customers and our overall
            accessibility policies. While we do not control third-party vendors, such as our online ordering and gift card
            providers, we strongly encourage them to provide content that is accessible and user-friendly.
          </p>
        </div>
      </section>
    </>
  );
}
