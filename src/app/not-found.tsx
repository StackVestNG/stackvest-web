import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { BrandPattern } from "@/components/brand-pattern";

export const metadata: Metadata = {
  title: "Page not found",
  description: "We couldn’t find the page you were looking for.",
};

/** Soft green light over the dark brand green, as on the blog hero. */
const GLOW =
  "bg-[radial-gradient(ellipse_at_20%_20%,rgb(139_197_61/0.3),transparent_55%),radial-gradient(ellipse_at_80%_80%,rgb(139_197_61/0.22),transparent_50%)]";

const FOCUS_RING =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";

export default function NotFound() {
  return (
    // Full screen, with no navbar or footer: it sits outside the site layout.
    <main
      className={`relative isolate flex min-h-svh flex-1 flex-col items-center justify-center overflow-hidden bg-footer px-6 py-32 text-center font-sans text-white ${GLOW}`}
    >
      <Link
        href="/"
        aria-label="StackVest home"
        className={`absolute left-1/2 top-8 -translate-x-1/2 rounded-sm md:top-10 ${FOCUS_RING}`}
      >
        <Image
          src="/stackvest-logo-light.svg"
          alt=""
          width={170}
          height={25}
          priority
          className="h-7 w-auto md:h-8"
        />
      </Link>
      <p
        aria-hidden="true"
        className="text-[7rem] font-semibold leading-none tracking-tighter text-brand md:text-[12rem]"
      >
        404
      </p>
      <h1 className="mt-6 max-w-2xl text-balance text-4xl font-semibold tracking-tight md:text-6xl">
        We can’t find that page
      </h1>
      <p className="mx-auto mt-6 max-w-xl text-pretty text-lg text-white/80">
        The link may be broken, or the page may have moved. Check the address,
        or head back to the home page.
      </p>
      <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
        <Link
          href="/"
          className={`inline-flex items-center justify-center rounded-full bg-white px-6 py-3.5 font-medium text-brand-dark transition-colors hover:bg-brand ${FOCUS_RING}`}
        >
          Go to the home page
        </Link>
        <Link
          href="/contact"
          className={`inline-flex items-center justify-center rounded-full border border-white/40 px-6 py-3.5 font-medium transition-colors hover:border-white hover:bg-white/10 ${FOCUS_RING}`}
        >
          Contact us
        </Link>
      </div>
      <div className="absolute inset-x-0 bottom-0 -z-10 opacity-20">
        <BrandPattern className="min-w-160" />
      </div>
    </main>
  );
}
