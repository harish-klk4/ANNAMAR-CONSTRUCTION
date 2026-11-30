"use client";

import React from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { SITE_META } from "@/data/site";

const AboutMaquetteCanvas = dynamic(
  () =>
    import("@/components/three/AboutMaquetteCanvas").then(
      (mod) => mod.AboutMaquetteCanvas
    ),
  { ssr: false }
);

export function AboutSection() {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="about"
      className="blueprint-grid-light relative bg-[#f4f1ec] py-24 text-[#111210] lg:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid items-stretch gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Architectural Photography with Clip Reveal */}
          <div className="lg:col-span-6">
            <motion.div
              initial={
                prefersReduced
                  ? false
                  : { clipPath: "inset(10% 0% 10% 0%)", opacity: 0.4 }
              }
              whileInView={{ clipPath: "inset(0% 0% 0% 0%)", opacity: 1 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
              className="relative aspect-[4/5] w-full overflow-hidden border border-[#111210]/15 bg-[#eae5dc]"
            >
              <Image
                src="/images/about-studio.webp"
                alt="Board-formed architectural concrete wall meeting honed travertine flooring and walnut millwork under natural skylight"
                fill
                sizes="(max-width: 1024px) 100vw, 48vw"
                className="object-cover"
              />
            </motion.div>
          </div>

          {/* Right Column: Editorial Narrative + Interactive 3D Maquette */}
          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              <div className="flex items-center gap-3">
                <span className="h-px w-8 bg-[#9a7f58]" />
                <span className="font-technical text-[11px] uppercase tracking-[0.28em] text-[#9a7f58]">
                  About Annamar Construction
                </span>
              </div>

              <motion.h2
                initial={prefersReduced ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                className="mt-6 font-display text-4xl font-light leading-[1.06] tracking-[-0.01em] text-[#111210] sm:text-5xl lg:text-[3.35rem]"
              >
                BUILDING WITH PURPOSE.
                <br />
                DELIVERING WITH PRECISION.
              </motion.h2>

              <motion.div
                initial={prefersReduced ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.75, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
                className="mt-8 space-y-5 text-base leading-relaxed text-[#4f4d49] sm:text-[17px]"
              >
                <p>
                  At Annamar Construction, we believe every structure begins with a
                  vision and becomes meaningful through thoughtful planning, quality
                  craftsmanship, and professional execution.
                </p>
                <p>
                  Our approach combines construction expertise, attention to detail,
                  and a commitment to delivering spaces that meet our clients&apos;
                  expectations.
                </p>
                <p>
                  From the initial concept to project completion, we focus on
                  quality, reliability, and customer satisfaction.
                </p>
              </motion.div>

              <div className="mt-8 flex flex-col gap-5 border-t border-[#111210]/12 pt-6 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="font-display text-xl font-medium text-[#111210]">
                    {SITE_META.ceoName}
                  </p>
                  <p className="font-technical text-[10px] uppercase tracking-[0.22em] text-[#9a7f58]">
                    {SITE_META.ceoTitle} — Annamar Construction
                  </p>
                </div>

                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 border-b border-[#111210] pb-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#111210] transition-colors hover:border-[#9a7f58] hover:text-[#9a7f58]"
                >
                  <span>Explore Our Approach</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            {/* Subtle Interactive 3D Architectural Maquette */}
            <div className="mt-12 border border-[#111210]/15 bg-[#eae5dc]">
              <div className="flex items-center justify-between border-b border-[#111210]/12 px-4 py-2.5">
                <span className="font-technical text-[10px] uppercase tracking-[0.24em] text-[#4f4d49]">
                  3D Architectural Massing Model
                </span>
                <span className="font-technical text-[10px] uppercase tracking-[0.18em] text-[#9a7f58]">
                  Interactive Pointer Study
                </span>
              </div>
              <div className="h-56 w-full sm:h-64">
                <AboutMaquetteCanvas />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
