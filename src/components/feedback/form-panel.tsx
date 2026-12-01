import type { ComponentProps, ReactNode } from "react";

interface FormPanelProps {
  readonly label: string;
  readonly recipient: string;
  readonly onSubmit: ComponentProps<"form">["onSubmit"];
  readonly questions: ReactNode;
  /** Shown in a white card, beside the questions on large screens. */
  readonly children: ReactNode;
}

/** The two-column layout shared by both feedback forms. */
export function FormPanel({
  label,
  recipient,
  onSubmit,
  questions,
  children,
}: FormPanelProps) {
  return (
    <form
      onSubmit={onSubmit}
      aria-label={label}
      className="rounded-3xl bg-brand-pale p-5 sm:p-8 lg:px-12 lg:py-16"
    >
      <div className="grid gap-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:gap-12">
        <div className="min-w-0 space-y-10">{questions}</div>
        <div className="@container flex min-w-0 flex-col gap-10 rounded-2xl bg-white p-5 sm:p-8">
          {children}
        </div>
      </div>
      <noscript>
        <p className="mt-6">
          This form needs JavaScript. You can also email {recipient}.
        </p>
      </noscript>
    </form>
  );
}
