import { CATEGORIES } from "../categories";
import type { BlogPost } from "../types";

export const READING_YOUR_CREDIT_REPORT: BlogPost = {
  slug: "reading-your-credit-report",
  title: "How to read your credit report",
  description: "What each part means, how to spot mistakes, and good habits.",
  category: CATEGORIES.credit,
  publishedOn: "2026-12-05",
  readingMinutes: 4,
  // Photo by Tima Miroshnichenko on Pexels (free to use): https://www.pexels.com/photo/businessman-man-woman-desk-6694475/
  image: {
    src: "/images/blog/reading-your-credit-report.jpg",
    alt: "A man at a desk reading through financial documents",
  },
  intro: (
    <>
      <p>
        Lenders use your credit report to decide whether to lend to you and on
        what terms. In Nigeria, these reports come from licensed credit bureaus,
        which collect information from banks and other lenders. Knowing what’s
        in yours helps you understand how lenders see you.
      </p>
    </>
  ),
  sections: [
    {
      id: "whats-in-a-credit-report",
      title: "What’s in a credit report",
      content: (
        <>
          <ul>
            <li>
              <strong>Your personal details:</strong> your name, date of birth,
              phone numbers and addresses linked to your credit.
            </li>
            <li>
              <strong>Your credit accounts:</strong> loans, credit cards and
              other credit you have now or had in the past, with the amounts and
              who provided them.
            </li>
            <li>
              <strong>Your repayment history:</strong> whether you paid on time,
              paid late or missed payments.
            </li>
            <li>
              <strong>Searches:</strong> a record of lenders who checked your
              report when you applied for credit.
            </li>
          </ul>
        </>
      ),
    },
    {
      id: "check-it-for-mistakes",
      title: "Check it for mistakes",
      content: (
        <>
          <p>
            Go through each part and look for anything that doesn’t look right:
          </p>
          <ul>
            <li>personal details that aren’t yours or are out of date</li>
            <li>loans or accounts you don’t recognise</li>
            <li>late payments you’re sure you made on time</li>
            <li>loans you’ve repaid that still show money owed</li>
          </ul>
          <p>
            If you find a mistake, contact the credit bureau that produced the
            report and ask them to correct it. Keep any proof you have, such as
            repayment receipts or a letter confirming a loan is closed. An
            account you don’t recognise could be a sign of fraud, so tell the
            lender involved as well.
          </p>
        </>
      ),
    },
    {
      id: "habits-that-help-over-time",
      title: "Habits that help over time",
      content: (
        <>
          <ul>
            <li>Pay what you owe on time, every time.</li>
            <li>Borrow only what you can comfortably repay.</li>
            <li>
              Avoid applying for lots of credit in a short time, as each
              application can show up on your report.
            </li>
            <li>
              Check your report from time to time, not just when you need a
              loan.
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
            Your credit report is a record of how you’ve handled credit. Read
            it, get mistakes fixed, and keep up steady repayment habits, and
            your report will work in your favour.
          </p>
        </>
      ),
    },
  ],
};
