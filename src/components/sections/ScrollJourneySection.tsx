"use client";

import React, { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { SCROLL_SCENES } from "@/data/site";

const ScrollJourneyCanvas = dynamic(
  () =>
    import("@/components/three/ScrollJourneyCanvas").then(
      (mod) => mod.ScrollJourneyCanvas
    ),
  {
    ssr: false,
    loading: () => (
      <div className="relative h-full w-full bg-[#121311]">
        <Image
          src="/images/project-monolith.webp"
          alt="Architectural sequence loading"
          fill
          sizes="100vw"
          className="object-cover opacity-50"
        />
      </div>
    ),
  }
);

export function ScrollJourneySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const scrollProgressRef = useRef(0);
  const [activeScene, setActiveScene] = useState(0);
  const [progressPercent, setProgressPercent] = useState(0);

  useEffect(() => {
    let rafId = 0;
    const updateProgress = () => {
      if (rafId) return;
      rafId = requestAnimationFrame(() => {
        rafId = 0;
        const el = sectionRef.current;
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const totalScrollable = el.offsetHeight - window.innerHeight;
        if (totalScrollable <= 0) return;

        const raw = -rect.top / totalScrollable;
        const clamped = Math.min(1, Math.max(0, raw));
        scrollProgressRef.current = clamped;

        const sceneIdx = Math.min(
          SCROLL_SCENES.length - 1,
          Math.floor(clamped * SCROLL_SCENES.length)
        );
        setActiveScene((prev) => (prev !== sceneIdx ? sceneIdx : prev));

        const pct = Math.round(clamped * 100);
        setProgressPercent((prev) =>
          Math.abs(prev - pct) >= 2 || pct === 0 || pct === 100 ? pct : prev
        );
      });
    };

    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  const jumpToScene = (idx: number) => {
    const el = sectionRef.current;
    if (!el) return;
    const totalScrollable = el.offsetHeight - window.innerHeight;
    const targetProgress = (idx + 0.38) / SCROLL_SCENES.length;
    const sectionTop = el.getBoundingClientRect().top + window.scrollY;
    const destinationY = sectionTop + totalScrollable * targetProgress;

    if (window.__annamarLenis) {
      window.__annamarLenis.scrollTo(destinationY);
    } else {
      window.scrollTo({ top: destinationY, behavior: "smooth" });
    }
  };

  const current = SCROLL_SCENES[activeScene];

  return (
    <section
      id="architectural-journey"
      ref={sectionRef}
      aria-label="Interactive 3D Architectural Story"
      className="relative h-[340vh] w-full bg-[#111210]"
    >
      {/* Sticky Full-Viewport 3D Architectural Stage */}
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        <div className="absolute inset-0">
          <ScrollJourneyCanvas scrollProgressRef={scrollProgressRef} />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#111210]/85 via-transparent to-[#111210]/55" />
          <div className="pointer-events-none absolute inset-y-0 left-0 w-full bg-gradient-to-r from-[#111210]/70 via-transparent to-transparent md:w-1/2" />
        </div>

        {/* HUD Overlay */}
        <div className="relative z-10 mx-auto flex h-full max-w-[1440px] flex-col justify-between px-5 pb-10 pt-24 sm:px-8 sm:pb-12 lg:px-12">
          {/* Top Sequence Header */}
          <div className="flex items-center justify-between border-b border-[#8c8984]/25 pb-4">
            <div className="flex items-center gap-3">
              <span className="h-2 w-2 bg-[#b89b72]" />
              <span className="font-technical text-[11px] uppercase tracking-[0.28em] text-[#f4f1ec]/90">
                Architectural Study — Scene {current.index} / 06
              </span>
            </div>
            <a
              href="#about"
              className="font-technical text-[10px] uppercase tracking-[0.22em] text-[#8c8984] transition-colors hover:text-[#b89b72]"
            >
              Skip Sequence
            </a>
          </div>

          {/* Bottom Narrative + Scene Jump Rail */}
          <div className="grid items-end gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="font-technical text-[11px] uppercase tracking-[0.28em] text-[#b89b72]">
                {current.index} — {current.phase}
              </p>
              <h2 className="mt-2 font-display text-3xl font-light leading-tight text-[#f4f1ec] sm:text-4xl lg:text-5xl">
                {current.title}
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#f4f1ec]/80 sm:text-base">
                {current.description}
              </p>

              {/* Progress Line */}
              <div className="mt-6 flex items-center gap-4">
                <div className="h-[2px] w-48 overflow-hidden bg-[#8c8984]/25 sm:w-64">
                  <div
                    className="h-full bg-[#b89b72] transition-all duration-150"
                    style={{ width: `${Math.max(4, progressPercent)}%` }}
                  />
                </div>
                <span className="font-technical text-[10px] tracking-[0.2em] text-[#8c8984]">
                  {progressPercent}%
                </span>
              </div>
            </div>

            {/* Interactive 01-06 Scene Selector */}
            <div className="lg:col-span-5 lg:flex lg:justify-end">
              <div
                role="tablist"
                aria-label="3D Architectural Scene Chapters"
                className="grid grid-cols-3 gap-2 sm:grid-cols-6 lg:grid-cols-3"
              >
                {SCROLL_SCENES.map((scene, idx) => {
                  const isActive = idx === activeScene;
                  return (
                    <button
                      key={scene.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => jumpToScene(idx)}
                      className={`border px-3 py-2.5 text-left transition-all duration-300 ${
                        isActive
                          ? "border-[#b89b72] bg-[#b89b72]/18 text-[#f4f1ec]"
                          : "border-[#8c8984]/25 bg-[#111210]/60 text-[#8c8984] hover:border-[#b89b72]/60 hover:text-[#f4f1ec]"
                      }`}
                    >
                      <span className="block font-technical text-[10px] tracking-[0.2em] text-[#b89b72]">
                        {scene.index}
                      </span>
                      <span className="mt-0.5 hidden truncate text-[10px] uppercase tracking-[0.12em] sm:block">
                        {scene.phase.split(" ")[0]}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
