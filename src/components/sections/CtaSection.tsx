"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

export function CtaSection() {
  const prefersReduced = useReducedMotion();

  const scrollToContact = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const target = document.getElementById("contact");
    if (!target) return;
    e.preventDefault();
    if (window.__annamarLenis) {
      window.__annamarLenis.scrollTo(target, { offset: -72 });
    } else {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      aria-label="Start Your Project Call to Action"
      className="relative flex min-h-[82vh] w-full items-center overflow-hidden bg-[#0e0f0d] py-28 text-[#f4f1ec]"
    >
      {/* Blue Hour Illuminated Architectural Photograph */}
      <div className="absolute inset-0">
        <Image
          src="/images/cta-twilight.webp"
          alt="Contemporary dark steel, concrete, and glass pavilion warmly illuminated during twilight"
          fill
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-[#111210]/58" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#111210] via-transparent to-[#111210]/70" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="max-w-3xl">
          <div className="flex items-center gap-3">
            <span className="h-px w-10 bg-[#b89b72]" />
            <span className="font-technical text-[11px] uppercase tracking-[0.28em] text-[#b89b72]">
              Begin a Conversation
            </span>
          </div>

          <motion.h2
            initial={prefersReduced ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 font-display text-4xl font-light leading-[1.03] text-[#f4f1ec] sm:text-6xl lg:text-[4.25rem]"
          >
            LET&apos;S BUILD SOMETHING
            <br />
            <span className="text-[#b89b72]">EXTRAORDINARY.</span>
          </motion.h2>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-[#f4f1ec]/85 sm:text-lg">
            Have a construction project in mind? Let&apos;s discuss your vision and
            explore how we can bring it to life.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Link
              href="/#contact"
              onClick={scrollToContact}
              className="inline-flex items-center gap-3 border border-[#b89b72] bg-[#b89b72] px-7 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#111210] transition-colors hover:bg-[#cbb089]"
            >
              <span>Discuss Your Project</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>

            <Link
              href="/contact"
              className="inline-flex items-center gap-3 border border-[#f4f1ec]/40 bg-[#111210]/60 px-7 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#f4f1ec] backdrop-blur-sm transition-colors hover:border-[#b89b72] hover:text-[#b89b72]"
            >
              <span>Contact Us</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
