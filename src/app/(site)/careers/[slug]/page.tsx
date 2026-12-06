import type { Metadata } from "next";
import { ArrowLeft, ArrowRight, BriefcaseBusiness, MapPin } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { applyHref } from "@/components/careers/apply-href";
import { BENEFITS } from "@/components/careers/careers-content";
import { PROSE } from "@/components/prose";
import { getRole, ROLES } from "@/content/careers/roles";

const FOCUS_RING =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-dark";

const APPLY_BUTTON = `inline-flex items-center justify-center gap-2 rounded-full bg-footer px-6 py-3.5 font-medium text-white transition-colors hover:bg-brand hover:text-brand-dark ${FOCUS_RING}`;

const SECTION_HEADING = "text-2xl font-semibold tracking-tight md:text-3xl";

/** Paragraph and list styles for each section's text. */
const BODY = `${PROSE} text-lg`;

export function generateStaticParams() {
  return ROLES.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/careers/[slug]">): Promise<Metadata> {
  const role = getRole((await params).slug);
  // Also called here so search engines, which wait for metadata, get a 404.
  if (!role) notFound();

  return {
    title: `${role.title} | Careers`,
    description: `${role.description} ${role.type}, ${role.location}.`,
    alternates: { canonical: `/careers/${role.slug}` },
  };
}

export default async function RolePage({
  params,
}: PageProps<"/careers/[slug]">) {
  const role = getRole((await params).slug);
  if (!role) notFound();

  const applyLink = applyHref(`Application: ${role.title}`);

  return (
    <main
      data-background="light"
      className="flex-1 bg-white font-sans text-brand-dark"
    >
      <div className="mx-auto max-w-7xl px-6 pb-28 pt-36 md:pb-40 md:pt-44 lg:px-8">
        <Link
          href="/careers#open-roles"
          className={`inline-flex items-center gap-2 rounded-full font-medium text-brand-dark/75 transition-colors hover:text-brand-dark ${FOCUS_RING}`}
        >
          <ArrowLeft aria-hidden="true" className="size-4" />
          All open roles
        </Link>
        <p className="mt-10 text-sm font-semibold uppercase tracking-widest text-brand-dark/70">
          {role.team}
        </p>
        <h1 className="mt-4 max-w-4xl text-balance text-5xl font-semibold tracking-tight md:text-7xl">
          {role.title}
        </h1>

        <div className="mt-12 grid grid-cols-[minmax(0,1fr)] gap-10 md:mt-16 lg:grid-cols-[22rem_minmax(0,1fr)] lg:gap-16">
          <aside
            aria-label="Role summary"
            className="lg:sticky lg:top-32 lg:self-start"
          >
            <div className="rounded-3xl border border-brand-dark/10 p-6 md:p-8">
              <p className="flex items-center gap-3 text-xl font-semibold tracking-tight">
                <MapPin aria-hidden="true" className="size-6 shrink-0" />
                {role.location}
              </p>
              <p className="mt-2 flex items-center gap-3 text-lg text-brand-dark/75">
                <BriefcaseBusiness
                  aria-hidden="true"
                  className="size-6 shrink-0"
                  strokeWidth={1.75}
                />
                {role.type}
              </p>
              <p className="mt-6 border-t border-brand-dark/10 pt-6 text-pretty text-lg text-brand-dark/75">
                {role.summary}
              </p>
              <a href={applyLink} className={`${APPLY_BUTTON} mt-8 w-full`}>
                Apply now
                <ArrowRight aria-hidden="true" className="size-4" />
              </a>
            </div>
          </aside>

          <article className="min-w-0 max-w-3xl">
            <section aria-labelledby="overview">
              <h2 id="overview" className={SECTION_HEADING}>
                Overview
              </h2>
              <div className={`mt-4 ${BODY}`}>
                <p>{role.overview}</p>
              </div>
            </section>
            <section aria-labelledby="responsibilities" className="mt-12">
              <h2 id="responsibilities" className={SECTION_HEADING}>
                What you’ll do
              </h2>
              <div className={`mt-4 ${BODY}`}>
                <ul>
                  {role.responsibilities.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </section>
            <section aria-labelledby="qualifications" className="mt-12">
              <h2 id="qualifications" className={SECTION_HEADING}>
                What we’re looking for
              </h2>
              <div className={`mt-4 ${BODY}`}>
                <ul>
                  {role.qualifications.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </section>
            <section aria-labelledby="offer" className="mt-12">
              <h2 id="offer" className={SECTION_HEADING}>
                What we offer
              </h2>
              <div className={`mt-4 ${BODY}`}>
                <ul>
                  {BENEFITS.map(({ title, description }) => (
                    <li key={title}>
                      <strong>{title}:</strong> {description}
                    </li>
                  ))}
                </ul>
              </div>
            </section>

            <div className="mt-14 rounded-3xl bg-brand-mist p-6 md:p-8">
              <p className="text-xl font-semibold tracking-tight">
                Sound like you?
              </p>
              <p className="mt-2 text-brand-dark/75">
                Send us your CV and a few lines about why you’d like to join. We
                read every application.
              </p>
              <a href={applyLink} className={`${APPLY_BUTTON} mt-6`}>
                Apply now
                <ArrowRight aria-hidden="true" className="size-4" />
              </a>
            </div>
          </article>
        </div>
      </div>
    </main>
  );
}
