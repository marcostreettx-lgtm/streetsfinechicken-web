import type { Metadata } from "next";
import { social } from "@/lib/seo.ts";
import { PageHero } from "@/components/PageHero.tsx";
import { SiteForm } from "@/components/SiteForm.tsx";

export const metadata: Metadata = {
  title: "Careers: Restaurant Jobs in Dallas",
  description: "Restaurant jobs in Dallas at Street's Fine Chicken on Cedar Springs Rd. in Oak Lawn: kitchen, front of house and bar. Send us your resume to apply today.",
  alternates: { canonical: "/hiring" },
  ...social("Careers: Restaurant Jobs in Dallas", "Restaurant jobs in Dallas at Street's Fine Chicken on Cedar Springs Rd. in Oak Lawn: kitchen, front of house and bar. Send us your resume to apply today.", "/hiring"),
};

export default function Page() {
  return (
    <>
      <PageHero title="Join Our Team" art="wheat" />
      <section className="section">
        <div className="container split">
          <div className="prose">
            <p className="lead">
              Street&rsquo;s Fine Chicken is an equal opportunity employer and we are proud to have young people from the community
              working their very first jobs in our restaurant. We hope to promote many of them to managers and owners.
            </p>
            <p>
              Thank you for your interest in joining our team. Please send your information and a copy of your resume, and we&rsquo;ll
              be in touch. You&rsquo;re also welcome to stop by the restaurant.
            </p>
          </div>
          <SiteForm
            kind="careers"
            submit="Send Application"
            fields={[
              { name: "name", label: "Name", required: true },
              { name: "email", label: "Email", type: "email", required: true },
              { name: "phone", label: "Phone", type: "tel" },
              { name: "position", label: "Position", type: "select", options: ["Kitchen", "Front of house", "Bar", "Management", "Any"] },
              { name: "message", label: "Tell us about yourself", type: "textarea", required: true },
              { name: "resume", label: "Resume (PDF, Word or photo, up to 5 MB)", type: "file", accept: ".pdf,.doc,.docx,.jpg,.jpeg,.png", wide: true },
            ]}
          />
        </div>
      </section>
    </>
  );
}
