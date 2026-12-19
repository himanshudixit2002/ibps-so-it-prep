import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/primitives";
import { PracticeSetup } from "@/components/practice/PracticeSetup";
import { allQuestions } from "@/data/questions";

export const metadata: Metadata = { title: "Practice" };

export default function PracticePage() {
  return (
    <>
      <PageHeader
        eyebrow={`${allQuestions.length} questions with explanations`}
        title="Practice that"
        highlight="sticks"
        description="Original exam-style questions written around the topics IBPS keeps asking. Wrong answers go to your mistake book automatically, so you can revise exactly what you missed."
      />
      <PracticeSetup />
    </>
  );
}
