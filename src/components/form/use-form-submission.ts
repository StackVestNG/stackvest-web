import { useEffect, useTransition } from "react";
import { toast } from "sonner";
import type { FormResult } from "@/lib/forms";

const SUCCESS_DURATION_MS = 8000;

const ERROR_TEXT: Record<Exclude<FormResult, "sent">, string> = {
  invalid: "Please check your details and try again.",
  "invalid-files": "Please check your files and try again.",
  "rate-limited":
    "We can’t accept more messages right now. Please try again in 10 minutes.",
  failed: "We couldn’t confirm that your message was sent. Please try again.",
};

interface FormSubmissionOptions {
  /** Shown if the form can't be sent. */
  readonly recipient: string;
  readonly successTitle: string;
}

/** Sends a form once at a time and shows the result in a notification. */
export function useFormSubmission({
  recipient,
  successTitle,
}: FormSubmissionOptions) {
  const [isSending, startSending] = useTransition();

  // Next.js keeps the visitor's draft when they leave this page. Close any
  // notifications, so they don't follow the visitor to other pages.
  useEffect(
    () => () => {
      toast.dismiss();
    },
    [],
  );

  const showResult = (result: FormResult) => {
    if (result === "sent") {
      toast.success(successTitle, {
        description: "It’s on its way to our team.",
        duration: SUCCESS_DURATION_MS,
      });
      return;
    }

    toast.error(ERROR_TEXT[result], {
      description: `You can also email ${recipient}.`,
      // Stays open so visitors have time to copy the email address.
      duration: Infinity,
    });
  };

  const submit = (send: () => Promise<FormResult>, onSent: () => void) => {
    if (isSending) return;

    toast.dismiss();
    startSending(async () => {
      let result: FormResult = "failed";
      try {
        result = await send();
      } catch (error) {
        // For example, the connection dropped or the site was just updated.
        console.error("Form request failed:", error);
      }

      showResult(result);
      if (result === "sent") startSending(onSent);
    });
  };

  return { isSending, submit };
}
