"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Pause, Play, RotateCcw, Shuffle, Timer } from "lucide-react";
import { useEffect, useState } from "react";
import { essayStructure, essayTopics, letterFormat, letterTopics, phraseBank, sampleEssay } from "@/data/descriptive";
import { cn, pad } from "@/lib/utils";
import { Badge, Button, Card, Reveal, SectionTitle, Segmented } from "@/components/ui/primitives";

const LIMITS = { letter: { minutes: 12, words: 150 }, essay: { minutes: 15, words: 250 } } as const;

function TypingPractice() {
  const [kind, setKind] = useState<"letter" | "essay">("essay");
  const [topicIdx, setTopicIdx] = useState(0);
  const [text, setText] = useState("");
  const [running, setRunning] = useState(false);
  const [left, setLeft] = useState<number>(LIMITS.essay.minutes * 60);

  const topics = kind === "essay" ? essayTopics.map((t) => t.topic) : letterTopics;
  const topic = topics[topicIdx % topics.length];
  const words = text.trim() ? text.trim().split(/\s+/).length : 0;
  const limit = LIMITS[kind];
  const elapsed = limit.minutes * 60 - left;
  const wpm = elapsed > 10 ? Math.round(words / (elapsed / 60)) : 0;

  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => setLeft((l) => Math.max(0, l - 1)), 1000);
    return () => clearInterval(id);
  }, [running]);

  const timeUp = left === 0;
  const reset = (k = kind) => {
    setText("");
    setRunning(false);
    setLeft(LIMITS[k].minutes * 60);
  };

  return (
    <Card className="p-5 sm:p-6">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="font-display text-lg font-semibold">Timed typing practice</h3>
          <p className="text-sm text-muted">The Mains descriptive paper is typed. Practise with a live word count and timer.</p>
        </div>
        <Segmented
          layoutId="desc-kind"
          value={kind}
          onChange={(k) => {
            setKind(k);
            setTopicIdx(0);
            reset(k);
          }}
          options={[
            { value: "essay", label: "Essay" },
            { value: "letter", label: "Letter" },
          ]}
        />
      </div>
      <div className="mb-3 flex flex-wrap items-center gap-2 rounded-xl bg-surface-2/60 p-3">
        <span className="text-xs uppercase tracking-widest text-faint">Topic</span>
        <span className="flex-1 text-sm font-medium">{topic}</span>
        <Button variant="soft" onClick={() => setTopicIdx((i) => i + 1)}>
          <Shuffle size={14} /> Next topic
        </Button>
      </div>
      <textarea
        value={text}
        onChange={(e) => {
          if (timeUp) return;
          setText(e.target.value);
          if (!running && e.target.value.length > 0) setRunning(true);
        }}
        placeholder={`Start typing. The timer starts with your first key. Aim for about ${limit.words} words in ${limit.minutes} minutes.`}
        className={cn("min-h-[260px] w-full rounded-xl border bg-surface-solid p-4 text-sm leading-relaxed outline-none transition-colors focus:border-accent", timeUp ? "border-danger" : "border-line")}
      />
      <div className="mt-3 flex flex-wrap items-center gap-3">
        <div className={cn("flex items-center gap-1.5 rounded-xl px-3 py-1.5 font-mono text-sm tabular-nums", left < 60 ? "bg-danger/15 text-danger" : "bg-surface-2")}>
          <Timer size={14} /> {pad(Math.floor(left / 60))}:{pad(left % 60)}
        </div>
        <Badge tone={words > limit.words * 1.1 ? "rose" : words >= limit.words * 0.9 ? "emerald" : "violet"}>
          {words} / {limit.words} words
        </Badge>
        <Badge tone="cyan">{wpm} wpm</Badge>
        <div className="ml-auto flex gap-2">
          <Button variant="ghost" onClick={() => setRunning((r) => !r)} disabled={timeUp || !text}>
            {running ? <Pause size={14} /> : <Play size={14} />} {running ? "Pause" : "Resume"}
          </Button>
          <Button variant="ghost" onClick={() => reset()}>
            <RotateCcw size={14} /> Reset
          </Button>
        </div>
      </div>
      <AnimatePresence>
        {timeUp && (
          <motion.p initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mt-3 text-sm text-danger">
            Time is up. Read it once for grammar and spelling, then reset for another topic.
          </motion.p>
        )}
      </AnimatePresence>
    </Card>
  );
}

export function DescriptiveView() {
  return (
    <div className="space-y-14 pb-10">
      <TypingPractice />

      <section className="grid gap-4 lg:grid-cols-2">
        <Reveal>
          <Card className="h-full p-6">
            <SectionTitle title="Formal letter format" sub="Use this skeleton every time." />
            <ol className="space-y-3">
              {letterFormat.map((l, i) => (
                <li key={l.part} className="flex gap-3">
                  <span className="grid h-6 w-6 shrink-0 place-items-center rounded-md bg-accent/15 text-xs font-bold text-accent">{i + 1}</span>
                  <div>
                    <div className="text-sm font-semibold">{l.part}</div>
                    <pre className="mt-1 whitespace-pre-wrap font-sans text-sm text-muted">{l.example}</pre>
                  </div>
                </li>
              ))}
            </ol>
          </Card>
        </Reveal>
        <Reveal delay={0.1}>
          <Card className="h-full p-6">
            <SectionTitle title="Essay structure" sub="Five paragraphs, about 250 words." />
            <div className="space-y-3">
              {essayStructure.map((e, i) => (
                <motion.div key={e.part} initial={{ opacity: 0, x: 12 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.06 }} className="rounded-xl bg-surface-2/50 p-3">
                  <div className="text-sm font-semibold">{e.part}</div>
                  <div className="text-sm text-muted">{e.tip}</div>
                </motion.div>
              ))}
            </div>
          </Card>
        </Reveal>
      </section>

      <section>
        <SectionTitle title="Likely topics" sub="Banking, technology, economy and social themes, plus the 2026 Mains topics." />
        <div className="flex flex-wrap gap-2">
          {essayTopics.map((t) => (
            <span key={t.topic} className="glass flex items-center gap-2 rounded-xl px-3 py-2 text-sm">
              <Badge tone="violet">{t.tag}</Badge>
              {t.topic}
            </span>
          ))}
        </div>
        <div className="mt-6 grid gap-2 sm:grid-cols-2">
          {letterTopics.map((t) => (
            <div key={t} className="rounded-xl border border-line px-4 py-2.5 text-sm text-muted">
              ✉️ {t}
            </div>
          ))}
        </div>
      </section>

      <section className="grid gap-4 lg:grid-cols-[1.3fr_1fr]">
        <Reveal>
          <Card className="h-full p-6">
            <SectionTitle title={`Model essay: ${sampleEssay.title}`} sub="About 190 words, written in plain language." />
            <div className="space-y-3 text-sm leading-relaxed text-muted">
              {sampleEssay.body.map((p) => (
                <p key={p.slice(0, 20)}>{p}</p>
              ))}
            </div>
          </Card>
        </Reveal>
        <Reveal delay={0.1}>
          <Card className="h-full p-6">
            <SectionTitle title="Phrase bank" />
            <div className="space-y-4">
              {phraseBank.map((p) => (
                <div key={p.use}>
                  <div className="mb-1.5 text-xs font-semibold uppercase tracking-widest text-faint">{p.use}</div>
                  <div className="flex flex-wrap gap-1.5">
                    {p.phrases.map((ph) => (
                      <span key={ph} className="rounded-lg bg-surface-2 px-2.5 py-1 text-sm">
                        {ph}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </Reveal>
      </section>
    </div>
  );
}
