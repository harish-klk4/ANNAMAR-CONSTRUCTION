import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { AboutSection } from "@/components/sections/AboutSection";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { WhyChooseSection } from "@/components/sections/WhyChooseSection";
import { JsonLd, getBreadcrumbSchema } from "@/components/seo/JsonLd";
import { SITE_META } from "@/data/site";

export const metadata: Metadata = {
  title: "About Annamar Construction",
  description:
    "Learn how Annamar Construction unites thoughtful planning, structural precision, and disciplined execution from concept to project completion.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "About Annamar Construction | Building With Purpose",
    description:
      "At Annamar Construction, every structure begins with a vision and becomes meaningful through thoughtful planning, craftsmanship, and professional execution.",
    url: `${SITE_META.baseUrl}/about`,
  },
};

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={getBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "About", path: "/about" },
        ])}
      />

      <section className="border-b border-[#8c8984]/20 bg-[#111210] pb-16 pt-36 text-[#f4f1ec] lg:pt-44">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <p className="font-technical text-[11px] uppercase tracking-[0.28em] text-[#b89b72]">
            Home / About
          </p>
          <h1 className="mt-4 max-w-4xl font-display text-5xl font-light leading-[1.03] sm:text-6xl lg:text-7xl">
            Purposeful Architecture. Disciplined Construction.
          </h1>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 border border-[#b89b72] bg-[#b89b72] px-6 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#111210] transition-colors hover:bg-[#cbb089]"
            >
              <span>Explore Concept Projects</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 border border-[#f4f1ec]/30 px-6 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#f4f1ec] transition-colors hover:border-[#b89b72]"
            >
              <span>Discuss Your Vision</span>
            </Link>
          </div>
        </div>
      </section>

      <AboutSection />
      <ProcessSection />
      <WhyChooseSection />
    </>
  );
}
