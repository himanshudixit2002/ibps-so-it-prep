"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Check, ChevronDown, Clock } from "lucide-react";
import { useState } from "react";
import { dailyRoutine, planPhases } from "@/data/plan";
import { actions, useAppState, useHydrated } from "@/lib/store";
import { cn, pct } from "@/lib/utils";
import { Card, ProgressBar, ProgressRing, Reveal, SectionTitle } from "@/components/ui/primitives";

export function PlanView() {
  const { plan } = useAppState();
  const hydrated = useHydrated();
  const done = hydrated ? plan : {};
  const [open, setOpen] = useState<string>("p1");

  const allTasks = planPhases.flatMap((p) => p.weeks.flatMap((w) => w.tasks));
  const totalDone = allTasks.filter((t) => done[t.id]).length;

  return (
    <div className="space-y-12 pb-10">
      <div className="grid gap-4 lg:grid-cols-[auto_1fr]">
        <Card className="flex items-center gap-6 p-6">
          <ProgressRing value={pct(totalDone, allTasks.length)} size={130} sub={`${totalDone}/${allTasks.length} tasks`} />
          <div className="max-w-[220px] text-sm text-muted">Tick tasks as you finish them. Each tick also counts toward your streak.</div>
        </Card>
        <Card className="overflow-x-auto p-6">
          <div className="flex min-w-[640px] items-stretch gap-2">
            {planPhases.map((p, i) => {
              const tasks = p.weeks.flatMap((w) => w.tasks);
              const d = tasks.filter((t) => done[t.id]).length;
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setOpen(p.id)}
                  className={cn("flex-1 rounded-xl p-3 text-left transition-all", open === p.id ? "bg-surface-2 ring-1 ring-line-strong" : "hover:bg-surface-2/60")}
                >
                  <div className="text-[10px] uppercase tracking-widest text-faint">Phase {i + 1}</div>
                  <div className="text-sm font-semibold">{p.name}</div>
                  <div className="mb-2 text-[11px] text-muted">{p.window}</div>
                  <ProgressBar value={pct(d, tasks.length)} color={p.color} className="h-1.5" />
                </button>
              );
            })}
          </div>
        </Card>
      </div>

      <div className="relative space-y-5">
        <div className="absolute bottom-0 left-[19px] top-0 hidden w-px bg-gradient-to-b from-violet-500/60 via-cyan-400/40 to-transparent sm:block" />
        {planPhases.map((p, i) => {
          const tasks = p.weeks.flatMap((w) => w.tasks);
          const d = tasks.filter((t) => done[t.id]).length;
          const isOpen = open === p.id;
          return (
            <Reveal key={p.id} delay={i * 0.04}>
              <div className="relative sm:pl-14">
                <div
                  className="absolute left-0 top-5 hidden h-10 w-10 place-items-center rounded-xl font-display font-bold text-white shadow-lg sm:grid"
                  style={{ background: p.color, boxShadow: `0 10px 24px -10px ${p.color}` }}
                >
                  {i + 1}
                </div>
                <Card className="overflow-hidden">
                  <button type="button" onClick={() => setOpen(isOpen ? "" : p.id)} className="flex w-full flex-wrap items-center gap-4 p-5 text-left">
                    <div className="min-w-[200px] flex-1">
                      <div className="text-xs font-semibold uppercase tracking-widest" style={{ color: p.color }}>
                        {p.window}
                      </div>
                      <div className="font-display text-xl font-semibold">{p.name}</div>
                      <div className="text-sm text-muted">{p.focus}</div>
                    </div>
                    <div className="text-sm tabular-nums text-muted">
                      {d}/{tasks.length}
                    </div>
                    <ChevronDown size={18} className={cn("text-faint transition-transform", isOpen && "rotate-180")} />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                        <div className="border-t border-line p-5">
                          <div className="mb-4 flex flex-wrap gap-2">
                            {p.goals.map((g) => (
                              <span key={g} className="rounded-lg bg-surface-2 px-3 py-1 text-xs text-muted">
                                🎯 {g}
                              </span>
                            ))}
                          </div>
                          <div className="grid gap-4 md:grid-cols-2">
                            {p.weeks.map((w, wi) => (
                              <div key={w.id} className="rounded-xl border border-line bg-surface-2/30 p-4">
                                <div className="mb-3 text-sm font-semibold">
                                  <span className="mr-2 text-faint">Week {wi + 1}</span>
                                  {w.title}
                                </div>
                                <ul className="space-y-1.5">
                                  {w.tasks.map((t) => {
                                    const checked = !!done[t.id];
                                    return (
                                      <li key={t.id}>
                                        <button type="button" onClick={() => actions.togglePlan(t.id)} className="flex w-full items-start gap-2.5 rounded-lg p-1.5 text-left text-sm transition-colors hover:bg-surface-2">
                                          <motion.span
                                            animate={{ scale: checked ? [1, 1.25, 1] : 1 }}
                                            className={cn(
                                              "mt-0.5 grid h-[18px] w-[18px] shrink-0 place-items-center rounded-md border",
                                              checked ? "border-transparent bg-gradient-to-br from-violet-500 to-cyan-400 text-white" : "border-line-strong",
                                            )}
                                          >
                                            {checked && <Check size={12} strokeWidth={3} />}
                                          </motion.span>
                                          <span className={cn(checked && "text-faint line-through")}>{t.text}</span>
                                        </button>
                                      </li>
                                    );
                                  })}
                                </ul>
                              </div>
                            ))}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </Card>
              </div>
            </Reveal>
          );
        })}
      </div>

      <section>
        <SectionTitle title="A daily routine that fits around work" sub="About 4 hours. Shift blocks to fit your day; keep the order of new topic first, then practice." />
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {dailyRoutine.map((r, i) => (
            <Reveal key={r.block} delay={i * 0.05}>
              <Card hover className="flex h-full items-start gap-3 p-4">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-violet-500/20 to-cyan-500/20 text-accent">
                  <Clock size={17} />
                </span>
                <div>
                  <div className="text-xs text-faint">
                    {r.time} · {r.minutes} min
                  </div>
                  <div className="text-sm font-medium">{r.block}</div>
                </div>
              </Card>
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
}
