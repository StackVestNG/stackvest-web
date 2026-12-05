import { LEGAL_DETAILS } from "@/config/legal";
import type { LegalSection } from "../legal-page";

const { inboxProvider, hostingProvider, appProviders } = LEGAL_DETAILS;

/** Why we use data, automated decisions, marketing and sharing. */
export const USE_SECTIONS: readonly LegalSection[] = [
  {
    id: "how-we-use-data",
    title: "How and why we use your data",
    content: (
      <>
        <p>
          The law says we need a valid reason, called a lawful basis, to use
          your data. Ours are:
        </p>
        <ul>
          <li>
            <strong>
              To provide our services under our agreement with you:
            </strong>{" "}
            opening and running your account, carrying out your payments,
            investments and tax payments, and sending receipts and statements.
          </li>
          <li>
            <strong>To follow the law:</strong> checking your identity,
            preventing money laundering and terrorist financing, keeping
            records, and reporting to regulators and tax authorities.
          </li>
          <li>
            <strong>For our legitimate interests:</strong> preventing fraud,
            keeping our services secure, answering questions and problem
            reports, learning from feedback and improving our services. We only
            do this when your rights and interests don’t override ours, and you
            can object.
          </li>
          <li>
            <strong>With your consent:</strong> checking your credit report,
            using your selfie or video to confirm your identity, and sending you
            marketing. You can withdraw consent at any time.
          </li>
        </ul>
        <p>
          A selfie or video used to confirm who you are counts as biometric
          data, which the law treats as sensitive. We only use it to check your
          identity and prevent fraud.
        </p>
      </>
    ),
  },
  {
    id: "automated-decisions",
    title: "Automated checks",
    content: (
      <p>
        We use automated checks to confirm your identity and spot fraud. If an
        automated check leads us to decline your application or restrict your
        account, you can ask for a person to review the decision, give your view
        and challenge it.
      </p>
    ),
  },
  {
    id: "marketing",
    title: "Marketing",
    content: (
      <p>
        We’ll only send you marketing if you’ve agreed to it. You can stop it at
        any time in the app or by using the unsubscribe link. We’ll still send
        messages about your account and payments, because you need them.{" "}
        <strong>We don’t sell your personal data.</strong>
      </p>
    ),
  },
  {
    id: "sharing",
    title: "Who we share data with",
    content: (
      <>
        <p>
          Only people who need your data for their work can access it. We share
          it with:
        </p>
        <ul>
          <li>
            <strong>our licensed partners</strong>, which hold your money,
            process payments and provide investing
          </li>
          <li>
            <strong>
              identity, fraud prevention and credit bureau services
            </strong>
          </li>
          <li>
            <strong>the people and organisations you pay</strong>, such as
            banks, tax authorities and bill companies, so your payment can be
            made
          </li>
          <li>
            <strong>service providers:</strong> {appProviders}; Zoho, whose
            email service sends our website form messages; {inboxProvider},
            which provides our email inbox; and {hostingProvider}, which hosts
            our website
          </li>
          <li>
            <strong>
              regulators, tax authorities, courts and law enforcement
            </strong>
            , when the law requires it
          </li>
          <li>
            <strong>our professional advisers</strong>, and a buyer or new owner
            if our business is sold or merged
          </li>
        </ul>
        <p>
          Our service providers may only use your data to work for us, and must
          keep it safe.
        </p>
      </>
    ),
  },
];
