import Link from "next/link";
import { LEGAL_DETAILS } from "@/config/legal";
import { EmailLink, PhoneLink } from "../company-details";
import type { LegalSection } from "../legal-page";

const {
  companyName,
  address,
  changeNotice,
  complaintAcknowledgement,
  complaintResolution,
} = LEGAL_DETAILS;

/** Ending the agreement, responsibility, changes, complaints and law. */
export const CLOSING_SECTIONS: readonly LegalSection[] = [
  {
    id: "closing",
    title: "Closing or suspending your account",
    content: (
      <>
        <p>
          You can ask us to close your account at any time. You’ll need to
          settle anything you owe first, and investments may need to be sold or
          transferred.
        </p>
        <p>
          We may suspend or close your account if you seriously break these
          terms, we suspect fraud, we can’t verify your identity, the law
          requires it, or we stop offering a service. We’ll give you notice
          where we can and where the law allows. Any money left in your account
          will be returned to a verified bank account in your name.
        </p>
      </>
    ),
  },
  {
    id: "dormant",
    title: "Inactive accounts and death",
    content: (
      <>
        <p>
          If you don’t use your account for a long time, it may become inactive
          under the rules that apply to us and our partners. You may need to
          verify your identity again to use it.
        </p>
        <p>
          If we’re told that a customer has died or can no longer manage their
          affairs, we’ll restrict the account until we receive the right legal
          documents, such as probate or letters of administration. A next of kin
          doesn’t automatically get access to the account.
        </p>
      </>
    ),
  },
  {
    id: "responsibility",
    title: "Our responsibility to you",
    content: (
      <>
        <p>
          We’re responsible for losses caused by our mistakes or by us breaking
          these terms, where those losses were foreseeable. We aren’t
          responsible for:
        </p>
        <ul>
          <li>losses caused by your fraud or by you breaking these terms</li>
          <li>losses caused by wrong details you gave us</li>
          <li>
            changes in the value of investments you chose, unless we made a
            mistake
          </li>
          <li>
            losses caused only by events outside our control, or by a partner we
            weren’t responsible for
          </li>
        </ul>
        <p>
          <strong>
            Nothing in these terms takes away your legal rights or limits our
            responsibility for fraud, gross negligence, or anything else the law
            doesn’t allow us to limit.
          </strong>{" "}
          This includes your rights under Nigeria’s Federal Competition and
          Consumer Protection Act 2018.
        </p>
      </>
    ),
  },
  {
    id: "your-responsibility",
    title: "If you break these terms",
    content: (
      <p>
        If you act fraudulently or deliberately break these terms, you may have
        to pay back reasonable losses and costs we suffer as a direct result.
        This doesn’t apply to losses caused by our own mistakes, and we’ll take
        reasonable steps to keep these losses low.
      </p>
    ),
  },
  {
    id: "outside-our-control",
    title: "Events outside our control",
    content: (
      <p>
        We aren’t responsible for delays or failures caused by events we
        couldn’t reasonably control, such as natural disasters, war, unrest,
        epidemics, government action, or national power, network, bank or
        payment system failures. We’ll do what we reasonably can to limit the
        effect and restore our services. Money you’re owed is still owed.
      </p>
    ),
  },
  {
    id: "changes",
    title: "Changes to our services and these terms",
    content: (
      <>
        <p>
          We may change our services or these terms, for example because of new
          laws, products, prices or security needs. We’ll tell you about changes
          that affect you at least {changeNotice} before they happen, unless the
          law or a security risk means we need to act sooner.
        </p>
        <p>
          If you don’t agree with a change, you can close your account before it
          takes effect without paying a fee to close it. Changes don’t affect
          payments or orders you’ve already made. We’ll publish the latest
          version here with its date.
        </p>
      </>
    ),
  },
  {
    id: "complaints",
    title: "Complaints",
    content: (
      <>
        <p>
          If you’re unhappy, email <EmailLink />, call <PhoneLink /> or use our{" "}
          <Link href="/contact">contact page</Link>. Please include your name
          and, if it’s about a payment, the transaction reference.
        </p>
        <p>
          We’ll confirm we’ve received your complaint {complaintAcknowledgement}{" "}
          and give you our final answer {complaintResolution}. If you’re still
          unhappy, you can take your complaint to the relevant regulator, such
          as the Central Bank of Nigeria, the Securities and Exchange Commission
          or the Federal Competition and Consumer Protection Commission. You can
          also go to court.
        </p>
      </>
    ),
  },
  {
    id: "law",
    title: "Law and courts",
    content: (
      <p>
        These terms are governed by the laws of the Federal Republic of Nigeria.
        Disputes will be heard by the Nigerian courts, but we’d always like to
        try to settle things with you first.
      </p>
    ),
  },
  {
    id: "other-terms",
    title: "Other legal terms",
    content: (
      <ul>
        <li>
          You can’t transfer your account or these terms to anyone else. We may
          transfer them to another company, for example if we merge, as long as
          your rights aren’t reduced.
        </li>
        <li>
          If a court decides part of these terms can’t be enforced, the rest
          still applies.
        </li>
        <li>
          If we don’t enforce a right straight away, we can still enforce it
          later.
        </li>
        <li>
          These terms, any service terms we show you and our privacy policy are
          our whole agreement with you. Nothing in them excludes responsibility
          for misleading statements.
        </li>
      </ul>
    ),
  },
  {
    id: "contact",
    title: "Contact us",
    content: (
      <>
        <p>{companyName}</p>
        <p>{address}</p>
        <p>
          Email: <EmailLink />
          <br />
          Phone: <PhoneLink />
        </p>
      </>
    ),
  },
];
