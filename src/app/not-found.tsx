import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <section className="flex min-h-[78vh] items-center bg-[#111210] py-32 text-[#f4f1ec]">
      <div className="mx-auto max-w-3xl px-5 text-center sm:px-8">
        <p className="font-technical text-xs uppercase tracking-[0.28em] text-[#b89b72]">
          404 — Page Not Found
        </p>
        <h1 className="mt-4 font-display text-5xl font-light sm:text-6xl">
          Architectural Record Unavailable
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-[#8c8984] sm:text-base">
          The requested page could not be located. Return to the main showcase or
          explore our services and concept portfolio.
        </p>
        <div className="mt-8 flex justify-center">
          <Link
            href="/"
            className="inline-flex items-center gap-2 border border-[#b89b72] bg-[#b89b72] px-6 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#111210] transition-colors hover:bg-[#cbb089]"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Return Home</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
