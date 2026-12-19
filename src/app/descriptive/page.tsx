import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/primitives";
import { DescriptiveView } from "@/components/pages/DescriptiveView";

export const metadata: Metadata = { title: "Descriptive English" };

export default function DescriptivePage() {
  return (
    <>
      <PageHeader
        eyebrow="Mains · 2 questions · 25 marks · 30 min"
        title="Letters and essays,"
        highlight="typed fast"
        description="Formats, likely topics, a model essay, a phrase bank and a timed typing pad with a live word count."
      />
      <DescriptiveView />
    </>
  );
}
