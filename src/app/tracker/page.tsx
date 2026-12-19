import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/primitives";
import { TrackerDashboard } from "@/components/tracker/TrackerDashboard";

export const metadata: Metadata = { title: "Progress tracker" };

export default function TrackerPage() {
  return (
    <>
      <PageHeader
        eyebrow="Everything saved in your browser"
        title="Know exactly"
        highlight="where you stand"
        description="Syllabus coverage, confidence per subject, mock scores by section, quiz accuracy and your daily streak, in one dashboard."
      />
      <TrackerDashboard />
    </>
  );
}
