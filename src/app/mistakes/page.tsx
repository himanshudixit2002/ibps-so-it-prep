import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/primitives";
import { MistakesView } from "@/components/pages/MistakesView";

export const metadata: Metadata = { title: "Mistake book" };

export default function MistakesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Built automatically from your quizzes"
        title="Your mistake"
        highlight="book"
        description="Every question you got wrong, with the right answer and why. Revising this list is the fastest way to raise your score."
      />
      <MistakesView />
    </>
  );
}
