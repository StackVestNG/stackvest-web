export interface Faq {
  readonly question: string;
  /** Use a list of strings to show the answer as bullet points. */
  readonly answer: string | readonly string[];
}

export const FAQS: readonly Faq[] = [
  {
    question: "What is Stackvest?",
    answer:
      "Stackvest is a mobile app that brings your everyday money tasks into one place: investing in stocks and ETFs, receiving money from abroad, sending money within Nigeria, paying bills and taxes, and checking your credit profile.",
  },
  {
    question: "Who is it for?",
    answer:
      "Nigerians at home, and Nigerians abroad who support family back home.",
  },
  {
    question: "Is Stackvest a bank?",
    answer:
      "No. Stackvest is a financial technology company that works with licensed partners.",
  },
  {
    question: "When does Stackvest launch?",
    answer:
      "We are launching soon. Join the waitlist to get early access and launch updates.",
  },
  {
    question: "What can I do with Stackvest?",
    answer: [
      "Invest in stocks and ETFs",
      "Receive money from abroad, paid out in naira",
      "Send money to any Nigerian bank account",
      "Pay electricity, airtime, data, cable TV and other bills",
      "Pay taxes through StackTax",
      "Check your credit profile",
    ],
  },
  {
    question: "What are StackTax and the credit check?",
    answer:
      "StackTax lets you pay Nigerian taxes from the app and keep your receipts in one place. The credit check shows your credit profile using licensed credit bureau data, with your consent, and your activity on Stackvest.",
  },
  {
    question: "How much does it cost?",
    answer:
      "Before you confirm any transaction, the app shows the fee, the exchange rate and what the recipient gets. No hidden charges.",
  },
];
