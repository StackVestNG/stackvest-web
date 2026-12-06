/**
 * Facts used in the Terms & Conditions and the privacy policy. Replace every
 * value in [square brackets].
 */
export const LEGAL_DETAILS = {
  companyName: "[registered company name]",
  registrationNumber: "[CAC registration number]",
  address: "[business address]",
  /** The person or team responsible for anti-money laundering checks. */
  complianceContact: "[name or job title of the compliance officer]",
  /** The person or team that handles data protection questions. */
  privacyContact: "[name or job title of the privacy contact]",
  hostingProvider: "[website hosting provider]",
  inboxProvider: "[email inbox provider]",
  /** For example, "12 months after we last reply to you". */
  messageRetention: "[how long messages and files are kept]",
  /** For example, "30 days". */
  serverLogRetention: "[how long server logs are kept]",
  effectiveDate: "1 December 2026",
  supportPhone: "+234 915 917 7731",
  /** For example, "Example Securities Limited, licensed by the SEC". */
  investmentPartner:
    "[licensed broker or investment partner and its regulator]",
  /** For example, "in your name, held by Example Custodian Limited". */
  investmentCustody: "[how and by whom investments are held for customers]",
  /** The licensed partners that hold money and process payments. */
  paymentPartner: "[licensed payment partner and its regulator]",
  creditBureau: "[credit bureau used for credit checks]",
  /** For example, "30 days". */
  changeNotice: "[notice period before changes that affect you]",
  /** For example, "within 24 hours". */
  complaintAcknowledgement: "[time to acknowledge a complaint]",
  /** For example, "within 14 working days". */
  complaintResolution: "[time to give a final answer to a complaint]",
  /** For example, "six years after your account closes". */
  accountRetention:
    "[how long account, identity and transaction records are kept]",
  /** Cloud, messaging and other providers the app uses. */
  appProviders: "[cloud hosting, messaging and support tools the app uses]",
  /** Analytics, crash reporting or advertising tools in the app, or "none". */
  appTracking: "[analytics and crash reporting tools in the app]",
} as const;

/** Set each page to true once a lawyer has approved it. */
export const LEGAL_APPROVALS = {
  terms: true,
  privacy: true,
  aml: true,
} as const satisfies Record<string, boolean>;

export type LegalPageName = keyof typeof LEGAL_APPROVALS;

const hasMissingDetails = Object.values(LEGAL_DETAILS).some((detail) =>
  detail.startsWith("["),
);

/**
 * Search engines aren't asked to list a page until it's approved and every
 * detail in [square brackets] is filled in.
 */
export function canIndexLegalPage(page: LegalPageName): boolean {
  return LEGAL_APPROVALS[page] && !hasMissingDetails;
}
