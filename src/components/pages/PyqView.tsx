"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Info, Play, Repeat2 } from "lucide-react";
import { useState } from "react";
import { pyqStyleQuestions } from "@/data/questions";
import { prelims2026Distribution, prelims2026Items, recurringThemes, type Frequency } from "@/data/pyq";
import { analysis2026 } from "@/data/exam";
import { getSubject } from "@/data/syllabus";
import { shuffle } from "@/lib/utils";
import { Badge, Button, Card, Reveal, SectionTitle, Segmented, type Tone } from "@/components/ui/primitives";
import { Bars } from "@/components/charts/Charts";
import { TestSession, type SessionSection } from "@/components/practice/TestSession";

const freqTone: Record<Frequency, Tone> = { "Very often": "rose", Often: "amber", Sometimes: "cyan" };

export function PyqView() {
  const [session, setSession] = useState<SessionSection[] | null>(null);
  const [freq, setFreq] = useState<"all" | Frequency>("all");

  const start = () => {
    setSession([{ id: "pyq", name: "2026 topics", questions: shuffle(pyqStyleQuestions), marksPerQ: 2 }]);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (session) {
    return <TestSession key={session[0].questions[0].id + session[0].questions.length} title="Questions on 2026 Prelims topics" mode="practice" sections={session} recordMode="pyq" onExit={() => setSession(null)} onRestart={start} />;
  }

  const themes = recurringThemes.filter((t) => freq === "all" || t.freq === freq);

  return (
    <div className="space-y-14 pb-10">
      <Card className="flex gap-3 p-5 text-sm text-muted">
        <Info size={18} className="mt-0.5 shrink-0 text-accent" />
        <p>
          IBPS does not publish its question papers. What follows is built from candidate recall published after the exams, and every
          practice question here is written fresh around those topics, not copied from any paper. {analysis2026.source}
        </p>
      </Card>

      <section className="grid gap-4 lg:grid-cols-[1fr_1.1fr]">
        <Reveal>
          <Card className="h-full p-5 sm:p-6">
            <SectionTitle title="2026 Prelims PK: where the 25 questions came from" sub="Recalled question count per area" />
            <Bars
              data={prelims2026Distribution.map((d) => ({ name: d.area, Questions: d.count }))}
              xKey="name"
              layout="vertical"
              series={[{ key: "Questions", name: "Questions", color: "#a78bfa" }]}
              height={360}
            />
          </Card>
        </Reveal>
        <Reveal delay={0.1}>
          <Card className="h-full p-5 sm:p-6">
            <SectionTitle
              title="Every recalled topic"
              sub="Repeated topics appeared in more than one question"
              action={
                <Button onClick={start}>
                  <Play size={15} /> Practise {pyqStyleQuestions.length} Qs
                </Button>
              }
            />
            <div className="grid gap-2">
              {prelims2026Items.map((it, i) => {
                const s = getSubject(it.subject);
                return (
                  <motion.div
                    key={it.topic}
                    initial={{ opacity: 0, x: 16 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.025 }}
                    className="flex items-center gap-3 rounded-xl bg-surface-2/50 px-3 py-2"
                  >
                    <span className="h-2.5 w-2.5 shrink-0 rounded-full" style={{ background: s?.color }} />
                    <span className="flex-1 text-sm">{it.topic}</span>
                    {it.times > 1 && (
                      <Badge tone="rose">
                        <Repeat2 size={11} /> x{it.times}
                      </Badge>
                    )}
                    <Link href={`/syllabus/${it.subject}`} className="text-xs text-faint hover:text-accent">
                      {s?.short}
                    </Link>
                  </motion.div>
                );
              })}
            </div>
          </Card>
        </Reveal>
      </section>

      <section>
        <SectionTitle
          title="Themes that keep coming back"
          sub="From exam analyses across several cycles. Frequency is a judgement, not an official count."
          action={
            <Segmented
              layoutId="freq"
              value={freq}
              onChange={setFreq}
              options={[
                { value: "all", label: "All" },
                { value: "Very often", label: "Very often" },
                { value: "Often", label: "Often" },
                { value: "Sometimes", label: "Sometimes" },
              ]}
            />
          }
        />
        <motion.div layout className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {themes.map((t) => {
            const s = getSubject(t.subject);
            return (
              <motion.div layout key={t.theme} initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }}>
                <Card hover className="h-full p-4">
                  <div className="mb-2 flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold" style={{ color: s?.color }}>
                      {s?.short}
                    </span>
                    <Badge tone={freqTone[t.freq]}>{t.freq}</Badge>
                  </div>
                  <div className="text-sm font-semibold">{t.theme}</div>
                  <div className="mt-1 text-xs text-muted">{t.note}</div>
                </Card>
              </motion.div>
            );
          })}
        </motion.div>
      </section>

      <section>
        <SectionTitle title="Mains 2026 descriptive topics" sub="Reported after the 1 Nov 2026 Mains" />
        <div className="flex flex-wrap gap-2">
          {analysis2026.mains.descriptive.map((d) => (
            <span key={d} className="glass rounded-xl px-4 py-2 text-sm">
              {d}
            </span>
          ))}
        </div>
        <Link href="/descriptive" className="mt-4 inline-block text-sm text-accent hover:underline">
          Practise letters and essays
        </Link>
      </section>
    </div>
  );
}
