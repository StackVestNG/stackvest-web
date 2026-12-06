"use client";

import { useState, type ChangeEvent, type SubmitEvent } from "react";
import { sendContactMessage } from "@/app/(site)/contact/actions";
import { rejectBlank, type FieldElement } from "@/components/form/reject-blank";
import { SubmitButton } from "@/components/form/submit-button";
import { useFormSubmission } from "@/components/form/use-form-submission";
import {
  EMAIL_MAX_LENGTH,
  EMAIL_PATTERN,
  MESSAGE_MAX_LENGTH,
} from "@/lib/forms";
import {
  CONTACT_TOPICS,
  NAME_MAX_LENGTH,
  PHONE_MAX_LENGTH,
  PHONE_PATTERN,
  type ContactMessage,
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
  const { isSending, submit } = useFormSubmission({
    recipient,
    successTitle: "Thanks for your message",
  });

  const updateField =
    (field: keyof ContactMessage) => (event: ChangeEvent<FieldElement>) => {
      const { value } = event.target;
      rejectBlank(event.target);
      setValues((current) => ({ ...current, [field]: value }));
    };

  const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    submit(
      () => sendContactMessage(values),
      () => {
        // Keep anything the visitor typed while the message was sending.
        setValues((current) => (current === values ? EMPTY_MESSAGE : current));
      },
    );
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
        <SubmitButton
          label="Send message"
          isSending={isSending}
          className="sm:w-auto"
        />
      </div>
      <noscript>
        <p className="mt-4">
          This form needs JavaScript. You can also email {recipient}.
        </p>
      </noscript>
    </form>
  );
}
