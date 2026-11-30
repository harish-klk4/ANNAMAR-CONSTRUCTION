"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { NAV_LINKS } from "@/data/site";

export function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [openForPath, setOpenForPath] = useState<string | null>(null);
  const mobileOpen = openForPath === pathname;

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 48);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const setMobileOpen = (next: boolean | ((prev: boolean) => boolean)) => {
    setOpenForPath((prevPath) => {
      const currentlyOpen = prevPath === pathname;
      const shouldOpen = typeof next === "function" ? next(currentlyOpen) : next;
      return shouldOpen ? pathname : null;
    });
  };

  const handleAnchorClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    if (!isHome) return;
    const hashIndex = href.indexOf("#");
    if (hashIndex === -1) return;
    const id = href.slice(hashIndex + 1);
    const target = document.getElementById(id);
    if (target) {
      e.preventDefault();
      setMobileOpen(false);
      if (window.__annamarLenis) {
        window.__annamarLenis.scrollTo(target, { offset: -72 });
      } else {
        target.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  const solidBar = !isHome || scrolled || mobileOpen;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        solidBar
          ? "border-b border-[#8c8984]/20 bg-[#111210]/92 py-4 backdrop-blur-md"
          : "border-b border-transparent bg-gradient-to-b from-[#111210]/70 to-transparent py-6"
      }`}
    >
      <div className="mx-auto flex max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-12">
        {/* Brand Monogram & Wordmark */}
        <Link
          href="/"
          className="group flex items-center gap-3 focus:outline-none"
          aria-label="Annamar Construction Home"
        >
          <span className="flex h-8 w-8 items-center justify-center border border-[#b89b72]/60 text-[11px] font-medium tracking-[0.22em] text-[#b89b72] transition-colors duration-300 group-hover:border-[#b89b72] group-hover:bg-[#b89b72] group-hover:text-[#111210]">
            AC
          </span>
          <div className="flex flex-col leading-none">
            <span className="text-[12px] font-semibold tracking-[0.26em] text-[#f4f1ec] sm:text-[13px]">
              ANNAMAR
            </span>
            <span className="mt-1 font-technical text-[9px] tracking-[0.32em] text-[#8c8984]">
              CONSTRUCTION
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav aria-label="Primary Navigation" className="hidden items-center gap-7 lg:flex">
          {NAV_LINKS.map((item) => {
            const href = isHome ? item.href : item.pageHref;
            const active = !isHome && pathname === item.pageHref;
            return (
              <Link
                key={item.label}
                href={href}
                onClick={(e) => handleAnchorClick(e, item.href)}
                className={`relative py-1 text-[11px] font-medium tracking-[0.22em] transition-colors duration-300 ${
                  active
                    ? "text-[#b89b72]"
                    : "text-[#f4f1ec]/80 hover:text-[#b89b72]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Desktop CTA + Mobile Toggle */}
        <div className="flex items-center gap-4">
          <Link
            href={isHome ? "/#contact" : "/contact"}
            onClick={(e) => handleAnchorClick(e, "/#contact")}
            className="hidden items-center gap-2 border border-[#b89b72]/60 px-4 py-2 text-[11px] font-medium tracking-[0.18em] text-[#f4f1ec] transition-all duration-300 hover:border-[#b89b72] hover:bg-[#b89b72] hover:text-[#111210] sm:inline-flex"
          >
            <span>START PROJECT</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex h-10 w-10 items-center justify-center border border-[#8c8984]/35 text-[#f4f1ec] transition-colors hover:border-[#b89b72] lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="border-t border-[#8c8984]/20 bg-[#111210] px-5 pb-8 pt-6 lg:hidden">
          <nav aria-label="Mobile Navigation" className="flex flex-col divide-y divide-[#8c8984]/15">
            {NAV_LINKS.map((item, idx) => (
              <Link
                key={item.label}
                href={isHome ? item.href : item.pageHref}
                onClick={(e) => handleAnchorClick(e, item.href)}
                className="flex items-center justify-between py-4 text-xs font-medium tracking-[0.22em] text-[#f4f1ec] transition-colors hover:text-[#b89b72]"
              >
                <span>{item.label}</span>
                <span className="font-technical text-[10px] text-[#8c8984]">
                  0{idx + 1}
                </span>
              </Link>
            ))}
          </nav>
          <div className="mt-6">
            <Link
              href={isHome ? "/#contact" : "/contact"}
              onClick={(e) => handleAnchorClick(e, "/#contact")}
              className="flex w-full items-center justify-center gap-2 border border-[#b89b72] bg-[#b89b72] px-5 py-3.5 text-xs font-semibold tracking-[0.2em] text-[#111210]"
            >
              <span>START YOUR PROJECT</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
