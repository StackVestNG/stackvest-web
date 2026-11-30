import "@fortawesome/fontawesome-free/css/fontawesome.min.css";
import "@fortawesome/fontawesome-free/css/brands.min.css";

export type BrandIconName =
  | "x"
  | "instagram"
  | "facebook"
  | "youtube"
  | "apple"
  | "google-play";

const ICON_CLASSES: Readonly<Record<BrandIconName, string>> = {
  x: "fa-x-twitter",
  instagram: "fa-instagram",
  facebook: "fa-facebook-f",
  youtube: "fa-youtube",
  apple: "fa-apple",
  "google-play": "fa-google-play",
};

interface BrandIconProps {
  readonly name: BrandIconName;
  readonly className?: string;
}

export function BrandIcon({ name, className = "text-lg" }: BrandIconProps) {
  return (
    <i
      aria-hidden="true"
      className={`fa-brands ${ICON_CLASSES[name]} ${className}`}
    />
  );
}
