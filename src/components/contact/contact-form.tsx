"use client";

import {
  useEffect,
  useState,
  useTransition,
  type ChangeEvent,
  type SubmitEvent,
} from "react";
import { toast } from "sonner";
import { sendContactMessage } from "@/app/contact/actions";
import {
  CONTACT_TOPICS,
  EMAIL_MAX_LENGTH,
  EMAIL_PATTERN,
  MESSAGE_MAX_LENGTH,
  NAME_MAX_LENGTH,
  PHONE_MAX_LENGTH,
  PHONE_PATTERN,
  type ContactMessage,
  type ContactResult,
} from "./contact-message";
import { FloatingLabel } from "./floating-label";
import { FIELD } from "./styles";
import { TextField } from "./text-field";

const EMPTY_MESSAGE: ContactMessage = {
  name: "",
  email: "",
  phone: "",
  topic: CONTACT_TOPICS[0],
  message: "",
};

const SUCCESS_DURATION_MS = 8000;

const ERROR_TEXT: Record<Exclude<ContactResult, "sent">, string> = {
  invalid: "Please check your details and try again.",
  "rate-limited":
    "We can’t accept more messages right now. Please try again in 10 minutes.",
  failed: "We couldn’t confirm that your message was sent. Please try again.",
};

function showResult(result: ContactResult, recipient: string) {
  if (result === "sent") {
    toast.success("Thanks for your message", {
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
}

type FieldElement = HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement;

/** Stops a required field from being filled with only spaces. */
function rejectBlank(field: FieldElement) {
  const isBlank =
    field.required && field.value !== "" && field.value.trim() === "";
  field.setCustomValidity(isBlank ? "Please fill out this field." : "");
}

interface ContactFormProps {
  /** Shown if a message can't be sent or JavaScript is off. */
  readonly recipient: string;
}

/**
 * Sends messages through a Server Action. The fields have no name attributes,
 * so if the form is submitted before JavaScript loads, personal details don't
 * end up in the page URL.
 */
export function ContactForm({ recipient }: ContactFormProps) {
  const [values, setValues] = useState(EMPTY_MESSAGE);
  const [isSending, startSending] = useTransition();

  // Next.js keeps the visitor's draft when they leave this page. Close any
  // notifications, so they don't follow the visitor to other pages.
  useEffect(
    () => () => {
      toast.dismiss();
    },
    [],
  );

  const updateField =
    (field: keyof ContactMessage) => (event: ChangeEvent<FieldElement>) => {
      const { value } = event.target;
      rejectBlank(event.target);
      setValues((current) => ({ ...current, [field]: value }));
    };

  const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isSending) return;

    toast.dismiss();
    startSending(async () => {
      let result: ContactResult = "failed";
      try {
        result = await sendContactMessage(values);
      } catch (error) {
        // For example, the connection dropped or the site was just updated.
        console.error("Contact form request failed:", error);
      }

      showResult(result, recipient);
      if (result !== "sent") return;

      startSending(() => {
        // Keep anything the visitor typed while the message was sending.
        setValues((current) => (current === values ? EMPTY_MESSAGE : current));
      });
    });
  };

  return (
    <form
      onSubmit={handleSubmit}
      aria-labelledby="contact-form-title"
      className="rounded-3xl bg-[#f5f5f5] p-6 md:p-10"
    >
      <h2
        id="contact-form-title"
        className="text-2xl font-semibold tracking-tight md:text-3xl"
      >
        Write a message
      </h2>
      <p className="mt-3 text-brand-dark/80">
        Fill out the form to send us a message.
      </p>
      <div className="mt-8 space-y-6">
        <TextField
          id="contact-name"
          label="Your name"
          type="text"
          autoComplete="name"
          required
          maxLength={NAME_MAX_LENGTH}
          value={values.name}
          onChange={updateField("name")}
        />
        <div className="grid gap-6 md:grid-cols-2">
          <TextField
            id="contact-email-address"
            label="Email address"
            type="email"
            autoComplete="email"
            required
            maxLength={EMAIL_MAX_LENGTH}
            pattern={EMAIL_PATTERN}
            title="Enter a full email address, like name@example.com."
            value={values.email}
            onChange={updateField("email")}
          />
          <TextField
            id="contact-phone"
            label="Phone number"
            type="tel"
            autoComplete="tel"
            maxLength={PHONE_MAX_LENGTH}
            pattern={PHONE_PATTERN}
            title="Enter a phone number with 7 to 15 digits."
            value={values.phone}
            onChange={updateField("phone")}
          />
        </div>
        <div className="relative">
          <select
            id="contact-topic"
            value={values.topic}
            onChange={updateField("topic")}
            className={`${FIELD} cursor-pointer appearance-none truncate pr-12`}
          >
            {CONTACT_TOPICS.map((topic) => (
              <option key={topic}>{topic}</option>
            ))}
          </select>
          <FloatingLabel htmlFor="contact-topic">Topic</FloatingLabel>
          {/* Browsers control where their own arrow goes, so use a custom one. */}
          <svg
            aria-hidden="true"
            viewBox="0 0 16 16"
            className="pointer-events-none absolute right-4 top-1/2 size-4 -translate-y-1/2 fill-none stroke-current stroke-2"
          >
            <path d="m4 6 4 4 4-4" />
          </svg>
        </div>
        <div className="relative">
          <textarea
            id="contact-message"
            rows={6}
            required
            maxLength={MESSAGE_MAX_LENGTH}
            placeholder=" "
            value={values.message}
            onChange={updateField("message")}
            className={`${FIELD} min-h-32 resize-y`}
          />
          {/* Keeps long messages from scrolling behind the label. */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-px right-4 top-px h-6 rounded-tl-xl bg-white"
          />
          <FloatingLabel htmlFor="contact-message">Message</FloatingLabel>
        </div>
        {/* Not disabled while sending, so keyboard users keep their place. */}
        <button
          type="submit"
          aria-disabled={isSending}
          className="w-full cursor-pointer rounded-full bg-footer px-5 py-3 font-medium text-white transition duration-300 hover:bg-brand hover:text-brand-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-dark aria-disabled:pointer-events-none aria-disabled:opacity-60 sm:w-auto"
        >
          {isSending ? "Sending…" : "Send message"}
        </button>
      </div>
      <noscript>
        <p className="mt-4">
          This form needs JavaScript. You can also email {recipient}.
        </p>
      </noscript>
    </form>
  );
}
