"use client";

import React from "react";
import dynamic from "next/dynamic";
import { motion, useReducedMotion } from "framer-motion";
import { WHY_PILLARS } from "@/data/site";

const WhyStructuralCanvas = dynamic(
  () =>
    import("@/components/three/WhyStructuralCanvas").then(
      (mod) => mod.WhyStructuralCanvas
    ),
  { ssr: false }
);

export function WhyChooseSection() {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="why-annamar"
      className="relative overflow-hidden border-t border-[#8c8984]/20 bg-[#111210] py-24 text-[#f4f1ec] lg:py-32"
    >
      {/* Subtle 3D Structural Backdrop */}
      <div className="pointer-events-none absolute inset-0 opacity-55">
        <WhyStructuralCanvas />
      </div>
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#111210]/90 via-[#111210]/70 to-[#111210]/95" />

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Sticky Editorial Heading */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-32">
              <div className="flex items-center gap-3">
                <span className="h-px w-8 bg-[#b89b72]" />
                <span className="font-technical text-[11px] uppercase tracking-[0.28em] text-[#b89b72]">
                  Our Commitments
                </span>
              </div>

              <motion.h2
                initial={prefersReduced ? false : { opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                className="mt-5 font-display text-4xl font-light leading-[1.05] text-[#f4f1ec] sm:text-5xl lg:text-6xl"
              >
                WHY BUILD
                <br />
                WITH US?
              </motion.h2>

              <p className="mt-6 max-w-md text-sm leading-relaxed text-[#8c8984] sm:text-base">
                Enduring architecture relies on disciplined site supervision, honest
                specifications, and respect for structural detail at every stage.
              </p>
            </div>
          </div>

          {/* Right 6 Pillars Grid */}
          <div className="grid gap-px border border-[#8c8984]/25 bg-[#8c8984]/20 sm:grid-cols-2 lg:col-span-7">
            {WHY_PILLARS.map((pillar, idx) => (
              <motion.div
                key={pillar.index}
                initial={prefersReduced ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.55,
                  delay: idx * 0.05,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="flex flex-col justify-between bg-[#141513]/95 p-7 backdrop-blur-sm transition-colors duration-300 hover:bg-[#1a1b18] sm:p-8"
              >
                <div>
                  <span className="font-technical text-[11px] tracking-[0.26em] text-[#b89b72]">
                    {pillar.index}
                  </span>
                  <h3 className="mt-4 font-display text-2xl font-light text-[#f4f1ec]">
                    {pillar.title}
                  </h3>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-[#8c8984]">
                  {pillar.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
