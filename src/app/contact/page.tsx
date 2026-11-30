import type { Metadata } from "next";
import { ContactSection } from "@/components/sections/ContactSection";
import { JsonLd, getBreadcrumbSchema } from "@/components/seo/JsonLd";
import { SITE_META } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact Annamar Construction",
  description:
    "Submit a residential, commercial, architectural, or turnkey construction enquiry to Annamar Construction.",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "Contact Annamar Construction | Start Your Project",
    description:
      "Discuss your upcoming residential or commercial construction project with Annamar Construction.",
    url: `${SITE_META.baseUrl}/contact`,
  },
};

export default function ContactPage() {
  return (
    <>
      <JsonLd
        data={getBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Contact", path: "/contact" },
        ])}
      />

      <section className="border-b border-[#8c8984]/20 bg-[#111210] pb-14 pt-36 text-[#f4f1ec] lg:pt-44">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <p className="font-technical text-[11px] uppercase tracking-[0.28em] text-[#b89b72]">
            Home / Contact
          </p>
          <h1 className="mt-4 max-w-3xl font-display text-5xl font-light leading-[1.03] sm:text-6xl">
            Start Your Construction Conversation.
          </h1>
        </div>
      </section>

      <ContactSection />
    </>
  );
}
