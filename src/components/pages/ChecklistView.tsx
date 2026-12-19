"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Check, Printer } from "lucide-react";
import { subjects } from "@/data/syllabus";
import { actions, useAppState, useHydrated } from "@/lib/store";
import { cn, pct } from "@/lib/utils";
import { Button, Card, ProgressBar } from "@/components/ui/primitives";

export function ChecklistView() {
  const { topics } = useAppState();
  const hydrated = useHydrated();
  const t = hydrated ? topics : {};

  return (
    <div className="pb-10">
      <div className="mb-5 flex justify-end print:hidden">
        <Button variant="ghost" onClick={() => window.print()}>
          <Printer size={15} /> Print checklist
        </Button>
      </div>
      <div className="columns-1 gap-4 md:columns-2 xl:columns-3">
        {subjects.map((s, si) => {
          const done = s.topics.filter((x) => t[x.id]?.status === "done").length;
          return (
            <motion.div key={s.id} initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: (si % 3) * 0.05 }} className="mb-4 break-inside-avoid">
              <Card className="p-4">
                <div className="mb-2 flex items-center justify-between gap-2">
                  <Link href={`/syllabus/${s.id}`} className="font-semibold hover:text-accent">
                    {s.short}
                  </Link>
                  <span className="text-xs tabular-nums text-muted">
                    {done}/{s.topics.length}
                  </span>
                </div>
                <ProgressBar value={pct(done, s.topics.length)} color={s.color} className="mb-3 h-1.5" />
                <ul className="space-y-1">
                  {s.topics.map((x) => {
                    const st = t[x.id]?.status ?? "todo";
                    return (
                      <li key={x.id}>
                        <button
                          type="button"
                          onClick={() => actions.setTopicStatus(x.id, st === "done" ? "todo" : "done")}
                          className="flex w-full items-start gap-2 rounded-lg p-1 text-left text-sm hover:bg-surface-2"
                        >
                          <span
                            className={cn(
                              "mt-0.5 grid h-4 w-4 shrink-0 place-items-center rounded border",
                              st === "done" ? "border-transparent bg-emerald-500 text-white" : st === "doing" ? "border-amber-400 bg-amber-400/20" : "border-line-strong",
                            )}
                          >
                            {st === "done" && <Check size={11} strokeWidth={3} />}
                          </span>
                          <span className={cn(st === "done" && "text-faint line-through")}>
                            {x.name}
                            {x.importance === "high" && <span className="ml-1 text-rose-400">•</span>}
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </Card>
            </motion.div>
          );
        })}
      </div>
      <p className="mt-4 text-xs text-faint">A red dot marks a high-priority topic. Amber boxes are topics you marked as in progress.</p>
    </div>
  );
}
