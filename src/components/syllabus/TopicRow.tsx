"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Check, ChevronDown, Circle, Lightbulb, Loader, RotateCw, Sparkles } from "lucide-react";
import { useState } from "react";
import { actions } from "@/lib/store";
import type { Topic, TopicProgress } from "@/lib/types";
import { cn } from "@/lib/utils";
import { Badge, DifficultyBadge, ImportanceBadge, Stars } from "@/components/ui/primitives";

export function StatusPill({ id, status }: { id: string; status: TopicProgress["status"] }) {
  const map = {
    todo: { icon: Circle, label: "To do", cls: "border-line text-muted hover:text-fg" },
    doing: { icon: Loader, label: "In progress", cls: "border-amber-500/40 bg-amber-500/12 text-amber-600 dark:text-amber-300" },
    done: { icon: Check, label: "Done", cls: "border-emerald-500/40 bg-emerald-500/15 text-emerald-600 dark:text-emerald-300" },
  } as const;
  const s = map[status];
  return (
    <motion.button
      type="button"
      whileTap={{ scale: 0.9 }}
      onClick={(e) => {
        e.stopPropagation();
        actions.cycleTopic(id);
      }}
      title="Click to change status"
      className={cn("flex shrink-0 items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium transition-colors", s.cls)}
    >
      <motion.span key={status} initial={{ scale: 0.4, rotate: -90 }} animate={{ scale: 1, rotate: 0 }}>
        <s.icon size={13} />
      </motion.span>
      {s.label}
    </motion.button>
  );
}

export function TopicRow({
  topic,
  progress,
  questionCount,
  showNotes = false,
  note,
}: {
  topic: Topic;
  progress?: TopicProgress;
  questionCount?: number;
  showNotes?: boolean;
  note?: string;
}) {
  const [open, setOpen] = useState(false);
  const status = progress?.status ?? "todo";
  return (
    <div className={cn("rounded-xl border transition-colors", status === "done" ? "border-emerald-500/25 bg-emerald-500/[0.04]" : "border-line bg-surface-2/30")}>
      <div
        role="button"
        tabIndex={0}
        onClick={() => setOpen((o) => !o)}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            setOpen((o) => !o);
          }
        }}
        className="flex cursor-pointer flex-wrap items-center gap-3 px-4 py-3"
      >
        <StatusPill id={topic.id} status={status} />
        <div className="min-w-0 flex-1">
          <div className={cn("text-sm font-medium", status === "done" && "text-muted line-through decoration-emerald-500/50")}>{topic.name}</div>
          <div className="mt-1 flex flex-wrap gap-1.5">
            <ImportanceBadge value={topic.importance} />
            <DifficultyBadge value={topic.difficulty} />
            {topic.asked && (
              <Badge tone="rose">
                <Sparkles size={10} /> Asked in 2026
              </Badge>
            )}
            {questionCount ? <Badge>{questionCount} Qs</Badge> : null}
          </div>
        </div>
        <div className="flex items-center gap-3" onClick={(e) => e.stopPropagation()}>
          <Stars value={progress?.confidence ?? 0} onChange={(v) => actions.setConfidence(topic.id, v)} size={15} />
        </div>
        <ChevronDown size={16} className={cn("text-faint transition-transform", open && "rotate-180")} />
      </div>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
            <div className="border-t border-line px-4 py-4">
              <div className="flex flex-wrap gap-1.5">
                {topic.subtopics.map((s) => (
                  <span key={s} className="rounded-lg bg-surface-2 px-2.5 py-1 text-xs text-muted">
                    {s}
                  </span>
                ))}
              </div>
              {topic.tip && (
                <div className="mt-3 flex gap-2 rounded-lg bg-amber-500/10 p-3 text-sm text-amber-700 dark:text-amber-200">
                  <Lightbulb size={16} className="mt-0.5 shrink-0" />
                  {topic.tip}
                </div>
              )}
              <div className="mt-3 flex flex-wrap items-center gap-3 text-xs text-muted">
                <button type="button" onClick={() => actions.addRevision(topic.id)} className="flex items-center gap-1.5 rounded-lg border border-line px-2.5 py-1 hover:text-fg">
                  <RotateCw size={12} /> Log a revision
                </button>
                <span>Revised {progress?.revisions ?? 0} times</span>
              </div>
              {showNotes && (
                <textarea
                  defaultValue={note}
                  onBlur={(e) => actions.setNote(topic.id, e.target.value)}
                  placeholder="Your notes for this topic (saved when you click away)"
                  className="mt-3 min-h-[80px] w-full rounded-lg border border-line bg-surface-solid p-3 text-sm outline-none focus:border-accent"
                />
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
