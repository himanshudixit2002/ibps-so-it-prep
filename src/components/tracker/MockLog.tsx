"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Plus, Trash2 } from "lucide-react";
import { useState } from "react";
import { actions } from "@/lib/store";
import type { MockEntry } from "@/lib/types";
import { formatDate, pct, todayKey, uid } from "@/lib/utils";
import { Button, Card, Segmented } from "@/components/ui/primitives";
import { LineTrend } from "@/components/charts/Charts";

export const mockSections = {
  prelims: [
    { key: "english", name: "English", max: 25, color: "#34d399" },
    { key: "reasoning", name: "Reasoning", max: 25, color: "#22d3ee" },
    { key: "quant", name: "Quant", max: 25, color: "#fbbf24" },
    { key: "pk", name: "PK", max: 50, color: "#a78bfa" },
  ],
  mains: [
    { key: "english", name: "English", max: 30, color: "#34d399" },
    { key: "reasoning", name: "Reasoning", max: 40, color: "#22d3ee" },
    { key: "quant", name: "Quant", max: 30, color: "#fbbf24" },
    { key: "pk", name: "PK", max: 100, color: "#a78bfa" },
    { key: "descriptive", name: "Descriptive", max: 25, color: "#fb7185" },
  ],
} as const;

export function MockLog({ mocks }: { mocks: MockEntry[] }) {
  const [stage, setStage] = useState<"prelims" | "mains">("prelims");
  const [adding, setAdding] = useState(false);
  const [name, setName] = useState("");
  const [date, setDate] = useState("");
  const [scores, setScores] = useState<Record<string, string>>({});
  const secs = mockSections[stage];
  const list = mocks.filter((m) => m.stage === stage).sort((a, b) => a.date.localeCompare(b.date));

  const save = () => {
    const parsed: Record<string, number> = {};
    for (const s of secs) parsed[s.key] = Math.max(-s.max, Math.min(s.max, Number(scores[s.key] || 0)));
    const total = Object.values(parsed).reduce((a, b) => a + b, 0);
    actions.addMock({
      id: uid(),
      date: date || todayKey(),
      name: name.trim() || `${stage === "prelims" ? "Prelims" : "Mains"} mock ${list.length + 1}`,
      stage,
      scores: parsed,
      total: Math.round(total * 100) / 100,
      max: secs.reduce((a, s) => a + s.max, 0),
    });
    setScores({});
    setName("");
    setAdding(false);
  };

  const chartData = list.map((m, i) => {
    const row: Record<string, unknown> = { label: `#${i + 1}`, Total: pct(m.total, m.max) };
    secs.forEach((s) => (row[s.key] = pct(m.scores[s.key] ?? 0, s.max)));
    return row;
  });

  return (
    <Card className="p-5 sm:p-6">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="font-display text-lg font-semibold">Mock score log</h3>
          <p className="text-sm text-muted">Log mocks from any platform. Charts show each section as a percentage.</p>
        </div>
        <div className="flex gap-2">
          <Segmented
            layoutId="mock-stage"
            value={stage}
            onChange={setStage}
            options={[
              { value: "prelims", label: "Prelims" },
              { value: "mains", label: "Mains" },
            ]}
          />
          <Button onClick={() => setAdding((a) => !a)}>
            <Plus size={15} /> Add
          </Button>
        </div>
      </div>

      <AnimatePresence>
        {adding && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
            <div className="mb-6 rounded-xl border border-line bg-surface-2/40 p-4">
              <div className="grid gap-3 sm:grid-cols-2">
                <label className="text-xs text-muted">
                  Mock name
                  <input value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Oliveboard Prelims 4" className="mt-1 w-full rounded-lg border border-line bg-surface-solid px-3 py-2 text-sm text-fg outline-none focus:border-accent" />
                </label>
                <label className="text-xs text-muted">
                  Date
                  <input type="date" value={date} onChange={(e) => setDate(e.target.value)} className="mt-1 w-full rounded-lg border border-line bg-surface-solid px-3 py-2 text-sm text-fg outline-none focus:border-accent" />
                </label>
              </div>
              <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-5">
                {secs.map((s) => (
                  <label key={s.key} className="text-xs text-muted">
                    {s.name} <span className="text-faint">/ {s.max}</span>
                    <input
                      type="number"
                      step="0.25"
                      value={scores[s.key] ?? ""}
                      onChange={(e) => setScores((x) => ({ ...x, [s.key]: e.target.value }))}
                      className="mt-1 w-full rounded-lg border border-line bg-surface-solid px-3 py-2 text-sm text-fg outline-none focus:border-accent"
                    />
                  </label>
                ))}
              </div>
              <div className="mt-4 flex justify-end gap-2">
                <Button variant="ghost" onClick={() => setAdding(false)}>
                  Cancel
                </Button>
                <Button onClick={save}>Save mock</Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {list.length === 0 ? (
        <p className="py-6 text-center text-sm text-muted">No {stage} mocks logged yet. Add your first one to see the trend.</p>
      ) : (
        <>
          <LineTrend
            data={chartData}
            xKey="label"
            yMax={100}
            series={[{ key: "Total", name: "Total %", color: "#f472b6" }, ...secs.map((s) => ({ key: s.key, name: s.name, color: s.color }))]}
          />
          <div className="mt-5 overflow-x-auto">
            <table className="table-clean w-full min-w-[640px] text-sm">
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Mock</th>
                  {secs.map((s) => (
                    <th key={s.key}>{s.name}</th>
                  ))}
                  <th>Total</th>
                  <th />
                </tr>
              </thead>
              <tbody>
                {[...list].reverse().map((m) => (
                  <tr key={m.id}>
                    <td className="text-muted">{formatDate(m.date, { day: "numeric", month: "short" })}</td>
                    <td className="font-medium">{m.name}</td>
                    {secs.map((s) => (
                      <td key={s.key} className="tabular-nums">
                        {m.scores[s.key] ?? 0}
                      </td>
                    ))}
                    <td className="font-semibold tabular-nums">
                      {m.total}/{m.max}
                    </td>
                    <td>
                      <button type="button" onClick={() => actions.removeMock(m.id)} className="text-faint hover:text-danger" aria-label="Delete mock">
                        <Trash2 size={15} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}
    </Card>
  );
}
