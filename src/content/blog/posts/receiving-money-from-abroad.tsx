import { CATEGORIES } from "../categories";
import type { BlogPost } from "../types";

export const RECEIVING_MONEY_FROM_ABROAD: BlogPost = {
  slug: "receiving-money-from-abroad",
  title: "Receiving money from abroad",
  description:
    "Compare the real cost, get your details right, and avoid scams.",
  category: CATEGORIES.transfers,
  publishedOn: "2026-12-05",
  readingMinutes: 3,
  // Photo by Mikhail Nilov on Pexels (free to use): https://www.pexels.com/photo/woman-smiling-while-holding-her-smartphone-and-credit-card-6969615/
  image: {
    src: "/images/blog/receiving-money-from-abroad.jpg",
    alt: "A smiling woman looking at her phone while holding a bank card",
  },
  intro: (
    <>
      <p>
        When family or friends send you money from abroad, a little checking on
        both sides means more of it reaches you, and it arrives without delays.
      </p>
    </>
  ),
  sections: [
    {
      id: "look-at-what-youll-actually-receive",
      title: "Look at what you’ll actually receive",
      content: (
        <>
          <p>
            A transfer can cost money in two ways: a fee, and the exchange rate.
            A transfer with no fee can still cost more if the rate is poor. The
            fairest way to compare is to look at the final amount in naira that
            will arrive, for the same amount sent.
          </p>
        </>
      ),
    },
    {
      id: "get-the-details-right",
      title: "Get the details right",
      content: (
        <>
          <ul>
            <li>
              Give the sender your full name exactly as it appears on your bank
              account.
            </li>
            <li>
              Double-check your account number and bank. A single wrong digit
              can send money to someone else or hold it up.
            </li>
            <li>
              Ask the sender to keep their receipt or reference number, so the
              transfer can be traced if anything goes wrong.
            </li>
          </ul>
        </>
      ),
    },
    {
      id: "watch-out-for-scams",
      title: "Watch out for scams",
      content: (
        <>
          <ul>
            <li>
              <strong>Never share your PIN, password or one-time codes.</strong>{" "}
              You don’t need them to receive money, and no genuine company will
              ask for them.
            </li>
            <li>
              <strong>Be wary of “overpayments”.</strong> If someone you don’t
              know sends you money and asks you to send part of it back or on to
              someone else, stop. This is a common way to move stolen money.
            </li>
            <li>
              <strong>Don’t pay a fee to release money sent to you.</strong>{" "}
              Messages saying a transfer is waiting until you pay a charge are a
              warning sign.
            </li>
          </ul>
        </>
      ),
    },
    {
      id: "the-short-version",
      title: "The short version",
      content: (
        <>
          <p>
            Compare transfers by the amount that arrives, make sure your details
            are exactly right, and keep your codes to yourself.
          </p>
        </>
      ),
    },
  ],
};
