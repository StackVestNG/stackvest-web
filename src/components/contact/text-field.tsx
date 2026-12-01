import type { ComponentProps } from "react";
import { FloatingLabel } from "./floating-label";
import { FIELD } from "./styles";

interface TextFieldProps
  extends Omit<ComponentProps<"input">, "className" | "placeholder"> {
  readonly id: string;
  readonly label: string;
}

export function TextField({ id, label, required, ...props }: TextFieldProps) {
  return (
    <div className="relative">
      <input
        {...props}
        id={id}
        required={required}
        placeholder=" "
        className={FIELD}
      />
      <FloatingLabel htmlFor={id}>
        {label}
        {!required && <span className="font-normal"> (optional)</span>}
      </FloatingLabel>
    </div>
  );
}
