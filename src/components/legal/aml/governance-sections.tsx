import Link from "next/link";
import { LEGAL_DETAILS } from "@/config/legal";
import { EmailLink, PhoneLink } from "../company-details";
import type { LegalSection } from "../legal-page";

const { companyName, address, complianceContact } = LEGAL_DETAILS;

/** Records, people, controls, customer duties, reviews and contact details. */
export const GOVERNANCE_SECTIONS: readonly LegalSection[] = [
  {
    id: "records",
    title: "Keeping records",
    content: (
      <p>
        We keep identity documents, due diligence records, transaction records
        and reports for at least five years after the transaction or the end of
        our relationship with the customer, whichever is later. We keep them
        longer if the law or an authority requires it. Records are stored
        securely and can be found quickly if an authority asks for them.
      </p>
    ),
  },
  {
    id: "responsibilities",
    title: "Who is responsible",
    content: (
      <ul>
        <li>
          <strong>Our board of directors</strong> oversees this policy, makes
          sure we have the people and systems we need, and approves the policy
          at least once a year.
        </li>
        <li>
          <strong>Our compliance officer</strong>, {complianceContact}, runs our
          checks day to day, reviews alerts, makes reports to the NFIU and works
          with regulators.
        </li>
        <li>
          <strong>Our staff</strong> follow this policy, report anything
          suspicious and complete their training.
        </li>
      </ul>
    ),
  },
  {
    id: "training",
    title: "Training",
    content: (
      <p>
        All staff receive AML, CFT and CPF training when they join and at least
        once a year after that. Staff in higher-risk roles receive extra
        training. It covers how to spot and report suspicious activity, how to
        use our monitoring tools and changes in the law.
      </p>
    ),
  },
  {
    id: "controls",
    title: "Controls and independent checks",
    content: (
      <p>
        We regularly test our checks, monitoring and reporting to make sure they
        work. Independent reviewers audit them, and the results go to our board
        with any changes needed. We fix problems as soon as we find them.
      </p>
    ),
  },
  {
    id: "your-part",
    title: "What we ask of you",
    content: (
      <ul>
        <li>Give us true, complete and up-to-date information.</li>
        <li>Only use your own account, and only for yourself.</li>
        <li>Only use money that comes from lawful sources.</li>
        <li>Answer our questions and send documents when we ask.</li>
        <li>Tell us if your details change.</li>
        <li>
          Tell us if you think someone is using StackVest for financial crime.
        </li>
      </ul>
    ),
  },
  {
    id: "breaches",
    title: "Breaking this policy",
    content: (
      <p>
        Staff who break this policy face disciplinary action, which may include
        dismissal, and may be reported to the authorities. Customers who break
        it may have their accounts restricted or closed. Financial crime can
        also lead to criminal penalties under Nigerian law.
      </p>
    ),
  },
  {
    id: "review",
    title: "Reviewing this policy",
    content: (
      <p>
        We review this policy at least once a year, and whenever the law or our
        services change in an important way. Our board approves every change.
        We’ll publish the latest version here with its date.
      </p>
    ),
  },
  {
    id: "contact",
    title: "Contact us",
    content: (
      <>
        <p>
          To ask about this policy or report a concern, contact our compliance
          officer at <EmailLink />, call <PhoneLink /> or use our{" "}
          <Link href="/contact">contact page</Link>.
        </p>
        <p>
          {companyName}
          <br />
          {address}
        </p>
      </>
    ),
  },
];
