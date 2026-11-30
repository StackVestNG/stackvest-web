import type { Faq } from "./faq-content";

const FOCUS_RING =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-dark";

/** Questions with the same group name open one at a time. */
const FAQ_GROUP_NAME = "faq";

export function FaqItem({ question, answer }: Faq) {
  return (
    <details
      name={FAQ_GROUP_NAME}
      className="group border-b border-brand-dark/15"
    >
      <summary
        className={`flex cursor-pointer list-none items-center justify-between gap-6 rounded-sm py-6 text-lg font-medium md:text-xl [&::-webkit-details-marker]:hidden ${FOCUS_RING}`}
      >
        {question}
        <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-brand-pale transition-colors group-open:bg-brand">
          <svg
            aria-hidden="true"
            viewBox="0 0 16 16"
            className="size-4 fill-none stroke-current stroke-2 transition-transform group-open:rotate-180 motion-reduce:transition-none"
          >
            <path d="m4 6 4 4 4-4" />
          </svg>
        </span>
      </summary>
      <div className="max-w-3xl pb-6 pr-8 leading-relaxed text-brand-dark/80">
        {typeof answer === "string" ? (
          <p>{answer}</p>
        ) : (
          <ul className="list-disc space-y-2 pl-5 marker:text-brand">
            {answer.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        )}
      </div>
    </details>
  );
}
