"use client";

import { motion } from "framer-motion";
import type { Note } from "@/data/notes";
import { getSubject } from "@/data/syllabus";
import { Badge, Card } from "@/components/ui/primitives";

export function NoteBlock({ note }: { note: Note }) {
  const subj = getSubject(note.subject);
  return (
    <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-40px" }} transition={{ duration: 0.5 }}>
      <Card className="h-full overflow-hidden">
        <div className="flex items-start justify-between gap-3 border-b border-line px-5 py-4">
          <div>
            <h3 className="font-display text-base font-semibold">{note.title}</h3>
            {note.intro && <p className="mt-1 text-xs text-muted">{note.intro}</p>}
          </div>
          {subj && (
            <Badge className="shrink-0" tone="violet">
              {subj.short}
            </Badge>
          )}
        </div>
        {note.kind === "table" ? (
          <div className="overflow-x-auto">
            <table className="table-clean w-full text-sm">
              <thead>
                <tr>
                  {note.columns.map((c) => (
                    <th key={c}>{c}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {note.rows.map((r, i) => (
                  <tr key={i}>
                    {r.map((c, j) => (
                      <td key={j} className={j === 0 ? "font-medium" : "text-muted"}>
                        {c}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <ul className="space-y-2 px-5 py-4 text-sm">
            {note.points.map((p) => (
              <li key={p} className="flex gap-2.5">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                <span className="text-muted">{p}</span>
              </li>
            ))}
          </ul>
        )}
      </Card>
    </motion.div>
  );
}
