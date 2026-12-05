import Image from "next/image";

interface BlogHeroProps {
  readonly eyebrow: string;
  readonly title: string;
  readonly description: string;
}

/** A decorative photo, under a brand green overlay so the text stays readable. */
const HERO_IMAGE = "/blog-hero.jpg";

/** A full-width hero behind the navbar. */
export function BlogHero({ eyebrow, title, description }: BlogHeroProps) {
  return (
    <header
      data-background="dark"
      className="relative isolate overflow-hidden bg-footer px-6 pb-24 pt-40 text-center text-white md:pb-32 md:pt-52"
    >
      <Image
        src={HERO_IMAGE}
        alt=""
        fill
        sizes="100vw"
        priority
        className="-z-20 object-cover object-[center_30%]"
      />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-footer/75" />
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
