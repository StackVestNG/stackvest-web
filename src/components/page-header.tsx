import Image from "next/image";

/** Centers the text in the space below the navbar. */
const SPACING = "px-6 pb-28 pt-44 md:pb-38 md:pt-56";

interface PageHeaderProps {
  readonly title: string;
  readonly description: string;
  /** A decorative photo, shown under a dark overlay with white text. */
  readonly backgroundImage?: string;
  /** Fills the whole screen, with the text centered. */
  readonly isFullHeight?: boolean;
}

export function PageHeader({
  title,
  description,
  backgroundImage,
  isFullHeight = false,
}: PageHeaderProps) {
  const height = isFullHeight
    ? "flex min-h-svh flex-col items-center justify-center"
    : "";

  return (
    <header
      data-background={backgroundImage ? "dark" : "light"}
      className={`relative isolate overflow-hidden text-center ${SPACING} ${height} ${backgroundImage ? "bg-black text-white" : "bg-brand-mist"}`}
    >
      {backgroundImage && (
        <>
          <Image
            src={backgroundImage}
            alt=""
            fill
            sizes="100vw"
            loading="eager"
            fetchPriority="high"
            className="-z-20 object-cover object-top"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10 bg-black/60"
          />
        </>
      )}
      <h1 className="mx-auto max-w-3xl text-balance text-4xl font-semibold tracking-tight md:text-6xl">
        {title}
      </h1>
      <p
        className={`mx-auto mt-6 max-w-xl text-pretty text-lg ${backgroundImage ? "text-white/90" : "text-brand-dark/80"}`}
      >
        {description}
      </p>
    </header>
  );
}
