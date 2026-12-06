import { CATEGORIES } from "../categories";
import type { BlogPost } from "../types";

export const PAYING_BILLS_ON_TIME: BlogPost = {
  slug: "paying-bills-on-time",
  title: "Never miss a bill payment",
  description: "Simple habits to keep your power, data and TV running.",
  category: CATEGORIES.bills,
  publishedOn: "2026-12-05",
  readingMinutes: 3,
  // Photo by Antoni Shkraba on Pexels (free to use): https://www.pexels.com/photo/a-woman-using-a-smartphone-5244048/
  image: {
    src: "/images/blog/paying-bills-on-time.jpg",
    alt: "A woman on a phone call at her desk, with a laptop and papers in front of her",
  },
  intro: (
    <>
      <p>
        A missed bill rarely feels urgent until the lights go off or the data
        runs out at the worst moment. A few small habits keep your regular
        payments on track without you having to think about them every month.
      </p>
    </>
  ),
  sections: [
    {
      id: "list-every-bill-in-one-place",
      title: "List every bill in one place",
      content: (
        <>
          <p>
            Write down each regular payment: electricity, internet and airtime,
            TV subscriptions, school fees, rent and anything else that comes
            round. Next to each one, note roughly how much it costs and when
            it’s due. Seeing them together makes it easier to plan.
          </p>
        </>
      ),
    },
    {
      id: "pay-on-the-same-days-each-month",
      title: "Pay on the same days each month",
      content: (
        <>
          <p>
            Group your bills around payday where you can. Paying them as soon as
            money arrives means it’s spent on what matters first, before the
            rest of the month gets in the way.
          </p>
        </>
      ),
    },
    {
      id: "set-reminders-before-the-due-date",
      title: "Set reminders before the due date",
      content: (
        <>
          <ul>
            <li>
              Set a reminder a few days before each bill is due, not on the day
              itself.
            </li>
            <li>
              For prepaid meters and data, top up when you’re running low rather
              than when you’ve run out.
            </li>
            <li>
              Keep your receipts or token numbers until the payment has gone
              through.
            </li>
          </ul>
        </>
      ),
    },
    {
      id: "check-the-details-before-you-pay",
      title: "Check the details before you pay",
      content: (
        <>
          <p>
            Make sure the meter number, smartcard number or account number is
            correct before you confirm. A payment to the wrong number can be
            hard to get back. Only pay through apps and websites you trust, and
            ignore messages asking you to pay a bill through a link you weren’t
            expecting.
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
            Know what you owe and when, pay close to payday, set reminders
            early, and double-check the details every time.
          </p>
        </>
      ),
    },
  ],
};
