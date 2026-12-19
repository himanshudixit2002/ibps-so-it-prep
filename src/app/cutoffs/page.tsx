import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/primitives";
import { CutoffsView } from "@/components/pages/CutoffsView";

export const metadata: Metadata = { title: "Cutoffs and trends" };

export default function CutoffsPage() {
  return (
    <>
      <PageHeader
        eyebrow="2020 to 2025 · IT Officer"
        title="Cutoffs and"
        highlight="trends"
        description="Six years of Prelims and Mains cutoffs plus the vacancy trend. The Mains IT cutoff has climbed every year since 2021."
      />
      <CutoffsView />
    </>
  );
}
