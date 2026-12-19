"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, ChevronDown, Search, X } from "lucide-react";
import { useMemo, useState } from "react";
import { questionBank } from "@/data/questions";
import { sections, subjects } from "@/data/syllabus";
import { actions, useAppState, useHydrated } from "@/lib/store";
import type { Difficulty, Importance, SectionId } from "@/lib/types";
import { cn, pct } from "@/lib/utils";
import { Badge, Card, DifficultyBadge, ImportanceBadge, ProgressBar, Segmented } from "@/components/ui/primitives";
import { Icon } from "@/components/ui/Icon";
import { TopicRow } from "./TopicRow";

export function SyllabusExplorer() {
  const state = useAppState();
  const hydrated = useHydrated();
  const topicsState = useMemo(() => (hydrated ? state.topics : {}), [hydrated, state.topics]);
  const [section, setSection] = useState<"all" | SectionId>("pk");
  const [query, setQuery] = useState("");
  const [imp, setImp] = useState<"all" | Importance>("all");
  const [diff, setDiff] = useState<"all" | Difficulty>("all");
  const [status, setStatus] = useState<"all" | "todo" | "doing" | "done">("all");
  const [askedOnly, setAskedOnly] = useState(false);
  const [open, setOpen] = useState<Record<string, boolean>>({ dbms: true });

  const qCount = useMemo(() => {
    const m: Record<string, number> = {};
    Object.values(questionBank)
      .flat()
      .forEach((q) => {
        if (q.topic) m[q.topic] = (m[q.topic] ?? 0) + 1;
      });
    return m;
  }, []);

  const filtered = useMemo(() => {
    const ql = query.trim().toLowerCase();
    return subjects
      .filter((s) => section === "all" || s.section === section)
      .map((s) => ({
        subject: s,
        topics: s.topics.filter((t) => {
          if (imp !== "all" && t.importance !== imp) return false;
          if (diff !== "all" && t.difficulty !== diff) return false;
          if (askedOnly && !t.asked) return false;
          const st = topicsState[t.id]?.status ?? "todo";
          if (status !== "all" && st !== status) return false;
          if (ql && !`${t.name} ${t.subtopics.join(" ")} ${s.name}`.toLowerCase().includes(ql)) return false;
          return true;
        }),
      }))
      .filter((x) => x.topics.length > 0);
  }, [section, query, imp, diff, status, askedOnly, topicsState]);

  const filtersActive = query || imp !== "all" || diff !== "all" || status !== "all" || askedOnly;
  const shownTopics = filtered.reduce((a, f) => a + f.topics.length, 0);

  return (
    <div className="space-y-6 pb-10">
      <div className="flex flex-wrap gap-3">
        {sections.map((s) => {
          const list = subjects.filter((x) => x.section === s.id).flatMap((x) => x.topics);
          const done = list.filter((t) => topicsState[t.id]?.status === "done").length;
          return (
            <button
              key={s.id}
              type="button"
              onClick={() => setSection(s.id)}
              className={cn("glass card-hover min-w-[150px] flex-1 rounded-2xl p-4 text-left", section === s.id && "ring-2 ring-accent")}
            >
              <div className="flex items-center justify-between">
                <Icon name={s.icon} size={18} className="text-accent" />
                <span className="text-xs tabular-nums text-faint">
                  {done}/{list.length}
                </span>
              </div>
              <div className="mt-2 text-sm font-semibold">{s.short}</div>
              <ProgressBar value={pct(done, list.length)} className="mt-2 h-1.5" />
            </button>
          );
        })}
        <button
          type="button"
          onClick={() => setSection("all")}
          className={cn("glass card-hover rounded-2xl px-5 text-sm font-semibold", section === "all" && "ring-2 ring-accent")}
        >
          All
        </button>
      </div>

      <Card className="p-4">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
          <div className="relative flex-1">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-faint" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search topics, e.g. B+ tree, subnetting, generators"
              className="w-full rounded-xl border border-line bg-surface-solid py-2.5 pl-9 pr-9 text-sm outline-none focus:border-accent"
            />
            {query && (
              <button type="button" onClick={() => setQuery("")} className="absolute right-3 top-1/2 -translate-y-1/2 text-faint" aria-label="Clear search">
                <X size={15} />
              </button>
            )}
          </div>
          <div className="flex flex-wrap gap-2">
            <select value={imp} onChange={(e) => setImp(e.target.value as typeof imp)} className="rounded-xl border border-line bg-surface-solid px-3 py-2 text-sm">
              <option value="all">Any priority</option>
              <option value="high">High priority</option>
              <option value="medium">Medium</option>
              <option value="low">Low</option>
            </select>
            <select value={diff} onChange={(e) => setDiff(e.target.value as typeof diff)} className="rounded-xl border border-line bg-surface-solid px-3 py-2 text-sm">
              <option value="all">Any difficulty</option>
              <option value="easy">Easy</option>
              <option value="moderate">Moderate</option>
              <option value="hard">Hard</option>
            </select>
            <button
              type="button"
              onClick={() => setAskedOnly((a) => !a)}
              className={cn("rounded-xl border px-3 py-2 text-sm transition-colors", askedOnly ? "border-rose-500/50 bg-rose-500/12 text-rose-500" : "border-line text-muted")}
            >
              Asked in 2026
            </button>
          </div>
        </div>
        <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
          <Segmented
            layoutId="syl-status"
            value={status}
            onChange={setStatus}
            options={[
              { value: "all", label: "All" },
              { value: "todo", label: "To do" },
              { value: "doing", label: "In progress" },
              { value: "done", label: "Done" },
            ]}
          />
          <span className="text-xs text-faint">
            {shownTopics} topics shown{filtersActive ? " (filtered)" : ""} · tap a status pill to cycle it, stars set confidence
          </span>
        </div>
      </Card>

      <div className="space-y-4">
        <AnimatePresence initial={false}>
          {filtered.map(({ subject: s, topics }) => {
            const ids = s.topics.map((t) => t.id);
            const done = ids.filter((id) => topicsState[id]?.status === "done").length;
            const isOpen = filtersActive ? true : !!open[s.id];
            return (
              <motion.div key={s.id} layout initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.98 }}>
                <Card className="overflow-hidden">
                  <button type="button" onClick={() => setOpen((o) => ({ ...o, [s.id]: !o[s.id] }))} className="flex w-full flex-wrap items-center gap-4 p-5 text-left">
                    <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl text-white shadow-lg" style={{ background: s.color, boxShadow: `0 12px 28px -12px ${s.color}` }}>
                      <Icon name={s.icon} size={22} />
                    </span>
                    <div className="min-w-[180px] flex-1">
                      <div className="font-display text-lg font-semibold">{s.name}</div>
                      <div className="mt-1 flex flex-wrap gap-1.5">
                        <ImportanceBadge value={s.importance} />
                        <DifficultyBadge value={s.difficulty} />
                        <Badge tone="violet">~{s.expectedQs} Qs</Badge>
                      </div>
                    </div>
                    <div className="w-full sm:w-44">
                      <div className="mb-1 flex justify-between text-xs text-muted">
                        <span>Progress</span>
                        <span className="tabular-nums">
                          {done}/{ids.length}
                        </span>
                      </div>
                      <ProgressBar value={pct(done, ids.length)} color={s.color} />
                    </div>
                    <ChevronDown size={18} className={cn("text-faint transition-transform", isOpen && "rotate-180")} />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                        <div className="border-t border-line px-5 pb-5 pt-4">
                          <p className="mb-4 text-sm text-muted">
                            <span className="font-medium text-fg">Why it matters: </span>
                            {s.why}
                          </p>
                          <div className="space-y-2">
                            {topics.map((t) => (
                              <TopicRow key={t.id} topic={t} progress={topicsState[t.id]} questionCount={qCount[t.id]} />
                            ))}
                          </div>
                          <div className="mt-4 flex flex-wrap gap-2">
                            <Link href={`/syllabus/${s.id}`} className="inline-flex items-center gap-1.5 rounded-xl bg-surface-2 px-3 py-2 text-sm font-medium hover:bg-accent/15">
                              Open {s.short} page <ArrowUpRight size={14} />
                            </Link>
                            <button type="button" onClick={() => actions.markSubject(ids, "done")} className="rounded-xl border border-line px-3 py-2 text-sm text-muted hover:text-fg">
                              Mark all done
                            </button>
                            <button type="button" onClick={() => actions.markSubject(ids, "todo")} className="rounded-xl border border-line px-3 py-2 text-sm text-muted hover:text-fg">
                              Reset
                            </button>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </Card>
              </motion.div>
            );
          })}
        </AnimatePresence>
        {filtered.length === 0 && <p className="py-10 text-center text-sm text-muted">No topics match these filters.</p>}
      </div>
    </div>
  );
}
