import Image from "next/image";
import Link from "next/link";
import { NAV_FOCUS_RING } from "./styles";
import type { Background } from "./use-background-behind";

/** Each logo is named after its wordmark color, not the background it suits. */
const LOGO_VISIBILITY: Record<
  Background,
  { readonly darkLogo: string; readonly lightLogo: string }
> = {
  light: { darkLogo: "opacity-100", lightLogo: "opacity-0" },
  dark: { darkLogo: "opacity-0", lightLogo: "opacity-100" },
  page: {
    darkLogo: "opacity-100 dark:opacity-0",
    lightLogo: "opacity-0 dark:opacity-100",
  },
};

interface LogoImageProps {
  readonly src: string;
  readonly className: string;
}

function LogoImage({ src, className }: LogoImageProps) {
  return (
    <Image
      src={src}
      alt=""
      width={629}
      height={94}
      loading="eager"
      className={`col-start-1 row-start-1 h-6 w-auto transition-opacity duration-200 motion-reduce:transition-none sm:h-7 md:h-5 lg:h-7 ${className}`}
    />
  );
}

interface NavbarLogoProps {
  readonly background: Background;
  readonly onClick: () => void;
}

export function NavbarLogo({ background, onClick }: NavbarLogoProps) {
  const { darkLogo, lightLogo } = LOGO_VISIBILITY[background];

  return (
    <Link
      href="/"
      aria-label="StackVest home"
      onClick={onClick}
      className={`pointer-events-auto grid h-12 items-center justify-self-start rounded-sm ${NAV_FOCUS_RING}`}
    >
      {/* Both logos share one grid cell, so switching never moves anything. */}
      <LogoImage src="/stackvest-logo-dark.svg" className={darkLogo} />
      <LogoImage src="/stackvest-logo-light.svg" className={lightLogo} />
    </Link>
  );
}
