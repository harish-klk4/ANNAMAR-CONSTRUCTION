import type { Metadata } from "next";
import { SITE_META } from "@/data/site";
import { HeroSection } from "@/components/sections/HeroSection";
import { ScrollJourneySection } from "@/components/sections/ScrollJourneySection";
import { AboutSection } from "@/components/sections/AboutSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { WhyChooseSection } from "@/components/sections/WhyChooseSection";
import { CtaSection } from "@/components/sections/CtaSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { JsonLd, getBreadcrumbSchema } from "@/components/seo/JsonLd";

export const metadata: Metadata = {
  title: SITE_META.defaultTitle,
  description: SITE_META.defaultDescription,
  alternates: {
    canonical: "/",
  },
};

export default function HomePage() {
  return (
    <>
      <JsonLd data={getBreadcrumbSchema([{ name: "Home", path: "/" }])} />
      <HeroSection />
      <ScrollJourneySection />
      <AboutSection />
      <ServicesSection />
      <ProjectsSection />
      <ProcessSection />
      <WhyChooseSection />
      <CtaSection />
      <ContactSection />
    </>
  );
}
