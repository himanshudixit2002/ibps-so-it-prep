import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/primitives";
import { MockLauncher } from "@/components/practice/MockLauncher";

export const metadata: Metadata = { title: "Mock tests" };

export default function MockPage() {
  return (
    <>
      <PageHeader
        eyebrow="Sectional timers · negative marking"
        title="Mock tests that feel"
        highlight="real"
        description="Full Prelims in the new four-section pattern, the 50-question Mains PK paper and quick sectionals. Results go straight to your tracker."
      />
      <MockLauncher />
    </>
  );
}
