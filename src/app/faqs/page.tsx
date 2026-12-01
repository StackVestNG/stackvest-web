import type { Metadata } from "next";
import { FAQS } from "@/components/faq/faq-content";
import { FaqItem } from "@/components/faq/faq-item";
import { PageHeader } from "@/components/page-header";

export const metadata: Metadata = {
  title: "Frequently asked questions | StackVest",
  description:
    "Answers to common questions about the StackVest app, including investing, money transfers, bills, taxes, credit profiles and fees.",
  alternates: { canonical: "/faqs" },
};

export default function FaqsPage() {
  return (
    <main
      data-background="light"
      className="flex-1 bg-white font-sans text-brand-dark"
    >
      <PageHeader
        title="Frequently asked questions"
        description="Find out what the app does, who it’s for and how fees work."
      />
      <div className="mx-auto max-w-4xl px-6 py-16 md:py-24">
        {FAQS.map((faq) => (
          <FaqItem key={faq.question} {...faq} />
        ))}
      </div>
    </main>
  );
}
