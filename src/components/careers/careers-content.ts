import {
  BookOpen,
  HeartPulse,
  House,
  Laptop,
  Lightbulb,
  PiggyBank,
  ShieldCheck,
  Sun,
  Users,
  UserRound,
  type LucideIcon,
} from "lucide-react";

interface Feature {
  readonly title: string;
  readonly description: string;
  readonly icon: LucideIcon;
}

export interface TeamPhoto {
  readonly src: string;
  readonly alt: string;
}

export const VALUES: readonly Feature[] = [
  {
    title: "Earn trust",
    description:
      "People trust us with their money. We’re honest about fees, careful with data and open when things go wrong.",
    icon: ShieldCheck,
  },
  {
    title: "Keep it simple",
    description:
      "Money is complicated enough. We cut steps, plain-English every screen and build what people actually need.",
    icon: Lightbulb,
  },
  {
    title: "Build together",
    description:
      "Great products come from small teams who share context, give direct feedback and help each other ship.",
    icon: Users,
  },
  {
    title: "Customers first",
    description:
      "Every decision starts with the people who use StackVest, at home in Nigeria and abroad.",
    icon: UserRound,
  },
];

/*
 * Stock photos from Pexels (free to use), standing in until you have photos
 * of your own team. Credits, in order:
 * 1. Ninthgrid: https://www.pexels.com/photo/team-collaboration-meeting-in-lagos-office-30689114/
 * 2. Anna Shvets: https://www.pexels.com/photo/woman-in-black-blazer-sitting-by-the-table-while-using-macbook-3727459/
 * 3. Rebrand Cities: https://www.pexels.com/photo/group-of-coworkers-on-a-board-room-1367274/
 * 4. Thirdman: https://www.pexels.com/photo/men-with-laptop-discussing-with-each-other-7993903/
 * 5. PICHA Stock: https://www.pexels.com/photo/office-team-having-a-meeting-3869649/
 * 6. Hanna Pad: https://www.pexels.com/photo/a-woman-using-a-laptop-7552568/
 * 7. Christina Morillo: https://www.pexels.com/photo/employees-gathered-on-a-conference-room-1181421/
 * 8. Ron Lach: https://www.pexels.com/photo/photo-of-coworkers-working-in-an-office-9908671/
 */
export const TEAM_PHOTOS: readonly TeamPhoto[] = [
  {
    src: "/images/careers/team-1.jpg",
    alt: "Three colleagues looking at a laptop together",
  },
  {
    src: "/images/careers/team-2.jpg",
    alt: "A smiling woman working on a laptop at her desk",
  },
  {
    src: "/images/careers/team-3.jpg",
    alt: "A team meeting around a long table in a bright office",
  },
  {
    src: "/images/careers/team-4.jpg",
    alt: "Two colleagues talking across a table with their laptops",
  },
  {
    src: "/images/careers/team-5.jpg",
    alt: "A group of women in a lively office meeting",
  },
  {
    src: "/images/careers/team-6.jpg",
    alt: "A smiling woman holding an open laptop",
  },
  {
    src: "/images/careers/team-7.jpg",
    alt: "Colleagues talking around a conference table",
  },
  {
    src: "/images/careers/team-8.jpg",
    alt: "Two colleagues working on laptops at a shared desk",
  },
];

// TODO: Confirm every benefit with HR before launch.
export const BENEFITS: readonly Feature[] = [
  {
    title: "Health cover",
    description:
      "Private health insurance for you, so you can get care when you need it.",
    icon: HeartPulse,
  },
  {
    title: "Flexible working",
    description:
      "Work from the office or from home, with hours that fit around your life.",
    icon: House,
  },
  {
    title: "Learning budget",
    description:
      "A yearly budget for courses, books, conferences and certifications.",
    icon: BookOpen,
  },
  {
    title: "Paid time off",
    description:
      "Generous annual leave, plus public holidays, to rest and recharge.",
    icon: Sun,
  },
  {
    title: "The right equipment",
    description:
      "A laptop and the tools you need, plus support for internet and power.",
    icon: Laptop,
  },
  {
    title: "Pension",
    description:
      "Contributions to your pension, so you’re building for the future too.",
    icon: PiggyBank,
  },
];
