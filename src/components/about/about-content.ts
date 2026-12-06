import { House, Plane, type LucideIcon } from "lucide-react";
import type { ServiceIconName } from "@/config/site-navigation";

interface Audience {
  readonly title: string;
  readonly description: string;
  readonly icon: LucideIcon;
}

interface Value {
  readonly title: string;
  readonly description: string;
}

// Keep this in step with the FAQ, the Terms and the privacy policy.
export const AUDIENCES: readonly Audience[] = [
  {
    title: "Nigerians at home",
    description:
      "Invest, send money, pay bills and taxes, and check your credit profile without switching between apps.",
    icon: House,
  },
  {
    title: "Nigerians abroad",
    description:
      "Support family back home with money from abroad that’s paid out in naira.",
    icon: Plane,
  },
];

export const VALUES: readonly Value[] = [
  {
    title: "Clear fees",
    description:
      "Before you confirm anything, the app shows the fee, the exchange rate and what the recipient gets. No hidden charges.",
  },
  {
    title: "Safety first",
    description:
      "We work with licensed partners, check every customer’s identity and watch for fraud.",
  },
  {
    title: "Built for Nigeria",
    description:
      "Naira payouts, Nigerian banks, local bills and Nigerian taxes, designed around how people here manage money.",
  },
  {
    title: "Your data, your choice",
    description:
      "We don’t sell your personal data, and we only check your credit report when you ask us to.",
  },
];

/**
 * Longer descriptions of each service for the About page. The navbar keeps
 * the short ones in src/config/site-navigation.ts.
 */
// Keep these claims in step with the FAQ and the Terms.
export const SERVICE_DETAILS: Readonly<Record<ServiceIconName, string>> = {
  investing:
    "Build wealth with stocks and ETFs, starting with small amounts. Follow your portfolio in one place and see the fees before you buy or sell.",
  credit:
    "Check your credit profile whenever you like, see what affects it and learn how to improve it. We only check your credit report when you ask us to.",
  tax:
    "StackTax makes paying Nigerian taxes simpler. Pay from the app, keep your receipts together and find them quickly when you need them.",
  bills:
    "Top up airtime and data, buy electricity and renew your cable TV in a few taps. Save your regular payments so they’re ready next time.",
  send:
    "Send money to any Nigerian bank account. You see the recipient’s name and the fee before you confirm, so your money goes to the right place.",
  international:
    "Family and friends abroad can send you money, paid out in naira. They see the exchange rate and what you’ll receive before they send.",
};
