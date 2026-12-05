import Link from "next/link";
import type { LegalSection } from "../legal-page";

/** How StackVest may be used, and how problems are handled. */
export const CONDUCT_SECTIONS: readonly LegalSection[] = [
  {
    id: "not-allowed",
    title: "Things you must not do",
    content: (
      <>
        <p>When you use StackVest, you must not:</p>
        <ul>
          <li>commit fraud, launder money, or fund terrorism or other crime</li>
          <li>pretend to be someone else or give false information</li>
          <li>use stolen cards, bank accounts or identity documents</li>
          <li>run your account for someone else without telling us</li>
          <li>
            try to get around our limits, checks or security, or get into our
            systems without permission
          </li>
          <li>
            copy, reverse engineer or scrape the app or website, or send
            viruses, harmful files or spam
          </li>
          <li>misuse rewards, referrals or promotions</li>
        </ul>
        <p>
          If you do, we may investigate, limit or close your account, recover
          any rewards you received unfairly and report it to the authorities.
        </p>
      </>
    ),
  },
  {
    id: "restrictions",
    title: "Fraud checks and account restrictions",
    content: (
      <>
        <p>
          We monitor accounts and payments to protect you and meet our legal
          duties. To do this, we may ask for more information, hold or decline a
          payment, lower your limits or temporarily restrict your account.
        </p>
        <p>
          We’ll only do this for as long as we need to, and we’ll tell you why
          unless the law doesn’t allow us to. We may have to report suspicious
          activity to the authorities without telling you.
        </p>
      </>
    ),
  },
  {
    id: "mistakes",
    title: "Mistakes and disputed payments",
    content: (
      <>
        <p>
          If money is paid into your account by mistake, tell us and don’t spend
          or move it. We may take it back, and you may have to repay amounts
          you’ve already spent.
        </p>
        <p>
          We may also correct errors, reverse duplicate or failed payments, and
          hold money while a payment is disputed. If you think we’ve made a
          mistake, tell us. We’ll look into it fairly and explain what we find.
        </p>
      </>
    ),
  },
  {
    id: "partners",
    title: "Our partners and other providers",
    content: (
      <>
        <p>
          We work with banks, payment companies, brokers, identity services,
          credit bureaus and technology providers. We choose and oversee them
          carefully.
        </p>
        <p>
          When a partner provides a service directly to you, we’ll tell you who
          it is and whether its own terms apply. We remain responsible for our
          own mistakes and legal duties, even when a partner is involved.
        </p>
      </>
    ),
  },
  {
    id: "availability",
    title: "When StackVest is unavailable",
    content: (
      <p>
        We aim to keep StackVest working, but we can’t promise it will always be
        available. Maintenance, network, bank or payment system problems and
        security incidents can cause delays. We may pause the service to protect
        you or our systems. We’ll work to fix serious problems quickly and tell
        you about them. Money you’re owed is still owed during an outage.
      </p>
    ),
  },
  {
    id: "your-promises",
    title: "Your promises to us",
    content: (
      <p>
        You confirm that the information you give us is true, your money comes
        from lawful sources, you’re legally able to accept these terms, and
        you’ll tell us if anything important changes. If you give us false
        information, we may limit or close your account and recover any losses
        it causes.
      </p>
    ),
  },
  {
    id: "our-content",
    title: "Our app, website and brand",
    content: (
      <>
        <p>
          The StackVest app, website, name, logos and content belong to us or
          are used with permission. While you have an account, you can use the
          app for your own personal use. You can’t sell, share or transfer this
          right, and it ends if your account closes.
        </p>
        <p>
          You can view and share links to our website and print pages for your
          own use. Please ask us before using our content or brand in any other
          way, unless the law allows it. If you send us feedback or ideas, we
          may use them to improve our services without paying you.
        </p>
      </>
    ),
  },
  {
    id: "personal-data",
    title: "Your personal data",
    content: (
      <>
        <p>
          We use your personal data in line with the Nigeria Data Protection Act
          2023 and our <Link href="/privacy">privacy policy</Link>. This
          includes checking your identity, running your account, preventing
          fraud and meeting our legal duties.
        </p>
        <p>
          We share it only where we need to, for example with our partners,
          credit bureaus, regulators and law enforcement. Accepting these terms
          doesn’t mean you agree to every use of your data. Where we need your
          permission, such as for marketing, we’ll ask separately.
        </p>
      </>
    ),
  },
  {
    id: "communications",
    title: "Messages and records",
    content: (
      <>
        <p>
          We’ll send you notices, receipts and statements in the app, by email,
          by text message or by push notification. Please keep your contact
          details up to date.
        </p>
        <p>
          We keep records of your account, the terms you accepted and when, and
          the payments you make. These records can be used as evidence. If you
          think a record is wrong, please tell us. We’ll only send you marketing
          if you’ve agreed to it, and you can stop it at any time.
        </p>
      </>
    ),
  },
];
