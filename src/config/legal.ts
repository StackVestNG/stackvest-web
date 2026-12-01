/**
 * Facts used in the Terms & Conditions and the privacy policy. Replace every
 * value in [square brackets].
 */
export const LEGAL_DETAILS = {
  companyName: "[registered company name]",
  registrationNumber: "[CAC registration number]",
  address: "[business address]",
  /** The person or team that handles data protection questions. */
  privacyContact: "[name or job title of the privacy contact]",
  hostingProvider: "[website hosting provider]",
  inboxProvider: "[email inbox provider]",
  /** For example, "12 months after we last reply to you". */
  messageRetention: "[how long messages and files are kept]",
  /** For example, "30 days". */
  serverLogRetention: "[how long server logs are kept]",
  effectiveDate: "[date]",
} as const;

/** Change this to true once a lawyer has approved both pages. */
const IS_APPROVED: boolean = false;

/**
 * Draft pages show a notice and ask search engines not to list them. They stay
 * drafts until they're approved and every detail is filled in.
 */
export const IS_LEGAL_DRAFT =
  !IS_APPROVED ||
  Object.values(LEGAL_DETAILS).some((detail) => detail.startsWith("["));
