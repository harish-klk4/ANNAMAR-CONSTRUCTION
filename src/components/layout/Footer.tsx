"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Mail, MapPin, Phone, MessageSquare } from "lucide-react";
import { CONTACT_CONFIG, SITE_META } from "@/data/site";

export function Footer() {
  const [channelNotice, setChannelNotice] = useState<string | null>(null);

  const footerNav = [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Services", href: "/services" },
    { label: "Projects", href: "/projects" },
    { label: "Contact", href: "/contact" },
  ];

  const handlePendingChannel = (channelName: string) => {
    setChannelNotice(
      `Our ${channelName} channel is currently being updated. Please use the project enquiry form on our Contact page to reach us directly.`
    );
  };

  return (
    <footer className="border-t border-[#8c8984]/25 bg-[#0d0e0c] text-[#f4f1ec]">
      <div className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 lg:px-12 lg:py-24">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-4">
              <div className="inline-flex items-center bg-[#f4f1ec] px-3 py-1.5">
                <Image
                  src="/images/annamar-logo.webp"
                  alt="Annamar Construction Logo"
                  width={132}
                  height={52}
                  className="h-10 w-auto object-contain"
                />
              </div>
              <div>
                <p className="text-sm font-semibold tracking-[0.22em] text-[#f4f1ec]">
                  {SITE_META.brandName}
                </p>
                <p className="mt-1 font-technical text-[10px] uppercase tracking-[0.22em] text-[#b89b72]">
                  {SITE_META.tagline}
                </p>
              </div>
            </div>

            <p className="mt-6 max-w-md text-sm leading-relaxed text-[#8c8984]">
              Thoughtful planning, disciplined structural engineering, and enduring
              construction execution for residential and commercial architecture.
            </p>

            <div className="mt-6 border-l border-[#b89b72]/45 pl-4">
              <p className="text-xs font-medium tracking-wide text-[#f4f1ec]">
                {SITE_META.ceoName}
              </p>
              <p className="mt-0.5 font-technical text-[10px] uppercase tracking-[0.18em] text-[#8c8984]">
                {SITE_META.ceoTitle}
              </p>
            </div>
          </div>

          {/* Navigation Column */}
          <div className="lg:col-span-3">
            <p className="font-technical text-[11px] uppercase tracking-[0.24em] text-[#b89b72]">
              Navigation
            </p>
            <ul className="mt-5 space-y-3">
              {footerNav.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="inline-flex items-center gap-2 text-sm text-[#f4f1ec]/80 transition-colors hover:text-[#b89b72]"
                  >
                    <span>{item.label}</span>
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/privacy-policy"
                  className="inline-flex items-center gap-2 text-sm text-[#8c8984] transition-colors hover:text-[#b89b72]"
                >
                  <span>Privacy Policy</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Placeholders & Channels Column */}
          <div className="lg:col-span-4">
            <p className="font-technical text-[11px] uppercase tracking-[0.24em] text-[#b89b72]">
              Studio &amp; Direct Channels
            </p>
            <div className="mt-5 space-y-4 text-sm">
              <div className="flex items-start gap-3 text-[#f4f1ec]/85">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#b89b72]" />
                {CONTACT_CONFIG.phone ? (
                  <a
                    href={`tel:${CONTACT_CONFIG.phone}`}
                    className="transition-colors hover:text-[#b89b72]"
                  >
                    {CONTACT_CONFIG.phone}
                  </a>
                ) : (
                  <span className="text-[#8c8984]">{CONTACT_CONFIG.phonePlaceholder}</span>
                )}
              </div>

              <div className="flex items-start gap-3 text-[#f4f1ec]/85">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#b89b72]" />
                {CONTACT_CONFIG.email ? (
                  <a
                    href={`mailto:${CONTACT_CONFIG.email}`}
                    className="transition-colors hover:text-[#b89b72]"
                  >
                    {CONTACT_CONFIG.email}
                  </a>
                ) : (
                  <span className="text-[#8c8984]">{CONTACT_CONFIG.emailPlaceholder}</span>
                )}
              </div>

              <div className="flex items-start gap-3 text-[#f4f1ec]/85">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#b89b72]" />
                <span className={CONTACT_CONFIG.address ? "text-[#f4f1ec]/85" : "text-[#8c8984]"}>
                  {CONTACT_CONFIG.address || CONTACT_CONFIG.addressPlaceholder}
                </span>
              </div>
            </div>

            {/* Social / Messaging Buttons */}
            <div className="mt-7 flex flex-wrap gap-3">
              {CONTACT_CONFIG.whatsappNumber ? (
                <a
                  href={`https://wa.me/${CONTACT_CONFIG.whatsappNumber.replace(/\D/g, "")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-[#b89b72]/50 px-3.5 py-2 text-xs tracking-[0.14em] text-[#f4f1ec] transition-colors hover:border-[#b89b72] hover:bg-[#b89b72] hover:text-[#111210]"
                >
                  <MessageSquare className="h-3.5 w-3.5" />
                  <span>WhatsApp</span>
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() => handlePendingChannel("WhatsApp")}
                  className="inline-flex items-center gap-2 border border-[#8c8984]/35 px-3.5 py-2 text-xs tracking-[0.14em] text-[#8c8984] transition-colors hover:border-[#b89b72] hover:text-[#f4f1ec]"
                >
                  <MessageSquare className="h-3.5 w-3.5" />
                  <span>WhatsApp</span>
                </button>
              )}

              {CONTACT_CONFIG.instagramUrl ? (
                <a
                  href={CONTACT_CONFIG.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 border border-[#8c8984]/35 px-3.5 py-2 text-xs tracking-[0.14em] text-[#f4f1ec] transition-colors hover:border-[#b89b72]"
                >
                  <span>Instagram</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() => handlePendingChannel("Instagram")}
                  className="inline-flex items-center gap-1.5 border border-[#8c8984]/35 px-3.5 py-2 text-xs tracking-[0.14em] text-[#8c8984] transition-colors hover:border-[#b89b72] hover:text-[#f4f1ec]"
                >
                  <span>Instagram</span>
                </button>
              )}

              {CONTACT_CONFIG.facebookUrl ? (
                <a
                  href={CONTACT_CONFIG.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 border border-[#8c8984]/35 px-3.5 py-2 text-xs tracking-[0.14em] text-[#f4f1ec] transition-colors hover:border-[#b89b72]"
                >
                  <span>Facebook</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() => handlePendingChannel("Facebook")}
                  className="inline-flex items-center gap-1.5 border border-[#8c8984]/35 px-3.5 py-2 text-xs tracking-[0.14em] text-[#8c8984] transition-colors hover:border-[#b89b72] hover:text-[#f4f1ec]"
                >
                  <span>Facebook</span>
                </button>
              )}
            </div>

            {channelNotice && (
              <div
                role="status"
                className="mt-4 border border-[#b89b72]/40 bg-[#191a17] p-3 text-xs leading-relaxed text-[#f4f1ec]/85"
              >
                <p>{channelNotice}</p>
                <div className="mt-2 flex items-center justify-between">
                  <Link
                    href="/contact"
                    className="font-technical text-[10px] uppercase tracking-[0.18em] text-[#b89b72] underline underline-offset-4"
                  >
                    Go to Enquiry Form
                  </Link>
                  <button
                    type="button"
                    onClick={() => setChannelNotice(null)}
                    className="font-technical text-[10px] uppercase tracking-[0.16em] text-[#8c8984] hover:text-[#f4f1ec]"
                  >
                    Dismiss
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-[#8c8984]/20 pt-8 text-xs text-[#8c8984] sm:flex-row sm:items-center">
          <p>&copy; {new Date().getFullYear()} Annamar Construction. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link href="/privacy-policy" className="transition-colors hover:text-[#f4f1ec]">
              Privacy Policy
            </Link>
            <Link href="/sitemap.xml" className="transition-colors hover:text-[#f4f1ec]">
              XML Sitemap
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
