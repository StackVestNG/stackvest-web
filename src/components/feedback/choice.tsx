import type { ComponentProps, ReactNode } from "react";

const SHAPES = {
  card: "flex-col justify-center rounded-2xl p-4",
  pill: "justify-center rounded-full px-5 py-2.5",
  circle: "aspect-square w-full max-w-11 justify-center rounded-full",
} as const;

interface ChoiceProps
  extends Omit<ComponentProps<"input">, "children" | "className" | "type"> {
  readonly type: "radio" | "checkbox";
  readonly shape: keyof typeof SHAPES;
  readonly children: ReactNode;
}

/** A radio button or checkbox that looks like a card, pill or circle. */
export function Choice({ shape, children, ...props }: ChoiceProps) {
  return (
    <label
      className={`relative flex items-center border border-brand-dark/50 bg-white text-center transition-colors hover:bg-brand-mist has-checked:border-footer has-checked:bg-footer has-checked:text-white has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-brand-dark forced-colors:has-checked:border-4 ${SHAPES[shape]}`}
    >
      {/* Covers the whole label, so browser messages appear in the right place. */}
      <input
        {...props}
        className="absolute inset-0 size-full cursor-pointer opacity-0"
      />
      {children}
    </label>
  );
}
