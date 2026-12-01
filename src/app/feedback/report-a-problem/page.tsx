import type { Metadata } from "next";
import { FeedbackHeading } from "@/components/feedback/feedback-heading";
import { ProblemForm } from "@/components/feedback/problem-form";
import { CONTACT_EMAIL } from "@/config/contact";

export const metadata: Metadata = {
  title: "Report a problem | StackVest",
  description:
    "Tell StackVest about a problem with a payment, your account or the app.",
  alternates: { canonical: "/feedback/report-a-problem" },
};

export default function ReportProblemPage() {
  return (
    <>
      <FeedbackHeading
        title="Report"
        highlight="a problem"
        description="Tell us what happened. You can also add screenshots or receipts."
      />
      <ProblemForm recipient={CONTACT_EMAIL} />
    </>
  );
}
