import type { Metadata } from "next";
import { LegalPage } from "@/components/legal/legal-page";
import { PRIVACY_SECTIONS } from "@/components/legal/privacy-sections";
import { IS_LEGAL_DRAFT } from "@/config/legal";

export const metadata: Metadata = {
  title: "Privacy policy | StackVest",
  description:
    "How StackVest collects, uses and protects personal data on its website, and the rights you have.",
  alternates: { canonical: "/privacy" },
  robots: { index: !IS_LEGAL_DRAFT },
};

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy policy"
      description="How we use and protect your data when you visit this website or contact us."
      sections={PRIVACY_SECTIONS}
    />
  );
}
