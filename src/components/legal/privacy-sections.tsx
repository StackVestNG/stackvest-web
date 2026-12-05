import type { LegalSection } from "./legal-page";
import { COLLECT_SECTIONS } from "./privacy/collect-sections";
import { PROTECT_SECTIONS } from "./privacy/protect-sections";
import { RIGHTS_SECTIONS } from "./privacy/rights-sections";
import { USE_SECTIONS } from "./privacy/use-sections";

// Keep this in step with the website and app. Update it before adding or
// changing data you collect, forms, cookies, analytics or service providers.
export const PRIVACY_SECTIONS: readonly LegalSection[] = [
  ...COLLECT_SECTIONS,
  ...USE_SECTIONS,
  ...PROTECT_SECTIONS,
  ...RIGHTS_SECTIONS,
];
