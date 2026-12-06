import type { ReactNode } from "react";
import { PageHeader } from "@/components/page-header";
import { PROSE } from "@/components/prose";
import {
  LEGAL_APPROVALS,
  LEGAL_DETAILS,
  type LegalPageName,
} from "@/config/legal";
import { LegalContents } from "./legal-contents";

export interface LegalSection {
  /** Used in links to this section, so avoid changing it. */
  readonly id: string;
  readonly title: string;
  readonly content: ReactNode;
}

/** Styles the plain paragraphs, lists and links in each section. */
const CONTENT = `mt-4 ${PROSE}`;

interface LegalPageProps {
  /** Pages a lawyer hasn’t approved yet show a draft notice. */
  readonly page: LegalPageName;
  readonly title: string;
  readonly description: string;
  readonly sections: readonly LegalSection[];
}

export function LegalPage({
  page,
  title,
  description,
  sections,
}: LegalPageProps) {
  const isDraft = !LEGAL_APPROVALS[page];

  return (
    <main
      data-background="light"
      className="flex-1 bg-white font-sans text-brand-dark"
    >
      <PageHeader title={title} description={description} />
      <div className="mx-auto grid max-w-6xl gap-12 px-6 py-16 md:py-24 lg:grid-cols-[18rem_minmax(0,1fr)] lg:gap-16">
        <LegalContents
          items={sections.map(({ id, title }) => ({ id, title }))}
        />
        <div className="min-w-0 max-w-3xl">
          {isDraft && (
            <p className="mb-8 rounded-2xl border border-brand-dark/50 bg-brand-mist p-5">
              <strong className="font-semibold">Draft:</strong> this page isn’t
              final or in effect yet. Details in [square brackets] still need to
              be added.
            </p>
          )}
          <p className="text-brand-dark/80">
            In effect from {LEGAL_DETAILS.effectiveDate}
          </p>
          {sections.map(({ id, title: sectionTitle, content }) => (
            <section key={id} aria-labelledby={id} className="mt-12">
              <h2
                id={id}
                className="text-2xl font-semibold tracking-tight md:text-3xl"
              >
                {sectionTitle}
              </h2>
              <div className={CONTENT}>{content}</div>
            </section>
          ))}
        </div>
      </div>
    </main>
  );
}
