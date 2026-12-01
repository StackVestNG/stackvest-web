import type { ReactNode } from "react";

interface FloatingLabelProps {
  readonly htmlFor: string;
  readonly children: ReactNode;
}

/**
 * Rests inside an empty field, then moves up when the field is focused or
 * filled. Put it after the field, inside a relative container. Text fields
 * also need placeholder=" " so CSS can tell when they're empty.
 */
export function FloatingLabel({ htmlFor, children }: FloatingLabelProps) {
  return (
    <label
      htmlFor={htmlFor}
      className="pointer-events-none absolute left-4 top-2 text-xs/4 font-medium text-brand-dark/80 transition-all duration-200 motion-reduce:transition-none peer-[:placeholder-shown:not(:focus,:autofill)]:top-4.25 peer-[:placeholder-shown:not(:focus,:autofill)]:text-base/6"
    >
      {children}
    </label>
  );
}
