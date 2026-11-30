import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Check } from "lucide-react";
import { SERVICES, SITE_META } from "@/data/site";
import { JsonLd, getBreadcrumbSchema } from "@/components/seo/JsonLd";
import { ContactSection } from "@/components/sections/ContactSection";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return SERVICES.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = SERVICES.find((s) => s.slug === slug);
  if (!service) return {};

  return {
    title: service.seoTitle.replace(" | Annamar Construction", ""),
    description: service.seoDescription,
    alternates: { canonical: `/services/${service.slug}` },
    openGraph: {
      title: service.seoTitle,
      description: service.seoDescription,
      url: `${SITE_META.baseUrl}/services/${service.slug}`,
      images: [{ url: service.image, alt: service.imageAlt }],
    },
  };
}

export default async function ServiceDetailPage({ params }: Props) {
  const { slug } = await params;
  const service = SERVICES.find((s) => s.slug === slug);
  if (!service) notFound();

  const otherServices = SERVICES.filter((s) => s.slug !== service.slug).slice(0, 3);

  return (
    <>
      <JsonLd
        data={getBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
          { name: service.title, path: `/services/${service.slug}` },
        ])}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: service.title,
          description: service.description,
          provider: {
            "@type": "GeneralContractor",
            name: "Annamar Construction",
            url: SITE_META.baseUrl,
          },
        }}
      />

      <section className="border-b border-[#8c8984]/20 bg-[#111210] pb-16 pt-36 text-[#f4f1ec] lg:pt-44">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 font-technical text-[11px] uppercase tracking-[0.22em] text-[#b89b72] hover:text-[#f4f1ec]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>All Services</span>
          </Link>

          <div className="mt-8 grid items-end gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="font-technical text-xs uppercase tracking-[0.26em] text-[#8c8984]">
                Discipline {service.index} — Proposed Service Scope
              </span>
              <h1 className="mt-3 font-display text-5xl font-light leading-[1.04] sm:text-6xl">
                {service.title}
              </h1>
              <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#f4f1ec]/80 sm:text-lg">
                {service.summary}
              </p>
            </div>
            <div className="border-l border-[#b89b72]/40 pl-5 lg:col-span-5">
              <span className="font-technical text-[10px] uppercase tracking-[0.22em] text-[#b89b72]">
                Structural &amp; Technical Focus
              </span>
              <p className="mt-2 text-sm leading-relaxed text-[#8c8984]">
                {service.structuralFocus}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#f4f1ec] py-20 text-[#111210] lg:py-28">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="grid items-start gap-12 lg:grid-cols-12">
            <div className="relative aspect-[4/3] w-full overflow-hidden border border-[#111210]/15 bg-[#191a17] lg:col-span-6">
              <Image
                src={service.image}
                alt={service.imageAlt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 48vw"
                className="object-cover"
              />
            </div>

            <div className="lg:col-span-6">
              <h2 className="font-display text-3xl font-light text-[#111210] sm:text-4xl">
                Execution Methodology
              </h2>
              <p className="mt-5 text-base leading-relaxed text-[#4f4d49]">
                {service.description}
              </p>

              <div className="mt-10 border-t border-[#111210]/15 pt-8">
                <h3 className="font-technical text-xs uppercase tracking-[0.22em] text-[#9a7f58]">
                  Key Scope Components
                </h3>
                <ul className="mt-5 space-y-3.5">
                  {service.deliverables.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm text-[#111210]">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#9a7f58]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <p className="mt-8 border-l-2 border-[#9a7f58] pl-4 text-xs leading-relaxed text-[#4f4d49]">
                Note: Service scopes are presented as proposed company offerings and will
                be confirmed upon owner verification.
              </p>
            </div>
          </div>

          {/* Related Disciplines */}
          <div className="mt-20 border-t border-[#111210]/15 pt-14">
            <h2 className="font-display text-3xl font-light text-[#111210]">
              Related Disciplines
            </h2>
            <div className="mt-8 grid gap-6 md:grid-cols-3">
              {otherServices.map((rel) => (
                <Link
                  key={rel.slug}
                  href={`/services/${rel.slug}`}
                  className="group border border-[#111210]/15 bg-[#eae5dc] p-6 transition-colors hover:border-[#9a7f58]"
                >
                  <span className="font-technical text-xs tracking-[0.22em] text-[#9a7f58]">
                    {rel.index}
                  </span>
                  <h3 className="mt-3 font-display text-2xl font-light text-[#111210]">
                    {rel.title}
                  </h3>
                  <span className="mt-4 inline-flex items-center gap-1.5 font-technical text-[10px] uppercase tracking-[0.2em] text-[#4f4d49] group-hover:text-[#111210]">
                    <span>Inspect Service</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <ContactSection />
    </>
  );
}
