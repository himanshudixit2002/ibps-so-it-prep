"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  BookmarkCheck,
  CheckCircle2,
  Clock,
  Flag,
  LayoutGrid,
  LogOut,
  RotateCcw,
  Send,
  XCircle,
} from "lucide-react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { actions, useAppState } from "@/lib/store";
import type { Question } from "@/lib/types";
import { cn, formatDuration, pad, pct, uid } from "@/lib/utils";
import { getSubject } from "@/data/syllabus";
import { Badge, Button, Card, DifficultyBadge, ProgressRing, Segmented } from "@/components/ui/primitives";

export interface SessionSection {
  id: string;
  name: string;
  questions: Question[];
  seconds?: number;
  marksPerQ: number;
}

interface Props {
  title: string;
  mode: "practice" | "exam";
  sections: SessionSection[];
  recordMode: string;
  onExit: () => void;
  onRestart?: () => void;
}

const LETTERS = ["A", "B", "C", "D", "E"];

function fmtClock(sec: number) {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${pad(m)}:${pad(s)}`;
}

export function TestSession({ title, mode, sections, recordMode, onExit, onRestart }: Props) {
  const [secIdx, setSecIdx] = useState(0);
  const [qIdx, setQIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [review, setReview] = useState<Record<string, boolean>>({});
  const [revealed, setRevealed] = useState<Record<string, boolean>>({});
  const [left, setLeft] = useState<number[]>(() => sections.map((s) => s.seconds ?? 0));
  const [elapsed, setElapsed] = useState(0);
  const [finished, setFinished] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [confirm, setConfirm] = useState<null | "section" | "finish">(null);
  const savedRef = useRef(false);
  const { bookmarks } = useAppState();

  const section = sections[secIdx];
  const q = section.questions[qIdx];
  const timed = mode === "exam" && !!section.seconds;
  const isLastSection = secIdx === sections.length - 1;

  const finish = useCallback(() => {
    setFinished(true);
    setConfirm(null);
  }, []);

  const nextSection = useCallback(() => {
    setConfirm(null);
    if (secIdx < sections.length - 1) {
      setSecIdx((i) => i + 1);
      setQIdx(0);
    } else {
      finish();
    }
  }, [secIdx, sections.length, finish]);

  // Timer: counts down the current section in exam mode, counts up overall time always.
  useEffect(() => {
    if (finished) return;
    const id = setInterval(() => {
      setElapsed((e) => e + 1);
      if (timed) {
        setLeft((arr) => {
          const copy = [...arr];
          copy[secIdx] = Math.max(0, copy[secIdx] - 1);
          return copy;
        });
      }
    }, 1000);
    return () => clearInterval(id);
  }, [finished, timed, secIdx]);

  const timeUp = timed && left[secIdx] === 0;
  useEffect(() => {
    if (!timeUp || finished) return;
    const t = setTimeout(() => nextSection(), 0);
    return () => clearTimeout(t);
  }, [timeUp, finished, nextSection]);

  const choose = useCallback(
    (i: number) => {
      if (finished) return;
      if (mode === "practice" && revealed[q.id]) return;
      setAnswers((a) => ({ ...a, [q.id]: i }));
      if (mode === "practice") setRevealed((r) => ({ ...r, [q.id]: true }));
    },
    [finished, mode, q, revealed],
  );

  const clear = () => {
    setAnswers((a) => {
      const copy = { ...a };
      delete copy[q.id];
      return copy;
    });
  };

  const go = useCallback(
    (d: number) => {
      setQIdx((i) => Math.max(0, Math.min(section.questions.length - 1, i + d)));
    },
    [section.questions.length],
  );

  useEffect(() => {
    if (finished) return;
    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA") return;
      const n = Number(e.key);
      if (n >= 1 && n <= q.options.length) choose(n - 1);
      else if (e.key === "ArrowRight") go(1);
      else if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [finished, q, choose, go]);

  const result = useMemo(() => {
    const bySubject: Record<string, { correct: number; total: number }> = {};
    const bySection = sections.map((s) => {
      let c = 0;
      let w = 0;
      let sk = 0;
      for (const qq of s.questions) {
        const a = answers[qq.id];
        bySubject[qq.subject] ??= { correct: 0, total: 0 };
        bySubject[qq.subject].total++;
        if (a === undefined) sk++;
        else if (a === qq.answer) {
          c++;
          bySubject[qq.subject].correct++;
        } else w++;
      }
      const sc = c * s.marksPerQ - w * s.marksPerQ * 0.25;
      return { id: s.id, name: s.name, correct: c, wrong: w, skipped: sk, score: sc, max: s.questions.length * s.marksPerQ };
    });
    const sum = (k: "correct" | "wrong" | "skipped" | "score" | "max") => bySection.reduce((a, s) => a + s[k], 0);
    const correct = sum("correct");
    const wrong = sum("wrong");
    const skipped = sum("skipped");
    return { correct, wrong, skipped, score: sum("score"), maxScore: sum("max"), bySubject, bySection, total: correct + wrong + skipped };
  }, [answers, sections]);

  useEffect(() => {
    if (!finished || savedRef.current) return;
    savedRef.current = true;
    const all = sections.flatMap((s) => s.questions);
    const wrongIds = all.filter((qq) => answers[qq.id] !== undefined && answers[qq.id] !== qq.answer).map((qq) => qq.id);
    const rightIds = all.filter((qq) => answers[qq.id] === qq.answer).map((qq) => qq.id);
    actions.addQuiz(
      {
        id: uid(),
        date: new Date().toISOString(),
        mode: recordMode,
        label: title,
        total: result.total,
        correct: result.correct,
        wrong: result.wrong,
        skipped: result.skipped,
        score: Math.round(result.score * 100) / 100,
        maxScore: result.maxScore,
        seconds: elapsed,
        bySubject: result.bySubject,
      },
      wrongIds,
      rightIds,
    );
  }, [finished, sections, answers, recordMode, title, result, elapsed]);

  if (finished) {
    return <Results title={title} result={result} sections={sections} answers={answers} elapsed={elapsed} onExit={onExit} onRestart={onRestart} />;
  }

  const answeredInSection = section.questions.filter((qq) => answers[qq.id] !== undefined).length;
  const chosen = answers[q.id];
  const shown = mode === "practice" && revealed[q.id];
  const bookmarked = bookmarks.includes(q.id);
  const subj = getSubject(q.subject);

  return (
    <div className="pb-10 pt-6">
      {/* Top bar */}
      <div className="glass sticky top-[76px] z-30 mb-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl px-4 py-3">
        <div className="min-w-0">
          <div className="truncate text-sm font-semibold">{title}</div>
          <div className="text-xs text-muted">
            {sections.length > 1 ? `Section ${secIdx + 1} of ${sections.length}: ${section.name} · ` : ""}
            {answeredInSection}/{section.questions.length} answered
          </div>
        </div>
        <div className="flex items-center gap-2">
          <div
            className={cn(
              "flex items-center gap-1.5 rounded-xl px-3 py-1.5 font-mono text-sm tabular-nums",
              timed && left[secIdx] < 60 ? "animate-pulse bg-danger/15 text-danger" : "bg-surface-2",
            )}
          >
            <Clock size={14} />
            {timed ? fmtClock(left[secIdx]) : fmtClock(elapsed)}
          </div>
          <Button variant="ghost" className="lg:hidden" onClick={() => setPaletteOpen((o) => !o)} title="Question palette">
            <LayoutGrid size={16} />
          </Button>
          {mode === "exam" ? (
            <Button onClick={() => setConfirm(isLastSection ? "finish" : "section")}>
              <Send size={15} /> {isLastSection ? "Submit" : "Next section"}
            </Button>
          ) : (
            <Button onClick={() => setConfirm("finish")}>
              <Send size={15} /> Finish
            </Button>
          )}
        </div>
        <div className="h-1 w-full overflow-hidden rounded-full bg-surface-2">
          <motion.div
            className="h-full bg-gradient-to-r from-violet-500 to-cyan-400"
            animate={{ width: `${((qIdx + 1) / section.questions.length) * 100}%` }}
          />
        </div>
      </div>

      <div className="grid gap-5 lg:grid-cols-[1fr_280px]">
        {/* Question */}
        <AnimatePresence mode="wait">
          <motion.div
            key={q.id}
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -30 }}
            transition={{ duration: 0.25 }}
          >
            <Card className="p-5 sm:p-7">
              <div className="mb-4 flex flex-wrap items-center gap-2">
                <Badge tone="violet">
                  Q{qIdx + 1} of {section.questions.length}
                </Badge>
                {subj && <Badge tone="cyan">{subj.short}</Badge>}
                <DifficultyBadge value={q.difficulty} />
                {q.pyq && <Badge tone="rose">2026 topic</Badge>}
                <button
                  type="button"
                  onClick={() => actions.toggleBookmark(q.id)}
                  className="ml-auto text-muted transition-colors hover:text-accent"
                  title={bookmarked ? "Remove bookmark" : "Bookmark"}
                >
                  {bookmarked ? <BookmarkCheck size={18} className="text-accent" /> : <Bookmark size={18} />}
                </button>
              </div>
              <h2 className="whitespace-pre-line text-base font-medium leading-relaxed sm:text-lg">{q.q}</h2>
              <div className="mt-6 grid gap-2.5">
                {q.options.map((o, i) => {
                  const isChosen = chosen === i;
                  const isRight = i === q.answer;
                  const state = shown ? (isRight ? "right" : isChosen ? "wrong" : "idle") : isChosen ? "chosen" : "idle";
                  return (
                    <motion.button
                      key={i}
                      type="button"
                      whileTap={{ scale: 0.985 }}
                      onClick={() => choose(i)}
                      className={cn(
                        "group flex items-start gap-3 rounded-xl border px-4 py-3 text-left text-sm transition-all",
                        state === "idle" && "border-line bg-surface-2/40 hover:border-line-strong hover:bg-surface-2",
                        state === "chosen" && "border-accent bg-accent/12 shadow-[0_0_0_1px_var(--accent)]",
                        state === "right" && "border-emerald-500/60 bg-emerald-500/12",
                        state === "wrong" && "border-rose-500/60 bg-rose-500/12",
                      )}
                    >
                      <span
                        className={cn(
                          "grid h-7 w-7 shrink-0 place-items-center rounded-lg text-xs font-bold",
                          state === "idle" && "bg-surface-2 text-muted group-hover:text-fg",
                          state === "chosen" && "bg-accent text-white",
                          state === "right" && "bg-emerald-500 text-white",
                          state === "wrong" && "bg-rose-500 text-white",
                        )}
                      >
                        {state === "right" ? <CheckCircle2 size={15} /> : state === "wrong" ? <XCircle size={15} /> : LETTERS[i]}
                      </span>
                      <span className="pt-1">{o}</span>
                    </motion.button>
                  );
                })}
              </div>

              <AnimatePresence>
                {shown && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="overflow-hidden"
                  >
                    <div
                      className={cn(
                        "mt-5 rounded-xl border p-4 text-sm",
                        chosen === q.answer ? "border-emerald-500/30 bg-emerald-500/8" : "border-rose-500/30 bg-rose-500/8",
                      )}
                    >
                      <div className="mb-1 font-semibold">{chosen === q.answer ? "Correct" : `Answer: ${LETTERS[q.answer]}`}</div>
                      <p className="text-muted">{q.explanation}</p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-2">
                <div className="flex gap-2">
                  <Button variant="ghost" onClick={() => go(-1)} disabled={qIdx === 0}>
                    <ArrowLeft size={15} /> Prev
                  </Button>
                  {mode === "exam" && (
                    <>
                      <Button
                        variant="soft"
                        onClick={() => setReview((r) => ({ ...r, [q.id]: !r[q.id] }))}
                        className={review[q.id] ? "text-amber-500" : ""}
                      >
                        <Flag size={15} /> {review[q.id] ? "Marked" : "Review"}
                      </Button>
                      <Button variant="soft" onClick={clear} disabled={chosen === undefined}>
                        Clear
                      </Button>
                    </>
                  )}
                </div>
                {qIdx < section.questions.length - 1 ? (
                  <Button onClick={() => go(1)}>
                    Next <ArrowRight size={15} />
                  </Button>
                ) : (
                  <Button onClick={() => setConfirm(mode === "exam" && !isLastSection ? "section" : "finish")}>
                    {mode === "exam" && !isLastSection ? "Next section" : "Finish"} <Send size={15} />
                  </Button>
                )}
              </div>
              <p className="mt-4 hidden text-xs text-faint sm:block">Tip: press 1 to {q.options.length} to answer, arrow keys to move.</p>
            </Card>
          </motion.div>
        </AnimatePresence>

        {/* Palette */}
        <div className={cn("lg:block", paletteOpen ? "block" : "hidden")}>
          <Card className="sticky top-[160px] p-4">
            <div className="mb-3 text-sm font-semibold">Question palette</div>
            <div className="grid grid-cols-6 gap-1.5 sm:grid-cols-8 lg:grid-cols-5">
              {section.questions.map((qq, i) => {
                const a = answers[qq.id];
                const r = review[qq.id];
                const practiceState = mode === "practice" && revealed[qq.id] ? (a === qq.answer ? "right" : "wrong") : null;
                return (
                  <button
                    key={qq.id}
                    type="button"
                    onClick={() => {
                      setQIdx(i);
                      setPaletteOpen(false);
                    }}
                    className={cn(
                      "relative grid h-9 place-items-center rounded-lg text-xs font-semibold transition-all",
                      i === qIdx && "ring-2 ring-accent ring-offset-2 ring-offset-[var(--surface-solid)]",
                      practiceState === "right" && "bg-emerald-500 text-white",
                      practiceState === "wrong" && "bg-rose-500 text-white",
                      !practiceState && a !== undefined && "bg-accent text-white",
                      !practiceState && a === undefined && "bg-surface-2 text-muted hover:text-fg",
                    )}
                  >
                    {i + 1}
                    {r && <span className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full bg-amber-400" />}
                  </button>
                );
              })}
            </div>
            <div className="mt-4 grid grid-cols-2 gap-2 text-[11px] text-muted">
              <span className="flex items-center gap-1.5">
                <span className="h-3 w-3 rounded bg-accent" /> Answered
              </span>
              <span className="flex items-center gap-1.5">
                <span className="h-3 w-3 rounded bg-surface-2" /> Not answered
              </span>
              {mode === "exam" && (
                <span className="flex items-center gap-1.5">
                  <span className="h-3 w-3 rounded-full bg-amber-400" /> For review
                </span>
              )}
            </div>
            <button type="button" onClick={onExit} className="mt-4 flex items-center gap-1.5 text-xs text-faint transition-colors hover:text-danger">
              <LogOut size={13} /> Leave without saving
            </button>
          </Card>
        </div>
      </div>

      <AnimatePresence>
        {confirm && (
          <motion.div className="fixed inset-0 z-[90] grid place-items-center bg-black/50 p-4 backdrop-blur-sm" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <motion.div initial={{ scale: 0.92, y: 10 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.95 }} className="w-full max-w-md">
              <Card className="bg-surface-solid p-6">
                <h3 className="font-display text-lg font-semibold">{confirm === "section" ? "Move to the next section?" : "Submit and see results?"}</h3>
                <p className="mt-2 text-sm text-muted">
                  {confirm === "section"
                    ? `You answered ${answeredInSection} of ${section.questions.length}. Like the real exam, you can't come back to this section.`
                    : `You answered ${Object.keys(answers).length} of ${sections.reduce((a, s) => a + s.questions.length, 0)} questions.`}
                </p>
                <div className="mt-5 flex justify-end gap-2">
                  <Button variant="ghost" onClick={() => setConfirm(null)}>
                    Keep going
                  </Button>
                  <Button onClick={confirm === "section" ? nextSection : finish}>{confirm === "section" ? "Next section" : "Submit"}</Button>
                </div>
              </Card>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

type ResultShape = {
  correct: number;
  wrong: number;
  skipped: number;
  score: number;
  maxScore: number;
  total: number;
  bySection: { id: string; name: string; correct: number; wrong: number; skipped: number; score: number; max: number }[];
};

function Results({
  title,
  result,
  sections,
  answers,
  elapsed,
  onExit,
  onRestart,
}: {
  title: string;
  result: ResultShape;
  sections: SessionSection[];
  answers: Record<string, number>;
  elapsed: number;
  onExit: () => void;
  onRestart?: () => void;
}) {
  const [filter, setFilter] = useState<"all" | "wrong" | "skipped" | "right">("all");
  const { bookmarks } = useAppState();
  const attempted = result.correct + result.wrong;
  const accuracy = pct(result.correct, attempted);
  const all = sections.flatMap((s) => s.questions);
  const list = all.filter((q) => {
    const a = answers[q.id];
    if (filter === "wrong") return a !== undefined && a !== q.answer;
    if (filter === "skipped") return a === undefined;
    if (filter === "right") return a === q.answer;
    return true;
  });
  const verdict = accuracy >= 85 ? "Excellent accuracy. Keep this level under time pressure." : accuracy >= 70 ? "Good work. Review the wrong ones and you'll climb fast." : "Revise these topics, then try again. Every mistake is saved to your mistake book.";

  return (
    <div className="py-8">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <Card className="relative overflow-hidden p-6 sm:p-8">
          <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-violet-500/25 blur-3xl" />
          <div className="relative grid items-center gap-8 md:grid-cols-[auto_1fr]">
            <ProgressRing value={pct(Math.max(0, result.score), result.maxScore)} size={160} stroke={12} label={result.score.toFixed(2)} sub={`of ${result.maxScore}`} />
            <div>
              <div className="text-xs uppercase tracking-widest text-faint">Result</div>
              <h2 className="font-display text-2xl font-semibold sm:text-3xl">{title}</h2>
              <p className="mt-2 text-muted">{verdict}</p>
              <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {[
                  { k: "Correct", v: result.correct, c: "text-emerald-400" },
                  { k: "Wrong", v: result.wrong, c: "text-rose-400" },
                  { k: "Skipped", v: result.skipped, c: "text-muted" },
                  { k: "Accuracy", v: `${accuracy}%`, c: "text-accent" },
                ].map((s) => (
                  <div key={s.k} className="rounded-xl bg-surface-2/70 p-3">
                    <div className={cn("font-display text-2xl font-semibold tabular-nums", s.c)}>{s.v}</div>
                    <div className="text-xs text-muted">{s.k}</div>
                  </div>
                ))}
              </div>
              <div className="mt-3 text-xs text-faint">Time taken: {formatDuration(elapsed)}. Saved to your tracker.</div>
            </div>
          </div>
        </Card>
      </motion.div>

      {result.bySection.length > 1 && (
        <Card className="mt-5 overflow-x-auto">
          <table className="table-clean w-full min-w-[520px] text-sm">
            <thead>
              <tr>
                <th>Section</th>
                <th>Correct</th>
                <th>Wrong</th>
                <th>Skipped</th>
                <th>Score</th>
              </tr>
            </thead>
            <tbody>
              {result.bySection.map((s) => (
                <tr key={s.id}>
                  <td className="font-medium">{s.name}</td>
                  <td className="text-emerald-400">{s.correct}</td>
                  <td className="text-rose-400">{s.wrong}</td>
                  <td>{s.skipped}</td>
                  <td className="font-semibold tabular-nums">
                    {s.score.toFixed(2)} / {s.max}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
      )}

      <div className="mt-5 flex flex-wrap gap-2">
        {onRestart && (
          <Button onClick={onRestart}>
            <RotateCcw size={15} /> New set
          </Button>
        )}
        <Button variant="ghost" onClick={onExit}>
          Back
        </Button>
      </div>

      <div className="mb-4 mt-10 flex flex-wrap items-center justify-between gap-3">
        <h3 className="font-display text-xl font-semibold">Review answers</h3>
        <Segmented
          layoutId="review-filter"
          value={filter}
          onChange={setFilter}
          options={[
            { value: "all", label: `All ${all.length}` },
            { value: "wrong", label: `Wrong ${result.wrong}` },
            { value: "skipped", label: `Skipped ${result.skipped}` },
            { value: "right", label: `Right ${result.correct}` },
          ]}
        />
      </div>
      <div className="space-y-3">
        {list.map((q) => (
          <ReviewItem key={q.id} q={q} chosen={answers[q.id]} index={all.indexOf(q) + 1} bookmarked={bookmarks.includes(q.id)} />
        ))}
        {list.length === 0 && <p className="text-sm text-muted">Nothing here.</p>}
      </div>
    </div>
  );
}

export function ReviewItem({ q, chosen, index, bookmarked }: { q: Question; chosen?: number; index?: number; bookmarked: boolean }) {
  const right = chosen === q.answer;
  return (
    <Card className="p-5">
      <div className="mb-2 flex flex-wrap items-center gap-2">
        {index !== undefined && <Badge tone="violet">Q{index}</Badge>}
        {chosen === undefined ? <Badge>Skipped</Badge> : right ? <Badge tone="emerald">Correct</Badge> : <Badge tone="rose">Wrong</Badge>}
        <DifficultyBadge value={q.difficulty} />
        <button type="button" onClick={() => actions.toggleBookmark(q.id)} className="ml-auto text-muted hover:text-accent" title="Bookmark">
          {bookmarked ? <BookmarkCheck size={17} className="text-accent" /> : <Bookmark size={17} />}
        </button>
      </div>
      <p className="whitespace-pre-line font-medium">{q.q}</p>
      <ul className="mt-3 grid gap-1.5 text-sm">
        {q.options.map((o, i) => (
          <li
            key={i}
            className={cn(
              "rounded-lg px-3 py-1.5",
              i === q.answer && "bg-emerald-500/12 text-emerald-600 dark:text-emerald-300",
              i === chosen && i !== q.answer && "bg-rose-500/12 text-rose-600 line-through dark:text-rose-300",
            )}
          >
            {LETTERS[i]}. {o}
          </li>
        ))}
      </ul>
      <p className="mt-3 rounded-lg bg-surface-2/60 p-3 text-sm text-muted">{q.explanation}</p>
    </Card>
  );
}
