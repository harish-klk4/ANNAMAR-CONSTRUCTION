"use client";

import React from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";

const HeroCanvas = dynamic(
  () => import("@/components/three/HeroCanvas").then((mod) => mod.HeroCanvas),
  {
    ssr: false,
    loading: () => (
      <div className="relative h-full w-full bg-[#111210]">
        <Image
          src="/images/hero-fallback.webp"
          alt="Annamar Construction cantilevered modern residence"
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-70"
        />
      </div>
    ),
  }
);

export function HeroSection() {
  const prefersReduced = useReducedMotion();

  const scrollToTarget = (
    e: React.MouseEvent<HTMLAnchorElement>,
    targetId: string
  ) => {
    const el = document.getElementById(targetId);
    if (!el) return;
    e.preventDefault();
    if (window.__annamarLenis) {
      window.__annamarLenis.scrollTo(el, { offset: -72 });
    } else {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="hero"
      className="relative flex min-h-screen w-full items-end overflow-hidden bg-[#111210] pb-14 pt-28 sm:pb-20 lg:pb-24"
    >
      {/* Full-Screen 3D Architectural Canvas */}
      <div className="absolute inset-0 z-0">
        <HeroCanvas />
        {/* Cinematic legibility vignette without muddy gradients */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#111210]/92 via-[#111210]/35 to-[#111210]/55" />
        <div className="pointer-events-none absolute inset-y-0 left-0 w-full bg-gradient-to-r from-[#111210]/80 via-[#111210]/25 to-transparent lg:w-3/4" />
      </div>

      {/* Subtle Architectural Corner Guides */}
      <div className="pointer-events-none absolute inset-x-5 bottom-8 top-24 z-10 hidden border border-[#f4f1ec]/10 sm:inset-x-8 lg:inset-x-12 lg:block" />

      {/* Foreground Hero Content */}
      <div className="relative z-20 mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-16">
        <div className="grid items-end gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
              className="mb-5 flex items-center gap-3"
            >
              <span className="h-px w-10 bg-[#b89b72]" />
              <p className="font-technical text-[11px] uppercase tracking-[0.3em] text-[#b89b72]">
                ANNAMAR CONSTRUCTION
              </p>
            </motion.div>

            <motion.h1
              initial={prefersReduced ? false : { opacity: 0, y: 26 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-5xl font-light leading-[0.98] tracking-[-0.015em] text-[#f4f1ec] sm:text-6xl md:text-7xl lg:text-[5.25rem]"
            >
              Building Trust.
              <br />
              <span className="text-[#b89b72]">Creating Landmarks.</span>
            </motion.h1>

            <motion.p
              initial={prefersReduced ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 max-w-xl text-base leading-relaxed text-[#f4f1ec]/80 sm:text-lg"
            >
              We transform ideas into thoughtfully designed spaces through quality
              construction, innovative engineering, and reliable execution.
            </motion.p>

            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <Link
                href="/#projects"
                onClick={(e) => scrollToTarget(e, "projects")}
                className="inline-flex items-center gap-3 border border-[#b89b72] bg-[#b89b72] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#111210] transition-all duration-300 hover:bg-[#c9ad84]"
              >
                <span>Explore Our Projects</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>

              <Link
                href="/#contact"
                onClick={(e) => scrollToTarget(e, "contact")}
                className="inline-flex items-center gap-3 border border-[#f4f1ec]/35 bg-[#111210]/55 px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#f4f1ec] backdrop-blur-sm transition-all duration-300 hover:border-[#b89b72] hover:text-[#b89b72]"
              >
                <span>Start Your Project</span>
              </Link>
            </motion.div>
          </div>

          {/* Right Architectural Scroll Prompt */}
          <div className="flex flex-col items-start justify-end lg:col-span-4 lg:items-end">
            <a
              href="#architectural-journey"
              onClick={(e) => scrollToTarget(e, "architectural-journey")}
              className="group inline-flex items-center gap-4 border border-[#8c8984]/30 bg-[#111210]/65 px-5 py-3.5 backdrop-blur-sm transition-colors hover:border-[#b89b72]"
            >
              <div className="text-left lg:text-right">
                <span className="block font-technical text-[10px] uppercase tracking-[0.24em] text-[#b89b72]">
                  Interactive 3D Sequence
                </span>
                <span className="mt-0.5 block text-xs text-[#f4f1ec]/80">
                  Scroll to inspect structure &amp; form
                </span>
              </div>
              <ArrowDown className="h-4 w-4 text-[#b89b72] transition-transform duration-300 group-hover:translate-y-1" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
