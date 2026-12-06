import {
  PRIMARY_LINK_GROUPS,
  type SiteLinkGroup,
} from "@/config/site-navigation";

export const FOOTER_LINK_GROUPS: readonly SiteLinkGroup[] = [
  ...PRIMARY_LINK_GROUPS,
  {
    title: "Legal",
    links: [
      { label: "Terms & Conditions", href: "/terms" },
      { label: "Privacy Policy", href: "/privacy" },
      { label: "AML Policy", href: "/aml" },
    ],
  },
];

export const LEGAL_DISCLOSURES: readonly string[] = [
  "StackVest is an all-in-one financial services platform designed to simplify how individuals and businesses manage their finances, meet financial obligations and build wealth. From stock and ETF investing, credit checks and StackTax to bills and utilities, local transfers and inbound international transfers, we bring essential services together in one convenient platform. Our focus is on making financial management simpler, tax compliance more convenient and wealth creation more accessible, empowering you to make informed financial decisions and build a stronger financial future with StackVest.",
];
