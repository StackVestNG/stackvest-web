import Link from "next/link";
import { BrandPattern } from "@/components/brand-pattern";
import { NAV_ICONS } from "@/components/navbar/detailed-link";
import { SERVICES } from "@/config/site-navigation";
import { AUDIENCES, VALUES } from "./about-content";
import { DownloadAppButton } from "./download-app-button";

const CONTAINER = "mx-auto max-w-6xl px-6";
const EYEBROW = "text-sm font-semibold uppercase tracking-widest";
const HEADING =
  "text-balance text-3xl font-semibold tracking-tight md:text-5xl";
const FOCUS_RING =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-dark";

export function MissionSection() {
  return (
    <section
      aria-labelledby="mission"
      data-background="light"
      className="bg-white py-20 md:py-28"
    >
      <div className={`${CONTAINER} grid gap-10 lg:grid-cols-2 lg:gap-16`}>
        <div>
          <p className={`${EYEBROW} text-brand-dark/70`}>Our mission</p>
          <h2 id="mission" className={`${HEADING} mt-4`}>
            Making everyday money simpler, all in one place.
          </h2>
        </div>
        <div className="space-y-5 text-lg leading-relaxed text-brand-dark/80 lg:pt-10">
          <p>
            Managing money often means juggling separate apps to invest, send
            money, pay bills and handle taxes. StackVest brings these tasks
            together in one app.
          </p>
          <p>
            We want to make tax payments more convenient, financial management
            simpler and building wealth more accessible, so you can make
            informed decisions and build a stronger financial future.
          </p>
        </div>
      </div>
    </section>
  );
}

export function AudienceSection() {
  return (
    <section
      aria-labelledby="audience"
      data-background="light"
      className="bg-[#f5f5f5] py-20 md:py-28"
    >
      <div className={CONTAINER}>
        <p className={`${EYEBROW} text-brand-dark/70`}>Who it’s for</p>
        <h2 id="audience" className={`${HEADING} mt-4 max-w-2xl`}>
          For Nigerians, wherever they live.
        </h2>
        <ul className="mt-12 grid gap-6 md:grid-cols-2">
          {AUDIENCES.map(({ title, description, icon: Icon }) => (
            <li key={title} className="rounded-3xl bg-white p-8 md:p-10">
              <span className="flex size-12 items-center justify-center rounded-2xl bg-brand-pale">
                <Icon
                  aria-hidden="true"
                  className="size-6"
                  strokeWidth={1.75}
                />
              </span>
              <h3 className="mt-8 text-2xl font-semibold tracking-tight">
                {title}
              </h3>
              <p className="mt-3 text-lg text-brand-dark/80">{description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function ServicesSection() {
  return (
    <section
      aria-labelledby="services"
      data-background="light"
      className="bg-white py-20 md:py-28"
    >
      <div className={CONTAINER}>
        <p className={`${EYEBROW} text-brand-dark/70`}>What you can do</p>
        <h2 id="services" className={`${HEADING} mt-4 max-w-2xl`}>
          Six services. One app.
        </h2>
        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map(({ label, description, href, icon }) => {
            const Icon = NAV_ICONS[icon];
            return (
              <li key={href}>
                <Link
                  href={href}
                  prefetch={false}
                  className={`flex h-full flex-col rounded-3xl border border-brand-dark/10 p-6 transition-colors hover:border-brand hover:bg-brand-mist ${FOCUS_RING}`}
                >
                  <span className="flex size-11 items-center justify-center rounded-xl bg-brand-pale">
                    <Icon
                      aria-hidden="true"
                      className="size-5"
                      strokeWidth={1.75}
                    />
                  </span>
                  <span className="mt-6 text-xl font-semibold tracking-tight">
                    {label}
                  </span>
                  <span className="mt-2 text-brand-dark/75">{description}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

export function ValuesSection() {
  return (
    <section
      aria-labelledby="values"
      data-background="dark"
      className="bg-footer py-20 text-white md:py-28"
    >
      <div className={CONTAINER}>
        <p className={`${EYEBROW} text-brand`}>What we stand for</p>
        <h2 id="values" className={`${HEADING} mt-4 max-w-2xl`}>
          The principles behind every feature.
        </h2>
        <ol className="mt-12 grid gap-x-10 gap-y-12 md:grid-cols-2 lg:grid-cols-4">
          {VALUES.map(({ title, description }, index) => (
            <li key={title} className="border-t border-white/20 pt-6">
              <span className="text-sm tabular-nums text-brand">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-3 text-xl font-semibold tracking-tight">
                {title}
              </h3>
              <p className="mt-3 text-white/80">{description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

const TEXT_LINK = `rounded-sm font-medium underline decoration-brand decoration-2 underline-offset-4 hover:decoration-brand-dark ${FOCUS_RING}`;

export function TrustSection() {
  return (
    <section
      aria-labelledby="trust"
      data-background="light"
      className="bg-white pt-20 md:pt-28"
    >
      <div
        className={`${CONTAINER} grid gap-6 md:grid-cols-[auto_1fr] md:gap-12`}
      >
        <h2 id="trust" className="text-2xl font-semibold tracking-tight">
          StackVest is not a bank.
        </h2>
        <p className="text-lg text-brand-dark/80">
          We’re a financial technology company that provides its services with
          licensed partners. Read our{" "}
          <Link href="/terms" className={TEXT_LINK}>
            Terms & Conditions
          </Link>
          ,{" "}
          <Link href="/privacy" className={TEXT_LINK}>
            privacy policy
          </Link>{" "}
          and{" "}
          <Link href="/aml" className={TEXT_LINK}>
            AML policy
          </Link>{" "}
          to learn how we work.
        </p>
      </div>
    </section>
  );
}

export function CallToAction() {
  return (
    <section
      aria-labelledby="get-started"
      data-background="light"
      className="bg-white px-6 py-20 md:py-28"
    >
      <div
        data-background="dark"
        className="relative mx-auto max-w-6xl overflow-hidden rounded-3xl bg-footer px-6 pb-24 pt-16 text-center text-white md:px-16 md:pb-32 md:pt-20"
      >
        <h2 id="get-started" className={`${HEADING} mx-auto max-w-2xl`}>
          Start stacking with StackVest.
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-lg text-white/80">
          We’re launching soon. Download the app to get started, or get in touch
          if you have questions.
        </p>
        <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <DownloadAppButton />
          <Link
            href="/contact"
            className="inline-flex items-center justify-center rounded-full border border-white/40 px-6 py-3.5 font-medium transition-colors hover:border-white hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            Contact us
          </Link>
        </div>
        <div className="absolute inset-x-0 bottom-0 opacity-20">
          <BrandPattern className="min-w-160" />
        </div>
      </div>
    </section>
  );
}
