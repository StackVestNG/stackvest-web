import type { ReactNode } from "react";
import { PageHeader } from "@/components/page-header";
import { IS_LEGAL_DRAFT, LEGAL_DETAILS } from "@/config/legal";

export interface LegalSection {
  /** Used in links to this section, so avoid changing it. */
  readonly id: string;
  readonly title: string;
  readonly content: ReactNode;
}

/** Styles the plain paragraphs, lists and links in each section. */
const CONTENT =
  "mt-4 space-y-4 leading-relaxed text-brand-dark/80 wrap-anywhere [&_a]:rounded-sm [&_a]:font-medium [&_a]:text-brand-dark [&_a]:underline [&_a]:decoration-brand [&_a]:decoration-2 [&_a]:underline-offset-4 [&_a:hover]:decoration-brand-dark [&_a:focus-visible]:outline-2 [&_a:focus-visible]:outline-offset-2 [&_a:focus-visible]:outline-brand-dark [&_strong]:font-semibold [&_strong]:text-brand-dark [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-5 [&_li]:marker:text-brand";

function Contents({ sections }: Pick<LegalPageProps, "sections">) {
  return (
    <nav
      aria-labelledby="legal-contents"
      className="lg:sticky lg:top-28 lg:max-h-[calc(100dvh-9rem)] lg:self-start lg:overflow-y-auto"
    >
      <h2 id="legal-contents" className="font-semibold">
        On this page
      </h2>
      <ol className="mt-3">
        {sections.map(({ id, title }) => (
          <li key={id}>
            <a
              href={`#${id}`}
              className="block rounded-lg px-3 py-2 text-brand-dark/80 transition-colors hover:bg-brand-mist hover:text-brand-dark focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-brand-dark"
            >
              {title}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}

interface LegalPageProps {
  readonly title: string;
  readonly description: string;
  readonly sections: readonly LegalSection[];
}

export function LegalPage({ title, description, sections }: LegalPageProps) {
  return (
    <main
      data-background="light"
      className="flex-1 bg-white font-sans text-brand-dark"
    >
      <PageHeader title={title} description={description} />
      <div className="mx-auto grid max-w-6xl gap-12 px-6 py-16 md:py-24 lg:grid-cols-[16rem_minmax(0,1fr)] lg:gap-16">
        <Contents sections={sections} />
        <div className="min-w-0 max-w-3xl">
          {IS_LEGAL_DRAFT && (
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
