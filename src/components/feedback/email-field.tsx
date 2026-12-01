import type { ChangeEvent } from "react";
import { EMAIL_MAX_LENGTH, EMAIL_PATTERN } from "@/lib/forms";
import { FIELD, NOTE, QUESTION } from "./styles";

interface EmailFieldProps {
  readonly id: string;
  readonly note: string;
  readonly required?: boolean;
  readonly value: string;
  readonly onChange: (event: ChangeEvent<HTMLInputElement>) => void;
}

export function EmailField({ id, note, ...props }: EmailFieldProps) {
  return (
    <div>
      <label htmlFor={id} className={QUESTION}>
        Email address <span className={NOTE}>({note})</span>
      </label>
      <input
        {...props}
        id={id}
        type="email"
        autoComplete="email"
        maxLength={EMAIL_MAX_LENGTH}
        pattern={EMAIL_PATTERN}
        title="Enter a full email address, like name@example.com."
        placeholder="name@example.com"
        className={FIELD}
      />
    </div>
  );
}
