import { SERVICES } from "@/config/site-navigation";
import {
  matches,
  MESSAGE_MAX_LENGTH,
  parseEmail,
  parseLine,
  parseText,
} from "@/lib/forms";

export const CONTACT_TOPICS: readonly string[] = [
  "General question",
  "Joining the waitlist",
  ...SERVICES.map(({ label }) => label),
  "Something else",
];

export const NAME_MAX_LENGTH = 80;
export const PHONE_MAX_LENGTH = 30;
/** Allows 7 to 15 digits, with spaces, brackets, dots, dashes and "+". */
export const PHONE_PATTERN = String.raw`(?:[\s+\(\)\.\-]*[0-9]){7,15}[\s\(\)\.\-]*`;

export interface ContactMessage {
  readonly name: string;
  readonly email: string;
  /** Optional, so this can be empty. */
  readonly phone: string;
  readonly topic: string;
  readonly message: string;
}

/** Returns a trimmed message, or null if anything in it is invalid. */
export function parseContactMessage(input: unknown): ContactMessage | null {
  if (typeof input !== "object" || input === null) return null;

  const fields = input as Partial<Record<keyof ContactMessage, unknown>>;
  const name = parseLine(fields.name, NAME_MAX_LENGTH);
  const email = parseEmail(fields.email);
  const phone = parseLine(fields.phone, PHONE_MAX_LENGTH);
  const topic = CONTACT_TOPICS.find((option) => option === fields.topic);
  const message = parseText(fields.message, MESSAGE_MAX_LENGTH);

  if (!name || !email || phone === null || !topic || !message) return null;
  if (phone && !matches(phone, PHONE_PATTERN)) return null;

  return { name, email, phone, topic, message };
}

/** Formats a message as the text of the email sent to the team. */
export function formatContactMessage({
  name,
  email,
  phone,
  topic,
  message,
}: ContactMessage): string {
  return [
    `Name: ${name}`,
    `Email: ${email}`,
    ...(phone ? [`Phone: ${phone}`] : []),
    `Topic: ${topic}`,
    "",
    message,
  ].join("\n");
}
