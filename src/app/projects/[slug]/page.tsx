import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Layers } from "lucide-react";
import { DEMO_PROJECTS, SITE_META } from "@/data/site";
import { JsonLd, getBreadcrumbSchema } from "@/components/seo/JsonLd";
import { ContactSection } from "@/components/sections/ContactSection";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return DEMO_PROJECTS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = DEMO_PROJECTS.find((p) => p.slug === slug);
  if (!project) return {};

  return {
    title: project.seoTitle.replace(" | Annamar Construction", ""),
    description: project.seoDescription,
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: {
      title: project.seoTitle,
      description: project.seoDescription,
      url: `${SITE_META.baseUrl}/projects/${project.slug}`,
      images: [{ url: project.image, alt: project.imageAlt }],
    },
  };
}

export default async function ProjectDetailPage({ params }: Props) {
  const { slug } = await params;
  const project = DEMO_PROJECTS.find((p) => p.slug === slug);
  if (!project) notFound();

  const moreProjects = DEMO_PROJECTS.filter((p) => p.slug !== project.slug);

  return (
    <>
      <JsonLd
        data={getBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Projects", path: "/projects" },
          { name: project.name, path: `/projects/${project.slug}` },
        ])}
      />

      <section className="border-b border-[#8c8984]/20 bg-[#111210] pb-16 pt-36 text-[#f4f1ec] lg:pt-44">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 font-technical text-[11px] uppercase tracking-[0.22em] text-[#b89b72] hover:text-[#f4f1ec]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Portfolio</span>
          </Link>

          <div className="mt-8 grid items-end gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <div className="inline-flex items-center gap-2 border border-[#b89b72]/50 bg-[#191a17] px-3 py-1">
                <span className="h-1.5 w-1.5 bg-[#b89b72]" />
                <span className="font-technical text-[10px] uppercase tracking-[0.22em] text-[#b89b72]">
                  Concept Demo — Illustrative Study
                </span>
              </div>
              <h1 className="mt-4 font-display text-5xl font-light leading-[1.03] sm:text-6xl">
                {project.name}
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#f4f1ec]/80 sm:text-lg">
                {project.summary}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-6 border-t border-[#8c8984]/25 pt-6 lg:col-span-4 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
              <div>
                <span className="block font-technical text-[10px] uppercase tracking-[0.22em] text-[#8c8984]">
                  Category
                </span>
                <span className="mt-1 block text-sm text-[#f4f1ec]">{project.category}</span>
              </div>
              <div>
                <span className="block font-technical text-[10px] uppercase tracking-[0.22em] text-[#8c8984]">
                  Status
                </span>
                <span className="mt-1 block text-sm text-[#f4f1ec]">
                  {project.completionYear}
                </span>
              </div>
              <div className="col-span-2">
                <span className="block font-technical text-[10px] uppercase tracking-[0.22em] text-[#8c8984]">
                  Location Context
                </span>
                <span className="mt-1 block text-sm text-[#f4f1ec]">{project.location}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#f4f1ec] py-20 text-[#111210] lg:py-28">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          {/* Lead Full-Width Concept Image */}
          <div className="relative aspect-[16/9] w-full overflow-hidden border border-[#111210]/15 bg-[#191a17]">
            <Image
              src={project.image}
              alt={project.imageAlt}
              fill
              priority
              sizes="95vw"
              className="object-cover"
            />
          </div>

          <div className="mt-14 grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <h2 className="font-display text-3xl font-light text-[#111210] sm:text-4xl">
                Architectural &amp; Structural Narrative
              </h2>
              <p className="mt-5 text-base leading-relaxed text-[#4f4d49]">
                {project.description}
              </p>

              <div className="mt-10 border-t border-[#111210]/15 pt-8">
                <h3 className="font-technical text-xs uppercase tracking-[0.22em] text-[#9a7f58]">
                  Structural &amp; Execution Highlights
                </h3>
                <ul className="mt-5 space-y-3">
                  {project.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-sm leading-relaxed text-[#111210]"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#9a7f58]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="border border-[#111210]/15 bg-[#eae5dc] p-7 sm:p-8">
                <div className="flex items-center gap-2 text-[#9a7f58]">
                  <Layers className="h-4 w-4" />
                  <span className="font-technical text-[11px] uppercase tracking-[0.22em]">
                    Material Specification
                  </span>
                </div>
                <ul className="mt-6 divide-y divide-[#111210]/12">
                  {project.materials.map((mat) => (
                    <li key={mat} className="py-3 text-sm text-[#111210]">
                      {mat}
                    </li>
                  ))}
                </ul>
                <p className="mt-6 border-l-2 border-[#9a7f58] pl-4 text-xs leading-relaxed text-[#4f4d49]">
                  Disclaimer: This showcase is an illustrative concept study and does not
                  represent a completed historical build by Annamar Construction.
                </p>
              </div>
            </div>
          </div>

          {/* More Concept Studies */}
          <div className="mt-20 border-t border-[#111210]/15 pt-14">
            <h2 className="font-display text-3xl font-light text-[#111210]">
              More Concept Studies
            </h2>
            <div className="mt-8 grid gap-6 md:grid-cols-3">
              {moreProjects.map((item) => (
                <Link
                  key={item.slug}
                  href={`/projects/${item.slug}`}
                  className="group border border-[#111210]/15 bg-[#eae5dc] transition-colors hover:border-[#9a7f58]"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#191a17]">
                    <Image
                      src={item.image}
                      alt={item.imageAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, 31vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="p-6">
                    <span className="font-technical text-[10px] uppercase tracking-[0.22em] text-[#9a7f58]">
                      Concept Demo — {item.category}
                    </span>
                    <h3 className="mt-2 font-display text-2xl font-light text-[#111210]">
                      {item.name}
                    </h3>
                    <span className="mt-4 inline-flex items-center gap-1.5 font-technical text-[10px] uppercase tracking-[0.2em] text-[#4f4d49] group-hover:text-[#111210]">
                      <span>View Study</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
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
