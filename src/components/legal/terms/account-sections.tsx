import Link from "next/link";
import { LEGAL_DETAILS } from "@/config/legal";
import type { LegalSection } from "../legal-page";

const { companyName, registrationNumber, address, paymentPartner } =
  LEGAL_DETAILS;

/** Who we are, who can use StackVest, and keeping an account safe. */
export const ACCOUNT_SECTIONS: readonly LegalSection[] = [
  {
    id: "about",
    title: "About these terms",
    content: (
      <>
        <p>
          These terms are an agreement between you and {companyName}{" "}
          (“StackVest”, “we”, “us” or “our”). Our company registration number is{" "}
          {registrationNumber}, and our business address is {address}.
        </p>
        <p>
          They apply when you use our website, the StackVest app or any of our
          services. You accept them when you create an account, tick to accept
          them in the app, or use a service. If you don’t agree with them,
          please don’t create an account or use our services.
        </p>
        <p>
          Some services have extra terms that we show you before you use them.
          If those terms are different from these, the extra terms apply to that
          service. Our <Link href="/privacy">privacy policy</Link> explains how
          we use your personal data.
        </p>
      </>
    ),
  },
  {
    id: "who-we-are",
    title: "Who we are and our partners",
    content: (
      <>
        <p>
          StackVest is a financial technology company.{" "}
          <strong>StackVest is not a bank,</strong> and we don’t take deposits.
        </p>
        <p>
          We provide our services with licensed partners. Payments and the money
          in your account are handled by {paymentPartner}. Before you use a
          service, the app tells you which partner provides it. That partner may
          also ask you to accept its own terms.
        </p>
      </>
    ),
  },
  {
    id: "eligibility",
    title: "Who can use StackVest",
    content: (
      <>
        <p>To open an account, you must:</p>
        <ul>
          <li>be at least 18 years old and able to enter a legal contract</li>
          <li>meet any other requirements we show you in the app</li>
          <li>give us true, complete and up-to-date information</li>
          <li>only use your own bank accounts, cards and phone number</li>
          <li>use StackVest for lawful purposes only</li>
        </ul>
        <p>
          Your account is personal to you. You can only have one, and you must
          not let anyone else use it. We may decline an application, and we
          don’t have to offer every service to every customer. If we decline,
          we’ll tell you where the law allows us to.
        </p>
      </>
    ),
  },
  {
    id: "identity-checks",
    title: "Checking your identity",
    content: (
      <>
        <p>
          The law requires us and our partners to confirm who you are and to
          help prevent fraud, money laundering and terrorist financing. To do
          this, we may:
        </p>
        <ul>
          <li>
            ask for your BVN, NIN, a valid ID, proof of address and a selfie or
            short video
          </li>
          <li>
            check your details with government databases, banks, identity
            services and credit bureaus
          </li>
          <li>
            ask about your job, where your money comes from and why you’re
            making a payment
          </li>
          <li>repeat these checks while you have an account</li>
        </ul>
        <p>
          Your limits may depend on how much of your identity you’ve verified.
          If you don’t give us information we need, we may limit, pause or close
          your account. Please tell us straight away if your details change.
        </p>
      </>
    ),
  },
  {
    id: "account-security",
    title: "Keeping your account safe",
    content: (
      <>
        <p>You must:</p>
        <ul>
          <li>keep your password, PIN, one-time codes and phone secure</li>
          <li>
            never share them with anyone, including people who say they work for
            us
          </li>
          <li>check your transactions regularly</li>
          <li>
            tell us immediately if you think someone else has used your account
            or knows your details, or if your phone is lost or stolen
          </li>
        </ul>
        <p>
          <strong>We will never ask for your password or PIN.</strong> We may
          set transaction limits and other security checks to protect you.
        </p>
        <p>
          If you tell us about a payment you didn’t make, we’ll investigate. You
          may have to cover losses if you acted fraudulently, or if you
          deliberately or with gross negligence failed to keep your details
          safe. Otherwise, a payment isn’t treated as yours just because your
          login details were used.
        </p>
      </>
    ),
  },
  {
    id: "adding-money",
    title: "Adding money and authorising payments",
    content: (
      <>
        <p>
          You can add money by bank transfer, card or the other methods shown in
          the app. When you confirm a payment or set up a regular payment, you
          authorise us and our partners to carry it out. You can cancel a
          regular payment in the app, but this won’t stop payments that have
          already started.
        </p>
        <p>
          Money only becomes available once it has been received and checked. A
          payment may be delayed, declined or returned, for example if there
          isn’t enough money, a system fails, or we need to make security or
          legal checks. We may ask where the money came from. You must not add
          money that comes from crime or belongs to someone else.
        </p>
      </>
    ),
  },
];
