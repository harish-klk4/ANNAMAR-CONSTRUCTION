"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PROCESS_STEPS } from "@/data/site";

gsap.registerPlugin(ScrollTrigger);

export function ProcessSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const progressLineRef = useRef<HTMLDivElement>(null);
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced || !sectionRef.current || !progressLineRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        progressLineRef.current,
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 70%",
            end: "bottom 75%",
            scrub: 0.6,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const current = PROCESS_STEPS[activeStep];

  return (
    <section
      id="process"
      ref={sectionRef}
      className="blueprint-grid relative border-t border-[#8c8984]/20 bg-[#171815] py-24 text-[#f4f1ec] lg:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-[#8c8984]/20 pb-10 lg:flex-row lg:items-end">
          <div>
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-[#b89b72]" />
              <span className="font-technical text-[11px] uppercase tracking-[0.28em] text-[#b89b72]">
                Methodology &amp; Site Discipline
              </span>
            </div>
            <h2 className="mt-4 font-display text-4xl font-light text-[#f4f1ec] sm:text-5xl">
              Our Construction Process
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-[#8c8984]">
            A six-stage execution framework built for clarity, engineering control, and
            predictable handover. Select any stage to inspect its scope.
          </p>
        </div>

        {/* Horizontal Progress Rule */}
        <div className="relative mt-12 hidden h-[2px] w-full bg-[#8c8984]/20 lg:block">
          <div
            ref={progressLineRef}
            className="h-full origin-left bg-[#b89b72]"
            style={{ transform: "scaleX(1)" }}
          />
        </div>

        {/* Interactive Horizontal Timeline Cards */}
        <div
          ref={trackRef}
          className="mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4 lg:mt-6 lg:grid lg:grid-cols-6 lg:gap-4 lg:overflow-visible lg:pb-0"
        >
          {PROCESS_STEPS.map((item, idx) => {
            const isActive = idx === activeStep;
            return (
              <button
                key={item.step}
                type="button"
                onClick={() => setActiveStep(idx)}
                className={`group flex w-[76vw] shrink-0 snap-start flex-col justify-between border p-5 text-left transition-all duration-300 sm:w-[270px] lg:w-auto ${
                  isActive
                    ? "border-[#b89b72] bg-[#1f201c]"
                    : "border-[#8c8984]/25 bg-[#121311]/85 hover:border-[#b89b72]/55"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span
                      className={`font-technical text-xs tracking-[0.24em] ${
                        isActive ? "text-[#b89b72]" : "text-[#8c8984]"
                      }`}
                    >
                      {item.step}
                    </span>
                    <span
                      className={`h-2 w-2 transition-colors ${
                        isActive ? "bg-[#b89b72]" : "bg-[#8c8984]/35"
                      }`}
                    />
                  </div>
                  <h3 className="mt-4 font-display text-2xl font-light text-[#f4f1ec]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-xs leading-relaxed text-[#8c8984]">
                    {item.description}
                  </p>
                </div>

                <span className="mt-5 block font-technical text-[10px] uppercase tracking-[0.18em] text-[#b89b72]/80">
                  {isActive ? "Active Stage" : "Inspect Stage"}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Stage Architectural Detail Strip */}
        <div className="mt-8 grid items-center gap-6 border border-[#8c8984]/25 bg-[#111210] p-6 sm:p-8 lg:grid-cols-12">
          <div className="lg:col-span-3">
            <span className="font-technical text-[11px] uppercase tracking-[0.26em] text-[#b89b72]">
              Stage {current.step} / 06
            </span>
            <h3 className="mt-2 font-display text-3xl font-light text-[#f4f1ec]">
              {current.title}
            </h3>
          </div>
          <div className="lg:col-span-6">
            <p className="text-sm leading-relaxed text-[#f4f1ec]/85 sm:text-base">
              {current.detail}
            </p>
          </div>
          <div className="border-t border-[#8c8984]/20 pt-4 lg:col-span-3 lg:border-l lg:border-t-0 lg:pl-6 lg:pt-0">
            <span className="block font-technical text-[10px] uppercase tracking-[0.22em] text-[#8c8984]">
              Primary Output
            </span>
            <p className="mt-1.5 text-xs font-medium tracking-wide text-[#b89b72]">
              {current.deliverable}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
