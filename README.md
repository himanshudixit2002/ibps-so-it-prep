# IBPS SO IT Officer Prep

A complete, animated study companion for the **IBPS SO IT Officer (Scale I)** exam, built with Next.js and TypeScript. It covers the new 2026 pattern, where Professional Knowledge (IT) is tested in both Prelims and Mains.

## What's inside

| Page | What it does |
| --- | --- |
| **Home** | Countdown to the expected Prelims, pattern at a glance, progress snapshot, 2026 topics |
| **Exam guide** | Stages, Prelims and Mains pattern, marking rules, a negative-marking score calculator, eligibility, dates, pay, banks |
| **Syllabus** | 17 subjects and 114 topics with priority, difficulty, subtopics, tips and "asked in 2026" tags; search and filters; mark status and confidence |
| **Subject pages** | One page per subject with topics, personal notes, cheat sheets, flashcards and a quick quiz |
| **Practice** | 360+ original MCQs with explanations; pick subjects, difficulty and size; practice or timed mode |
| **Mock tests** | Full Prelims (4 sections, 20 min each), Mains PK paper (50 Qs, 40 min) and sectionals, with sectional timers and negative marking |
| **Tracker** | Syllabus and IT progress rings, streaks, activity heatmap, skill radar, mock score log with charts, quiz accuracy trends, focus list, backup and restore |
| **Previous year topics** | 2026 Prelims PK distribution, every recalled topic and recurring themes across cycles |
| **Study plan** | Six phases from now to the interview with weekly checklists and a daily routine |
| **Revision notes** | Cheat sheets: ports, OSI, IP classes, normal forms, joins, scheduling, page replacement, sorting, crypto, payments |
| **Flashcards** | Flip cards with swipe, shuffle and "known" tracking |
| **Cutoffs** | Prelims and Mains cutoffs 2020 to 2025 by category, plus vacancy trend |
| **Strategy** | Section-wise approach, the maths of guessing, exam-day checklist, interview questions |
| **Descriptive English** | Letter and essay formats, likely topics, a model essay, phrase bank and a timed typing pad |
| **Mistake book** | Every wrong answer and bookmark, ready to revise |
| **Checklist** | Every topic on one printable page |

All progress is stored in the browser's `localStorage`. There is no backend and no sign-up. Use **Tracker > Backup** to export or import your data.

## Tech

- Next.js 16 (App Router) with TypeScript
- Tailwind CSS 4
- Framer Motion for animation
- Recharts for charts
- Lucide icons

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

```bash
npm run build   # production build
npm start       # serve the build
npm run lint
```

## Project structure

```
src/
  app/                  routes (one folder per page)
  components/
    layout/             navbar, mobile tab bar, theme, background, footer
    ui/                 shared building blocks (cards, badges, rings, segmented control)
    practice/           test engine, practice builder, mock launcher
    syllabus/           syllabus explorer, topic rows, subject detail
    tracker/            dashboard, heatmap, mock log
    charts/             chart wrappers
    pages/              page-level views
  data/
    exam.ts             pattern, eligibility, dates, pay, cutoffs, 2026 analysis
    syllabus.ts         sections, subjects, topics
    questions/          question banks by subject
    notes.ts, flashcards.ts, plan.ts, strategy.ts, descriptive.ts, pyq.ts
  lib/                  store (localStorage), progress maths, types, helpers
```

To add questions, append to the right file in `src/data/questions/`. Each entry is `[question, options, answerIndex, explanation, difficulty, topicSlug, askedIn2026]`.

## Sources and accuracy

- Pattern, eligibility, marking and fee: the official IBPS CRP SPL-XVI (2026) notification on [ibps.in](https://www.ibps.in).
- Dates, vacancies and cutoffs: compiled from public exam analyses (Oliveboard, Adda247, Career Power, Bankersadda).
- 2026 topics come from candidate recall, not official papers. All practice questions are original and written around those topics.
- 2027 dates are estimates from the usual yearly cycle.

Always check the latest official notification before applying. This project is not affiliated with IBPS.
