import type { LegalSection } from "../legal-page";

/** Identity checks, extra checks, sanctions, monitoring and reporting. */
export const CHECKS_SECTIONS: readonly LegalSection[] = [
  {
    id: "identity",
    title: "Checking who you are",
    content: (
      <>
        <p>Before you can use our services, we ask for:</p>
        <ul>
          <li>your full name, date of birth, address and phone number</li>
          <li>your BVN and NIN</li>
          <li>
            a valid photo ID, such as your national ID card, driver’s licence,
            voter’s card or international passport
          </li>
          <li>a selfie or short video to show that the ID belongs to you</li>
        </ul>
        <p>
          We check these details against government databases and trusted
          identity services. Your limits depend on how much of your identity
          you’ve verified, in line with the Central Bank of Nigeria’s tiered
          approach. You can raise your limits by giving us more information.
        </p>
      </>
    ),
  },
  {
    id: "extra-checks",
    title: "Extra checks for higher risks",
    content: (
      <>
        <p>We make extra checks when:</p>
        <ul>
          <li>a customer is a politically exposed person</li>
          <li>a payment involves a high-risk country</li>
          <li>
            payments are unusually large, complex or don’t match how a customer
            normally uses their account
          </li>
          <li>we have other reasons to think the risk is higher</li>
        </ul>
        <p>
          We may ask where your money or wealth comes from and why you’re making
          a payment, and ask for documents to prove it. A senior manager must
          approve any account for a politically exposed person, and we monitor
          these accounts more closely.
        </p>
      </>
    ),
  },
  {
    id: "sanctions",
    title: "Sanctions screening",
    content: (
      <p>
        We check customers, and the people they send money to or receive it
        from, against sanctions lists. These include the Nigerian sanctions list
        and the United Nations Security Council sanctions list. We repeat these
        checks when the lists change. We won’t provide services to anyone on a
        list, and we’ll freeze and report funds when the law requires it.
      </p>
    ),
  },
  {
    id: "monitoring",
    title: "Monitoring accounts and payments",
    content: (
      <p>
        Our systems check accounts and payments for activity that doesn’t match
        a customer’s profile or that suggests financial crime. Trained staff
        look into every alert. We also review customers’ details regularly, more
        often for higher-risk customers, and may ask you to update them.
      </p>
    ),
  },
  {
    id: "reporting",
    title: "Reporting suspicious activity",
    content: (
      <>
        <p>
          Our staff must report anything suspicious to our compliance officer
          straight away. The compliance officer decides whether to send a
          suspicious transaction report to the NFIU, and sends it within the
          time the law requires. We also send any other reports the law
          requires.
        </p>
        <p>
          <strong>
            The law doesn’t allow us to tell anyone that we’ve made a report or
            that an investigation is under way.
          </strong>{" "}
          This means we may not be able to explain why we’ve restricted an
          account.
        </p>
      </>
    ),
  },
  {
    id: "restrictions",
    title: "When we may restrict an account",
    content: (
      <>
        <p>
          We may delay or decline a payment, or limit, freeze or close an
          account, if:
        </p>
        <ul>
          <li>you don’t give us information or documents we need</li>
          <li>we can’t verify your identity or where your money comes from</li>
          <li>we suspect financial crime or a sanctions breach</li>
          <li>a court, regulator or law enforcement agency tells us to</li>
        </ul>
        <p>
          We’ll only do this for as long as we need to. Where the law allows,
          we’ll tell you and explain what you can do.
        </p>
      </>
    ),
  },
];
