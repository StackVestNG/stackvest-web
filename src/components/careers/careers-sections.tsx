import { ArrowDown, ArrowRight } from "lucide-react";
import Link from "next/link";
import { BENEFITS, TEAM_PHOTOS, VALUES } from "./careers-content";
import { TeamPhotoGrid } from "./team-photo-grid";

const CONTAINER = "mx-auto max-w-7xl px-6 lg:px-8";
const HEADING =
  "text-balance text-4xl font-semibold tracking-tight md:text-6xl";
const BUTTON =
  "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2";

/** Soft green light over the dark brand green, as on the 404 page. */
const GLOW =
  "bg-[radial-gradient(ellipse_at_50%_110%,rgb(139_197_61/0.28),transparent_60%),radial-gradient(ellipse_at_15%_10%,rgb(139_197_61/0.14),transparent_45%)]";

export function CareersHero() {
  return (
    <header
      data-background="dark"
      className={`relative isolate flex min-h-svh flex-col items-center justify-center overflow-hidden bg-footer px-6 py-40 text-center text-white ${GLOW}`}
    >
      {/* Faint rings, centered below the text. */}
      <div
        aria-hidden="true"
        className="absolute left-1/2 top-[60%] -z-10 size-[70rem] -translate-x-1/2 rounded-full border border-white/5 md:size-[110rem]"
      />
      <div
        aria-hidden="true"
        className="absolute left-1/2 top-[75%] -z-10 size-[50rem] -translate-x-1/2 rounded-full border border-white/5 md:size-[80rem]"
      />
      <p className="rounded-full bg-white/5 px-5 py-2 text-sm font-medium text-brand ring-1 ring-white/10">
        Careers at StackVest
      </p>
      <h1 className="mt-8 max-w-5xl text-balance text-5xl font-semibold leading-[1.02] tracking-tight md:text-8xl">
        Grow your career with <span className="text-brand">StackVest.</span>
      </h1>
      <p className="mx-auto mt-8 max-w-2xl text-pretty text-lg text-white/75 md:text-xl">
        Help millions of Nigerians at home and abroad invest, send money and pay
        bills with confidence. Join a small team doing work that matters.
      </p>
      <a
        href="#open-roles"
        className={`${BUTTON} mt-10 bg-brand text-brand-dark hover:bg-white focus-visible:outline-white`}
      >
        See open roles
        <ArrowDown aria-hidden="true" className="size-4" />
      </a>
    </header>
  );
}

/**
 * Lines between the values: stacked on mobile, a 2 × 2 grid with a cross
 * of dividers from the small breakpoint up.
 */
function valueCellClass(index: number): string {
  const isTopRow = index < 2;
  const isLeftColumn = index % 2 === 0;
  return [
    "border-brand-dark/10 py-10",
    index === 0 ? "pt-0" : "border-t",
    isTopRow ? "sm:border-t-0 sm:pt-0" : "sm:border-t sm:pb-0",
    isLeftColumn ? "sm:border-r sm:pr-8" : "sm:pl-8",
  ].join(" ");
}

export function ValuesSection() {
  return (
    <section
      aria-labelledby="values"
      data-background="light"
      className="bg-white py-24 md:py-36"
    >
      <div
        className={`${CONTAINER} grid gap-16 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-center lg:gap-20`}
      >
        <div>
          <p className="inline-block rounded-full bg-[#f5f5f5] px-5 py-2 text-sm font-medium text-brand-dark/75">
            Values
          </p>
          <h2 id="values" className={`${HEADING} mt-6`}>
            How we work
          </h2>
          <p className="mt-6 max-w-md text-pretty text-lg text-brand-dark/75">
            We’re builders, designers and money nerds reimagining how Nigerians
            manage their money. These ideas guide how we do it.
          </p>
          <Link
            href="/contact"
            className={`${BUTTON} mt-10 bg-footer text-white hover:bg-brand hover:text-brand-dark focus-visible:outline-brand-dark`}
          >
            Contact us
            <ArrowRight aria-hidden="true" className="size-4" />
          </Link>
        </div>
        <ul className="grid sm:grid-cols-2">
          {VALUES.map(({ title, description, icon: Icon }, index) => (
            <li key={title} className={valueCellClass(index)}>
              <Icon
                aria-hidden="true"
                className="size-8 text-brand-dark"
                strokeWidth={1.5}
              />
              <h3 className="mt-6 text-2xl font-semibold tracking-tight md:text-3xl">
                {title}
              </h3>
              <p className="mt-3 text-pretty text-lg text-brand-dark/70">
                {description}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function TeamPhotosSection() {
  return (
    <section
      aria-labelledby="team"
      data-background="light"
      className="bg-white pb-16 md:pb-20"
    >
      <h2 id="team" className={`${HEADING} mx-auto max-w-3xl px-6 text-center`}>
        Work that matters, with people who care
      </h2>
      {/* Wider than the rest of the page, so the photos fill the screen. */}
      <div className="mx-auto mt-14 max-w-[120rem] px-4 md:mt-0 md:px-6">
        <TeamPhotoGrid photos={TEAM_PHOTOS} />
      </div>
    </section>
  );
}

/** Two columns from the small breakpoint, three from large. */
const SM_COLUMNS = [
  "sm:pl-0 sm:pr-8 sm:border-l-0",
  "sm:pl-8 sm:pr-0 sm:border-l",
];
const LG_COLUMNS = [
  "lg:pl-0 lg:pr-10 lg:border-x-0",
  "lg:px-10 lg:border-x",
  "lg:pl-10 lg:pr-0 lg:border-x-0",
];

/**
 * Every cell in a column gets the same padding, so the icons and text line
 * up, with dividers between the columns.
 */
function benefitCellClass(index: number): string {
  return [
    "border-b border-brand-dark/10 py-10",
    SM_COLUMNS[index % SM_COLUMNS.length],
    LG_COLUMNS[index % LG_COLUMNS.length],
  ].join(" ");
}

export function BenefitsSection() {
  return (
    <section
      aria-labelledby="benefits"
      data-background="light"
      className="bg-white pb-24 md:pb-36"
    >
      <div className={CONTAINER}>
        <h2 id="benefits" className={`${HEADING} text-center`}>
          Benefits that support you
        </h2>
        <ul className="mx-auto mt-14 grid max-w-6xl sm:grid-cols-2 md:mt-20 lg:grid-cols-3">
          {BENEFITS.map(({ title, description, icon: Icon }, index) => (
            <li key={title} className={benefitCellClass(index)}>
              <Icon
                aria-hidden="true"
                className="size-8 text-brand-dark"
                strokeWidth={1.5}
              />
              <h3 className="mt-6 text-2xl font-semibold tracking-tight">
                {title}
              </h3>
              <p className="mt-3 text-pretty text-lg text-brand-dark/70">
                {description}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
