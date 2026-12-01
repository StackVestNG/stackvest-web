/** The longest email address allowed by email standards. */
export const EMAIL_MAX_LENGTH = 254;
export const EMAIL_PATTERN = String.raw`[^\s@]+@[^\s@]+\.[^\s@]+`;
export const MESSAGE_MAX_LENGTH = 5000;

export type FormResult =
  | "sent"
  | "invalid"
  | "invalid-files"
  | "rate-limited"
  | "failed";

/** Returns trimmed text, or null if it's not text or it's too long. */
export function parseText(value: unknown, maxLength: number): string | null {
  if (typeof value !== "string") return null;
  const text = value.trim();
  return text.length <= maxLength ? text : null;
}

/** Also rejects line breaks and other control characters. */
export function parseLine(value: unknown, maxLength: number): string | null {
  const text = parseText(value, maxLength);
  return text === null || /\p{Cc}/u.test(text) ? null : text;
}

export function matches(value: string, pattern: string): boolean {
  return new RegExp(`^(?:${pattern})$`).test(value);
}

/** Returns a trimmed email address, "" if it's empty, or null if invalid. */
export function parseEmail(value: unknown): string | null {
  const email = parseLine(value, EMAIL_MAX_LENGTH);
  return email && !matches(email, EMAIL_PATTERN) ? null : email;
}
