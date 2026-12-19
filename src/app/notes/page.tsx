import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/primitives";
import { NotesView } from "@/components/pages/NotesView";
import { notes } from "@/data/notes";

export const metadata: Metadata = { title: "Revision notes" };

export default function NotesPage() {
  return (
    <>
      <PageHeader
        eyebrow={`${notes.length} cheat sheets`}
        title="Revise in"
        highlight="minutes"
        description="Port numbers, OSI layers, normal forms, sorting tables, cryptography, payment systems and more. Read these the night before every mock."
      />
      <NotesView />
    </>
  );
}
