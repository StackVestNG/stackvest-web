import { FeedbackTabs } from "@/components/feedback/feedback-tabs";

export default function FeedbackLayout({ children }: LayoutProps<"/feedback">) {
  return (
    <main
      data-background="light"
      className="flex-1 bg-white font-sans text-brand-dark"
    >
      <div className="mx-auto max-w-7xl px-4 pb-16 pt-28 md:pb-24 md:pt-36 lg:px-8">
        <FeedbackTabs />
        {children}
      </div>
    </main>
  );
}
