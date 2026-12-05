import { House, Plane, type LucideIcon } from "lucide-react";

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
