import Link from "next/link";
import { CompanyDetails, EmailLink } from "./company-details";
import type { LegalSection } from "./legal-page";

export const TERMS_SECTIONS: readonly LegalSection[] = [
  {
    id: "about",
    title: "About these terms",
    content: (
      <>
        <CompanyDetails />
        <p>
          These terms apply when you use this website, including its forms. If
          you don’t agree with them, please don’t use the website.
        </p>
        <p>
          <strong>These terms don’t cover the StackVest app.</strong> The app
          and the services in it will have their own terms. Please read those
          before you use them.
        </p>
      </>
    ),
  },
  {
    id: "services",
    title: "Information about our services",
    content: (
      <>
        <p>
          StackVest is a financial technology company that works with licensed
          partners. <strong>StackVest is not a bank.</strong>
        </p>
        <p>
          This website gives general information about our services. Some
          services may not be available yet, may change, or may not be available
          to everyone. You can’t make payments, invest or open an account on
          this website.
        </p>
      </>
    ),
  },
  {
    id: "advice",
    title: "No financial advice",
    content: (
      <>
        <p>
          The information on this website isn’t financial, investment, tax or
          legal advice. It isn’t an offer or a recommendation to buy or sell any
          investment.
        </p>
        <p>
          <strong>
            Investments can go down as well as up, and you could get back less
            than you put in.
          </strong>{" "}
          Past performance doesn’t guarantee future results. Consider speaking
          to a qualified adviser before you invest.
        </p>
      </>
    ),
  },
  {
    id: "using-the-website",
    title: "Using this website",
    content: (
      <>
        <p>When you use this website, you must not:</p>
        <ul>
          <li>break the law or use the website for fraud</li>
          <li>pretend to be someone else</li>
          <li>send viruses, harmful files or spam</li>
          <li>
            try to get into our systems without permission, or get around our
            security or message limits
          </li>
          <li>stop the website from working or make it harder to use</li>
        </ul>
      </>
    ),
  },
  {
    id: "messages",
    title: "Messages, feedback and files",
    content: (
      <>
        <p>
          When you use our forms, please give accurate information. Only send
          files and other people’s details if you have the right to share them.
          Never send passwords, PINs or full card numbers.
        </p>
        <p>
          You keep any rights you have in what you send. We may use your
          feedback and ideas to improve our services without paying you. Our{" "}
          <Link href="/privacy">privacy policy</Link> explains how we use your
          personal data.
        </p>
        <p>
          Our forms aren’t an emergency service. If your money or account is at
          risk, contact your bank or payment provider straight away, as well as
          telling us.
        </p>
      </>
    ),
  },
  {
    id: "content",
    title: "Our content and brand",
    content: (
      <p>
        The content on this website, including its text, design and logos,
        belongs to us or is used with permission. You can view it, share links
        to it and print pages for your own use. Please ask us before using it in
        any other way, unless the law allows it.
      </p>
    ),
  },
  {
    id: "other-websites",
    title: "Links to other websites",
    content: (
      <p>
        Some links may go to websites and app stores that we don’t control. They
        have their own terms and privacy policies, so please read those before
        you use them. A link doesn’t mean that we recommend everything on that
        website.
      </p>
    ),
  },
  {
    id: "responsibility",
    title: "Our responsibility to you",
    content: (
      <>
        <p>
          We aim to keep this website accurate, safe and available, but we can’t
          promise that it will always be available or free from errors.
        </p>
        <p>
          <strong>
            Nothing in these terms takes away your legal rights or limits any
            responsibility that we can’t limit by law.
          </strong>{" "}
          This includes your rights under Nigeria’s Federal Competition and
          Consumer Protection Act 2018.
        </p>
      </>
    ),
  },
  {
    id: "changes",
    title: "Changes to these terms",
    content: (
      <p>
        We may update these terms, for example if the website or the law
        changes. We’ll publish the new version here and change the date at the
        top. Changes only apply from that date.
      </p>
    ),
  },
  {
    id: "law",
    title: "Law and disputes",
    content: (
      <p>
        These terms are governed by the laws of the Federal Republic of Nigeria.
        If something goes wrong, please contact us first so we can try to put it
        right. You can still complain to a regulator or go to a court that can
        hear your case.
      </p>
    ),
  },
  {
    id: "contact",
    title: "Contact us",
    content: (
      <p>
        If you have a question about these terms, email <EmailLink /> or use our{" "}
        <Link href="/contact">contact page</Link>.
      </p>
    ),
  },
];
