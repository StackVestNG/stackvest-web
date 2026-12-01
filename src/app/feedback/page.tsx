import type { Metadata } from "next";
import { FeedbackForm } from "@/components/feedback/feedback-form";
import { FeedbackHeading } from "@/components/feedback/feedback-heading";
import { CONTACT_EMAIL } from "@/config/contact";

export const metadata: Metadata = {
  title: "Share feedback | StackVest",
  description:
    "Tell us what you like about StackVest and what we could do better.",
  alternates: { canonical: "/feedback" },
};

export default function FeedbackPage() {
  return (
    <>
      <FeedbackHeading
        title="Tell us what"
        highlight="you think"
        description="Tell us what you like about StackVest and what we could do better."
      />
      <FeedbackForm recipient={CONTACT_EMAIL} />
    </>
  );
}
