import type { Metadata } from "next";
import {
  AudienceSection,
  CallToAction,
  MissionSection,
  ServicesSection,
  TrustSection,
  ValuesSection,
} from "@/components/about/about-sections";
import { PageHeader } from "@/components/page-header";

export const metadata: Metadata = {
  title: "About us",
  description:
    "StackVest brings investing, transfers, bills, taxes and credit checks together in one app, for Nigerians at home and abroad.",
  alternates: { canonical: "/about" },
};

// TODO: Swap in a photo of your own for the About page. This one is shared
// with the Contact page for now.
const HERO_IMAGE = "/about-hero.webp";

export default function AboutPage() {
  return (
    <main className="flex-1 bg-white font-sans text-brand-dark">
      <PageHeader
        title="About StackVest"
        description="We bring your everyday money tasks together in one app, for Nigerians at home and abroad."
        backgroundImage={HERO_IMAGE}
        isFullHeight
      />
      <MissionSection />
      <AudienceSection />
      <ServicesSection />
      <ValuesSection />
      <TrustSection />
      <CallToAction />
    </main>
  );
}
