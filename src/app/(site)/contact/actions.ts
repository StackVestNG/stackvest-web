"use server";

import {
  formatContactMessage,
  parseContactMessage,
} from "@/components/contact/contact-message";
import type { FormResult } from "@/lib/forms";
import { submitForm } from "@/server/submit-form";

/** Anyone can call this, so it checks the input instead of trusting the form. */
export async function sendContactMessage(input: unknown): Promise<FormResult> {
  const message = parseContactMessage(input);
  if (!message) return "invalid";

  return submitForm("Contact form", {
    replyTo: message.email,
    subject: `Website message: ${message.topic}`,
    text: formatContactMessage(message),
  });
}
