import type { Metadata } from "next";
import { LegalPage } from "@/components/legal/legal-page";
import { PRIVACY_SECTIONS } from "@/components/legal/privacy-sections";
import { canIndexLegalPage } from "@/config/legal";

export const metadata: Metadata = {
  title: "Privacy policy",
  description:
    "How StackVest collects, uses and protects personal data on its website and app, and the rights you have.",
  alternates: { canonical: "/privacy" },
  robots: { index: canIndexLegalPage("privacy") },
};

export default function PrivacyPage() {
  return (
    <LegalPage
      page="privacy"
      title="Privacy policy"
      description="How we collect, use and protect your data when you use StackVest."
      sections={PRIVACY_SECTIONS}
    />
  );
}
