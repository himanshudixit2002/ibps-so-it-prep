"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { AlertTriangle, Download, Flame, RotateCcw, Settings2, Target, Trophy, Upload } from "lucide-react";
import { useRef, useState } from "react";
import { allTopics, getSubject, subjects } from "@/data/syllabus";
import { useProgress } from "@/lib/progress";
import { actions, useHydrated, useNow } from "@/lib/store";
import { cn, daysUntil, formatDate, pct, todayKey } from "@/lib/utils";
import { AnimatedNumber, Badge, Button, Card, ProgressBar, ProgressRing, Reveal, SectionTitle, Stars } from "@/components/ui/primitives";
import { AreaTrend, Bars, RadarSkills } from "@/components/charts/Charts";
import { Heatmap } from "./Heatmap";
import { MockLog } from "./MockLog";

export function TrackerDashboard() {
  const p = useProgress();
  const hydrated = useHydrated();
  const now = useNow();
  const s = p.state;
  const fileRef = useRef<HTMLInputElement>(null);
  const [msg, setMsg] = useState("");
  const [confirmReset, setConfirmReset] = useState(false);

  const daysLeft = now ? daysUntil(s.examDate, now.getTime()) : null;
  const today = now ? (s.activity[todayKey()] ?? 0) : 0;

  const pkBySubject = p.bySubject.filter((x) => x.section === "pk");
  const radar = pkBySubject.map((x) => ({ subject: x.name, value: Math.round(x.percent * 0.6 + (x.confidence / 5) * 100 * 0.4) }));

  const quizTrend = s.quizzes.slice(-20).map((q, i) => ({
    n: `#${i + 1}`,
    Accuracy: pct(q.correct, q.correct + q.wrong),
  }));

  const subjAcc: Record<string, { c: number; t: number }> = {};
  s.quizzes.forEach((q) =>
    Object.entries(q.bySubject).forEach(([k, v]) => {
      subjAcc[k] ??= { c: 0, t: 0 };
      subjAcc[k].c += v.correct;
      subjAcc[k].t += v.total;
    }),
  );
  const subjAccData = Object.entries(subjAcc)
    .map(([k, v]) => ({ name: getSubject(k)?.short ?? k, Accuracy: pct(v.c, v.t) }))
    .sort((a, b) => a.Accuracy - b.Accuracy);

  const weak = allTopics
    .filter((t) => {
      const tp = s.topics[t.id];
      return (tp?.confidence && tp.confidence <= 2) || (t.importance === "high" && tp?.status !== "done");
    })
    .sort((a, b) => (s.topics[a.id]?.confidence ?? 0) - (s.topics[b.id]?.confidence ?? 0))
    .slice(0, 10);

  const exportData = () => {
    const blob = new Blob([actions.exportData()], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `ibps-so-it-progress-${todayKey()}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setMsg("Backup downloaded.");
  };

  const importData = async (f: File) => {
    const text = await f.text();
    setMsg(actions.importData(text) ? "Progress restored from backup." : "That file is not a valid backup.");
  };

  const H = (n: number) => (hydrated ? n : 0);

  return (
    <div className="space-y-12 pb-10">
      <div className="grid gap-4 lg:grid-cols-[1.4fr_1fr]">
        <Reveal>
          <Card className="relative h-full overflow-hidden p-6">
            <div className="absolute -left-20 -top-24 h-64 w-64 rounded-full bg-violet-500/25 blur-3xl" />
            <div className="relative flex flex-wrap items-center justify-around gap-6">
              {[
                { v: H(p.percent), l: "Syllabus", s: `${H(p.done)}/${p.total} topics` },
                { v: H(p.pkPercent), l: "IT subjects", s: "Professional Knowledge" },
                { v: H(p.highPercent), l: "High priority", s: "most-asked topics" },
                { v: H(p.accuracy), l: "Accuracy", s: `${H(p.answered)} answered` },
              ].map((r, i) => (
                <motion.div key={r.l} initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: i * 0.1 }} className="text-center">
                  <ProgressRing value={r.v} size={112} stroke={9} />
                  <div className="mt-2 text-sm font-semibold">{r.l}</div>
                  <div className="text-xs text-faint">{r.s}</div>
                </motion.div>
              ))}
            </div>
          </Card>
        </Reveal>
        <div className="grid grid-cols-2 gap-4">
          {[
            { icon: Flame, c: "text-orange-400", v: H(p.streak.current), l: "Day streak", s: `Best ${H(p.streak.best)}` },
            { icon: Target, c: "text-emerald-400", v: today, l: "Actions today", s: `Goal ${s.dailyGoal} questions` },
            { icon: Trophy, c: "text-amber-400", v: H(s.quizzes.length), l: "Quizzes taken", s: `${H(s.mocks.length)} mocks logged` },
            { icon: Settings2, c: "text-cyan-400", v: daysLeft ?? 0, l: "Days to exam", s: formatDate(s.examDate) },
          ].map((c, i) => (
            <Reveal key={c.l} delay={i * 0.06}>
              <Card hover className="h-full p-5">
                <c.icon size={18} className={c.c} />
                <div className="mt-2 font-display text-3xl font-semibold tabular-nums">
                  <AnimatedNumber value={c.v} />
                </div>
                <div className="text-sm font-medium">{c.l}</div>
                <div className="text-xs text-faint">{c.s}</div>
              </Card>
            </Reveal>
          ))}
        </div>
      </div>

      <section>
        <SectionTitle title="Study activity" sub="Every topic update, quiz and plan tick counts. Keep the squares glowing." />
        <Card className="p-5">
          <Heatmap activity={hydrated ? s.activity : {}} />
        </Card>
      </section>

      <section className="grid gap-4 lg:grid-cols-[1.2fr_1fr]">
        <Card className="p-5 sm:p-6">
          <SectionTitle title="Subject progress" sub="Topics done per subject" />
          <div className="space-y-3.5">
            {p.bySubject.map((x, i) => (
              <motion.div key={x.id} initial={{ opacity: 0, x: -10 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.03 }}>
                <div className="mb-1 flex items-center justify-between gap-2 text-sm">
                  <Link href={`/syllabus/${x.id}`} className="font-medium hover:text-accent">
                    {x.name}
                  </Link>
                  <span className="flex items-center gap-2 text-xs text-muted">
                    <Stars value={hydrated ? Math.round(x.confidence) : 0} size={11} />
                    <span className="tabular-nums">
                      {H(x.done)}/{x.total}
                    </span>
                  </span>
                </div>
                <ProgressBar value={H(x.percent)} color={x.color} />
              </motion.div>
            ))}
          </div>
        </Card>
        <Card className="p-5 sm:p-6">
          <SectionTitle title="IT skill radar" sub="60% topics done + 40% your confidence" />
          <RadarSkills data={hydrated ? radar : radar.map((r) => ({ ...r, value: 0 }))} height={360} />
        </Card>
      </section>

      <section>
        <MockLog mocks={hydrated ? s.mocks : []} />
      </section>

      <section className="grid gap-4 lg:grid-cols-2">
        <Card className="p-5 sm:p-6">
          <SectionTitle title="Quiz accuracy trend" sub="Last 20 quizzes and mocks taken here" />
          {hydrated && quizTrend.length > 0 ? (
            <AreaTrend data={quizTrend} xKey="n" dataKey="Accuracy" name="Accuracy %" />
          ) : (
            <p className="py-10 text-center text-sm text-muted">
              Take a quiz in <Link href="/practice" className="text-accent hover:underline">Practice</Link> to start the trend.
            </p>
          )}
        </Card>
        <Card className="p-5 sm:p-6">
          <SectionTitle title="Accuracy by subject" sub="Weakest first" />
          {hydrated && subjAccData.length > 0 ? (
            <Bars data={subjAccData} xKey="name" layout="vertical" yMax={100} series={[{ key: "Accuracy", name: "Accuracy %", color: "#22d3ee" }]} height={Math.max(220, subjAccData.length * 34)} />
          ) : (
            <p className="py-10 text-center text-sm text-muted">Your subject-wise accuracy will appear after the first quiz.</p>
          )}
        </Card>
      </section>

      <section>
        <SectionTitle title="Focus list" sub="High-priority topics not done yet, and topics where you rated confidence 1 or 2." />
        {weak.length === 0 ? (
          <p className="text-sm text-muted">Nothing flagged. Nice.</p>
        ) : (
          <div className="grid gap-3 sm:grid-cols-2">
            {weak.map((t) => (
              <Link key={t.id} href={`/syllabus/${t.subjectId}`}>
                <Card hover className="flex items-center gap-3 p-4">
                  <AlertTriangle size={16} className="shrink-0 text-amber-400" />
                  <div className="min-w-0 flex-1">
                    <div className="truncate text-sm font-medium">{t.name}</div>
                    <div className="text-xs text-faint">{t.subjectName}</div>
                  </div>
                  {hydrated && s.topics[t.id]?.confidence ? <Stars value={s.topics[t.id].confidence} size={11} /> : <Badge tone="rose">Not done</Badge>}
                </Card>
              </Link>
            ))}
          </div>
        )}
      </section>

      <section className="grid gap-4 lg:grid-cols-2">
        <Card className="p-5 sm:p-6">
          <SectionTitle title="Your settings" sub="Saved in this browser only." />
          <div className="grid gap-3 sm:grid-cols-3">
            <label className="text-xs text-muted">
              Your name
              <input
                defaultValue={hydrated ? s.name : ""}
                key={`n-${hydrated}`}
                onBlur={(e) => actions.setProfile({ name: e.target.value })}
                className="mt-1 w-full rounded-lg border border-line bg-surface-solid px-3 py-2 text-sm text-fg outline-none focus:border-accent"
              />
            </label>
            <label className="text-xs text-muted">
              Exam date
              <input
                type="date"
                key={`d-${hydrated}-${s.examDate}`}
                defaultValue={s.examDate}
                onChange={(e) => e.target.value && actions.setProfile({ examDate: e.target.value })}
                className="mt-1 w-full rounded-lg border border-line bg-surface-solid px-3 py-2 text-sm text-fg outline-none focus:border-accent"
              />
            </label>
            <label className="text-xs text-muted">
              Daily question goal
              <input
                type="number"
                min={5}
                key={`g-${hydrated}`}
                defaultValue={s.dailyGoal}
                onBlur={(e) => actions.setProfile({ dailyGoal: Math.max(5, Number(e.target.value) || 40) })}
                className="mt-1 w-full rounded-lg border border-line bg-surface-solid px-3 py-2 text-sm text-fg outline-none focus:border-accent"
              />
            </label>
          </div>
        </Card>
        <Card className="p-5 sm:p-6">
          <SectionTitle title="Backup" sub="Move your progress to another device, or keep a copy." />
          <div className="flex flex-wrap gap-2">
            <Button variant="ghost" onClick={exportData}>
              <Download size={15} /> Export
            </Button>
            <Button variant="ghost" onClick={() => fileRef.current?.click()}>
              <Upload size={15} /> Import
            </Button>
            <input
              ref={fileRef}
              type="file"
              accept="application/json"
              className="hidden"
              onChange={(e) => {
                const f = e.target.files?.[0];
                if (f) importData(f);
                e.target.value = "";
              }}
            />
            {confirmReset ? (
              <>
                <Button
                  variant="danger"
                  onClick={() => {
                    actions.reset();
                    setConfirmReset(false);
                    setMsg("All progress cleared.");
                  }}
                >
                  Yes, erase everything
                </Button>
                <Button variant="ghost" onClick={() => setConfirmReset(false)}>
                  Keep it
                </Button>
              </>
            ) : (
              <Button variant="danger" onClick={() => setConfirmReset(true)}>
                <RotateCcw size={15} /> Reset
              </Button>
            )}
          </div>
          {msg && <p className={cn("mt-3 text-sm", msg.startsWith("That") ? "text-danger" : "text-success")}>{msg}</p>}
          <p className="mt-3 text-xs text-faint">{subjects.length} subjects tracked. Clearing your browser data also clears progress, so export now and then.</p>
        </Card>
      </section>
    </div>
  );
}
