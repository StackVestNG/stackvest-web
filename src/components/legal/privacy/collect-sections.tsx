import { LEGAL_DETAILS } from "@/config/legal";
import { EmailLink } from "../company-details";
import type { LegalSection } from "../legal-page";

const { companyName, registrationNumber, address, privacyContact } =
  LEGAL_DETAILS;

/** Who we are, and what data we collect from where. */
export const COLLECT_SECTIONS: readonly LegalSection[] = [
  {
    id: "about",
    title: "About this policy",
    content: (
      <>
        <p>
          This policy explains how {companyName} (“StackVest”, “we”, “us” or
          “our”) collects, uses and protects your personal data when you use our
          website, the StackVest app and our services. Our company registration
          number is {registrationNumber}, and our business address is {address}.
        </p>
        <p>
          We decide how and why your data is used, which makes us the data
          controller under the Nigeria Data Protection Act 2023. Some licensed
          partners, such as our investment partner and the credit bureau, also
          decide how they use your data for their own services. We’ll tell you
          who they are, and their privacy policies apply to that use.
        </p>
        <p>
          For privacy questions, contact {privacyContact} at <EmailLink />.
        </p>
      </>
    ),
  },
  {
    id: "data-we-collect",
    title: "Data you give us",
    content: (
      <>
        <p>When you open and use a StackVest account, we collect:</p>
        <ul>
          <li>
            <strong>Identity and contact details:</strong> your name, date of
            birth, address, phone number, email address, BVN, NIN, ID documents,
            and a selfie or short video
          </li>
          <li>
            <strong>Financial details:</strong> your bank accounts, the money
            you add and withdraw, and where your money comes from. Card details
            are handled by our payment partner.
          </li>
          <li>
            <strong>Service details:</strong> your investment orders and
            holdings, the taxes and bills you pay, your tax identification
            number, meter and phone numbers, and the people you send money to or
            receive it from
          </li>
          <li>
            <strong>Messages:</strong> what you tell our support team, by chat,
            email, phone or our forms
          </li>
        </ul>
        <p>
          We need most of this to open your account and meet our legal duties.
          If you don’t give it to us, we may not be able to provide some or all
          of our services.
        </p>
      </>
    ),
  },
  {
    id: "website-forms",
    title: "Our website forms",
    content: (
      <>
        <ul>
          <li>
            <strong>Contact form:</strong> your name, email address, topic and
            message, plus your phone number if you add it
          </li>
          <li>
            <strong>Feedback form:</strong> your experience, plus any topics,
            comments, recommendation score or email address you add
          </li>
          <li>
            <strong>Problem reports:</strong> the type of problem, how urgent it
            is, what happened and your email address, plus any transaction
            reference or files you add, including their file names
          </li>
        </ul>
        <p>
          Screenshots and receipts can show personal details, so please hide
          anything we don’t need.{" "}
          <strong>Never send passwords, PINs or full card numbers.</strong>
        </p>
      </>
    ),
  },
  {
    id: "data-we-get",
    title: "Data we collect automatically or from others",
    content: (
      <>
        <ul>
          <li>
            <strong>Device and usage data:</strong> your IP address, device
            model, operating system, app version, crash reports and how you use
            the app and website
          </li>
          <li>
            <strong>Identity checks:</strong> results from government databases
            for BVN and NIN, and from identity verification services
          </li>
          <li>
            <strong>Credit reports:</strong> from the credit bureau, when you
            ask us to check your credit
          </li>
          <li>
            <strong>Payment details:</strong> from banks and our partners, such
            as the name on an account you pay or details of someone abroad who
            sends you money
          </li>
          <li>
            <strong>Fraud information:</strong> from fraud prevention services,
            our partners and the authorities
          </li>
        </ul>
        <p>
          When you send a website form, we use your IP address to limit how many
          messages can be sent. We don’t include it in the email sent to our
          team.
        </p>
      </>
    ),
  },
];
