import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SERVICES, SITE_META } from "@/data/site";
import { JsonLd, getBreadcrumbSchema } from "@/components/seo/JsonLd";
import { CtaSection } from "@/components/sections/CtaSection";

export const metadata: Metadata = {
  title: "Building Construction & Architectural Services",
  description:
    "Explore residential construction, commercial construction, architectural design, structural engineering, interiors, renovation, planning, and turnkey services.",
  alternates: { canonical: "/services" },
  openGraph: {
    title: "Construction & Architectural Services | Annamar Construction",
    description:
      "Proposed residential, commercial, structural engineering, interior execution, and turnkey construction capabilities.",
    url: `${SITE_META.baseUrl}/services`,
  },
};

export default function ServicesPage() {
  return (
    <>
      <JsonLd
        data={getBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
        ])}
      />

      <section className="border-b border-[#8c8984]/20 bg-[#111210] pb-16 pt-36 text-[#f4f1ec] lg:pt-44">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <p className="font-technical text-[11px] uppercase tracking-[0.28em] text-[#b89b72]">
            Home / Services
          </p>
          <h1 className="mt-4 max-w-4xl font-display text-5xl font-light leading-[1.03] sm:text-6xl lg:text-7xl">
            Integrated Design, Engineering &amp; Building Services.
          </h1>
          <p className="mt-6 max-w-2xl text-sm leading-relaxed text-[#8c8984] sm:text-base">
            Every discipline below is structured around transparent estimation, buildable
            engineering, and refined material finishes. Service lines represent proposed
            capabilities pending final verification by Annamar Construction leadership.
          </p>
        </div>
      </section>

      <section className="bg-[#f4f1ec] py-20 text-[#111210] lg:py-28">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="grid gap-10 md:grid-cols-2">
            {SERVICES.map((service) => (
              <article
                key={service.id}
                className="group flex flex-col justify-between border border-[#111210]/15 bg-[#eae5dc] transition-colors hover:border-[#9a7f58]"
              >
                <Link href={`/services/${service.slug}`} className="block">
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#191a17]">
                    <Image
                      src={service.image}
                      alt={service.imageAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, 48vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="p-7 sm:p-8">
                    <div className="flex items-center justify-between">
                      <span className="font-technical text-xs tracking-[0.24em] text-[#9a7f58]">
                        {service.index}
                      </span>
                      <span className="font-technical text-[10px] uppercase tracking-[0.2em] text-[#4f4d49]">
                        {service.shortTitle}
                      </span>
                    </div>
                    <h2 className="mt-3 font-display text-3xl font-light text-[#111210]">
                      {service.title}
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed text-[#4f4d49]">
                      {service.summary}
                    </p>
                    <div className="mt-6 inline-flex items-center gap-2 font-technical text-[11px] uppercase tracking-[0.2em] text-[#111210] group-hover:text-[#9a7f58]">
                      <span>Inspect Scope</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </div>
                  </div>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CtaSection />
    </>
  );
}
