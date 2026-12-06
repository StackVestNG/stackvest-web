import { CONTACT_EMAIL } from "@/config/contact";
import { LEGAL_DETAILS } from "@/config/legal";

export function EmailLink() {
  return <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>;
}

/** The support number, which phones can call with one tap. */
export function PhoneLink() {
  const { supportPhone } = LEGAL_DETAILS;
  return <a href={`tel:${supportPhone.replaceAll(" ", "")}`}>{supportPhone}</a>;
}
