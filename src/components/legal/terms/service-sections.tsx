import { LEGAL_DETAILS } from "@/config/legal";
import type { LegalSection } from "../legal-page";

const { investmentPartner, investmentCustody, creditBureau } = LEGAL_DETAILS;

/** One section for each StackVest service, then fees. */
export const SERVICE_SECTIONS: readonly LegalSection[] = [
  {
    id: "investing",
    title: "Stock and ETF investing",
    content: (
      <>
        <p>
          Investing is provided by {investmentPartner}. You’ll need to accept
          its terms before you invest. Your investments are held{" "}
          {investmentCustody}.
        </p>
        <p>
          You decide what to buy and sell. We don’t manage your investments for
          you, and <strong>nothing in the app is financial advice</strong> or a
          recommendation to buy or sell. Prices shown in the app may be delayed
          and can change before your order is completed. Orders are carried out
          when the market is open and may only be partly filled.
        </p>
        <p>
          Before you place an order, the app shows you the fees and any exchange
          rate. You’ll get a confirmation for each completed order.
        </p>
      </>
    ),
  },
  {
    id: "investment-risks",
    title: "Investment risks",
    content: (
      <>
        <p>
          <strong>
            The value of investments can go down as well as up, and you could
            get back less than you put in.
          </strong>{" "}
          Past performance doesn’t guarantee future results. Investments aren’t
          bank deposits.
        </p>
        <p>Risks include:</p>
        <ul>
          <li>market risk: prices can fall quickly and without warning</li>
          <li>
            currency risk: if an investment is priced in another currency,
            exchange rate changes can reduce its value in naira
          </li>
          <li>
            liquidity risk: you may not always be able to sell when you want, or
            at the price you want
          </li>
          <li>
            provider risk: a partner, exchange or company you invest in could
            fail or stop trading
          </li>
        </ul>
        <p>
          Only invest money you can afford to leave invested, and consider
          speaking to a qualified adviser first.
        </p>
      </>
    ),
  },
  {
    id: "credit-check",
    title: "Credit check",
    content: (
      <>
        <p>
          With your permission, we get your credit report from {creditBureau}{" "}
          and show it to you in the app. We only do this when you ask us to.
        </p>
        <p>
          Your credit report is for your information. It isn’t a loan offer, and
          we don’t lend money. If something in your report looks wrong, tell us
          and we’ll explain how to ask the credit bureau to correct it. Only the
          credit bureau can change your report.
        </p>
      </>
    ),
  },
  {
    id: "stacktax",
    title: "StackTax",
    content: (
      <>
        <p>
          StackTax lets you pay Nigerian taxes and keep your receipts. You’re
          responsible for choosing the right tax, amount, tax authority and tax
          identification number. Please check them before you pay.
        </p>
        <p>
          We pass your payment to the tax authority through our licensed
          partners and give you the receipt they provide. We don’t give tax
          advice, and paying through StackTax doesn’t mean your tax affairs are
          complete. If a tax authority rejects a payment, we’ll help you get a
          refund, but its rules decide whether and when you get one.
        </p>
      </>
    ),
  },
  {
    id: "bills",
    title: "Bills and utilities",
    content: (
      <>
        <p>
          You can pay for electricity, airtime, data, cable TV and other bills
          shown in the app. Please check the meter number, phone number or
          account details before you pay.
        </p>
        <p>
          The company you’re paying provides the service, not StackVest. Once it
          has accepted a payment, we usually can’t reverse it. If a payment
          fails and the company doesn’t receive it, we’ll refund you once we’ve
          confirmed this.
        </p>
      </>
    ),
  },
  {
    id: "local-transfers",
    title: "Local transfers",
    content: (
      <>
        <p>
          You can send money to Nigerian bank accounts. Before you confirm, the
          app shows the name on the receiving account. Please check it, the
          account number and the amount.
        </p>
        <p>
          Once a transfer has been sent, it usually can’t be cancelled. If you
          send money to the wrong account, tell us straight away. We’ll ask the
          receiving bank to help recover it, but we can’t promise that it will
          be returned. Daily and single-payment limits apply.
        </p>
      </>
    ),
  },
  {
    id: "international-transfers",
    title: "International transfers (inbound)",
    content: (
      <>
        <p>
          People abroad can send you money, which we pay into your account in
          naira. We use the exchange rate shown in the app, or on your receipt,
          when the money is converted.
        </p>
        <p>
          The sender’s provider may charge its own fees, which we don’t control.
          We and our partners may need details about the sender and the reason
          for the payment. We may hold or return a payment if we can’t complete
          these checks or the law doesn’t allow us to accept it.
        </p>
      </>
    ),
  },
  {
    id: "fees",
    title: "Fees, exchange rates and taxes",
    content: (
      <>
        <p>
          Our fees are shown in the app. We show you the fee and any exchange
          rate before you confirm a payment.{" "}
          <strong>We won’t charge a fee we haven’t told you about.</strong>
        </p>
        <p>
          You authorise us to take fees and amounts you owe us from your
          account. Government charges, such as VAT and stamp duty, may also
          apply, and we’ll deduct them where the law requires. You’re
          responsible for your own taxes, including any tax on investment gains.
        </p>
      </>
    ),
  },
];
