import { CONTACT_EMAIL } from "@/config/contact";

/** An email link to apply, with the subject filled in. */
export function applyHref(subject: string): string {
  return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}`;
}
