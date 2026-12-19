import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/primitives";
import { PlanView } from "@/components/pages/PlanView";

export const metadata: Metadata = { title: "Study plan" };

export default function PlanPage() {
  return (
    <>
      <PageHeader
        eyebrow="Dec 2026 to the 2027 interview"
        title="A plan with"
        highlight="a finish line"
        description="Six phases that take you from core IT theory to Prelims mocks, Mains and the interview. Dates follow the usual IBPS calendar, so adjust them once the 2027 notice is out."
      />
      <PlanView />
    </>
  );
}
