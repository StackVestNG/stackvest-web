interface BlogHeroProps {
  readonly eyebrow: string;
  readonly title: string;
  readonly description: string;
}

/** Soft green light over the dark brand green. */
const GLOW =
  "bg-[radial-gradient(ellipse_at_15%_20%,rgb(139_197_61/0.35),transparent_55%),radial-gradient(ellipse_at_85%_85%,rgb(139_197_61/0.28),transparent_50%),radial-gradient(ellipse_at_60%_40%,rgb(226_240_204/0.08),transparent_40%)]";

/** A full-width hero behind the navbar. */
export function BlogHero({ eyebrow, title, description }: BlogHeroProps) {
  return (
    <header
      data-background="dark"
      className={`bg-footer px-6 pb-24 pt-40 text-center text-white md:pb-32 md:pt-52 ${GLOW}`}
    >
      <p className="text-sm font-semibold uppercase tracking-widest text-brand">
        {eyebrow}
      </p>
      <h1 className="mx-auto mt-5 max-w-3xl text-balance text-4xl font-semibold tracking-tight md:text-7xl">
        {title}
      </h1>
      <p className="mx-auto mt-6 max-w-2xl text-pretty text-lg text-white/85 md:text-xl">
        {description}
      </p>
    </header>
  );
}
