import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/primitives";
import { PyqView } from "@/components/pages/PyqView";

export const metadata: Metadata = { title: "Previous year topics" };

export default function PyqPage() {
  return (
    <>
      <PageHeader
        eyebrow="2026 recall + repeating themes"
        title="What IBPS"
        highlight="actually asks"
        description="The topics candidates recalled from the 2026 Prelims, the themes that show up cycle after cycle, and practice questions built around each of them."
      />
      <PyqView />
    </>
  );
}
