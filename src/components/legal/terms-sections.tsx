import type { LegalSection } from "./legal-page";
import { ACCOUNT_SECTIONS } from "./terms/account-sections";
import { CLOSING_SECTIONS } from "./terms/closing-sections";
import { CONDUCT_SECTIONS } from "./terms/conduct-sections";
import { SERVICE_SECTIONS } from "./terms/service-sections";

// These terms cover the website, the app and every service. Update them
// before adding, changing or removing a service or partner.
export const TERMS_SECTIONS: readonly LegalSection[] = [
  ...ACCOUNT_SECTIONS,
  ...SERVICE_SECTIONS,
  ...CONDUCT_SECTIONS,
  ...CLOSING_SECTIONS,
];
