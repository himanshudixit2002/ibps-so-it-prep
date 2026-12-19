import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/primitives";
import { ChecklistView } from "@/components/pages/ChecklistView";

export const metadata: Metadata = { title: "Topic checklist" };

export default function ChecklistPage() {
  return (
    <>
      <PageHeader
        eyebrow="Every topic on one page"
        title="The one-page"
        highlight="checklist"
        description="Tick topics off as you finish them. It stays in sync with the syllabus explorer and the tracker, and prints cleanly."
      />
      <ChecklistView />
    </>
  );
}
