import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/primitives";
import { SyllabusExplorer } from "@/components/syllabus/SyllabusExplorer";
import { allTopics, subjects } from "@/data/syllabus";

export const metadata: Metadata = { title: "Syllabus" };

export default function SyllabusPage() {
  return (
    <>
      <PageHeader
        eyebrow={`${subjects.length} subjects · ${allTopics.length} topics`}
        title="The full syllabus,"
        highlight="ranked"
        description="IBPS publishes no official IT syllabus, so this list follows past papers, the 2026 recall and the subjects coaching material agrees on. Each topic has a priority, a difficulty level and a note when 2026 asked it."
      />
      <SyllabusExplorer />
    </>
  );
}
