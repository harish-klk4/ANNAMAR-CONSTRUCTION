import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd, getBreadcrumbSchema } from "@/components/seo/JsonLd";
import { CONTACT_CONFIG, SITE_META } from "@/data/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Privacy Policy outlining how Annamar Construction handles enquiry details submitted through this website.",
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <JsonLd
        data={getBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Privacy Policy", path: "/privacy-policy" },
        ])}
      />

      <section className="border-b border-[#8c8984]/20 bg-[#111210] pb-14 pt-36 text-[#f4f1ec] lg:pt-44">
        <div className="mx-auto max-w-4xl px-5 sm:px-8">
          <p className="font-technical text-[11px] uppercase tracking-[0.28em] text-[#b89b72]">
            Legal &amp; Data Handling
          </p>
          <h1 className="mt-4 font-display text-5xl font-light sm:text-6xl">
            Privacy Policy
          </h1>
        </div>
      </section>

      <section className="bg-[#f4f1ec] py-16 text-[#111210] lg:py-24">
        <div className="mx-auto max-w-4xl space-y-8 px-5 text-sm leading-relaxed text-[#4f4d49] sm:px-8 sm:text-base">
          <div>
            <h2 className="font-display text-2xl font-normal text-[#111210]">
              1. Information Collected via Project Enquiries
            </h2>
            <p className="mt-3">
              When you submit a project enquiry on {SITE_META.brandName}, we collect only
              the details you voluntarily provide: your name, phone number, email
              address, project type, site location, and project requirements.
            </p>
          </div>

          <div>
            <h2 className="font-display text-2xl font-normal text-[#111210]">
              2. How Enquiry Information Is Used
            </h2>
            <p className="mt-3">
              Submitted enquiry information is used solely to review your construction or
              architectural request, prepare preliminary consultations, and respond to
              your communication. We do not sell or lease client contact details to third
              parties.
            </p>
          </div>

          <div>
            <h2 className="font-display text-2xl font-normal text-[#111210]">
              3. Data Retention &amp; Contact
            </h2>
            <p className="mt-3">
              To request correction or deletion of enquiry records, please contact{" "}
              {CONTACT_CONFIG.email || "the Annamar Construction studio administrator"}{" "}
              once official contact channels are active, or reach out via our{" "}
              <Link href="/contact" className="text-[#111210] underline underline-offset-4">
                Contact page
              </Link>
              .
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
