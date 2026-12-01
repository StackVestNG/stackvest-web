"use server";

import { headers } from "next/headers";
import {
  formatContactMessage,
  parseContactMessage,
  type ContactResult,
} from "@/components/contact/contact-message";
import { CONTACT_EMAIL, CONTACT_SENDER } from "@/config/contact";
import { allowAttempt } from "@/server/rate-limit";
import { sendEmail } from "@/server/zeptomail";

async function getVisitorAddress(): Promise<string> {
  const forwardedFor = (await headers()).get("x-forwarded-for");
  return forwardedFor?.split(",")[0].trim() || "unknown";
}

/** Anyone can call this, so it checks the input instead of trusting the form. */
export async function sendContactMessage(
  input: unknown,
): Promise<ContactResult> {
  const message = parseContactMessage(input);
  if (!message) return "invalid";

  if (!allowAttempt(await getVisitorAddress())) return "rate-limited";

  try {
    await sendEmail({
      from: CONTACT_SENDER,
      to: CONTACT_EMAIL,
      replyTo: message.email,
      subject: `Website message: ${message.topic}`,
      text: formatContactMessage(message),
    });
    return "sent";
  } catch (error) {
    console.error(
      "Contact form email failed:",
      error instanceof Error ? error.message : "Unknown error",
    );
    return "failed";
  }
}
