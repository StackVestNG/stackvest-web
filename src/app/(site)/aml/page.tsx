import type { Metadata } from "next";
import { AML_SECTIONS } from "@/components/legal/aml-sections";
import { LegalPage } from "@/components/legal/legal-page";
import { canIndexLegalPage } from "@/config/legal";

export const metadata: Metadata = {
  title: "Anti-money laundering policy",
  description:
    "How StackVest prevents money laundering, terrorist financing and other financial crime, and what we ask of customers.",
  alternates: { canonical: "/aml" },
  robots: { index: canIndexLegalPage("aml") },
};

export default function AmlPage() {
  return (
    <LegalPage
      page="aml"
      title="Anti-money laundering policy"
      description="How we keep financial crime out of StackVest, and what we ask of you."
      sections={AML_SECTIONS}
    />
  );
}
