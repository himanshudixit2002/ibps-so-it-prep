"use client";

import { useMemo } from "react";
import { allTopics, subjects } from "@/data/syllabus";
import { useAppState, useNow } from "./store";
import { pct, streakFrom } from "./utils";

export function useProgress() {
  const state = useAppState();
  const now = useNow();
  return useMemo(() => {
    const total = allTopics.length;
    let done = 0;
    let doing = 0;
    let confSum = 0;
    let confCount = 0;
    for (const t of allTopics) {
      const p = state.topics[t.id];
      if (p?.status === "done") done++;
      else if (p?.status === "doing") doing++;
      if (p?.confidence) {
        confSum += p.confidence;
        confCount++;
      }
    }
    const bySubject = subjects.map((s) => {
      const ids = s.topics.map((t) => t.id);
      const d = ids.filter((id) => state.topics[id]?.status === "done").length;
      const g = ids.filter((id) => state.topics[id]?.status === "doing").length;
      const confs = ids.map((id) => state.topics[id]?.confidence ?? 0).filter(Boolean);
      return {
        id: s.id,
        name: s.short,
        color: s.color,
        section: s.section,
        total: ids.length,
        done: d,
        doing: g,
        percent: pct(d, ids.length),
        confidence: confs.length ? confs.reduce((a, b) => a + b, 0) / confs.length : 0,
      };
    });
    const pk = allTopics.filter((t) => t.section === "pk");
    const pkDone = pk.filter((t) => state.topics[t.id]?.status === "done").length;
    const highTopics = allTopics.filter((t) => t.importance === "high");
    const highDone = highTopics.filter((t) => state.topics[t.id]?.status === "done").length;

    const answered = state.quizzes.reduce((a, q) => a + q.total - q.skipped, 0);
    const correct = state.quizzes.reduce((a, q) => a + q.correct, 0);
    const streak = streakFrom(state.activity, now);

    return {
      state,
      total,
      done,
      doing,
      percent: pct(done, total),
      pkPercent: pct(pkDone, pk.length),
      highPercent: pct(highDone, highTopics.length),
      avgConfidence: confCount ? confSum / confCount : 0,
      bySubject,
      answered,
      correct,
      accuracy: pct(correct, answered),
      streak,
    };
  }, [state, now]);
}
