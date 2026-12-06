import type { Metadata } from "next";
import {
  BenefitsSection,
  CareersHero,
  TeamPhotosSection,
  ValuesSection,
} from "@/components/careers/careers-sections";
import { OpenRoles } from "@/components/careers/open-roles";

export const metadata: Metadata = {
  title: "Careers",
  description:
    "Join StackVest and help Nigerians at home and abroad invest, send money and pay bills with confidence. See our values, benefits and open roles.",
  alternates: { canonical: "/careers" },
};

export default function CareersPage() {
  return (
    <main className="flex-1 bg-white font-sans text-brand-dark">
      <CareersHero />
      <ValuesSection />
      <TeamPhotosSection />
      <BenefitsSection />
      <OpenRoles />
    </main>
  );
}
