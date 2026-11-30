import type { Metadata } from "next";
import { FAQS } from "@/components/faq/faq-content";
import { FaqItem } from "@/components/faq/faq-item";

export const metadata: Metadata = {
  title: "Frequently asked questions | StackVest",
  description:
    "Answers to common questions about the StackVest app, including money transfers, bills, taxes, credit profiles and fees.",
};

export default function FaqsPage() {
  return (
    <main
      data-background="light"
      className="flex-1 bg-white font-sans text-brand-dark"
    >
      <header className="bg-brand-mist px-6 pb-40 pt-32 text-center md:pb-50 md:pt-44">
        <h1 className="mx-auto max-w-3xl text-balance text-4xl font-semibold tracking-tight md:text-6xl">
          Frequently asked questions
        </h1>
        <p className="mx-auto mt-6 max-w-xl text-pretty text-lg text-brand-dark/80">
          Find out what the app does, who it’s for and how fees work.
        </p>
      </header>
      <div className="mx-auto max-w-4xl px-6 py-16 md:py-24">
        {FAQS.map((faq) => (
          <FaqItem key={faq.question} {...faq} />
        ))}
      </div>
    </main>
  );
}
