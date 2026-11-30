"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import { SERVICES } from "@/data/site";

export function ServicesSection() {
  const prefersReduced = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [expandedIndex, setExpandedIndex] = useState<number | null>(0);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const frameRef = useRef<HTMLDivElement>(null);

  const activeService = SERVICES[activeIndex];

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReduced || !frameRef.current) return;
    const rect = frameRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -y * 7, ry: x * 9 });
  };

  const resetTilt = () => setTilt({ rx: 0, ry: 0 });

  return (
    <section
      id="services"
      className="relative border-t border-[#8c8984]/20 bg-[#151614] py-24 text-[#f4f1ec] lg:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-[#8c8984]/20 pb-10 lg:flex-row lg:items-end">
          <div>
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-[#b89b72]" />
              <span className="font-technical text-[11px] uppercase tracking-[0.28em] text-[#b89b72]">
                Architectural &amp; Construction Capabilities
              </span>
            </div>
            <h2 className="mt-4 font-display text-4xl font-light leading-tight text-[#f4f1ec] sm:text-5xl">
              Our Services
            </h2>
          </div>

          <div className="max-w-md space-y-3">
            <p className="text-sm leading-relaxed text-[#8c8984]">
              Integrated residential, commercial, structural, and interior execution
              disciplines structured for clear coordination from early concept to final
              handover.
            </p>
            <p className="font-technical text-[10px] uppercase tracking-[0.16em] text-[#b89b72]/85">
              Proposed Service Scope — Subject to Final Owner Verification
            </p>
          </div>
        </div>

        {/* Interactive Split Presentation */}
        <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left: Interactive 01–08 Service Index + Expandable Details */}
          <div className="divide-y divide-[#8c8984]/20 border-y border-[#8c8984]/20 lg:col-span-6">
            {SERVICES.map((service, idx) => {
              const isActive = idx === activeIndex;
              const isExpanded = idx === expandedIndex;

              return (
                <div
                  key={service.id}
                  onMouseEnter={() => setActiveIndex(idx)}
                  className={`transition-colors duration-300 ${
                    isActive ? "bg-[#1b1c19]" : "bg-transparent hover:bg-[#181916]"
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={isExpanded}
                    onClick={() => {
                      setActiveIndex(idx);
                      setExpandedIndex(isExpanded ? null : idx);
                    }}
                    className="flex w-full items-center justify-between gap-4 px-4 py-5 text-left sm:px-5"
                  >
                    <div className="flex items-baseline gap-4 sm:gap-6">
                      <span
                        className={`font-technical text-xs tracking-[0.2em] transition-colors ${
                          isActive ? "text-[#b89b72]" : "text-[#8c8984]"
                        }`}
                      >
                        {service.index}
                      </span>
                      <span className="font-display text-2xl font-light tracking-wide text-[#f4f1ec] sm:text-[1.7rem]">
                        {service.title}
                      </span>
                    </div>

                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-[#b89b72] transition-transform duration-300 ${
                        isExpanded ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isExpanded && (
                      <motion.div
                        initial={prefersReduced ? false : { height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={prefersReduced ? { opacity: 0 } : { height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="px-4 pb-6 pt-1 sm:px-5 sm:pl-14">
                          <p className="text-sm leading-relaxed text-[#f4f1ec]/80">
                            {service.summary}
                          </p>
                          <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                            {service.deliverables.map((item) => (
                              <li
                                key={item}
                                className="flex items-start gap-2 text-xs text-[#8c8984]"
                              >
                                <span className="mt-1.5 h-1 w-1 shrink-0 bg-[#b89b72]" />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>

                          {/* Mobile Inline Image Preview */}
                          <div className="relative mt-5 aspect-[4/3] w-full overflow-hidden border border-[#8c8984]/25 lg:hidden">
                            <Image
                              src={service.image}
                              alt={service.imageAlt}
                              fill
                              sizes="100vw"
                              className="object-cover"
                            />
                          </div>

                          <div className="mt-5 flex items-center justify-between border-t border-[#8c8984]/15 pt-4">
                            <span className="font-technical text-[10px] uppercase tracking-[0.18em] text-[#8c8984]">
                              {service.shortTitle} Discipline
                            </span>
                            <Link
                              href={`/services/${service.slug}`}
                              className="inline-flex items-center gap-1.5 font-technical text-[11px] uppercase tracking-[0.18em] text-[#b89b72] transition-colors hover:text-[#f4f1ec]"
                            >
                              <span>Service Details</span>
                              <ArrowUpRight className="h-3.5 w-3.5" />
                            </Link>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          {/* Right: 3D Perspective Architectural Showcase Frame (Desktop) */}
          <div className="hidden lg:col-span-6 lg:block">
            <div className="sticky top-28">
              <div
                ref={frameRef}
                onPointerMove={handlePointerMove}
                onPointerLeave={resetTilt}
                style={{ perspective: "1200px" }}
                className="relative"
              >
                <motion.div
                  animate={{
                    rotateX: tilt.rx,
                    rotateY: tilt.ry,
                  }}
                  transition={{ type: "spring", stiffness: 180, damping: 22 }}
                  style={{ transformStyle: "preserve-3d" }}
                  className="relative border border-[#8c8984]/25 bg-[#111210] p-4"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#191a17]">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={activeService.slug}
                        initial={prefersReduced ? false : { opacity: 0, scale: 1.04 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 0.98 }}
                        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                        className="absolute inset-0"
                      >
                        <Image
                          src={activeService.image}
                          alt={activeService.imageAlt}
                          fill
                          sizes="46vw"
                          className="object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#111210]/85 via-transparent to-transparent" />
                      </motion.div>
                    </AnimatePresence>

                    {/* Floating 3D Depth Architectural Caption */}
                    <div
                      style={{ transform: "translateZ(26px)" }}
                      className="pointer-events-none absolute inset-x-6 bottom-6 flex items-end justify-between gap-4"
                    >
                      <div>
                        <span className="font-technical text-[10px] uppercase tracking-[0.26em] text-[#b89b72]">
                          Discipline {activeService.index}
                        </span>
                        <h3 className="mt-1 font-display text-3xl font-light text-[#f4f1ec]">
                          {activeService.title}
                        </h3>
                      </div>
                    </div>
                  </div>

                  {/* Below Image Structural Focus & Link */}
                  <div className="mt-5 flex items-center justify-between gap-6 border-t border-[#8c8984]/20 pt-4">
                    <div>
                      <span className="block font-technical text-[10px] uppercase tracking-[0.22em] text-[#8c8984]">
                        Technical Focus
                      </span>
                      <p className="mt-1 text-xs leading-relaxed text-[#f4f1ec]/85">
                        {activeService.structuralFocus}
                      </p>
                    </div>
                    <Link
                      href={`/services/${activeService.slug}`}
                      className="inline-flex shrink-0 items-center gap-2 border border-[#b89b72]/60 px-4 py-2.5 font-technical text-[10px] uppercase tracking-[0.2em] text-[#b89b72] transition-colors hover:bg-[#b89b72] hover:text-[#111210]"
                    >
                      <span>Explore</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
        </div>

        {/* All Services Directory Link */}
        <div className="mt-12 flex justify-end">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 border-b border-[#b89b72]/60 pb-1 font-technical text-[11px] uppercase tracking-[0.22em] text-[#b89b72] transition-colors hover:border-[#f4f1ec] hover:text-[#f4f1ec]"
          >
            <span>View Full Services Index</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
