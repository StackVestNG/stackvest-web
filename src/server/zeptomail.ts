import "server-only";

const REQUEST_TIMEOUT_MS = 10_000;
/** Files make the request bigger, so it can take longer. */
const ATTACHMENTS_TIMEOUT_MS = 30_000;
const TOKEN_PREFIX = "Zoho-enczapikey";

export interface EmailAttachment {
  readonly name: string;
  readonly mimeType: string;
  /** The file as base64. */
  readonly content: string;
}

export interface Email {
  readonly from: string;
  readonly to: string;
  /** Leave this empty if the visitor didn't give an email address. */
  readonly replyTo: string;
  readonly subject: string;
  readonly text: string;
  readonly attachments?: readonly EmailAttachment[];
}

function getSettings() {
  const url = process.env.ZEPTOMAIL_API_URL?.trim();
  // Zoho may show the token with its prefix, so accept it with or without.
  const token = process.env.ZEPTOMAIL_TOKEN?.trim().replace(
    new RegExp(`^${TOKEN_PREFIX}\\s+`, "i"),
    "",
  );

  if (!url || !token) {
    throw new Error("Set ZEPTOMAIL_API_URL and ZEPTOMAIL_TOKEN.");
  }
  if (!url.startsWith("https://")) {
    throw new Error("ZEPTOMAIL_API_URL must start with https://.");
  }
  return { url, token };
}

/** Sends a plain text email with ZeptoMail (now called Zoho CPaaS). */
export async function sendEmail({
  from,
  to,
  replyTo,
  subject,
  text,
  attachments = [],
}: Email) {
  const { url, token } = getSettings();
  const response = await fetch(url, {
    method: "POST",
    headers: {
      Accept: "application/json",
      Authorization: `${TOKEN_PREFIX} ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: { address: from, name: "Stackvest website" },
      to: [{ email_address: { address: to } }],
      ...(replyTo && { reply_to: [{ address: replyTo }] }),
      subject,
      textbody: text,
      ...(attachments.length > 0 && {
        attachments: attachments.map(({ name, mimeType, content }) => ({
          name,
          mime_type: mimeType,
          content,
        })),
      }),
    }),
    cache: "no-store",
    // Don't send the message on to a different address.
    redirect: "error",
    signal: AbortSignal.timeout(
      attachments.length > 0 ? ATTACHMENTS_TIMEOUT_MS : REQUEST_TIMEOUT_MS,
    ),
  });

  if (!response.ok) {
    // Only use the error code, as the rest could include personal details.
    const code = (await response.text()).match(
      /"(?:error_)?code"\s*:\s*"([A-Z]+_\d+)"/,
    )?.[1];
    throw new Error(
      `ZeptoMail returned ${response.status} (${code ?? "no error code"}).`,
    );
  }
}
