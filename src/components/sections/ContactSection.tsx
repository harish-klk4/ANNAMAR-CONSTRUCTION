"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Mail, MapPin, MessageSquare, Phone, CheckCircle2, AlertCircle } from "lucide-react";
import { CONTACT_CONFIG } from "@/data/site";

interface FormState {
  name: string;
  phone: string;
  email: string;
  projectType: string;
  location: string;
  requirements: string;
  website: string; // honeypot
}

const INITIAL_FORM: FormState = {
  name: "",
  phone: "",
  email: "",
  projectType: "Residential Construction",
  location: "",
  requirements: "",
  website: "",
};

const PROJECT_TYPES = [
  "Residential Construction",
  "Commercial Construction",
  "Architectural Design",
  "Structural Engineering",
  "Interior Design & Execution",
  "Renovation & Remodeling",
  "Project Planning & Management",
  "Turnkey Construction",
];

export function ContactSection() {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitResult, setSubmitResult] = useState<{
    status: "success" | "pending_config" | "error";
    message: string;
  } | null>(null);
  const [whatsappNotice, setWhatsappNotice] = useState(false);

  const validate = (): boolean => {
    const next: Partial<Record<keyof FormState, string>> = {};
    if (form.name.trim().length < 2) {
      next.name = "Please enter your full name.";
    }
    if (!/^[+\d\s()-]{7,20}$/.test(form.phone.trim())) {
      next.phone = "Please enter a valid contact phone number.";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = "Please enter a valid email address.";
    }
    if (!form.location.trim()) {
      next.location = "Please enter the site or project location.";
    }
    if (form.requirements.trim().length < 15) {
      next.requirements =
        "Please share a brief overview of your project requirements (at least 15 characters).";
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitResult(null);
    if (!validate()) return;

    setSubmitting(true);
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();

      if (!res.ok) {
        setSubmitResult({
          status: "error",
          message: data.error || "Unable to submit enquiry. Please review the form fields.",
        });
      } else if (data.delivered) {
        setSubmitResult({
          status: "success",
          message:
            data.message ||
            "Your project enquiry has been received. Our team will respond shortly.",
        });
        setForm(INITIAL_FORM);
      } else {
        setSubmitResult({
          status: "pending_config",
          message:
            data.message ||
            "Form validation succeeded. Enquiry delivery webhook/SMTP is pending configuration by the site administrator.",
        });
      }
    } catch {
      setSubmitResult({
        status: "error",
        message: "A network error occurred while submitting your enquiry. Please try again.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  const updateField = (field: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  return (
    <section
      id="contact"
      className="relative bg-[#f4f1ec] py-24 text-[#111210] lg:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Editorial Intro, Contact Placeholders & Map Placeholder */}
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <div className="flex items-center gap-3">
                <span className="h-px w-8 bg-[#9a7f58]" />
                <span className="font-technical text-[11px] uppercase tracking-[0.28em] text-[#9a7f58]">
                  Project Enquiry
                </span>
              </div>

              <h2 className="mt-5 font-display text-4xl font-light leading-tight text-[#111210] sm:text-5xl">
                Discuss Your Vision
              </h2>

              <p className="mt-4 text-sm leading-relaxed text-[#4f4d49] sm:text-base">
                Share your plot location, intended building typology, and scope. Every
                enquiry is reviewed with attention to feasibility, structural planning,
                and realistic project timelines.
              </p>

              {/* Contact Info Placeholders (Never Fake Data) */}
              <div className="mt-10 space-y-5 border-y border-[#111210]/15 py-8 text-sm">
                <div className="flex items-start gap-4">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#9a7f58]" />
                  <div>
                    <span className="block font-technical text-[10px] uppercase tracking-[0.22em] text-[#8c8984]">
                      Office Address
                    </span>
                    <span className="mt-1 block text-[#111210]">
                      {CONTACT_CONFIG.address || CONTACT_CONFIG.addressPlaceholder}
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#9a7f58]" />
                  <div>
                    <span className="block font-technical text-[10px] uppercase tracking-[0.22em] text-[#8c8984]">
                      Telephone
                    </span>
                    {CONTACT_CONFIG.phone ? (
                      <a
                        href={`tel:${CONTACT_CONFIG.phone}`}
                        className="mt-1 block text-[#111210] underline-offset-4 hover:underline"
                      >
                        {CONTACT_CONFIG.phone}
                      </a>
                    ) : (
                      <span className="mt-1 block text-[#4f4d49]">
                        {CONTACT_CONFIG.phonePlaceholder}
                      </span>
                    )}
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#9a7f58]" />
                  <div>
                    <span className="block font-technical text-[10px] uppercase tracking-[0.22em] text-[#8c8984]">
                      Email
                    </span>
                    {CONTACT_CONFIG.email ? (
                      <a
                        href={`mailto:${CONTACT_CONFIG.email}`}
                        className="mt-1 block text-[#111210] underline-offset-4 hover:underline"
                      >
                        {CONTACT_CONFIG.email}
                      </a>
                    ) : (
                      <span className="mt-1 block text-[#4f4d49]">
                        {CONTACT_CONFIG.emailPlaceholder}
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {/* WhatsApp Direct Action */}
              <div className="mt-7">
                {CONTACT_CONFIG.whatsappNumber ? (
                  <a
                    href={`https://wa.me/${CONTACT_CONFIG.whatsappNumber.replace(/\D/g, "")}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-3 border border-[#111210] bg-[#111210] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#f4f1ec] transition-colors hover:bg-[#2a2927] sm:w-auto"
                  >
                    <MessageSquare className="h-4 w-4 text-[#b89b72]" />
                    <span>Message on WhatsApp</span>
                  </a>
                ) : (
                  <div>
                    <button
                      type="button"
                      onClick={() => setWhatsappNotice((v) => !v)}
                      className="inline-flex w-full items-center justify-center gap-3 border border-[#111210]/30 bg-transparent px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#111210] transition-colors hover:border-[#111210] sm:w-auto"
                    >
                      <MessageSquare className="h-4 w-4 text-[#9a7f58]" />
                      <span>WhatsApp Consultation (Pending Number)</span>
                    </button>
                    {whatsappNotice && (
                      <p className="mt-3 text-xs leading-relaxed text-[#4f4d49]">
                        WhatsApp direct link activates automatically once{" "}
                        <code className="font-technical text-[11px]">
                          NEXT_PUBLIC_WHATSAPP_NUMBER
                        </code>{" "}
                        is configured by the owner. Use the project enquiry form beside
                        this panel in the meantime.
                      </p>
                    )}
                  </div>
                )}
              </div>
            </div>

            {/* Google Maps Integration Placeholder */}
            <div className="mt-10 border border-[#111210]/15 bg-[#eae5dc]">
              {CONTACT_CONFIG.mapsEmbedUrl ? (
                <iframe
                  title="Annamar Construction Office Location"
                  src={CONTACT_CONFIG.mapsEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-56 w-full border-0"
                />
              ) : (
                <div className="blueprint-grid-light flex h-56 flex-col items-center justify-center p-6 text-center">
                  <MapPin className="h-5 w-5 text-[#9a7f58]" />
                  <p className="mt-3 font-technical text-[11px] uppercase tracking-[0.22em] text-[#111210]">
                    Google Maps Integration Placeholder
                  </p>
                  <p className="mt-1.5 max-w-xs text-xs leading-relaxed text-[#4f4d49]">
                    Interactive studio coordinates and Google Maps embed will appear here
                    once the official office address is confirmed.
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Right Column: Validated Project Enquiry Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="border border-[#111210]/15 bg-[#eae5dc] p-6 sm:p-10"
            >
              <div className="border-b border-[#111210]/12 pb-6">
                <span className="font-technical text-[10px] uppercase tracking-[0.24em] text-[#9a7f58]">
                  Project Brief Submission
                </span>
                <h3 className="mt-2 font-display text-3xl font-light text-[#111210]">
                  Request a Consultation
                </h3>
              </div>

              {/* Honeypot anti-spam field */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="enquiry-website">Website</label>
                <input
                  id="enquiry-website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={form.website}
                  onChange={(e) => updateField("website", e.target.value)}
                />
              </div>

              <div className="mt-8 grid gap-6 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="enquiry-name"
                    className="block font-technical text-[10px] uppercase tracking-[0.2em] text-[#4f4d49]"
                  >
                    Full Name *
                  </label>
                  <input
                    id="enquiry-name"
                    name="name"
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => updateField("name", e.target.value)}
                    placeholder="Your name"
                    className="mt-2 w-full border border-[#111210]/20 bg-[#f4f1ec] px-4 py-3 text-sm text-[#111210] placeholder:text-[#8c8984] focus:border-[#9a7f58] focus:outline-none"
                  />
                  {errors.name && (
                    <p className="mt-1.5 text-xs text-red-700">{errors.name}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="enquiry-phone"
                    className="block font-technical text-[10px] uppercase tracking-[0.2em] text-[#4f4d49]"
                  >
                    Phone Number *
                  </label>
                  <input
                    id="enquiry-phone"
                    name="phone"
                    type="tel"
                    required
                    value={form.phone}
                    onChange={(e) => updateField("phone", e.target.value)}
                    placeholder="Contact phone number"
                    className="mt-2 w-full border border-[#111210]/20 bg-[#f4f1ec] px-4 py-3 text-sm text-[#111210] placeholder:text-[#8c8984] focus:border-[#9a7f58] focus:outline-none"
                  />
                  {errors.phone && (
                    <p className="mt-1.5 text-xs text-red-700">{errors.phone}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="enquiry-email"
                    className="block font-technical text-[10px] uppercase tracking-[0.2em] text-[#4f4d49]"
                  >
                    Email Address *
                  </label>
                  <input
                    id="enquiry-email"
                    name="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => updateField("email", e.target.value)}
                    placeholder="you@domain.com"
                    className="mt-2 w-full border border-[#111210]/20 bg-[#f4f1ec] px-4 py-3 text-sm text-[#111210] placeholder:text-[#8c8984] focus:border-[#9a7f58] focus:outline-none"
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-xs text-red-700">{errors.email}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="enquiry-type"
                    className="block font-technical text-[10px] uppercase tracking-[0.2em] text-[#4f4d49]"
                  >
                    Project Type *
                  </label>
                  <select
                    id="enquiry-type"
                    name="projectType"
                    value={form.projectType}
                    onChange={(e) => updateField("projectType", e.target.value)}
                    className="mt-2 w-full border border-[#111210]/20 bg-[#f4f1ec] px-4 py-3 text-sm text-[#111210] focus:border-[#9a7f58] focus:outline-none"
                  >
                    {PROJECT_TYPES.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="enquiry-location"
                    className="block font-technical text-[10px] uppercase tracking-[0.2em] text-[#4f4d49]"
                  >
                    Site / Project Location *
                  </label>
                  <input
                    id="enquiry-location"
                    name="location"
                    type="text"
                    required
                    value={form.location}
                    onChange={(e) => updateField("location", e.target.value)}
                    placeholder="City, neighborhood, or plot location"
                    className="mt-2 w-full border border-[#111210]/20 bg-[#f4f1ec] px-4 py-3 text-sm text-[#111210] placeholder:text-[#8c8984] focus:border-[#9a7f58] focus:outline-none"
                  />
                  {errors.location && (
                    <p className="mt-1.5 text-xs text-red-700">{errors.location}</p>
                  )}
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="enquiry-requirements"
                    className="block font-technical text-[10px] uppercase tracking-[0.2em] text-[#4f4d49]"
                  >
                    Project Requirements *
                  </label>
                  <textarea
                    id="enquiry-requirements"
                    name="requirements"
                    rows={5}
                    required
                    value={form.requirements}
                    onChange={(e) => updateField("requirements", e.target.value)}
                    placeholder="Describe site dimensions, approximate built-up area, scope, or timeline goals..."
                    className="mt-2 w-full resize-y border border-[#111210]/20 bg-[#f4f1ec] px-4 py-3 text-sm text-[#111210] placeholder:text-[#8c8984] focus:border-[#9a7f58] focus:outline-none"
                  />
                  {errors.requirements && (
                    <p className="mt-1.5 text-xs text-red-700">{errors.requirements}</p>
                  )}
                </div>
              </div>

              {submitResult && (
                <div
                  role="status"
                  className={`mt-6 flex items-start gap-3 border p-4 text-xs leading-relaxed ${
                    submitResult.status === "error"
                      ? "border-red-700/40 bg-red-950/10 text-red-900"
                      : "border-[#9a7f58]/50 bg-[#f4f1ec] text-[#111210]"
                  }`}
                >
                  {submitResult.status === "error" ? (
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-700" />
                  ) : (
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#9a7f58]" />
                  )}
                  <p>{submitResult.message}</p>
                </div>
              )}

              <div className="mt-8 flex flex-col items-start justify-between gap-4 border-t border-[#111210]/12 pt-6 sm:flex-row sm:items-center">
                <p className="text-[11px] leading-relaxed text-[#4f4d49]">
                  By submitting, you agree to our{" "}
                  <Link href="/privacy-policy" className="underline underline-offset-4">
                    Privacy Policy
                  </Link>
                  .
                </p>

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex w-full items-center justify-center border border-[#111210] bg-[#111210] px-8 py-4 text-xs font-semibold uppercase tracking-[0.22em] text-[#f4f1ec] transition-colors hover:bg-[#2a2927] disabled:opacity-60 sm:w-auto"
                >
                  {submitting ? "Submitting..." : "Submit Enquiry"}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
