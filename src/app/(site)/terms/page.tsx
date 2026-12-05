import type { Metadata } from "next";
import { LegalPage } from "@/components/legal/legal-page";
import { TERMS_SECTIONS } from "@/components/legal/terms-sections";
import { canIndexLegalPage } from "@/config/legal";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: "The terms for using the StackVest website, app and services.",
  alternates: { canonical: "/terms" },
  robots: { index: canIndexLegalPage("terms") },
};

export default function TermsPage() {
  return (
    <LegalPage
      page="terms"
      title="Terms & Conditions"
      description="The agreement between you and StackVest for our website, app and services."
      sections={TERMS_SECTIONS}
    />
  );
}
