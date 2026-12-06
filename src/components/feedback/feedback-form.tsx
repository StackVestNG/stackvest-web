"use client";

import { useState, type SubmitEvent } from "react";
import { sendFeedback } from "@/app/(site)/feedback/actions";
import { SubmitButton } from "@/components/form/submit-button";
import { useFormSubmission } from "@/components/form/use-form-submission";
import { MESSAGE_MAX_LENGTH } from "@/lib/forms";
import { Choice } from "./choice";
import { EmailField } from "./email-field";
import {
  EXPERIENCES,
  FEEDBACK_TOPICS,
  SCORES,
  type Feedback,
} from "./feedback-message";
import { FormPanel } from "./form-panel";
import { FIELD, NOTE, QUESTION } from "./styles";

const EMPTY_FEEDBACK: Feedback = {
  experience: "",
  topics: [],
  details: "",
  score: "",
  email: "",
};

interface QuestionProps {
  readonly values: Feedback;
  readonly onChange: (changes: Partial<Feedback>) => void;
}

function ExperienceQuestion({ values, onChange }: QuestionProps) {
  return (
    <fieldset className="min-w-0">
      <legend className={QUESTION}>How’s your experience with StackVest?</legend>
      <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {EXPERIENCES.map(({ label, emoji }) => (
          <Choice
            key={label}
            type="radio"
            shape="card"
            name="experience"
            required
            checked={values.experience === label}
            onChange={() => onChange({ experience: label })}
          >
            <span aria-hidden="true" className="text-3xl">
              {emoji}
            </span>
            <span className="mt-2">{label}</span>
          </Choice>
        ))}
      </div>
    </fieldset>
  );
}

function TopicsQuestion({ values, onChange }: QuestionProps) {
  const toggleTopic = (topic: string) =>
    onChange({
      topics: values.topics.includes(topic)
        ? values.topics.filter((current) => current !== topic)
        : [...values.topics, topic],
    });

  return (
    <fieldset className="min-w-0">
      <legend className={QUESTION}>
        What’s your feedback about?{" "}
        <span className={NOTE}>(optional, choose any)</span>
      </legend>
      <div className="mt-4 flex flex-wrap gap-2.5">
        {FEEDBACK_TOPICS.map((topic) => (
          <Choice
            key={topic}
            type="checkbox"
            shape="pill"
            checked={values.topics.includes(topic)}
            onChange={() => toggleTopic(topic)}
          >
            {topic}
          </Choice>
        ))}
      </div>
    </fieldset>
  );
}

function ScoreQuestion({ values, onChange }: QuestionProps) {
  return (
    <fieldset className="min-w-0" aria-describedby="feedback-score-scale">
      <legend className={QUESTION}>
        How likely are you to recommend StackVest?{" "}
        <span className={NOTE}>(optional)</span>
      </legend>
      {/* One row if there's room, or two rows of five. */}
      <div className="mt-4 grid grid-cols-5 justify-items-center gap-x-1.5 gap-y-3 @min-[26rem]:grid-cols-10">
        {SCORES.map((score) => (
          <Choice
            key={score}
            type="radio"
            shape="circle"
            name="score"
            checked={values.score === score}
            onChange={() => onChange({ score })}
          >
            {score}
          </Choice>
        ))}
      </div>
      <p
        id="feedback-score-scale"
        className="mt-3 flex justify-between gap-4 text-sm text-brand-dark/75"
      >
        <span>1 = Not likely</span> <span>10 = Very likely</span>
      </p>
    </fieldset>
  );
}

interface FeedbackFormProps {
  /** Shown if feedback can't be sent or JavaScript is off. */
  readonly recipient: string;
}

/**
 * Only the choices have names, which browsers need to group radio buttons. If
 * the form is submitted before JavaScript loads, the details and email address
 * don't end up in the page URL.
 */
export function FeedbackForm({ recipient }: FeedbackFormProps) {
  const [values, setValues] = useState(EMPTY_FEEDBACK);
  const { isSending, submit } = useFormSubmission({
    recipient,
    successTitle: "Thanks for your feedback",
  });

  const updateValues = (changes: Partial<Feedback>) =>
    setValues((current) => ({ ...current, ...changes }));

  const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    submit(
      () => sendFeedback(values),
      () => {
        // Keep anything the visitor changed while the feedback was sending.
        setValues((current) => (current === values ? EMPTY_FEEDBACK : current));
      },
    );
  };

  return (
    <FormPanel
      label="Share feedback"
      recipient={recipient}
      onSubmit={handleSubmit}
      questions={
        <>
          <ExperienceQuestion values={values} onChange={updateValues} />
          <TopicsQuestion values={values} onChange={updateValues} />
          <div>
            <label htmlFor="feedback-details" className={QUESTION}>
              Tell us more <span className={NOTE}>(optional)</span>
            </label>
            <textarea
              id="feedback-details"
              rows={6}
              maxLength={MESSAGE_MAX_LENGTH}
              placeholder="What do you like? What could be better?"
              value={values.details}
              onChange={({ target }) => updateValues({ details: target.value })}
              className={`${FIELD} min-h-32 resize-y`}
            />
          </div>
        </>
      }
    >
      <ScoreQuestion values={values} onChange={updateValues} />
      <EmailField
        id="feedback-email"
        note="optional"
        value={values.email}
        onChange={({ target }) => updateValues({ email: target.value })}
      />
      <SubmitButton
        label="Send feedback"
        isSending={isSending}
        className="mt-auto"
      />
    </FormPanel>
  );
}
