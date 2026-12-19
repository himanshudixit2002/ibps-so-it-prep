"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  BarChart3,
  BookOpenCheck,
  CalendarRange,
  FileQuestion,
  Flame,
  History,
  NotebookPen,
  PenLine,
  Sparkles,
  Target,
  Timer,
  TrendingUp,
} from "lucide-react";
import { AnimatedNumber, Card, ProgressBar, ProgressRing, Reveal, SectionTitle, Stagger, StaggerItem, ButtonLink } from "@/components/ui/primitives";
import { allQuestions } from "@/data/questions";
import { allTopics, pkSubjects } from "@/data/syllabus";
import { analysis2026, mainsPattern, prelimsPattern } from "@/data/exam";
import { useProgress } from "@/lib/progress";
import { useHydrated } from "@/lib/store";
import { Icon } from "@/components/ui/Icon";

export function StatsStrip() {
  const stats = [
    { v: allQuestions.length, l: "Practice questions", s: "with explanations" },
    { v: allTopics.length, l: "Syllabus topics", s: "ranked by priority" },
    { v: pkSubjects.length, l: "IT subjects", s: "fully broken down" },
    { v: analysis2026.reportedPkTopics.length, l: "2026 topics", s: "reported from the paper" },
  ];
  return (
    <Stagger className="grid grid-cols-2 gap-3 md:grid-cols-4">
      {stats.map((s) => (
        <StaggerItem key={s.l}>
          <Card className="p-5" hover>
            <div className="font-display text-3xl font-semibold text-gradient sm:text-4xl">
              <AnimatedNumber value={s.v} suffix="+" />
            </div>
            <div className="mt-1 text-sm font-medium">{s.l}</div>
            <div className="text-xs text-faint">{s.s}</div>
          </Card>
        </StaggerItem>
      ))}
    </Stagger>
  );
}

export function ProgressSnapshot() {
  const p = useProgress();
  const hydrated = useHydrated();
  const top = [...p.bySubject].filter((s) => s.section === "pk").sort((a, b) => b.percent - a.percent).slice(0, 5);
  return (
    <Reveal>
      <Card className="relative overflow-hidden p-6 sm:p-8">
        <div className="absolute -right-24 -top-24 h-64 w-64 rounded-full bg-violet-500/20 blur-3xl" />
        <SectionTitle
          title="Your progress"
          sub="Saved in this browser. Mark topics in the syllabus and every quiz updates it."
          action={<ButtonLink href="/tracker" variant="ghost">Open tracker</ButtonLink>}
        />
        <div className="grid gap-8 md:grid-cols-[auto_1fr]">
          <div className="flex flex-wrap items-center gap-6">
            <ProgressRing value={hydrated ? p.percent : 0} size={140} label={`${hydrated ? p.percent : 0}%`} sub="syllabus done" />
            <div className="grid gap-3 text-sm">
              <div className="flex items-center gap-2">
                <Flame size={16} className="text-orange-400" />
                <span className="font-semibold tabular-nums">{hydrated ? p.streak.current : 0}</span>
                <span className="text-muted">day streak</span>
              </div>
              <div className="flex items-center gap-2">
                <Target size={16} className="text-emerald-400" />
                <span className="font-semibold tabular-nums">{hydrated ? p.accuracy : 0}%</span>
                <span className="text-muted">quiz accuracy</span>
              </div>
              <div className="flex items-center gap-2">
                <BookOpenCheck size={16} className="text-cyan-400" />
                <span className="font-semibold tabular-nums">
                  {hydrated ? p.done : 0}/{p.total}
                </span>
                <span className="text-muted">topics done</span>
              </div>
            </div>
          </div>
          <div className="space-y-3">
            {top.map((s) => (
              <div key={s.id}>
                <div className="mb-1 flex justify-between text-xs">
                  <span className="font-medium">{s.name}</span>
                  <span className="text-muted tabular-nums">
                    {hydrated ? s.done : 0}/{s.total}
                  </span>
                </div>
                <ProgressBar value={hydrated ? s.percent : 0} color={s.color} />
              </div>
            ))}
          </div>
        </div>
      </Card>
    </Reveal>
  );
}

export function PatternShowcase() {
  return (
    <div className="grid gap-4 lg:grid-cols-2">
      {[
        { title: "Prelims", sub: "Qualifying · 100 Qs · 125 marks · 80 min", rows: prelimsPattern, max: 50 },
        { title: "Mains", sub: "80% of merit · 152 Qs · 225 marks · 155 min", rows: mainsPattern, max: 100 },
      ].map((stage, si) => (
        <Reveal key={stage.title} delay={si * 0.1}>
          <Card className="h-full p-6">
            <div className="mb-5 flex items-baseline justify-between gap-2">
              <h3 className="font-display text-xl font-semibold">{stage.title}</h3>
              <span className="text-xs text-muted">{stage.sub}</span>
            </div>
            <div className="space-y-3">
              {stage.rows.map((r, i) => (
                <div key={r.test}>
                  <div className="mb-1 flex justify-between gap-2 text-sm">
                    <span className={r.section === "pk" ? "font-semibold text-accent" : ""}>{r.test}</span>
                    <span className="text-muted tabular-nums">
                      {r.questions} Q · {r.marks} M · {r.minutes} min
                    </span>
                  </div>
                  <div className="h-2.5 overflow-hidden rounded-full bg-surface-2">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${(r.marks / stage.max) * 100}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: 0.1 * i, ease: [0.2, 0.8, 0.2, 1] }}
                      className={
                        r.section === "pk"
                          ? "h-full rounded-full bg-gradient-to-r from-violet-500 to-fuchsia-500"
                          : "h-full rounded-full bg-gradient-to-r from-cyan-500/70 to-cyan-300/70"
                      }
                    />
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </Reveal>
      ))}
    </div>
  );
}

const features = [
  { href: "/syllabus", icon: BookOpenCheck, title: "Syllabus explorer", text: "Every subject split into topics and subtopics, with priority, difficulty and what 2026 asked." },
  { href: "/practice", icon: FileQuestion, title: "Practice by subject", text: "Pick subjects, difficulty and size. Instant feedback, explanations and a timer." },
  { href: "/mock", icon: Timer, title: "Full mock tests", text: "Prelims-style sections with their own timers and real negative marking." },
  { href: "/tracker", icon: BarChart3, title: "Progress tracker", text: "Log mock marks, see section trends, confidence heatmaps and streaks." },
  { href: "/pyq", icon: History, title: "Previous year topics", text: "What came in 2026 and the themes that repeat across cycles." },
  { href: "/plan", icon: CalendarRange, title: "Study plan", text: "Six phases from now to the interview, with weekly checklists." },
  { href: "/notes", icon: NotebookPen, title: "Revision notes", text: "Ports, OSI, normal forms, sorting tables and more on one screen." },
  { href: "/flashcards", icon: Sparkles, title: "Flashcards", text: "Flip, mark known and focus on what you keep forgetting." },
  { href: "/cutoffs", icon: TrendingUp, title: "Cutoff trends", text: "Six years of Prelims and Mains cutoffs with vacancies." },
  { href: "/descriptive", icon: PenLine, title: "Descriptive English", text: "Letter and essay formats, likely topics and a model essay." },
];

export function FeatureGrid() {
  return (
    <Stagger className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5" gap={0.05}>
      {features.map((f) => (
        <StaggerItem key={f.href}>
          <Link href={f.href} className="group block h-full">
            <Card hover className="relative h-full overflow-hidden p-5">
              <div className="absolute -right-10 -top-10 h-28 w-28 rounded-full bg-gradient-to-br from-violet-500/0 to-cyan-500/0 blur-2xl transition-all duration-500 group-hover:from-violet-500/25 group-hover:to-cyan-500/25" />
              <div className="mb-4 flex items-center justify-between">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-violet-500/20 to-cyan-500/20 text-accent">
                  <f.icon size={19} />
                </span>
                <ArrowUpRight size={16} className="text-faint transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-fg" />
              </div>
              <h3 className="font-semibold">{f.title}</h3>
              <p className="mt-1.5 text-sm text-muted">{f.text}</p>
            </Card>
          </Link>
        </StaggerItem>
      ))}
    </Stagger>
  );
}

export function TopicsMarquee() {
  const items = [...analysis2026.reportedPkTopics, ...analysis2026.reportedPkTopics];
  return (
    <div className="relative overflow-hidden py-2 [mask-image:linear-gradient(90deg,transparent,black_10%,black_90%,transparent)]">
      <div className="animate-marquee flex w-max gap-3">
        {items.map((t, i) => (
          <span key={i} className="glass whitespace-nowrap rounded-full px-4 py-2 text-sm text-muted">
            <span className="mr-2 text-accent">✦</span>
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}

export function SubjectOrbitGrid() {
  return (
    <Stagger className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4" gap={0.04}>
      {pkSubjects.map((s) => (
        <StaggerItem key={s.id}>
          <Link href={`/syllabus/${s.id}`} className="group block">
            <Card hover className="flex items-center gap-3 p-4">
              <span
                className="grid h-10 w-10 shrink-0 place-items-center rounded-xl text-white shadow-lg transition-transform group-hover:scale-110 group-hover:rotate-3"
                style={{ background: s.color, boxShadow: `0 10px 24px -10px ${s.color}` }}
              >
                <Icon name={s.icon} size={18} />
              </span>
              <span className="min-w-0">
                <span className="block truncate text-sm font-semibold">{s.short}</span>
                <span className="block text-xs text-muted">~{s.expectedQs} Qs in Mains</span>
              </span>
            </Card>
          </Link>
        </StaggerItem>
      ))}
    </Stagger>
  );
}
