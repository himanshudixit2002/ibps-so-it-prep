"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Bookmark, Brain, History, Play, Shuffle, Sparkles, Target, Zap } from "lucide-react";
import { useMemo, useState } from "react";
import { allQuestions, questionBank, questionById } from "@/data/questions";
import { subjects } from "@/data/syllabus";
import { useAppState, useHydrated } from "@/lib/store";
import type { Difficulty, Question } from "@/lib/types";
import { cn, shuffle } from "@/lib/utils";
import { Badge, Button, Card, Segmented } from "@/components/ui/primitives";
import { Icon } from "@/components/ui/Icon";
import { TestSession, type SessionSection } from "./TestSession";

type Mode = "practice" | "exam";
type Source = "all" | "pyq" | "mistakes" | "bookmarks";

const groups = [
  { id: "pk", label: "Professional Knowledge" },
  { id: "aptitude", label: "Aptitude" },
];

export function PracticeSetup({ presetSubject }: { presetSubject?: string }) {
  const { mistakes, bookmarks } = useAppState();
  const hydrated = useHydrated();
  const [selected, setSelected] = useState<string[]>(presetSubject ? [presetSubject] : ["dbms", "networks", "os"]);
  const [difficulty, setDifficulty] = useState<"all" | Difficulty>("all");
  const [count, setCount] = useState(15);
  const [mode, setMode] = useState<Mode>("practice");
  const [source, setSource] = useState<Source>("all");
  const [session, setSession] = useState<{ title: string; sections: SessionSection[]; mode: Mode; record: string } | null>(null);
  const [lastConfig, setLastConfig] = useState<(() => void) | null>(null);

  const subjectsWithQs = subjects.filter((s) => questionBank[s.id]?.length);

  const pool = useMemo(() => {
    let base: Question[];
    if (source === "mistakes") base = mistakes.map((id) => questionById.get(id)).filter(Boolean) as Question[];
    else if (source === "bookmarks") base = bookmarks.map((id) => questionById.get(id)).filter(Boolean) as Question[];
    else base = selected.flatMap((s) => questionBank[s] ?? []);
    if (source === "pyq") base = allQuestions.filter((q) => q.pyq);
    if (difficulty !== "all") base = base.filter((q) => q.difficulty === difficulty);
    return base;
  }, [selected, difficulty, source, mistakes, bookmarks]);

  const toggle = (id: string) => setSelected((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]));

  const start = () => {
    const run = () => {
      const qs = shuffle(pool).slice(0, Math.min(count, pool.length));
      const marksPerQ = qs.every((q) => subjects.find((s) => s.id === q.subject)?.section === "pk") ? 2 : 1;
      const label =
        source === "mistakes"
          ? "Mistake book revision"
          : source === "bookmarks"
            ? "Bookmarked questions"
            : source === "pyq"
              ? "2026 topic practice"
              : selected.length === 1
                ? `${subjects.find((s) => s.id === selected[0])?.short} practice`
                : `Mixed practice (${selected.length} subjects)`;
      setSession({
        title: label,
        mode,
        record: mode === "exam" ? "timed" : "practice",
        sections: [{ id: "main", name: "Practice", questions: qs, marksPerQ, seconds: mode === "exam" ? Math.max(60, qs.length * 48) : undefined }],
      });
      window.scrollTo({ top: 0, behavior: "smooth" });
    };
    setLastConfig(() => run);
    run();
  };

  const quick = (kind: "prelims-pk" | "pyq" | "mistakes" | "speed") => {
    const run = () => {
      let qs: Question[] = [];
      let title = "";
      let seconds: number | undefined;
      let m: Mode = "exam";
      if (kind === "prelims-pk") {
        const pk = subjects.filter((s) => s.section === "pk").flatMap((s) => questionBank[s.id] ?? []);
        qs = shuffle(pk).slice(0, 25);
        title = "Prelims PK section (25 Qs, 20 min)";
        seconds = 20 * 60;
      } else if (kind === "pyq") {
        qs = shuffle(allQuestions.filter((q) => q.pyq));
        title = "Questions on 2026 Prelims topics";
        m = "practice";
      } else if (kind === "mistakes") {
        qs = shuffle(mistakes.map((id) => questionById.get(id)).filter(Boolean) as Question[]).slice(0, 30);
        title = "Mistake book revision";
        m = "practice";
      } else {
        const pk = subjects.filter((s) => s.section === "pk").flatMap((s) => questionBank[s.id] ?? []);
        qs = shuffle(pk.filter((q) => q.difficulty === "easy")).slice(0, 10);
        title = "Speed round (10 easy Qs, 5 min)";
        seconds = 5 * 60;
      }
      if (!qs.length) return;
      const marksPerQ = qs.every((q) => subjects.find((s) => s.id === q.subject)?.section === "pk") ? 2 : 1;
      setSession({ title, mode: m, record: kind, sections: [{ id: "main", name: title, questions: qs, marksPerQ, seconds }] });
      window.scrollTo({ top: 0, behavior: "smooth" });
    };
    setLastConfig(() => run);
    run();
  };

  if (session) {
    return (
      <TestSession
        key={session.sections[0].questions.map((q) => q.id).join()}
        title={session.title}
        mode={session.mode}
        sections={session.sections}
        recordMode={session.record}
        onExit={() => setSession(null)}
        onRestart={lastConfig ?? undefined}
      />
    );
  }

  return (
    <div className="space-y-8 pb-10">
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { k: "prelims-pk" as const, icon: Target, t: "Prelims PK drill", s: "25 IT questions, 20 minutes, real marking" },
          { k: "pyq" as const, icon: History, t: "2026 topics", s: "Every question built on topics asked in 2026" },
          { k: "speed" as const, icon: Zap, t: "Speed round", s: "10 quick ones in 5 minutes" },
          { k: "mistakes" as const, icon: Brain, t: "Mistake book", s: hydrated ? `${mistakes.length} questions to fix` : "Questions you got wrong" },
        ].map((c, i) => (
          <motion.button
            key={c.k}
            type="button"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.06 }}
            whileHover={{ y: -4 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => quick(c.k)}
            disabled={c.k === "mistakes" && hydrated && mistakes.length === 0}
            className="glass card-hover group rounded-2xl p-5 text-left disabled:opacity-50"
          >
            <span className="mb-3 grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-violet-500 to-cyan-400 text-white shadow-lg shadow-violet-500/30 transition-transform group-hover:rotate-6">
              <c.icon size={18} />
            </span>
            <div className="font-semibold">{c.t}</div>
            <div className="mt-1 text-sm text-muted">{c.s}</div>
          </motion.button>
        ))}
      </div>

      <Card className="p-5 sm:p-7">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-display text-xl font-semibold">Build your own set</h2>
            <p className="text-sm text-muted">Choose subjects, difficulty and size. Practice mode shows answers as you go; timed mode works like the exam.</p>
          </div>
          <Segmented
            layoutId="practice-mode"
            value={mode}
            onChange={setMode}
            options={[
              { value: "practice", label: "Practice" },
              { value: "exam", label: "Timed" },
            ]}
          />
        </div>

        <div className="mb-5 flex flex-wrap gap-2">
          {(
            [
              { v: "all", l: "Chosen subjects", i: Shuffle },
              { v: "pyq", l: "2026 topics only", i: Sparkles },
              { v: "mistakes", l: "My mistakes", i: Brain },
              { v: "bookmarks", l: "Bookmarked", i: Bookmark },
            ] as const
          ).map((s) => (
            <button
              key={s.v}
              type="button"
              onClick={() => setSource(s.v)}
              className={cn(
                "flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-sm transition-all",
                source === s.v ? "border-accent bg-accent/12 text-fg" : "border-line text-muted hover:text-fg",
              )}
            >
              <s.i size={14} /> {s.l}
            </button>
          ))}
        </div>

        <AnimatePresence initial={false}>
          {source === "all" && (
            <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="overflow-hidden">
              {groups.map((g) => {
                const list = subjectsWithQs.filter((s) => (g.id === "pk" ? s.section === "pk" : s.section !== "pk"));
                const allOn = list.every((s) => selected.includes(s.id));
                return (
                  <div key={g.id} className="mb-5">
                    <div className="mb-2 flex items-center justify-between">
                      <span className="text-xs font-semibold uppercase tracking-widest text-faint">{g.label}</span>
                      <button
                        type="button"
                        className="text-xs text-accent hover:underline"
                        onClick={() =>
                          setSelected((sel) => (allOn ? sel.filter((x) => !list.some((s) => s.id === x)) : [...new Set([...sel, ...list.map((s) => s.id)])]))
                        }
                      >
                        {allOn ? "Clear" : "Select all"}
                      </button>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {list.map((s) => {
                        const on = selected.includes(s.id);
                        return (
                          <motion.button
                            key={s.id}
                            type="button"
                            layout
                            whileTap={{ scale: 0.95 }}
                            onClick={() => toggle(s.id)}
                            className={cn(
                              "flex items-center gap-2 rounded-xl border px-3 py-2 text-sm transition-all",
                              on ? "border-transparent text-white shadow-lg" : "border-line bg-surface-2/40 text-muted hover:text-fg",
                            )}
                            style={on ? { background: s.color, boxShadow: `0 8px 24px -10px ${s.color}` } : undefined}
                          >
                            <Icon name={s.icon} size={15} />
                            {s.short}
                            <span className={cn("rounded-md px-1.5 text-[11px]", on ? "bg-white/20" : "bg-surface-2")}>{questionBank[s.id].length}</span>
                          </motion.button>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </motion.div>
          )}
        </AnimatePresence>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <div className="mb-2 text-xs font-semibold uppercase tracking-widest text-faint">Difficulty</div>
            <Segmented
              layoutId="practice-diff"
              value={difficulty}
              onChange={setDifficulty}
              options={[
                { value: "all", label: "All" },
                { value: "easy", label: "Easy" },
                { value: "moderate", label: "Moderate" },
                { value: "hard", label: "Hard" },
              ]}
            />
          </div>
          <div>
            <div className="mb-2 flex justify-between text-xs font-semibold uppercase tracking-widest text-faint">
              <span>Questions</span>
              <span className="text-fg">{Math.min(count, pool.length)}</span>
            </div>
            <input type="range" min={5} max={Math.max(5, Math.min(100, pool.length))} step={5} value={count} onChange={(e) => setCount(Number(e.target.value))} className="w-full" />
            <div className="mt-1 text-xs text-faint">{pool.length} questions match your filters</div>
          </div>
        </div>

        <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-5">
          <div className="flex flex-wrap gap-2 text-xs text-muted">
            <Badge tone="violet">{mode === "exam" ? `${Math.max(1, Math.round((Math.min(count, pool.length) * 48) / 60))} min timer` : "Instant feedback"}</Badge>
            <Badge tone="cyan">-0.25 per wrong in results</Badge>
          </div>
          <Button onClick={start} disabled={pool.length === 0 || (source === "all" && selected.length === 0)} className="px-6 py-3">
            <Play size={16} /> Start {Math.min(count, pool.length)} questions
          </Button>
        </div>
      </Card>
    </div>
  );
}
