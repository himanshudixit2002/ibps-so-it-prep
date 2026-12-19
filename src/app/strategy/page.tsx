import type { Metadata } from "next";
import { CheckCircle2, MessageSquareQuote, OctagonAlert, Sigma } from "lucide-react";
import { Card, PageHeader, Reveal, SectionTitle, Stagger, StaggerItem } from "@/components/ui/primitives";
import { commonMistakes, examDayChecklist, interviewQuestions, negativeMarkingTips, sectionStrategy } from "@/data/strategy";

export const metadata: Metadata = { title: "Strategy" };

export default function StrategyPage() {
  return (
    <>
      <PageHeader
        eyebrow="Section plans · guessing maths · interview"
        title="Strategy that"
        highlight="adds marks"
        description="How to attack each section, when guessing pays under negative marking, what to carry on exam day and how to prepare for the interview."
      />

      <section>
        <SectionTitle title="Section by section" />
        <Stagger className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {sectionStrategy.map((s) => (
            <StaggerItem key={s.section}>
              <Card hover className="relative h-full overflow-hidden p-6">
                <div className="absolute inset-x-0 top-0 h-1" style={{ background: s.color }} />
                <div className="flex items-baseline justify-between gap-2">
                  <h3 className="font-display text-lg font-semibold">{s.section}</h3>
                </div>
                <div className="mt-1 text-xs font-semibold" style={{ color: s.color }}>
                  Target: {s.target}
                </div>
                <ul className="mt-4 space-y-2.5 text-sm text-muted">
                  {s.points.map((p) => (
                    <li key={p} className="flex gap-2.5">
                      <CheckCircle2 size={16} className="mt-0.5 shrink-0" style={{ color: s.color }} />
                      {p}
                    </li>
                  ))}
                </ul>
              </Card>
            </StaggerItem>
          ))}
        </Stagger>
      </section>

      <section className="mt-16 grid gap-4 lg:grid-cols-2">
        <Reveal>
          <Card className="h-full p-6">
            <h3 className="mb-4 flex items-center gap-2 font-display text-lg font-semibold">
              <Sigma size={19} className="text-accent" /> The maths of guessing
            </h3>
            <ul className="space-y-3 text-sm text-muted">
              {negativeMarkingTips.map((t) => (
                <li key={t} className="rounded-xl bg-surface-2/50 p-3">
                  {t}
                </li>
              ))}
            </ul>
          </Card>
        </Reveal>
        <Reveal delay={0.1}>
          <Card className="h-full p-6">
            <h3 className="mb-4 flex items-center gap-2 font-display text-lg font-semibold">
              <OctagonAlert size={19} className="text-rose-400" /> Mistakes that cost selections
            </h3>
            <ul className="space-y-3 text-sm text-muted">
              {commonMistakes.map((t, i) => (
                <li key={t} className="flex gap-3">
                  <span className="font-display font-bold text-rose-400">0{i + 1}</span>
                  {t}
                </li>
              ))}
            </ul>
            <h3 className="mb-3 mt-8 font-display text-lg font-semibold">Exam day checklist</h3>
            <ul className="grid gap-2 text-sm">
              {examDayChecklist.map((t) => (
                <li key={t} className="flex gap-2.5">
                  <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-emerald-400" />
                  <span className="text-muted">{t}</span>
                </li>
              ))}
            </ul>
          </Card>
        </Reveal>
      </section>

      <section className="mt-16">
        <SectionTitle title="Interview: questions to prepare" sub="IT officer interviews mix your projects, core IT and banking technology." />
        <Stagger className="grid gap-3 md:grid-cols-2">
          {interviewQuestions.map((q) => (
            <StaggerItem key={q.q}>
              <Card hover className="h-full p-5">
                <div className="flex gap-3">
                  <MessageSquareQuote size={18} className="mt-0.5 shrink-0 text-accent" />
                  <div>
                    <div className="font-medium">{q.q}</div>
                    <div className="mt-1.5 text-sm text-muted">{q.hint}</div>
                  </div>
                </div>
              </Card>
            </StaggerItem>
          ))}
        </Stagger>
      </section>
    </>
  );
}
