"use server";

import {
  formatFeedback,
  parseFeedback,
} from "@/components/feedback/feedback-message";
import {
  formatProblemReport,
  parseProblemReport,
} from "@/components/feedback/problem-report";
import type { FormResult } from "@/lib/forms";
import { readAttachments } from "@/server/attachments";
import { submitForm } from "@/server/submit-form";

// Anyone can call these, so they check the input instead of trusting the form.

export async function sendFeedback(input: unknown): Promise<FormResult> {
  const feedback = parseFeedback(input);
  if (!feedback) return "invalid";

  return submitForm("Feedback", {
    replyTo: feedback.email,
    subject: `Website feedback: ${feedback.experience}`,
    text: formatFeedback(feedback),
  });
}

/** Expects the files as "files" entries in a FormData upload. */
export async function sendProblemReport(
  input: unknown,
  upload: unknown,
): Promise<FormResult> {
  const report = parseProblemReport(input);
  if (!report) return "invalid";

  const attachments = await readAttachments(upload);
  if (!attachments) return "invalid-files";

  return submitForm("Problem report", {
    replyTo: report.email,
    subject: `Problem report (${report.urgency}): ${report.problem}`,
    text: formatProblemReport(report),
    attachments,
  });
}
