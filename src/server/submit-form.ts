import "server-only";

import { headers } from "next/headers";
import { CONTACT_EMAIL, CONTACT_SENDER } from "@/config/contact";
import type { FormResult } from "@/lib/forms";
import { allowAttempt } from "./rate-limit";
import { sendEmail, type Email } from "./zeptomail";

async function getVisitorAddress(): Promise<string> {
  const forwardedFor = (await headers()).get("x-forwarded-for");
  return forwardedFor?.split(",")[0].trim() || "unknown";
}

/**
 * Emails a form to the team. All forms share one rate limit. Check the input
 * before calling this.
 */
export async function submitForm(
  formName: string,
  email: Omit<Email, "from" | "to">,
): Promise<FormResult> {
  if (!allowAttempt(await getVisitorAddress())) return "rate-limited";

  try {
    await sendEmail({ ...email, from: CONTACT_SENDER, to: CONTACT_EMAIL });
    return "sent";
  } catch (error) {
    console.error(
      `${formName} email failed:`,
      error instanceof Error ? error.message : "Unknown error",
    );
    return "failed";
  }
}
