import Link from "next/link";
import { LEGAL_DETAILS } from "@/config/legal";
import { CompanyDetails, EmailLink } from "./company-details";
import type { LegalSection } from "./legal-page";

// Keep this in step with the website. Update it before adding or changing
// forms, cookies, analytics, embedded content or service providers.
export const PRIVACY_SECTIONS: readonly LegalSection[] = [
  {
    id: "about",
    title: "About this policy",
    content: (
      <>
        <CompanyDetails />
        <p>
          We decide how and why your personal data is used on this website. This
          makes us the data controller under the Nigeria Data Protection Act
          2023.
        </p>
        <p>
          <strong>This policy doesn’t cover the StackVest app.</strong> The app
          will have its own privacy policy, which will explain how it uses data
          for services such as payments, investing and credit checks.
        </p>
        <p>
          For privacy questions, contact {LEGAL_DETAILS.privacyContact} at{" "}
          <EmailLink />.
        </p>
      </>
    ),
  },
  {
    id: "data-we-collect",
    title: "Data we collect",
    content: (
      <>
        <p>We collect the details you choose to send us:</p>
        <ul>
          <li>
            <strong>Contact form:</strong> your name, email address, topic and
            message, plus your phone number if you add it.
          </li>
          <li>
            <strong>Feedback form:</strong> your experience, plus any topics,
            comments, recommendation score or email address you add.
          </li>
          <li>
            <strong>Problem reports:</strong> the type of problem, how urgent it
            is, what happened and your email address, plus any transaction
            reference or files you add. File names are included too.
          </li>
          <li>
            <strong>Emails:</strong> your email address, your message and any
            files you send.
          </li>
        </ul>
        <p>
          Required questions don’t say “optional”. If you don’t answer them, we
          can’t receive your form. Screenshots and receipts can show personal
          details, so please hide anything we don’t need. Never send passwords,
          PINs or full card numbers.
        </p>
        <p>
          <strong>Technical data:</strong> when you visit, our hosting provider
          may record your IP address, browser, the pages you request and when
          you visit. When you send a form, we also use your IP address to limit
          how many messages can be sent. We don’t include it in the email sent
          to our team.
        </p>
      </>
    ),
  },
  {
    id: "how-we-use-data",
    title: "How and why we use your data",
    content: (
      <>
        <p>The law says we need a valid reason to use your data. We use it to:</p>
        <ul>
          <li>
            <strong>Reply to you and look into problems.</strong> Our reason is
            our legitimate interest in helping people who contact us.
          </li>
          <li>
            <strong>Learn from your feedback.</strong> Our reason is our
            legitimate interest in improving our services.
          </li>
          <li>
            <strong>Run the website and protect it from misuse.</strong> Our
            reason is our legitimate interest in keeping it safe and working.
          </li>
          <li>
            <strong>Follow the law.</strong> Our reason is our legal obligation,
            when a law requires us to use, keep or share data.
          </li>
        </ul>
        <p>
          We can only rely on legitimate interests if your rights, freedoms and
          interests don’t override them. You can object to this use at any time.
        </p>
        <p>
          We don’t sell the data you send us through this website or use it for
          direct marketing. We also don’t use it to make decisions by computer
          alone that have legal or similarly significant effects on you, or to
          build a profile of you.
        </p>
      </>
    ),
  },
  {
    id: "sharing",
    title: "Who we share data with",
    content: (
      <>
        <p>Only people who need your data for their work should have access.</p>
        <p>We also share it with:</p>
        <ul>
          <li>
            <strong>Zoho</strong>, whose email service sends our form messages
            and any files to our team
          </li>
          <li>
            <strong>{LEGAL_DETAILS.inboxProvider}</strong>, which provides our
            email inbox
          </li>
          <li>
            <strong>{LEGAL_DETAILS.hostingProvider}</strong>, which hosts this
            website and handles the forms you send
          </li>
          <li>
            <strong>our licensed partners</strong>, if we need their help with
            your question or problem
          </li>
          <li>
            <strong>regulators, courts, law enforcement or our advisers</strong>
            , when the law requires it or when we have another lawful reason,
            such as dealing with fraud or a legal claim
          </li>
        </ul>
      </>
    ),
  },
  {
    id: "transfers",
    title: "Data outside Nigeria",
    content: (
      <p>
        Some of the companies we use may store or access your data outside
        Nigeria. We only transfer data when the Nigeria Data Protection Act
        allows it. This means it will have an adequate level of protection, or
        another condition in the Act will apply. Contact us to ask where your
        data is sent and how it’s protected.
      </p>
    ),
  },
  {
    id: "retention",
    title: "How long we keep data",
    content: (
      <>
        <ul>
          <li>
            <strong>Messages, feedback, reports and files:</strong>{" "}
            {LEGAL_DETAILS.messageRetention}.
          </li>
          <li>
            <strong>Server logs kept by our hosting provider:</strong>{" "}
            {LEGAL_DETAILS.serverLogRetention}.
          </li>
          <li>
            <strong>IP addresses used to limit messages:</strong> these are held
            in the website’s temporary memory, not in a database. We only count
            messages from the last 10 minutes. Older entries are removed when
            someone next sends a form, or when the website restarts.
          </li>
        </ul>
        <p>
          We may keep data for longer if the law requires it, or if we need it
          for a legal claim. We delete it when we no longer have a lawful reason
          to keep it.
        </p>
      </>
    ),
  },
  {
    id: "cookies",
    title: "Cookies and tracking",
    content: (
      <p>
        This website doesn’t currently use cookies, analytics or advertising
        trackers. If this changes, we’ll update this policy first and ask for
        your consent when the law requires it. Other websites you visit from our
        links may use their own cookies.
      </p>
    ),
  },
  {
    id: "security",
    title: "Keeping data safe",
    content: (
      <>
        <p>
          The website sends form messages to our email service over an encrypted
          connection. It also limits how many messages can be sent and checks
          the type and size of files. No system is completely secure, so please
          only send what we need.
        </p>
        <p>
          If a data breach is likely to put people’s rights and freedoms at
          risk, we’ll tell the Nigeria Data Protection Commission within 72
          hours of finding out. If it’s likely to put your rights and freedoms
          at high risk, we’ll tell you immediately. If we can’t reasonably
          contact you directly, we may make a public announcement instead.
        </p>
      </>
    ),
  },
  {
    id: "your-rights",
    title: "Your rights",
    content: (
      <>
        <p>Under the Nigeria Data Protection Act, you can ask us to:</p>
        <ul>
          <li>confirm whether we use your data, and explain how</li>
          <li>give you a copy of your data</li>
          <li>correct data that’s wrong, incomplete, misleading or out of date</li>
          <li>delete your data</li>
          <li>limit how we use your data in some situations</li>
          <li>
            give you your data in a format you can reuse, or send it to another
            organisation where this right applies and it’s technically possible
          </li>
        </ul>
        <p>You also have the right to:</p>
        <ul>
          <li>object to how we use your data, including for direct marketing</li>
          <li>withdraw your consent at any time, if we rely on it</li>
          <li>
            not have important decisions about you made by computer alone,
            except where the law allows it. You can also ask for a person to be
            involved, give your view and challenge the decision.
          </li>
        </ul>
        <p>
          Withdrawing consent doesn’t affect anything we did lawfully before
          then. Some rights only apply in certain situations. If we can’t do
          what you ask, we’ll explain why.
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
        This website isn’t meant for anyone under 18, and they shouldn’t use our
        forms. If you think a child has sent us their data, email <EmailLink />{" "}
        so we can look into it and delete the data where we should.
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
        is important, we’ll make it clear on this website, and contact you
        directly when the law requires it. You can ask us about this policy
        through our <Link href="/contact">contact page</Link>.
      </p>
    ),
  },
];
