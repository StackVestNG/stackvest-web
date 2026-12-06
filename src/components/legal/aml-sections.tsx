import { CHECKS_SECTIONS } from "./aml/checks-sections";
import { GOVERNANCE_SECTIONS } from "./aml/governance-sections";
import { POLICY_SECTIONS } from "./aml/policy-sections";
import type { LegalSection } from "./legal-page";

// Keep this in step with how StackVest and its partners actually run checks.
// The board must approve every change.
export const AML_SECTIONS: readonly LegalSection[] = [
  ...POLICY_SECTIONS,
  ...CHECKS_SECTIONS,
  ...GOVERNANCE_SECTIONS,
];
