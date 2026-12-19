import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/primitives";
import { FlashcardsView } from "@/components/pages/FlashcardsView";
import { flashcards } from "@/data/flashcards";

export const metadata: Metadata = { title: "Flashcards" };

export default function FlashcardsPage() {
  return (
    <>
      <PageHeader
        eyebrow={`${flashcards.length} cards`}
        title="Flip, recall,"
        highlight="repeat"
        description="Short facts that IBPS loves to test. Mark the ones you know and keep revising the rest until the deck is empty."
      />
      <FlashcardsView />
    </>
  );
}
