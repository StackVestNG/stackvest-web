import "server-only";

const REQUEST_TIMEOUT_MS = 10_000;
const TOKEN_PREFIX = "Zoho-enczapikey";

interface Email {
  readonly from: string;
  readonly to: string;
  readonly replyTo: string;
  readonly subject: string;
  readonly text: string;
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
export async function sendEmail({ from, to, replyTo, subject, text }: Email) {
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
      reply_to: [{ address: replyTo }],
      subject,
      textbody: text,
    }),
    cache: "no-store",
    // Don't send the message on to a different address.
    redirect: "error",
    signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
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
