"use client";

import { Info } from "lucide-react";
import { useState } from "react";
import { cutoffNotes, mainsCutoffs, prelimsCutoffs, vacancies, vacancyNote } from "@/data/exam";
import { Card, Reveal, SectionTitle, Segmented } from "@/components/ui/primitives";
import { Bars, LineTrend } from "@/components/charts/Charts";

const cats = [
  { key: "UR", name: "General (UR)", color: "#a78bfa" },
  { key: "OBC", name: "OBC", color: "#22d3ee" },
  { key: "EWS", name: "EWS", color: "#34d399" },
  { key: "SC", name: "SC", color: "#fbbf24" },
  { key: "ST", name: "ST", color: "#fb7185" },
];

export function CutoffsView() {
  const [stage, setStage] = useState<"prelims" | "mains">("prelims");
  const rows = (stage === "prelims" ? prelimsCutoffs : mainsCutoffs) as readonly Record<string, number | null>[];
  const data = rows.map((r) => ({ ...r, year: String(r.year) }));

  return (
    <div className="space-y-12 pb-10">
      <Reveal>
        <Card className="p-5 sm:p-6">
          <SectionTitle
            title={stage === "prelims" ? "Prelims cutoff (out of 125)" : "Mains PK cutoff (out of 60)"}
            sub="Old pattern, IT Officer, category wise"
            action={
              <Segmented
                layoutId="cut-stage"
                value={stage}
                onChange={setStage}
                options={[
                  { value: "prelims", label: "Prelims" },
                  { value: "mains", label: "Mains" },
                ]}
              />
            }
          />
          <LineTrend data={data} xKey="year" series={cats} height={320} />
          <div className="mt-5 overflow-x-auto">
            <table className="table-clean w-full min-w-[520px] text-sm">
              <thead>
                <tr>
                  <th>Year</th>
                  {cats.map((c) => (
                    <th key={c.key}>{c.key}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {[...rows].reverse().map((r) => (
                  <tr key={r.year as number}>
                    <td className="font-semibold">{r.year}</td>
                    {cats.map((c) => (
                      <td key={c.key} className="tabular-nums text-muted">
                        {r[c.key] ?? "-"}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </Reveal>

      <Reveal>
        <Card className="p-5 sm:p-6">
          <SectionTitle title="IT Officer vacancies by year" sub={vacancyNote} />
          <Bars data={vacancies.map((v) => ({ year: String(v.year), Posts: v.it }))} xKey="year" series={[{ key: "Posts", name: "IT Officer posts", color: "#22d3ee" }]} height={300} />
        </Card>
      </Reveal>

      <Reveal>
        <Card className="p-5 sm:p-6">
          <h3 className="mb-3 flex items-center gap-2 font-display text-lg font-semibold">
            <Info size={18} className="text-accent" /> How to read these numbers
          </h3>
          <ul className="space-y-2 text-sm text-muted">
            {cutoffNotes.map((n) => (
              <li key={n} className="flex gap-2.5">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                {n}
              </li>
            ))}
          </ul>
          <div className="mt-5 rounded-xl bg-gradient-to-r from-violet-600/15 to-cyan-500/10 p-4 text-sm">
            <span className="font-semibold">A safe target for 2027: </span>
            <span className="text-muted">
              aim for about 85 to 90 of 125 in Prelims mocks with no weak section, and 70+ of 100 in the Mains PK paper. These are planning
              targets based on the trend, not predicted cutoffs.
            </span>
          </div>
        </Card>
      </Reveal>
    </div>
  );
}
