import Link from "next/link";
import type { LegalSection } from "../legal-page";

/** Why the policy exists, what it covers, and how we assess risk. */
export const POLICY_SECTIONS: readonly LegalSection[] = [
  {
    id: "purpose",
    title: "Purpose of this policy",
    content: (
      <>
        <p>
          This policy explains how StackVest works to stop our services being
          used for money laundering, terrorist financing or the financing of
          weapons of mass destruction. These are known as AML, CFT and CPF.
        </p>
        <p>
          It also explains the checks we make, why we make them and what we ask
          of you. Our <Link href="/terms">Terms & Conditions</Link> and{" "}
          <Link href="/privacy">privacy policy</Link> also apply.
        </p>
      </>
    ),
  },
  {
    id: "scope",
    title: "Who this policy applies to",
    content: (
      <>
        <p>This policy applies to:</p>
        <ul>
          <li>
            every StackVest customer, from sign-up until their account closes
          </li>
          <li>every service we offer, through the app or any other channel</li>
          <li>our directors, staff, contractors and anyone who acts for us</li>
        </ul>
        <p>
          Our licensed partners run their own checks under their own policies.
          We work with them so that customers are checked properly, without
          gaps.
        </p>
      </>
    ),
  },
  {
    id: "laws",
    title: "The laws we follow",
    content: (
      <>
        <p>We follow Nigerian law and guidance, including:</p>
        <ul>
          <li>the Money Laundering (Prevention and Prohibition) Act 2022</li>
          <li>the Terrorism (Prevention and Prohibition) Act 2022</li>
          <li>the Central Bank of Nigeria’s AML, CFT and CPF regulations</li>
          <li>
            the Securities and Exchange Commission’s rules, where they apply to
            investing
          </li>
          <li>guidance from the Nigerian Financial Intelligence Unit (NFIU)</li>
        </ul>
        <p>
          We also follow the international standards set by the Financial Action
          Task Force (FATF).
        </p>
      </>
    ),
  },
  {
    id: "key-terms",
    title: "Key terms",
    content: (
      <ul>
        <li>
          <strong>Know your customer (KYC):</strong> confirming who a customer
          is before and while we provide services.
        </li>
        <li>
          <strong>Customer due diligence (CDD):</strong> understanding who a
          customer is, where their money comes from and how they’re likely to
          use their account.
        </li>
        <li>
          <strong>Enhanced due diligence (EDD):</strong> extra checks for
          customers or payments with a higher risk.
        </li>
        <li>
          <strong>Politically exposed person (PEP):</strong> someone who holds,
          or has held, an important public role, and their close family and
          associates.
        </li>
        <li>
          <strong>Suspicious transaction report (STR):</strong> a report we must
          make to the NFIU when we suspect money laundering, terrorist financing
          or other crime.
        </li>
      </ul>
    ),
  },
  {
    id: "commitment",
    title: "Our commitment",
    content: (
      <p>
        <strong>
          We won’t knowingly provide services to anyone involved in financial
          crime.
        </strong>{" "}
        We won’t open anonymous accounts or accounts in false names, and we
        won’t deal with people or organisations on sanctions lists. Our staff
        must report anything suspicious, and we’ll work with the authorities
        whenever the law requires it.
      </p>
    ),
  },
  {
    id: "risk",
    title: "A risk-based approach",
    content: (
      <>
        <p>
          We assess the risk of financial crime for each customer, service,
          payment type and country we deal with. We rate customers as low,
          medium or high risk, and our checks become stricter as the risk rises.
        </p>
        <p>
          We review our risk assessment at least once a year, and whenever we
          launch a new service, use new technology or the law changes.
        </p>
      </>
    ),
  },
];
