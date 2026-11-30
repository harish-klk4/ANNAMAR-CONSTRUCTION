"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { DEMO_PROJECTS, ProjectCategory } from "@/data/site";

const CATEGORIES: ("All" | ProjectCategory)[] = [
  "All",
  "Residential",
  "Commercial",
  "Interior",
  "Renovation",
];

function TiltProjectCard({
  project,
  featured = false,
}: {
  project: (typeof DEMO_PROJECTS)[number];
  featured?: boolean;
}) {
  const prefersReduced = useReducedMotion();
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const cardRef = useRef<HTMLDivElement>(null);

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReduced || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -y * 6, ry: x * 6 });
  };

  return (
    <div
      ref={cardRef}
      onPointerMove={onMove}
      onPointerLeave={() => setTilt({ rx: 0, ry: 0 })}
      style={{ perspective: "1100px" }}
      className={featured ? "w-full" : "w-[84vw] shrink-0 snap-start sm:w-[440px] lg:w-[540px]"}
    >
      <motion.article
        animate={{ rotateX: tilt.rx, rotateY: tilt.ry }}
        transition={{ type: "spring", stiffness: 190, damping: 22 }}
        className="group relative border border-[#111210]/15 bg-[#eae5dc] transition-colors duration-300 hover:border-[#9a7f58]"
      >
        <Link href={`/projects/${project.slug}`} className="block">
          <div
            className={`relative w-full overflow-hidden bg-[#191a17] ${
              featured ? "aspect-[16/9] lg:aspect-[21/10]" : "aspect-[16/10]"
            }`}
          >
            <Image
              src={project.image}
              alt={project.imageAlt}
              fill
              sizes={featured ? "95vw" : "(max-width: 768px) 84vw, 540px"}
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#111210]/70 via-transparent to-transparent" />

            {/* Top Left Concept Demo Tag */}
            <div className="absolute left-4 top-4 flex items-center gap-2 border border-[#f4f1ec]/25 bg-[#111210]/80 px-3 py-1 backdrop-blur-sm">
              <span className="h-1.5 w-1.5 bg-[#b89b72]" />
              <span className="font-technical text-[10px] uppercase tracking-[0.2em] text-[#f4f1ec]">
                Concept Demo
              </span>
            </div>

            {/* Bottom Overlay Category */}
            <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-[#f4f1ec]">
              <span className="font-technical text-[10px] uppercase tracking-[0.24em] text-[#b89b72]">
                {project.index} / {project.category}
              </span>
              <span className="font-technical text-[10px] uppercase tracking-[0.18em] text-[#f4f1ec]/80">
                {project.completionYear}
              </span>
            </div>
          </div>

          <div className="p-6 sm:p-8">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-technical text-[10px] uppercase tracking-[0.2em] text-[#4f4d49]">
                  {project.location}
                </p>
                <h3 className="mt-2 font-display text-2xl font-light text-[#111210] transition-colors group-hover:text-[#9a7f58] sm:text-3xl">
                  {project.name}
                </h3>
              </div>
              <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-[#111210]/20 text-[#111210] transition-all duration-300 group-hover:border-[#9a7f58] group-hover:bg-[#111210] group-hover:text-[#b89b72]">
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </div>

            <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-[#4f4d49]">
              {project.summary}
            </p>
          </div>
        </Link>
      </motion.article>
    </div>
  );
}

export function ProjectsSection() {
  const [selectedCategory, setSelectedCategory] = useState<"All" | ProjectCategory>("All");
  const trackRef = useRef<HTMLDivElement>(null);

  const filtered =
    selectedCategory === "All"
      ? DEMO_PROJECTS
      : DEMO_PROJECTS.filter((p) => p.category === selectedCategory);

  const leadProject = filtered[0];
  const horizontalProjects = filtered.slice(1);

  const scrollTrack = (dir: -1 | 1) => {
    if (!trackRef.current) return;
    trackRef.current.scrollBy({ left: dir * 480, behavior: "smooth" });
  };

  return (
    <section
      id="projects"
      className="relative bg-[#f4f1ec] py-24 text-[#111210] lg:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Header + Category Filter */}
        <div className="flex flex-col justify-between gap-8 border-b border-[#111210]/15 pb-10 lg:flex-row lg:items-end">
          <div>
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-[#9a7f58]" />
              <span className="font-technical text-[11px] uppercase tracking-[0.28em] text-[#9a7f58]">
                Illustrative Architectural Portfolio
              </span>
            </div>
            <h2 className="mt-4 font-display text-4xl font-light leading-tight text-[#111210] sm:text-5xl">
              Featured Concept Projects
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#4f4d49]">
              The architectural studies below are clearly labeled concept demonstrations
              illustrating residential, commercial, interior, and renovation craft until
              completed Annamar Construction project records are published.
            </p>
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter projects by category">
            {CATEGORIES.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`border px-4 py-2 font-technical text-[11px] uppercase tracking-[0.18em] transition-colors ${
                    active
                      ? "border-[#111210] bg-[#111210] text-[#f4f1ec]"
                      : "border-[#111210]/20 bg-transparent text-[#4f4d49] hover:border-[#9a7f58] hover:text-[#111210]"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetrical Lead Full-Width Showcase */}
        {leadProject && (
          <div className="mt-12">
            <TiltProjectCard project={leadProject} featured />
          </div>
        )}

        {/* Smooth Horizontal Scroll Showcase for Remaining Studies */}
        {horizontalProjects.length > 0 && (
          <div className="mt-12">
            <div className="mb-5 flex items-center justify-between">
              <span className="font-technical text-[11px] uppercase tracking-[0.22em] text-[#4f4d49]">
                Horizontal Gallery — Concept Studies
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => scrollTrack(-1)}
                  aria-label="Scroll projects left"
                  className="flex h-9 w-9 items-center justify-center border border-[#111210]/20 text-[#111210] transition-colors hover:border-[#111210] hover:bg-[#111210] hover:text-[#f4f1ec]"
                >
                  <ArrowLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollTrack(1)}
                  aria-label="Scroll projects right"
                  className="flex h-9 w-9 items-center justify-center border border-[#111210]/20 text-[#111210] transition-colors hover:border-[#111210] hover:bg-[#111210] hover:text-[#f4f1ec]"
                >
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div
              ref={trackRef}
              className="flex snap-x snap-mandatory gap-6 overflow-x-auto pb-4 [scrollbar-width:thin]"
            >
              {horizontalProjects.map((project) => (
                <TiltProjectCard key={project.id} project={project} />
              ))}
            </div>
          </div>
        )}

        <div className="mt-10 flex justify-end">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 border-b border-[#111210] pb-1 font-technical text-[11px] uppercase tracking-[0.22em] text-[#111210] transition-colors hover:border-[#9a7f58] hover:text-[#9a7f58]"
          >
            <span>Open Full Portfolio Index</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
