import { CATEGORIES } from "../categories";
import type { BlogPost } from "../types";

export const BUILDING_AN_EMERGENCY_FUND: BlogPost = {
  slug: "building-an-emergency-fund",
  title: "Building an emergency fund",
  description: "How much to save, where to keep it, and when to use it.",
  category: CATEGORIES.saving,
  publishedOn: "2026-12-05",
  readingMinutes: 3,
  // Photo by Towfiqu barbhuiya on Pexels (free to use): https://www.pexels.com/photo/person-holding-a-jar-9929281/
  image: {
    src: "/images/blog/building-an-emergency-fund.jpg",
    alt: "A person holding a glass jar of coins labelled “Savings”",
  },
  intro: (
    <>
      <p>
        An emergency fund is money set aside for the unexpected: a hospital
        bill, a broken phone or a gap between jobs. Having it means a surprise
        cost doesn’t have to become debt.
      </p>
    </>
  ),
  sections: [
    {
      id: "decide-how-much-you-need",
      title: "Decide how much you need",
      content: (
        <>
          <p>
            A common goal is enough to cover three to six months of essential
            costs, such as rent, food, transport and bills. If that feels out of
            reach, start with a smaller target, like one month, and build from
            there.
          </p>
        </>
      ),
    },
    {
      id: "keep-it-separate-and-easy-to-reach",
      title: "Keep it separate and easy to reach",
      content: (
        <>
          <p>
            Keep the fund apart from the money you spend day to day, so it isn’t
            used by accident. It should also be easy to get to quickly. Money
            you might need next week shouldn’t be in investments whose value can
            fall.
          </p>
        </>
      ),
    },
    {
      id: "save-a-little-every-time-youre-paid",
      title: "Save a little every time you’re paid",
      content: (
        <>
          <ul>
            <li>
              Move a fixed amount as soon as your income arrives, before you
              start spending.
            </li>
            <li>
              Small, regular amounts add up faster than occasional large ones.
            </li>
            <li>
              Add unexpected money, such as a bonus or a gift, when you can.
            </li>
          </ul>
        </>
      ),
    },
    {
      id: "know-what-counts-as-an-emergency",
      title: "Know what counts as an emergency",
      content: (
        <>
          <p>
            Before you dip in, ask whether the cost is urgent, necessary and
            unexpected. A sale or a planned holiday isn’t an emergency. When you
            do use the fund, make topping it back up your next goal.
          </p>
        </>
      ),
    },
    {
      id: "the-short-version",
      title: "The short version",
      content: (
        <>
          <p>
            Pick a target, keep the money separate but within reach, save a
            little every payday, and only use it for real emergencies.
          </p>
        </>
      ),
    },
  ],
};
