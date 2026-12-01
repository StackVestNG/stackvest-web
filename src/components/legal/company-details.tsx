import { CONTACT_EMAIL } from "@/config/contact";
import { LEGAL_DETAILS } from "@/config/legal";

export function EmailLink() {
  return <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>;
}

/** Who runs the website, as both legal pages need to say. */
export function CompanyDetails() {
  const { companyName, registrationNumber, address } = LEGAL_DETAILS;

  return (
    <p>
      This website is run by {companyName} (“StackVest”, “we”, “us” or “our”).
      Our company registration number is {registrationNumber}, and our business
      address is {address}.
    </p>
  );
}
