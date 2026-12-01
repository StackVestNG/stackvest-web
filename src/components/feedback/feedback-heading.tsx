interface FeedbackHeadingProps {
  readonly title: string;
  /** The end of the title, which has a green highlight. */
  readonly highlight: string;
  readonly description: string;
}

export function FeedbackHeading({
  title,
  highlight,
  description,
}: FeedbackHeadingProps) {
  return (
    <header className="pb-12 pt-8 text-center md:pb-16">
      <h1 className="mx-auto max-w-4xl text-balance text-4xl font-semibold tracking-tight md:text-6xl">
        {title}{" "}
        <span className="inline-block -rotate-1 rounded-2xl bg-brand px-3 pb-1">
          {highlight}
        </span>
      </h1>
      <p className="mx-auto mt-6 max-w-xl text-pretty text-lg text-brand-dark/80">
        {description}
      </p>
    </header>
  );
}
