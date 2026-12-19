import type { Metadata } from "next";
import { CalendarDays, CheckCircle2, ExternalLink, IndianRupee, Landmark, Users } from "lucide-react";
import { Badge, Card, PageHeader, Reveal, SectionTitle, Stagger, StaggerItem } from "@/components/ui/primitives";
import { ScoreCalculator } from "@/components/exam/ScoreCalculator";
import {
  analysis2026,
  dates,
  eligibility,
  examMeta,
  fee,
  mainsPattern,
  markingRules,
  oldPattern,
  participatingBanks,
  pay,
  prelimsPattern,
  sources,
  stages,
} from "@/data/exam";

export const metadata: Metadata = { title: "Exam guide" };

function PatternTable({ title, rows, total }: { title: string; rows: typeof prelimsPattern; total: string }) {
  return (
    <Card className="overflow-hidden">
      <div className="flex items-center justify-between border-b border-line px-5 py-4">
        <h3 className="font-display text-lg font-semibold">{title}</h3>
        <Badge tone="violet">{total}</Badge>
      </div>
      <div className="overflow-x-auto">
        <table className="table-clean w-full min-w-[520px] text-sm">
          <thead>
            <tr>
              <th>Test</th>
              <th>Questions</th>
              <th>Marks</th>
              <th>Time</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.test}>
                <td className={r.section === "pk" ? "font-semibold text-accent" : "font-medium"}>
                  {r.test}
                  {r.note && <div className="text-xs font-normal text-faint">{r.note}</div>}
                </td>
                <td className="tabular-nums">{r.questions}</td>
                <td className="tabular-nums">{r.marks}</td>
                <td className="tabular-nums">{r.minutes} min</td>
              </tr>
            ))}
            <tr className="font-semibold">
              <td>Total</td>
              <td>{rows.reduce((a, r) => a + r.questions, 0)}</td>
              <td>{rows.reduce((a, r) => a + r.marks, 0)}</td>
              <td>{rows.reduce((a, r) => a + r.minutes, 0)} min</td>
            </tr>
          </tbody>
        </table>
      </div>
    </Card>
  );
}

export default function ExamPage() {
  const facts = [
    { icon: Landmark, k: "Conducted by", v: "IBPS for 11 public sector banks" },
    { icon: Users, k: "IT Officer posts (2026)", v: "376 (revised from 301)" },
    { icon: IndianRupee, k: "Starting basic pay", v: `Rs ${pay.basic.toLocaleString("en-IN")} + DA, HRA, perks` },
    { icon: CalendarDays, k: "Next cycle", v: "Notice expected late Jun or Jul 2027" },
  ];

  return (
    <>
      <PageHeader
        eyebrow={examMeta.lastCycle + " facts"}
        title="The exam,"
        highlight="decoded"
        description="Stages, pattern, eligibility, dates, pay and marking rules for the IBPS SO IT Officer exam, based on the official 2026 notification."
      />

      <Stagger className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {facts.map((f) => (
          <StaggerItem key={f.k}>
            <Card hover className="h-full p-5">
              <f.icon size={20} className="mb-3 text-accent" />
              <div className="text-xs uppercase tracking-widest text-faint">{f.k}</div>
              <div className="mt-1 font-semibold">{f.v}</div>
            </Card>
          </StaggerItem>
        ))}
      </Stagger>

      <section className="mt-16">
        <SectionTitle title="Selection process" sub="Three stages, then allotment. Only Mains and interview count in the final merit." />
        <div className="relative grid gap-4 md:grid-cols-4">
          <div className="absolute left-0 right-0 top-[34px] hidden h-px bg-gradient-to-r from-violet-500/0 via-violet-500/60 to-cyan-400/0 md:block" />
          {stages.map((s, i) => (
            <Reveal key={s.id} delay={i * 0.1}>
              <div className="relative">
                <div className="relative z-10 mb-4 grid h-[68px] w-[68px] place-items-center rounded-2xl border border-line-strong bg-surface-solid font-display text-2xl font-bold text-gradient shadow-xl">
                  {i + 1}
                </div>
                <Card className="p-5">
                  <h3 className="font-display text-lg font-semibold">{s.name}</h3>
                  <div className="mb-2 mt-1 flex flex-wrap gap-1.5">
                    <Badge tone="cyan">{s.kind}</Badge>
                    <Badge tone="violet">{s.weight}</Badge>
                  </div>
                  <p className="text-sm text-muted">{s.detail}</p>
                </Card>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="mt-16">
        <SectionTitle title="Exam pattern (2026 notification)" sub="Each section has its own time limit, and you must clear each section's cutoff." />
        <div className="grid gap-4 lg:grid-cols-2">
          <Reveal>
            <PatternTable title="Prelims" rows={prelimsPattern} total="Qualifying" />
          </Reveal>
          <Reveal delay={0.1}>
            <PatternTable title="Mains" rows={mainsPattern} total="80% of merit" />
          </Reveal>
        </div>
        <Reveal>
          <details className="glass group mt-4 rounded-2xl p-5">
            <summary className="cursor-pointer list-none font-medium">
              <span className="mr-2 inline-block transition-transform group-open:rotate-90">›</span>
              The old pattern (up to 2025), for reading old cutoffs and papers
            </summary>
            <div className="mt-4 grid gap-4 text-sm sm:grid-cols-2">
              <div>
                <div className="mb-2 font-semibold">Prelims</div>
                <ul className="space-y-1 text-muted">
                  {oldPattern.prelims.map((r) => (
                    <li key={r.test}>
                      {r.test}: {r.questions} Q, {r.marks} marks, {r.minutes} min
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <div className="mb-2 font-semibold">Mains</div>
                <ul className="space-y-1 text-muted">
                  {oldPattern.mains.map((r) => (
                    <li key={r.test}>
                      {r.test}: {r.questions} Q, {r.marks} marks, {r.minutes} min
                    </li>
                  ))}
                </ul>
                <p className="mt-2 text-xs text-faint">{oldPattern.note}</p>
              </div>
            </div>
          </details>
        </Reveal>
      </section>

      <section className="mt-16 grid gap-6 lg:grid-cols-[1fr_1.3fr]">
        <Reveal>
          <Card className="h-full p-6">
            <h3 className="mb-4 font-display text-lg font-semibold">Marking rules</h3>
            <dl className="space-y-3">
              {markingRules.map((m) => (
                <div key={m.k} className="flex flex-col gap-0.5 border-b border-line pb-3 last:border-none sm:flex-row sm:justify-between sm:gap-4">
                  <dt className="text-sm text-muted">{m.k}</dt>
                  <dd className="text-sm font-medium sm:text-right">{m.v}</dd>
                </div>
              ))}
            </dl>
          </Card>
        </Reveal>
        <Reveal delay={0.1}>
          <ScoreCalculator />
        </Reveal>
      </section>

      <section className="mt-16 grid gap-6 lg:grid-cols-2">
        <Reveal>
          <Card className="h-full p-6">
            <h3 className="mb-4 font-display text-lg font-semibold">Eligibility</h3>
            <ul className="space-y-2.5">
              {eligibility.degree.map((d) => (
                <li key={d} className="flex gap-2.5 text-sm">
                  <CheckCircle2 size={17} className="mt-0.5 shrink-0 text-emerald-400" />
                  <span>{d}</span>
                </li>
              ))}
            </ul>
            <div className="mt-5 rounded-xl bg-surface-2/60 p-4 text-sm">
              <div className="font-semibold">Age</div>
              <p className="mt-1 text-muted">{eligibility.age}</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {eligibility.relaxation.map((r) => (
                  <Badge key={r.cat} tone="violet">
                    {r.cat}: +{r.years} yrs
                  </Badge>
                ))}
              </div>
              <p className="mt-3 text-muted">{eligibility.experience}</p>
            </div>
          </Card>
        </Reveal>
        <Reveal delay={0.1}>
          <Card className="h-full overflow-hidden">
            <div className="border-b border-line px-6 py-4">
              <h3 className="font-display text-lg font-semibold">Important dates</h3>
              <p className="text-xs text-faint">2027 dates are estimates from the usual yearly cycle, not an IBPS announcement.</p>
            </div>
            <div className="overflow-x-auto">
              <table className="table-clean w-full min-w-[460px] text-sm">
                <thead>
                  <tr>
                    <th>Event</th>
                    <th>2026 cycle</th>
                    <th>2027 (expected)</th>
                  </tr>
                </thead>
                <tbody>
                  {dates.map((d) => (
                    <tr key={d.event}>
                      <td className="font-medium">{d.event}</td>
                      <td className="text-muted">{d.y2026}</td>
                      <td className="text-accent">{d.y2027}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </Reveal>
      </section>

      <section className="mt-16 grid gap-6 lg:grid-cols-[1.3fr_1fr]">
        <Reveal>
          <Card className="h-full p-6">
            <h3 className="font-display text-lg font-semibold">Pay and growth</h3>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl bg-gradient-to-br from-violet-600/20 to-cyan-500/10 p-4">
                <div className="text-xs uppercase tracking-widest text-faint">Basic pay scale</div>
                <div className="mt-1 font-display text-xl font-semibold">Rs 48,480 to 85,920</div>
                <div className="mt-1 text-xs text-muted">{pay.scale}</div>
              </div>
              <div className="rounded-xl bg-surface-2/60 p-4">
                <div className="text-xs uppercase tracking-widest text-faint">In hand</div>
                <div className="mt-1 text-sm">{pay.inHand}</div>
                <div className="mt-2 text-xs text-faint">
                  Fee: Rs {fee.general} (SC/ST/PwBD Rs {fee.reserved})
                </div>
              </div>
            </div>
            <div className="mt-5 grid gap-5 sm:grid-cols-2">
              <div>
                <div className="mb-2 text-sm font-semibold">Perks</div>
                <ul className="space-y-1.5 text-sm text-muted">
                  {pay.perks.map((p) => (
                    <li key={p}>• {p}</li>
                  ))}
                </ul>
              </div>
              <div>
                <div className="mb-2 text-sm font-semibold">Career path</div>
                <ul className="space-y-1.5 text-sm text-muted">
                  {pay.growth.map((p) => (
                    <li key={p}>• {p}</li>
                  ))}
                </ul>
              </div>
            </div>
          </Card>
        </Reveal>
        <Reveal delay={0.1}>
          <Card className="h-full p-6">
            <h3 className="mb-4 font-display text-lg font-semibold">Participating banks</h3>
            <div className="flex flex-wrap gap-2">
              {participatingBanks.map((b) => (
                <span key={b} className="rounded-xl border border-line bg-surface-2/60 px-3 py-1.5 text-sm">
                  {b}
                </span>
              ))}
            </div>
            <h3 className="mb-3 mt-6 font-display text-lg font-semibold">2026 difficulty</h3>
            <div className="space-y-2">
              {analysis2026.prelims.sections.map((s) => (
                <div key={s.name} className="flex items-start justify-between gap-3 text-sm">
                  <span>
                    <span className="font-medium">{s.name}</span>
                    <span className="block text-xs text-faint">{s.note}</span>
                  </span>
                  <Badge tone="emerald">{s.level}</Badge>
                </div>
              ))}
              <div className="flex justify-between gap-3 border-t border-line pt-2 text-sm">
                <span className="font-medium">Mains overall</span>
                <Badge tone="amber">{analysis2026.mains.overall}</Badge>
              </div>
            </div>
          </Card>
        </Reveal>
      </section>

      <section className="mt-16">
        <Reveal>
          <Card className="p-6">
            <h3 className="mb-3 font-display text-lg font-semibold">Sources</h3>
            <ul className="grid gap-2 text-sm sm:grid-cols-2">
              {sources.map((s) => (
                <li key={s.url}>
                  <a href={s.url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-muted transition-colors hover:text-accent">
                    {s.label} <ExternalLink size={13} />
                  </a>
                </li>
              ))}
            </ul>
            <p className="mt-3 text-xs text-faint">
              Facts checked in December 2026. Always confirm details with the latest notice on ibps.in before you apply.
            </p>
          </Card>
        </Reveal>
      </section>
    </>
  );
}
