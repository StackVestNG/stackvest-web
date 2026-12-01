import { SERVICES } from "@/config/site-navigation";
import { MESSAGE_MAX_LENGTH, parseEmail, parseText } from "@/lib/forms";

export const EXPERIENCES = [
  { label: "Great", emoji: "🤩" },
  { label: "Good", emoji: "🙂" },
  { label: "Okay", emoji: "😐" },
  { label: "Poor", emoji: "🙁" },
] as const;

export const FEEDBACK_TOPICS: readonly string[] = [
  ...SERVICES.map(({ label }) => label),
  "App design",
  "Fees",
  "Customer support",
  "New feature idea",
  "Something else",
];

export const SCORES: readonly string[] = Array.from({ length: 10 }, (_, index) =>
  String(index + 1),
);

/** Only the experience is required. The rest can be empty. */
export interface Feedback {
  readonly experience: string;
  readonly topics: readonly string[];
  readonly details: string;
  readonly score: string;
  readonly email: string;
}

function parseTopics(value: unknown): readonly string[] | null {
  if (!Array.isArray(value) || value.length > FEEDBACK_TOPICS.length) {
    return null;
  }
  const isKnown = value.every((topic) => FEEDBACK_TOPICS.includes(topic));
  return isKnown
    ? FEEDBACK_TOPICS.filter((topic) => value.includes(topic))
    : null;
}

/** Returns trimmed feedback, or null if anything in it is invalid. */
export function parseFeedback(input: unknown): Feedback | null {
  if (typeof input !== "object" || input === null) return null;

  const fields = input as Partial<Record<keyof Feedback, unknown>>;
  const experience = EXPERIENCES.find(
    ({ label }) => label === fields.experience,
  )?.label;
  const topics = parseTopics(fields.topics);
  const details = parseText(fields.details, MESSAGE_MAX_LENGTH);
  const score = ["", ...SCORES].find((option) => option === fields.score);
  const email = parseEmail(fields.email);

  if (!experience || !topics || details === null) return null;
  if (score === undefined || email === null) return null;

  return { experience, topics, details, score, email };
}

/** Formats feedback as the text of the email sent to the team. */
export function formatFeedback({
  experience,
  topics,
  details,
  score,
  email,
}: Feedback): string {
  return [
    `Experience: ${experience}`,
    `Topics: ${topics.join(", ") || "None chosen"}`,
    `Likely to recommend: ${score ? `${score} out of 10` : "Not answered"}`,
    `Email: ${email || "Not given"}`,
    "",
    details || "No details given.",
  ].join("\n");
}
