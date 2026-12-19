"use client";

import { motion } from "framer-motion";
import { AlertTriangle, Clock, FileText, Layers, Play } from "lucide-react";
import { useRef, useState } from "react";
import { pkQuestions, questionBank } from "@/data/questions";
import { useAppState, useHydrated } from "@/lib/store";
import { formatDate, shuffle } from "@/lib/utils";
import { Badge, Card, SectionTitle } from "@/components/ui/primitives";
import { TestSession, type SessionSection } from "./TestSession";

interface MockDef {
  id: string;
  title: string;
  desc: string;
  minutes: number;
  questions: number;
  marks: number;
  build: () => SessionSection[];
  tag: string;
  sections: number;
}

const mocks: MockDef[] = [
  {
    id: "prelims-full",
    title: "Full Prelims mock",
    desc: "English, Reasoning, Quant and Professional Knowledge, 25 questions each with a 20-minute timer per section, as in the 2026 pattern.",
    minutes: 80,
    questions: 100,
    marks: 125,
    tag: "Most realistic",
    sections: 4,
    build: () => [
      { id: "english", name: "English Language", questions: shuffle(questionBank.english).slice(0, 25), seconds: 20 * 60, marksPerQ: 1 },
      { id: "reasoning", name: "Reasoning", questions: shuffle(questionBank.reasoning).slice(0, 25), seconds: 20 * 60, marksPerQ: 1 },
      { id: "quant", name: "Quantitative Aptitude", questions: shuffle(questionBank.quant).slice(0, 25), seconds: 20 * 60, marksPerQ: 1 },
      { id: "pk", name: "Professional Knowledge", questions: shuffle(pkQuestions).slice(0, 25), seconds: 20 * 60, marksPerQ: 2 },
    ],
  },
  {
    id: "mains-pk",
    title: "Mains PK paper",
    desc: "50 Professional Knowledge questions in 40 minutes, 2 marks each. This paper decides your rank.",
    minutes: 40,
    questions: 50,
    marks: 100,
    tag: "Rank decider",
    sections: 1,
    build: () => [{ id: "pk", name: "Professional Knowledge", questions: shuffle(pkQuestions).slice(0, 50), seconds: 40 * 60, marksPerQ: 2 }],
  },
  {
    id: "prelims-pk",
    title: "Prelims PK sectional",
    desc: "25 IT questions in 20 minutes. Do this one daily in the last two months.",
    minutes: 20,
    questions: 25,
    marks: 50,
    tag: "Daily drill",
    sections: 1,
    build: () => [{ id: "pk", name: "Professional Knowledge", questions: shuffle(pkQuestions).slice(0, 25), seconds: 20 * 60, marksPerQ: 2 }],
  },
  {
    id: "aptitude-trio",
    title: "Aptitude sectionals",
    desc: "Reasoning, Quant and English back to back, 15 questions and 12 minutes each.",
    minutes: 36,
    questions: 45,
    marks: 45,
    tag: "Speed",
    sections: 3,
    build: () => [
      { id: "reasoning", name: "Reasoning", questions: shuffle(questionBank.reasoning).slice(0, 15), seconds: 12 * 60, marksPerQ: 1 },
      { id: "quant", name: "Quantitative Aptitude", questions: shuffle(questionBank.quant).slice(0, 15), seconds: 12 * 60, marksPerQ: 1 },
      { id: "english", name: "English Language", questions: shuffle(questionBank.english).slice(0, 15), seconds: 12 * 60, marksPerQ: 1 },
    ],
  },
];

export function MockLauncher() {
  const [running, setRunning] = useState<{ def: MockDef; sections: SessionSection[]; key: number } | null>(null);
  const { quizzes } = useAppState();
  const hydrated = useHydrated();
  const history = hydrated ? quizzes.filter((q) => mocks.some((m) => m.id === q.mode)).slice(-8).reverse() : [];

  const runCount = useRef(0);
  const launch = (def: MockDef) => {
    runCount.current += 1;
    setRunning({ def, sections: def.build(), key: runCount.current });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (running) {
    return (
      <TestSession
        key={running.key}
        title={running.def.title}
        mode="exam"
        sections={running.sections}
        recordMode={running.def.id}
        onExit={() => setRunning(null)}
        onRestart={() => launch(running.def)}
      />
    );
  }

  return (
    <div className="space-y-10 pb-10">
      <div className="grid gap-4 md:grid-cols-2">
        {mocks.map((m, i) => (
          <motion.div key={m.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}>
            <Card hover className="group relative h-full overflow-hidden p-6">
              <div className="absolute -right-16 -top-16 h-44 w-44 rounded-full bg-gradient-to-br from-violet-500/20 to-cyan-400/10 blur-2xl transition-transform duration-700 group-hover:scale-150" />
              <div className="relative">
                <div className="mb-3 flex items-center justify-between">
                  <Badge tone="violet">{m.tag}</Badge>
                  <span className="text-xs text-faint">{m.marks} marks</span>
                </div>
                <h3 className="font-display text-xl font-semibold">{m.title}</h3>
                <p className="mt-2 text-sm text-muted">{m.desc}</p>
                <div className="mt-4 flex flex-wrap gap-4 text-sm text-muted">
                  <span className="flex items-center gap-1.5">
                    <FileText size={15} /> {m.questions} questions
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Clock size={15} /> {m.minutes} min
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Layers size={15} /> {m.sections} {m.sections === 1 ? "section" : "sections"}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => launch(m)}
                  className="mt-6 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 via-fuchsia-500 to-cyan-500 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-violet-500/25 transition-all hover:brightness-110"
                >
                  <Play size={15} /> Start mock
                </button>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>

      <Card className="flex gap-3 p-5 text-sm text-muted">
        <AlertTriangle size={18} className="mt-0.5 shrink-0 text-amber-400" />
        <p>
          Sections lock when you move on or the timer runs out, just like the real exam. Wrong answers cost a quarter of the question&apos;s
          marks. Questions are drawn at random from the bank each time, so repeat mocks mix things up; log full-length mocks from other
          platforms in the tracker too.
        </p>
      </Card>

      <div>
        <SectionTitle title="Recent mocks" sub="Every mock here is saved automatically." />
        {history.length === 0 ? (
          <p className="text-sm text-muted">No mocks yet. Start with the Prelims PK sectional; it takes 20 minutes.</p>
        ) : (
          <Card className="overflow-x-auto">
            <table className="table-clean w-full min-w-[520px] text-sm">
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Mock</th>
                  <th>Score</th>
                  <th>Accuracy</th>
                </tr>
              </thead>
              <tbody>
                {history.map((h) => (
                  <tr key={h.id}>
                    <td className="text-muted">{formatDate(h.date, { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" })}</td>
                    <td className="font-medium">{h.label}</td>
                    <td className="tabular-nums">
                      {h.score} / {h.maxScore}
                    </td>
                    <td className="tabular-nums">{h.correct + h.wrong ? Math.round((h.correct / (h.correct + h.wrong)) * 100) : 0}%</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Card>
        )}
      </div>
    </div>
  );
}
