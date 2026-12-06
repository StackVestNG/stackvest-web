import { CATEGORIES } from "../categories";
import type { BlogPost } from "../types";

export const TAX_BASICS_FOR_FREELANCERS: BlogPost = {
  slug: "tax-basics-for-freelancers",
  title: "Tax basics for freelancers",
  description: "Keep good records, set money aside, and be ready to file.",
  category: CATEGORIES.tax,
  publishedOn: "2026-12-05",
  readingMinutes: 4,
  // Photo by RDNE Stock project on Pexels (free to use): https://www.pexels.com/photo/a-man-sitting-at-the-table-7821716/
  image: {
    src: "/images/blog/tax-basics-for-freelancers.jpg",
    alt: "A man in a suit using a calculator at a desk covered in paperwork",
  },
  intro: (
    <>
      <p>
        When you work for yourself, no employer works out your tax for you. That
        sounds daunting, but most of the work is simply staying organised
        through the year, so filing is quick when the time comes.
      </p>
    </>
  ),
  sections: [
    {
      id: "keep-a-record-of-what-you-earn",
      title: "Keep a record of what you earn",
      content: (
        <>
          <p>
            Note every payment you receive: who paid you, how much, when and
            what it was for. Keep invoices and receipts too. A simple
            spreadsheet updated once a week is enough for most freelancers.
          </p>
        </>
      ),
    },
    {
      id: "track-your-business-costs",
      title: "Track your business costs",
      content: (
        <>
          <p>
            Some costs of doing your work, such as equipment, software or a
            share of your internet, may reduce the income you’re taxed on. Rules
            on what counts can change, so keep the receipts and check what
            applies to you.
          </p>
        </>
      ),
    },
    {
      id: "set-money-aside-as-you-go",
      title: "Set money aside as you go",
      content: (
        <>
          <ul>
            <li>
              Each time you’re paid, move a share of it into a separate account
              for tax.
            </li>
            <li>
              Treat that money as already spent, so a tax bill never comes as a
              shock.
            </li>
            <li>If you end up with more than you need, it becomes savings.</li>
          </ul>
        </>
      ),
    },
    {
      id: "know-your-deadlines",
      title: "Know your deadlines",
      content: (
        <>
          <p>
            Find out when you need to register, file and pay, and put those
            dates in your calendar. Filing late can mean penalties, even if you
            don’t owe much. If you’re unsure what applies to you, a tax
            professional or your state’s tax authority can tell you.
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
            Record your income and costs, put money aside every time you’re
            paid, and keep your deadlines in your calendar.
          </p>
        </>
      ),
    },
  ],
};
