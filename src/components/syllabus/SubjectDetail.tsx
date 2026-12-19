"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Play } from "lucide-react";
import { useMemo, useState } from "react";
import { questionBank } from "@/data/questions";
import { notes } from "@/data/notes";
import { flashcards } from "@/data/flashcards";
import { getSubject, subjects } from "@/data/syllabus";
import { useAppState, useHydrated } from "@/lib/store";
import { pct, shuffle } from "@/lib/utils";
import { Badge, Button, Card, DifficultyBadge, ImportanceBadge, ProgressRing, SectionTitle, Stars } from "@/components/ui/primitives";
import { Icon } from "@/components/ui/Icon";
import { TopicRow } from "./TopicRow";
import { TestSession, type SessionSection } from "@/components/practice/TestSession";
import { NoteBlock } from "@/components/notes/NoteBlock";

export function SubjectDetail({ id }: { id: string }) {
  const subject = getSubject(id)!;
  const state = useAppState();
  const hydrated = useHydrated();
  const topicsState = hydrated ? state.topics : {};
  const [session, setSession] = useState<SessionSection[] | null>(null);
  const qs = useMemo(() => questionBank[id] ?? [], [id]);
  const subjectNotes = notes.filter((n) => n.subject === id);
  const cards = flashcards.filter((f) => f.subject === id);

  const ids = subject.topics.map((t) => t.id);
  const done = ids.filter((t) => topicsState[t]?.status === "done").length;
  const confs = ids.map((t) => topicsState[t]?.confidence ?? 0).filter(Boolean);
  const conf = confs.length ? confs.reduce((a, b) => a + b, 0) / confs.length : 0;
  const qCount: Record<string, number> = {};
  qs.forEach((q) => q.topic && (qCount[q.topic] = (qCount[q.topic] ?? 0) + 1));

  const idx = subjects.findIndex((s) => s.id === id);
  const prev = subjects[idx - 1];
  const next = subjects[idx + 1];

  const startQuiz = () => {
    setSession([{ id, name: subject.short, questions: shuffle(qs).slice(0, 15), marksPerQ: subject.section === "pk" ? 2 : 1 }]);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (session) {
    return <TestSession key={session[0].questions.map((q) => q.id).join()} title={`${subject.short} quick quiz`} mode="practice" sections={session} recordMode="subject" onExit={() => setSession(null)} onRestart={startQuiz} />;
  }

  return (
    <div className="pb-10">
      <Link href="/syllabus" className="mt-8 inline-flex items-center gap-1.5 text-sm text-muted hover:text-fg">
        <ArrowLeft size={15} /> All subjects
      </Link>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mt-4">
        <Card className="relative overflow-hidden p-6 sm:p-8">
          <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full blur-3xl" style={{ background: `${subject.color}33` }} />
          <div className="relative grid gap-8 md:grid-cols-[1fr_auto]">
            <div>
              <motion.span
                initial={{ scale: 0, rotate: -30 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ type: "spring", stiffness: 200, damping: 14 }}
                className="mb-4 grid h-14 w-14 place-items-center rounded-2xl text-white shadow-xl"
                style={{ background: subject.color, boxShadow: `0 16px 36px -14px ${subject.color}` }}
              >
                <Icon name={subject.icon} size={26} />
              </motion.span>
              <h1 className="font-display text-3xl font-semibold sm:text-4xl">{subject.name}</h1>
              <p className="mt-3 max-w-2xl text-muted">{subject.summary}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                <ImportanceBadge value={subject.importance} />
                <DifficultyBadge value={subject.difficulty} />
                <Badge tone="violet">~{subject.expectedQs} questions</Badge>
                <Badge tone="cyan">{qs.length} practice Qs</Badge>
              </div>
              <p className="mt-5 rounded-xl bg-surface-2/60 p-4 text-sm">
                <span className="font-semibold">Why it matters: </span>
                <span className="text-muted">{subject.why}</span>
              </p>
            </div>
            <div className="flex flex-col items-center gap-4">
              <ProgressRing value={pct(done, ids.length)} size={150} color={subject.color} sub={`${done}/${ids.length} topics`} />
              <div className="text-center text-xs text-muted">
                Average confidence
                <div className="mt-1 flex justify-center">
                  <Stars value={Math.round(conf)} />
                </div>
              </div>
              {qs.length > 0 && (
                <Button onClick={startQuiz}>
                  <Play size={15} /> 15-question quiz
                </Button>
              )}
            </div>
          </div>
        </Card>
      </motion.div>

      <section className="mt-10">
        <SectionTitle title="Topics" sub="Tap a topic for subtopics, tips and your own notes." />
        <div className="space-y-2">
          {subject.topics.map((t, i) => (
            <motion.div key={t.id} initial={{ opacity: 0, x: -14 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.03 }}>
              <TopicRow topic={t} progress={topicsState[t.id]} questionCount={qCount[t.id]} showNotes note={state.notes[t.id]} />
            </motion.div>
          ))}
        </div>
      </section>

      {subjectNotes.length > 0 && (
        <section className="mt-12">
          <SectionTitle title="Quick revision" sub="Cheat sheets for this subject." />
          <div className="grid gap-4 lg:grid-cols-2">
            {subjectNotes.map((n) => (
              <NoteBlock key={n.id} note={n} />
            ))}
          </div>
        </section>
      )}

      {cards.length > 0 && (
        <section className="mt-12">
          <SectionTitle title="Key facts" sub={`${cards.length} flashcards for this subject`} action={<Link href="/flashcards" className="text-sm text-accent hover:underline">Open flashcards</Link>} />
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {cards.map((c) => (
              <Card key={c.id} hover className="p-4">
                <div className="text-sm font-semibold">{c.front}</div>
                <div className="mt-1.5 text-sm text-muted">{c.back}</div>
              </Card>
            ))}
          </div>
        </section>
      )}

      <div className="mt-14 flex flex-wrap justify-between gap-3">
        {prev ? (
          <Link href={`/syllabus/${prev.id}`} className="glass card-hover flex items-center gap-2 rounded-xl px-4 py-3 text-sm">
            <ArrowLeft size={15} /> {prev.short}
          </Link>
        ) : (
          <span />
        )}
        {next && (
          <Link href={`/syllabus/${next.id}`} className="glass card-hover flex items-center gap-2 rounded-xl px-4 py-3 text-sm">
            {next.short} <ArrowRight size={15} />
          </Link>
        )}
      </div>
    </div>
  );
}
