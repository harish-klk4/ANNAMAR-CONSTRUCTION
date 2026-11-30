import type { Metadata } from "next";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { CtaSection } from "@/components/sections/CtaSection";
import { JsonLd, getBreadcrumbSchema } from "@/components/seo/JsonLd";
import { SITE_META } from "@/data/site";

export const metadata: Metadata = {
  title: "Featured Concept Projects & Architectural Portfolio",
  description:
    "Browse illustrative residential, commercial, interior, and renovation architectural concept studies prepared for Annamar Construction.",
  alternates: { canonical: "/projects" },
  openGraph: {
    title: "Architectural Portfolio & Concept Studies | Annamar Construction",
    description:
      "Illustrative concept portfolio demonstrating residential, commercial, interior, and structural renovation capabilities.",
    url: `${SITE_META.baseUrl}/projects`,
  },
};

export default function ProjectsPage() {
  return (
    <>
      <JsonLd
        data={getBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Projects", path: "/projects" },
        ])}
      />

      <section className="border-b border-[#8c8984]/20 bg-[#111210] pb-16 pt-36 text-[#f4f1ec] lg:pt-44">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <p className="font-technical text-[11px] uppercase tracking-[0.28em] text-[#b89b72]">
            Home / Projects
          </p>
          <h1 className="mt-4 max-w-4xl font-display text-5xl font-light leading-[1.03] sm:text-6xl lg:text-7xl">
            Architectural Studies &amp; Concept Portfolio.
          </h1>
          <p className="mt-6 max-w-2xl text-sm leading-relaxed text-[#8c8984] sm:text-base">
            All featured projects below are clearly designated concept demonstrations
            illustrating our design and construction language until completed project
            case studies are provided by Annamar Construction.
          </p>
        </div>
      </section>

      <ProjectsSection />
      <CtaSection />
    </>
  );
}
