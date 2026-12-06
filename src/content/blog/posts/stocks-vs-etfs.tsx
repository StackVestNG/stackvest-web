import { CATEGORIES } from "../categories";
import type { BlogPost } from "../types";

export const STOCKS_VS_ETFS: BlogPost = {
  slug: "stocks-vs-etfs",
  title: "Stocks or ETFs: which suits you?",
  description: "What you own with each, how risk differs, and what to ask.",
  category: CATEGORIES.investing,
  publishedOn: "2026-12-05",
  readingMinutes: 4,
  // Photo by Liza Summer on Pexels (free to use): https://www.pexels.com/photo/crop-ethnic-trader-using-smartphone-against-laptop-at-home-6347719/
  image: {
    src: "/images/blog/stocks-vs-etfs.jpg",
    alt: "A person checking a phone next to a laptop showing a stock price chart",
  },
  intro: (
    <>
      <p>
        Stocks and exchange-traded funds (ETFs) are two of the most common ways
        to invest. Both are bought and sold on a stock exchange, but they work
        differently, and the difference matters for how much risk you take.
      </p>
    </>
  ),
  sections: [
    {
      id: "what-you-own-with-a-stock",
      title: "What you own with a stock",
      content: (
        <>
          <p>
            A stock, or share, is a small piece of one company. If the company
            does well, the value of your share can rise, and some companies pay
            part of their profit to shareholders as dividends. If the company
            struggles, the value can fall, and you could lose some or all of
            what you put in.
          </p>
        </>
      ),
    },
    {
      id: "what-you-own-with-an-etf",
      title: "What you own with an ETF",
      content: (
        <>
          <p>
            An ETF is a fund that holds many investments at once, such as
            hundreds of company shares. When you buy one unit of an ETF, you own
            a small slice of everything in it. Many ETFs follow an index, such
            as a list of the largest companies in a country, so they rise and
            fall with that market as a whole.
          </p>
        </>
      ),
    },
    {
      id: "how-the-risk-differs",
      title: "How the risk differs",
      content: (
        <>
          <p>
            With a single stock, your money depends on one company. With an ETF,
            it is spread across many, so one company having a bad year usually
            has a smaller effect. This is called diversification. It lowers the
            risk of one bad pick, but it doesn’t remove risk: if the whole
            market falls, an ETF that follows it will fall too.
          </p>
        </>
      ),
    },
    {
      id: "questions-to-ask-before-you-buy",
      title: "Questions to ask before you buy",
      content: (
        <>
          <ul>
            <li>
              <strong>How long can I leave this money invested?</strong> Prices
              go up and down. Money you may need soon is usually better kept
              somewhere steadier.
            </li>
            <li>
              <strong>Do I understand what I’m buying?</strong> Read what the
              company does, or what the ETF holds.
            </li>
            <li>
              <strong>What does it cost?</strong> Check any fees to buy, sell or
              hold, and for ETFs, the fund’s yearly charge.
            </li>
            <li>
              <strong>Is my money spread out?</strong> Putting everything into
              one or two stocks means one piece of bad news can hit you hard.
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
            Stocks give you a direct stake in a company you believe in, with
            more ups and downs. ETFs give you a share of many companies at once,
            which smooths out some of the bumps. Many people use both: an ETF as
            a base, with a few individual stocks alongside it.
          </p>
        </>
      ),
    },
  ],
};
