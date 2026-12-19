import { Hero } from "@/components/home/Hero";
import { FeatureGrid, PatternShowcase, ProgressSnapshot, StatsStrip, SubjectOrbitGrid, TopicsMarquee } from "@/components/home/HomeSections";
import { ButtonLink, Card, Reveal, SectionTitle } from "@/components/ui/primitives";

export default function HomePage() {
  return (
    <>
      <Hero />
      <StatsStrip />

      <section className="mt-20">
        <SectionTitle title="What changed in 2026" sub="The exam now tests IT in both stages, so Professional Knowledge decides more than ever." />
        <div className="grid gap-4 md:grid-cols-3">
          {[
            { k: "IT in Prelims", v: "25 questions worth 50 marks now sit next to English, Reasoning and Quant." },
            { k: "Bigger PK in Mains", v: "50 questions worth 100 marks in 40 minutes: half of all objective marks." },
            { k: "Descriptive paper", v: "A letter and an essay (25 marks, 30 minutes) are typed in Mains." },
          ].map((c, i) => (
            <Reveal key={c.k} delay={i * 0.08}>
              <Card hover className="h-full p-6">
                <div className="mb-2 text-xs font-semibold uppercase tracking-widest text-accent">0{i + 1}</div>
                <h3 className="font-display text-lg font-semibold">{c.k}</h3>
                <p className="mt-2 text-sm text-muted">{c.v}</p>
              </Card>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="mt-20">
        <SectionTitle title="Exam pattern at a glance" sub="Bar length shows marks. Violet is Professional Knowledge." action={<ButtonLink href="/exam" variant="ghost">Full exam guide</ButtonLink>} />
        <PatternShowcase />
      </section>

      <section className="mt-20">
        <ProgressSnapshot />
      </section>

      <section className="mt-20">
        <SectionTitle title="Topics the 2026 Prelims asked" sub="Candidate-recalled IT topics. Every one has practice questions here." action={<ButtonLink href="/pyq" variant="ghost">See all</ButtonLink>} />
        <TopicsMarquee />
      </section>

      <section className="mt-20">
        <SectionTitle title="13 IT subjects, one tap away" sub="Expected question counts are estimates for a 50-question Mains paper." action={<ButtonLink href="/syllabus" variant="ghost">Syllabus</ButtonLink>} />
        <SubjectOrbitGrid />
      </section>

      <section className="mt-20">
        <SectionTitle title="Everything you need" sub="Ten tools that work together, all offline-friendly and saved in your browser." />
        <FeatureGrid />
      </section>

      <section className="mt-20">
        <Reveal>
          <Card className="relative overflow-hidden p-8 text-center sm:p-12">
            <div className="absolute inset-0 bg-gradient-to-br from-violet-600/20 via-fuchsia-500/10 to-cyan-400/20" />
            <div className="relative">
              <h2 className="font-display text-2xl font-semibold sm:text-4xl">
                One topic a day beats <span className="text-gradient">ten on Sunday</span>
              </h2>
              <p className="mx-auto mt-3 max-w-xl text-muted">Open the study plan, tick today&apos;s tasks and take a 10-question quiz. The tracker does the rest.</p>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <ButtonLink href="/plan">Open study plan</ButtonLink>
                <ButtonLink href="/mock" variant="ghost">
                  Take a mock test
                </ButtonLink>
              </div>
            </div>
          </Card>
        </Reveal>
      </section>
    </>
  );
}
