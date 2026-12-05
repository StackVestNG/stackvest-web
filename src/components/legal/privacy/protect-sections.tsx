import { LEGAL_DETAILS } from "@/config/legal";
import type { LegalSection } from "../legal-page";

const { accountRetention, messageRetention, serverLogRetention, appTracking } =
  LEGAL_DETAILS;

/** Transfers, retention, cookies and security. */
export const PROTECT_SECTIONS: readonly LegalSection[] = [
  {
    id: "transfers",
    title: "Data outside Nigeria",
    content: (
      <p>
        Some of our partners and service providers store or access data outside
        Nigeria. For example, buying foreign stocks may mean sharing your
        details with a broker abroad. We only transfer data when the Nigeria
        Data Protection Act allows it. This means it will have an adequate level
        of protection, or another condition in the Act will apply. Contact us to
        ask where your data is sent and how it’s protected.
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
            <strong>Account, identity and transaction records:</strong>{" "}
            {accountRetention}. The law requires us to keep many of these
            records even after your account closes.
          </li>
          <li>
            <strong>Website messages, feedback, reports and files:</strong>{" "}
            {messageRetention}.
          </li>
          <li>
            <strong>Website server logs:</strong> {serverLogRetention}.
          </li>
          <li>
            <strong>IP addresses used to limit website messages:</strong> held
            in temporary memory and only counted for 10 minutes.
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
      <>
        <p>
          Our website doesn’t currently use cookies, analytics or advertising
          trackers. The app uses: {appTracking}.
        </p>
        <p>
          If this changes, we’ll update this policy first and ask for your
          consent when the law requires it. Other websites you visit from our
          links may use their own cookies.
        </p>
      </>
    ),
  },
  {
    id: "security",
    title: "Keeping data safe",
    content: (
      <>
        <p>
          We protect your data with encryption, access controls and security
          monitoring, and we check our partners’ security too. No system is
          completely secure, so please keep your login details safe and only
          send us what we need.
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
];
