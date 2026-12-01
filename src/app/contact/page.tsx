import type { Metadata } from "next";
import Link from "next/link";
import { ContactForm } from "@/components/contact/contact-form";
import { PageHeader } from "@/components/page-header";
import { SocialLinks } from "@/components/social-links";
import { CONTACT_EMAIL } from "@/config/contact";

export const metadata: Metadata = {
  title: "Contact us | StackVest",
  description:
    "Contact StackVest with a question, or find quick answers in our FAQ.",
  alternates: { canonical: "/contact" },
};

/**
 * Carter Bridge, Lagos, by Ben Iwara on Pexels:
 * https://www.pexels.com/photo/aerial-view-of-the-carter-bridge-connecting-lagos-island-to-the-mainland-22681398/
 */
const HERO_IMAGE = "/contact-hero.jpg";

const LINK =
  "mt-3 inline-block rounded-sm font-medium wrap-anywhere underline decoration-brand decoration-2 underline-offset-4 hover:decoration-brand-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-dark";

function ContactOptions() {
  return (
    <div className="space-y-10">
      <section aria-labelledby="contact-email">
        <h2 id="contact-email" className="text-2xl font-semibold tracking-tight">
          Email us
        </h2>
        <p className="mt-3 text-brand-dark/80">
          Use the form or write to us directly.
        </p>
        <a href={`mailto:${CONTACT_EMAIL}`} className={LINK}>
          {CONTACT_EMAIL}
        </a>
      </section>
      <section aria-labelledby="contact-faqs">
        <h2 id="contact-faqs" className="text-2xl font-semibold tracking-tight">
          Find a quick answer
        </h2>
        <p className="mt-3 text-brand-dark/80">
          Learn what the app does, who it’s for and how fees work.
        </p>
        <Link href="/faqs" className={LINK}>
          Read the FAQ
        </Link>
      </section>
      <section aria-labelledby="contact-social">
        <h2 id="contact-social" className="text-2xl font-semibold tracking-tight">
          Follow us
        </h2>
        <p className="mt-3 text-brand-dark/80">
          Find us on social media.
        </p>
        <SocialLinks
          className="mt-4"
          linkClassName="bg-brand-pale hover:bg-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-dark"
        />
      </section>
    </div>
  );
}

export default function ContactPage() {
  return (
    <main
      data-background="light"
      className="flex-1 bg-white font-sans text-brand-dark"
    >
      <PageHeader
        title="Contact us"
        description="Have a question about the app? Here’s how to get in touch."
        backgroundImage={HERO_IMAGE}
      />
      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-16 md:py-24 lg:grid-cols-[1fr_2fr] lg:gap-16 lg:px-8">
        <ContactOptions />
        <ContactForm recipient={CONTACT_EMAIL} />
      </div>
    </main>
  );
}
