"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { mainsPattern, prelimsPattern } from "@/data/exam";
import { Card, Segmented } from "@/components/ui/primitives";

type Row = { attempted: number; correct: number };

export function ScoreCalculator() {
  const [stage, setStage] = useState<"prelims" | "mains">("prelims");
  const pattern = (stage === "prelims" ? prelimsPattern : mainsPattern).filter((r) => r.section !== "descriptive");
  const [rows, setRows] = useState<Record<string, Row>>({});

  const get = (k: string): Row => rows[`${stage}-${k}`] ?? { attempted: 0, correct: 0 };
  const set = (k: string, patch: Partial<Row>, max: number) => {
    const cur = get(k);
    const next = { ...cur, ...patch };
    next.attempted = Math.max(0, Math.min(max, next.attempted));
    next.correct = Math.max(0, Math.min(next.attempted, next.correct));
    setRows((r) => ({ ...r, [`${stage}-${k}`]: next }));
  };

  const results = pattern.map((p) => {
    const r = get(p.section);
    const per = p.marks / p.questions;
    const wrong = r.attempted - r.correct;
    const score = r.correct * per - wrong * per * 0.25;
    return { ...p, ...r, wrong, score, per };
  });
  const total = results.reduce((a, r) => a + r.score, 0);
  const maxTotal = results.reduce((a, r) => a + r.marks, 0);

  return (
    <Card className="p-5 sm:p-6">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="font-display text-lg font-semibold">Score calculator with negative marking</h3>
          <p className="text-sm text-muted">Enter attempts and correct answers per section.</p>
        </div>
        <Segmented
          layoutId="calc-stage"
          value={stage}
          onChange={setStage}
          options={[
            { value: "prelims", label: "Prelims" },
            { value: "mains", label: "Mains (objective)" },
          ]}
        />
      </div>
      <div className="space-y-4">
        {results.map((r) => (
          <div key={r.section} className="grid items-center gap-3 rounded-xl bg-surface-2/60 p-3 sm:grid-cols-[1.3fr_1fr_1fr_auto]">
            <div>
              <div className="text-sm font-medium">{r.test}</div>
              <div className="text-xs text-faint">
                {r.questions} Q · {r.per} mark each · -{r.per * 0.25} wrong
              </div>
            </div>
            <label className="text-xs text-muted">
              Attempted
              <input
                type="number"
                min={0}
                max={r.questions}
                value={r.attempted}
                onChange={(e) => set(r.section, { attempted: Number(e.target.value) }, r.questions)}
                className="mt-1 w-full rounded-lg border border-line bg-surface-solid px-3 py-2 text-sm text-fg outline-none focus:border-accent"
              />
            </label>
            <label className="text-xs text-muted">
              Correct
              <input
                type="number"
                min={0}
                max={r.attempted}
                value={r.correct}
                onChange={(e) => set(r.section, { correct: Number(e.target.value) }, r.questions)}
                className="mt-1 w-full rounded-lg border border-line bg-surface-solid px-3 py-2 text-sm text-fg outline-none focus:border-accent"
              />
            </label>
            <div className="text-right font-display text-lg font-semibold tabular-nums">
              {r.score.toFixed(2)}
              <span className="text-xs text-faint"> / {r.marks}</span>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-5 flex items-center justify-between rounded-xl bg-gradient-to-r from-violet-600/20 to-cyan-500/20 p-4">
        <span className="text-sm font-medium">Estimated score</span>
        <motion.span key={total.toFixed(2)} initial={{ scale: 0.9, opacity: 0.5 }} animate={{ scale: 1, opacity: 1 }} className="font-display text-2xl font-bold text-gradient tabular-nums">
          {total.toFixed(2)} / {maxTotal}
        </motion.span>
      </div>
    </Card>
  );
}
