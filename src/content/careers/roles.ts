import { ROLE_SLUGS } from "./slugs";

export type RoleTeam = "Engineering" | "Design" | "Operations" | "Marketing";

export interface Role {
  readonly slug: string;
  readonly title: string;
  readonly team: RoleTeam;
  readonly type: "Full time" | "Contract";
  readonly location: string;
  /** One line for the role card and the search result. */
  readonly description: string;
  /** A short pitch for the summary card on the role's page. */
  readonly summary: string;
  readonly overview: string;
  readonly responsibilities: readonly string[];
  readonly qualifications: readonly string[];
}

// TODO: Replace with your real openings before launch. These are examples.
// To add a role, add it here and its slug to ./slugs.ts.
export const ROLES: readonly Role[] = [
  {
    slug: "backend-engineer",
    title: "Backend Engineer",
    team: "Engineering",
    type: "Full time",
    location: "Lagos, Nigeria",
    description:
      "Build the secure, reliable services behind payments, transfers and investing.",
    summary:
      "We’re looking for an engineer who cares about getting money movement right.",
    overview:
      "At StackVest, every transfer, bill payment and investment runs through our backend. As a Backend Engineer, you’ll design and build the services that make them fast, secure and dependable, working closely with product, mobile and compliance.",
    responsibilities: [
      "Design, build and maintain APIs for payments, transfers and investing",
      "Integrate with banking, payment and investment partners",
      "Write well-tested code and review your teammates’ work",
      "Keep services secure, observable and reliable in production",
      "Help shape our architecture as we grow",
    ],
    qualifications: [
      "3 or more years building backend services in production",
      "Strong experience with a modern language such as TypeScript, Go or Kotlin",
      "A good understanding of databases, APIs and security basics",
      "Experience with payments or financial services is a plus",
    ],
  },
  {
    slug: "mobile-engineer",
    title: "Mobile Engineer",
    team: "Engineering",
    type: "Full time",
    location: "Remote, Nigeria",
    description:
      "Ship fast, polished features in the StackVest app for iOS and Android.",
    summary:
      "We’re looking for an engineer who sweats the details people feel in their hands.",
    overview:
      "The StackVest app is where our customers manage their money every day. As a Mobile Engineer, you’ll build features across iOS and Android that feel quick, clear and trustworthy, from sign-up to sending money.",
    responsibilities: [
      "Build and ship new features in the StackVest app",
      "Turn designs into smooth, accessible screens",
      "Improve app speed, stability and battery use",
      "Work with backend engineers on clean, reliable APIs",
      "Take part in code reviews and release planning",
    ],
    qualifications: [
      "3 or more years building mobile apps people use",
      "Experience with React Native, Flutter or native iOS and Android",
      "An eye for detail and accessibility",
      "Experience with fintech apps is a plus",
    ],
  },
  {
    slug: "product-designer",
    title: "Product Designer",
    team: "Design",
    type: "Full time",
    location: "Lagos, Nigeria",
    description:
      "Design simple, friendly journeys that make money tasks feel easy.",
    summary:
      "We’re looking for a designer who makes complicated things feel simple.",
    overview:
      "Money can feel complicated. As a Product Designer at StackVest, you’ll turn it into clear, friendly journeys, from investing for the first time to paying a bill in seconds. You’ll work closely with engineers, product and our customers.",
    responsibilities: [
      "Design end-to-end journeys across the app and website",
      "Run research and usability tests with real customers",
      "Build and look after our design system",
      "Write clear, plain-English interface copy",
      "Work with engineers to ship and refine your designs",
    ],
    qualifications: [
      "3 or more years designing digital products",
      "A portfolio showing your process, not just final screens",
      "Strong skills in Figma or a similar tool",
      "A good understanding of accessibility",
    ],
  },
  {
    slug: "compliance-analyst",
    title: "Compliance Analyst",
    team: "Operations",
    type: "Full time",
    location: "Lagos, Nigeria",
    description:
      "Keep us on the right side of the rules, from identity checks to reporting.",
    summary: "We’re looking for someone who helps us grow quickly and safely.",
    overview:
      "Trust is everything in financial services. As a Compliance Analyst, you’ll help keep StackVest safe and compliant, working on identity checks, transaction monitoring and reporting with our licensed partners.",
    responsibilities: [
      "Review customer identity checks and flagged accounts",
      "Monitor transactions for signs of fraud or money laundering",
      "Prepare reports for partners and regulators",
      "Keep our policies up to date as rules change",
      "Train the team on compliance basics",
    ],
    qualifications: [
      "2 or more years in compliance, risk or AML",
      "A good understanding of Nigerian financial regulations",
      "Careful attention to detail and clear writing",
      "A relevant certification, such as ACAMS, is a plus",
    ],
  },
  {
    slug: "customer-support-specialist",
    title: "Customer Support Specialist",
    team: "Operations",
    type: "Full time",
    location: "Remote, Nigeria",
    description:
      "Help customers by chat and email, and share what you hear with the team.",
    summary:
      "We’re looking for a patient problem-solver who loves helping people.",
    overview:
      "When customers need help, you’ll be the friendly voice of StackVest. You’ll answer questions by chat and email, solve problems quickly, and share what customers tell you so we can keep improving.",
    responsibilities: [
      "Answer customer questions by chat and email",
      "Investigate and resolve account and payment issues",
      "Escalate complex cases to the right team",
      "Write and update help articles",
      "Share customer feedback with product and engineering",
    ],
    qualifications: [
      "1 or more years in customer support, ideally at a tech company",
      "Clear, friendly writing in English",
      "Calm under pressure and organised",
      "Experience with fintech or banking support is a plus",
    ],
  },
  {
    slug: "content-marketer",
    title: "Content Marketer",
    team: "Marketing",
    type: "Contract",
    location: "Remote, Nigeria",
    description:
      "Write clear guides and stories that help people make better money decisions.",
    summary:
      "We’re looking for a writer who makes money topics easy to understand.",
    overview:
      "Our blog and social channels help people understand investing, credit, transfers, bills and taxes. As a Content Marketer, you’ll plan and write clear, helpful content that builds trust and brings new customers to StackVest.",
    responsibilities: [
      "Plan and write blog posts, guides and newsletters",
      "Write for social media and app announcements",
      "Work with experts to check facts and keep content accurate",
      "Measure what works and improve it",
      "Keep our tone consistent everywhere",
    ],
    qualifications: [
      "2 or more years writing content for a brand",
      "Clear, plain-English writing with a portfolio to show it",
      "An interest in personal finance",
      "Basic SEO knowledge is a plus",
    ],
  },
];

const missingSlugs = ROLES.filter(({ slug }) => !ROLE_SLUGS.includes(slug));
if (missingSlugs.length > 0 || ROLE_SLUGS.length !== ROLES.length) {
  throw new Error(
    "src/content/careers/slugs.ts doesn't match the roles. Add or remove the role's slug there too.",
  );
}

export function getRole(slug: string): Role | undefined {
  return ROLES.find((role) => role.slug === slug);
}
