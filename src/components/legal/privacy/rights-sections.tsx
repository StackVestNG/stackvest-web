import Link from "next/link";
import { LEGAL_DETAILS } from "@/config/legal";
import { EmailLink, PhoneLink } from "../company-details";
import type { LegalSection } from "../legal-page";

const { companyName, address, privacyContact } = LEGAL_DETAILS;

/** Your rights, children, complaints, changes and contact details. */
export const RIGHTS_SECTIONS: readonly LegalSection[] = [
  {
    id: "your-rights",
    title: "Your rights",
    content: (
      <>
        <p>Under the Nigeria Data Protection Act, you can ask us to:</p>
        <ul>
          <li>confirm whether we use your data, and explain how</li>
          <li>give you a copy of your data</li>
          <li>
            correct data that’s wrong, incomplete, misleading or out of date
          </li>
          <li>delete your data</li>
          <li>limit how we use your data in some situations</li>
          <li>
            give you your data in a format you can reuse, or send it to another
            organisation where this right applies and it’s technically possible
          </li>
        </ul>
        <p>You also have the right to:</p>
        <ul>
          <li>
            object to how we use your data, including for direct marketing
          </li>
          <li>withdraw your consent at any time, if we rely on it</li>
          <li>
            not have important decisions about you made by computer alone,
            except where the law allows it
          </li>
        </ul>
        <p>
          Withdrawing consent doesn’t affect anything we did lawfully before
          then. Some rights only apply in certain situations. For example, the
          law may require us to keep account records even if you ask us to
          delete them. If we can’t do what you ask, we’ll explain why.
        </p>
        <p>
          To use your rights, email <EmailLink />. We’ll reply without
          unreasonable delay. We may need to check who you are first, but we’ll
          only ask for what we need to do that.
        </p>
      </>
    ),
  },
  {
    id: "children",
    title: "Children",
    content: (
      <p>
        Our services are only for people aged 18 or over. If you think a child
        has given us their data, email <EmailLink /> so we can look into it and
        delete the data where we should.
      </p>
    ),
  },
  {
    id: "complaints",
    title: "Complaints",
    content: (
      <>
        <p>
          If you’re unhappy with how we’ve used your data, email <EmailLink />{" "}
          so we can try to put it right.
        </p>
        <p>
          You can also complain to the Nigeria Data Protection Commission (NDPC)
          at any time. You don’t have to contact us first. Visit the{" "}
          <a href="https://ndpc.gov.ng/contact/">NDPC contact page</a> or email{" "}
          <a href="mailto:info@ndpc.gov.ng">info@ndpc.gov.ng</a>.
        </p>
      </>
    ),
  },
  {
    id: "changes",
    title: "Changes to this policy",
    content: (
      <p>
        We’ll update this policy if the way we use your data changes. We’ll
        publish the new version here and change the date at the top. If a change
        is important, we’ll tell you in the app or by email before it takes
        effect.
      </p>
    ),
  },
  {
    id: "contact",
    title: "Contact us",
    content: (
      <>
        <p>
          For privacy questions, contact {privacyContact} at <EmailLink />, or
          use our <Link href="/contact">contact page</Link>.
        </p>
        <p>
          {companyName}
          <br />
          {address}
          <br />
          Phone: <PhoneLink />
        </p>
      </>
    ),
  },
];
