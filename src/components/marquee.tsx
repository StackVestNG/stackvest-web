import { BrandMark } from "./brand-mark";

const MARQUEE_PHRASES: readonly string[] = [
  "Send money with ease",
  "Invest in stocks and ETFs",
  "Invest for your goals",
  "One simple app",
  "Check your credit",
  "Pay taxes with StackTax",
  "Pay bills on time",
  "Make local transfers",
  "Build your wealth",
  "Receive money from abroad",
  "Plan for the future",
  "Manage your money",
  "Achieve financial freedom",
  "Secure your finances",
];

interface MarqueeGroupProps {
  /** Marks the copy that fills the gap while the first group scrolls away. */
  readonly isDuplicate?: boolean;
}

function MarqueeGroup({ isDuplicate = false }: MarqueeGroupProps) {
  return (
    <ul
      aria-hidden={isDuplicate}
      className={`flex min-w-full shrink-0 animate-marquee items-center justify-around group-hover:[animation-play-state:paused] motion-reduce:w-full motion-reduce:shrink motion-reduce:animate-none motion-reduce:flex-wrap motion-reduce:justify-center ${isDuplicate ? "motion-reduce:hidden" : ""}`}
    >
      {MARQUEE_PHRASES.map((phrase) => (
        <li
          key={phrase}
          className="flex shrink-0 items-center gap-8 whitespace-nowrap pr-8 md:gap-12 md:pr-12 max-md:motion-reduce:pr-0"
        >
          {phrase}
          <BrandMark className="h-3 w-auto md:h-5 max-md:motion-reduce:hidden" />
        </li>
      ))}
    </ul>
  );
}

/** A continuously scrolling strip. It's static if reduced motion is on. */
export function Marquee() {
  return (
    <section
      aria-label="What you can do with StackVest"
      data-background="light"
      className="group flex overflow-hidden bg-brand-mist py-3 font-sans text-xl font-medium tracking-tight text-brand-dark md:py-4 md:text-4xl"
    >
      <MarqueeGroup />
      <MarqueeGroup isDuplicate />
    </section>
  );
}
