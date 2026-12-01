export type FieldElement =
  | HTMLInputElement
  | HTMLSelectElement
  | HTMLTextAreaElement;

/** Stops a required field from being filled with only spaces. */
export function rejectBlank(field: FieldElement) {
  const isBlank =
    field.required && field.value !== "" && field.value.trim() === "";
  field.setCustomValidity(isBlank ? "Please fill out this field." : "");
}
