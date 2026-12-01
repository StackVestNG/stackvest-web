import {
  MESSAGE_MAX_LENGTH,
  parseEmail,
  parseLine,
  parseText,
} from "@/lib/forms";

export const PROBLEMS: readonly string[] = [
  "A payment or transfer",
  "An investment",
  "A fee or charge",
  "An app error",
  "Signing in",
  "Fraud or security",
  "Something else",
];

export const URGENCIES = [
  { label: "Low", description: "It’s a small issue" },
  { label: "Medium", description: "It’s hard to use the app" },
  { label: "High", description: "My money or account is at risk" },
] as const;

export const REFERENCE_MAX_LENGTH = 100;

/** Only the reference can be empty. */
export interface ProblemReport {
  readonly problem: string;
  readonly urgency: string;
  readonly details: string;
  readonly reference: string;
  readonly email: string;
}

/** Returns a trimmed report, or null if anything in it is invalid. */
export function parseProblemReport(input: unknown): ProblemReport | null {
  if (typeof input !== "object" || input === null) return null;

  const fields = input as Partial<Record<keyof ProblemReport, unknown>>;
  const problem = PROBLEMS.find((option) => option === fields.problem);
  const urgency = URGENCIES.find(
    ({ label }) => label === fields.urgency,
  )?.label;
  const details = parseText(fields.details, MESSAGE_MAX_LENGTH);
  const reference = parseLine(fields.reference, REFERENCE_MAX_LENGTH);
  const email = parseEmail(fields.email);

  if (!problem || !urgency || !details || !email) return null;
  if (reference === null) return null;

  return { problem, urgency, details, reference, email };
}

/** Formats a report as the text of the email sent to the team. */
export function formatProblemReport({
  problem,
  urgency,
  details,
  reference,
  email,
}: ProblemReport): string {
  return [
    `Problem: ${problem}`,
    `Urgency: ${urgency}`,
    `Transaction reference: ${reference || "Not given"}`,
    `Email: ${email}`,
    "",
    details,
  ].join("\n");
}
