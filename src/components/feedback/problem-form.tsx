"use client";

import { useState, type SubmitEvent } from "react";
import { sendProblemReport } from "@/app/(site)/feedback/actions";
import { rejectBlank } from "@/components/form/reject-blank";
import { SubmitButton } from "@/components/form/submit-button";
import { useFormSubmission } from "@/components/form/use-form-submission";
import { MESSAGE_MAX_LENGTH } from "@/lib/forms";
import { Choice } from "./choice";
import { EmailField } from "./email-field";
import { FilePicker } from "./file-picker";
import { FormPanel } from "./form-panel";
import {
  PROBLEMS,
  REFERENCE_MAX_LENGTH,
  URGENCIES,
  type ProblemReport,
} from "./problem-report";
import { FIELD, NOTE, QUESTION } from "./styles";

const EMPTY_REPORT: ProblemReport = {
  problem: "",
  urgency: "",
  details: "",
  reference: "",
  email: "",
};

const NO_FILES: readonly File[] = [];

function createUpload(files: readonly File[]): FormData {
  const upload = new FormData();
  files.forEach((file) => upload.append("files", file));
  return upload;
}

interface QuestionProps {
  readonly values: ProblemReport;
  readonly onChange: (changes: Partial<ProblemReport>) => void;
}

function ProblemQuestion({ values, onChange }: QuestionProps) {
  return (
    <fieldset className="min-w-0">
      <legend className={QUESTION}>What’s the problem with?</legend>
      <div className="mt-4 flex flex-wrap gap-2.5">
        {PROBLEMS.map((problem) => (
          <Choice
            key={problem}
            type="radio"
            shape="pill"
            name="problem"
            required
            checked={values.problem === problem}
            onChange={() => onChange({ problem })}
          >
            {problem}
          </Choice>
        ))}
      </div>
    </fieldset>
  );
}

function UrgencyQuestion({ values, onChange }: QuestionProps) {
  return (
    <fieldset className="min-w-0">
      <legend className={QUESTION}>How urgent is it?</legend>
      <div className="mt-4 grid gap-3 sm:grid-cols-3">
        {URGENCIES.map(({ label, description }) => (
          <Choice
            key={label}
            type="radio"
            shape="card"
            name="urgency"
            required
            checked={values.urgency === label}
            onChange={() => onChange({ urgency: label })}
          >
            <span className="font-medium">{label}</span>{" "}
            <span className="mt-1 text-balance text-sm">{description}</span>
          </Choice>
        ))}
      </div>
    </fieldset>
  );
}

function DetailsQuestions({ values, onChange }: QuestionProps) {
  return (
    <>
      <div>
        <label htmlFor="report-details" className={QUESTION}>
          What happened?
        </label>
        <textarea
          id="report-details"
          rows={6}
          required
          maxLength={MESSAGE_MAX_LENGTH}
          placeholder="Tell us what you were doing, what went wrong and when."
          value={values.details}
          onChange={({ target }) => {
            rejectBlank(target);
            onChange({ details: target.value });
          }}
          className={`${FIELD} min-h-32 resize-y`}
        />
      </div>
      <div>
        <label htmlFor="report-reference" className={QUESTION}>
          Transaction reference <span className={NOTE}>(optional)</span>
        </label>
        <input
          id="report-reference"
          type="text"
          autoComplete="off"
          maxLength={REFERENCE_MAX_LENGTH}
          value={values.reference}
          onChange={({ target }) => onChange({ reference: target.value })}
          className={FIELD}
        />
      </div>
    </>
  );
}

interface ProblemFormProps {
  /** Shown if a report can't be sent or JavaScript is off. */
  readonly recipient: string;
}

/**
 * Only the choices have names, which browsers need to group radio buttons. If
 * the form is submitted before JavaScript loads, the details, reference and
 * email address don't end up in the page URL.
 */
export function ProblemForm({ recipient }: ProblemFormProps) {
  const [values, setValues] = useState(EMPTY_REPORT);
  const [files, setFiles] = useState(NO_FILES);
  const { isSending, submit } = useFormSubmission({
    recipient,
    successTitle: "Thanks for your report",
  });

  const updateValues = (changes: Partial<ProblemReport>) =>
    setValues((current) => ({ ...current, ...changes }));

  const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    submit(
      () => sendProblemReport(values, createUpload(files)),
      () => {
        // Keep anything the visitor changed while the report was sending.
        setValues((current) => (current === values ? EMPTY_REPORT : current));
        setFiles((current) => (current === files ? NO_FILES : current));
      },
    );
  };

  return (
    <FormPanel
      label="Report a problem"
      recipient={recipient}
      onSubmit={handleSubmit}
      questions={
        <>
          <ProblemQuestion values={values} onChange={updateValues} />
          <UrgencyQuestion values={values} onChange={updateValues} />
          <DetailsQuestions values={values} onChange={updateValues} />
        </>
      }
    >
      <FilePicker files={files} onChange={setFiles} />
      <EmailField
        id="report-email"
        note="so we can reply"
        required
        value={values.email}
        onChange={({ target }) => updateValues({ email: target.value })}
      />
      <SubmitButton
        label="Send report"
        isSending={isSending}
        className="mt-auto"
      />
    </FormPanel>
  );
}
