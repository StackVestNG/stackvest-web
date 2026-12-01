interface SubmitButtonProps {
  readonly label: string;
  readonly isSending: boolean;
  readonly className?: string;
}

/** Not disabled while sending, so keyboard users keep their place. */
export function SubmitButton({
  label,
  isSending,
  className = "",
}: SubmitButtonProps) {
  return (
    <button
      type="submit"
      aria-disabled={isSending}
      className={`w-full cursor-pointer rounded-full bg-footer px-5 py-3 font-medium text-white transition duration-300 hover:bg-brand hover:text-brand-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-dark aria-disabled:pointer-events-none aria-disabled:opacity-60 ${className}`}
    >
      {isSending ? "Sending…" : label}
    </button>
  );
}
