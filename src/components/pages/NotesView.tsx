"use client";

import { motion } from "framer-motion";
import { Search } from "lucide-react";
import { useState } from "react";
import { notes } from "@/data/notes";
import { getSubject } from "@/data/syllabus";
import { cn } from "@/lib/utils";
import { NoteBlock } from "@/components/notes/NoteBlock";

export function NotesView() {
  const [subject, setSubject] = useState("all");
  const [q, setQ] = useState("");
  const subjectIds = [...new Set(notes.map((n) => n.subject))];

  const ql = q.trim().toLowerCase();
  const list = notes.filter((n) => {
    if (subject !== "all" && n.subject !== subject) return false;
    if (!ql) return true;
    const text = n.kind === "table" ? n.rows.flat().join(" ") : n.points.join(" ");
    return `${n.title} ${n.intro ?? ""} ${text}`.toLowerCase().includes(ql);
  });

  return (
    <div className="space-y-6 pb-10">
      <div className="glass sticky top-[76px] z-20 flex flex-col gap-3 rounded-2xl p-3 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-faint" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search notes, e.g. 443, BCNF, AES"
            className="w-full rounded-xl border border-line bg-surface-solid py-2.5 pl-9 pr-3 text-sm outline-none focus:border-accent"
          />
        </div>
        <div className="flex gap-1.5 overflow-x-auto">
          {["all", ...subjectIds].map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setSubject(s)}
              className={cn(
                "whitespace-nowrap rounded-lg px-3 py-1.5 text-sm transition-colors",
                subject === s ? "bg-accent text-white" : "text-muted hover:bg-surface-2 hover:text-fg",
              )}
            >
              {s === "all" ? "All" : getSubject(s)?.short}
            </button>
          ))}
        </div>
      </div>
      <motion.div layout className="grid gap-4 lg:grid-cols-2">
        {list.map((n) => (
          <NoteBlock key={n.id} note={n} />
        ))}
      </motion.div>
      {list.length === 0 && <p className="py-10 text-center text-sm text-muted">No notes match.</p>}
    </div>
  );
}
