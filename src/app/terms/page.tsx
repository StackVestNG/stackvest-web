import type { Metadata } from "next";
import { LegalPage } from "@/components/legal/legal-page";
import { TERMS_SECTIONS } from "@/components/legal/terms-sections";
import { IS_LEGAL_DRAFT } from "@/config/legal";

export const metadata: Metadata = {
  title: "Terms & Conditions | StackVest",
  description:
    "The terms for using the StackVest website, including its forms and content.",
  alternates: { canonical: "/terms" },
  robots: { index: !IS_LEGAL_DRAFT },
};

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms & Conditions"
      description="The rules for using the StackVest website."
      sections={TERMS_SECTIONS}
    />
  );
}
