"use client";

import { useSyncExternalStore } from "react";
import type { AppState, MockEntry, QuizRecord, TopicProgress, TopicStatus } from "./types";
import { todayKey } from "./utils";

const KEY = "ibps-so-it-prep:v1";

export const DEFAULT_EXAM_DATE = "2027-08-28";

export const defaultState: AppState = {
  version: 1,
  name: "",
  examDate: DEFAULT_EXAM_DATE,
  dailyGoal: 40,
  topics: {},
  mocks: [],
  quizzes: [],
  mistakes: [],
  bookmarks: [],
  activity: {},
  plan: {},
  notes: {},
  flashKnown: [],
};

let state: AppState = defaultState;
let loaded = false;
const listeners = new Set<() => void>();

function load() {
  if (loaded || typeof window === "undefined") return;
  loaded = true;
  try {
    const raw = window.localStorage.getItem(KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<AppState>;
      state = { ...defaultState, ...parsed };
    }
  } catch {
    state = defaultState;
  }
}

function persist() {
  try {
    window.localStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    /* storage full or blocked: keep working in memory */
  }
}

function emit() {
  listeners.forEach((l) => l());
}

function subscribe(listener: () => void) {
  load();
  listeners.add(listener);
  const onStorage = (e: StorageEvent) => {
    if (e.key === KEY) {
      loaded = false;
      load();
      emit();
    }
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

function getSnapshot() {
  load();
  return state;
}

function getServerSnapshot() {
  return defaultState;
}

export function useAppState(): AppState {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

/** True after the first client render, so pages can avoid flashing empty data. */
export function useHydrated(): boolean {
  return useSyncExternalStore(
    noopSubscribe,
    () => true,
    () => false,
  );
}

function noopSubscribe() {
  return () => {};
}

let nowCache: Date | null = null;
function minuteSubscribe(cb: () => void) {
  const id = setInterval(() => {
    nowCache = new Date();
    cb();
  }, 60000);
  return () => clearInterval(id);
}
function getNow() {
  if (!nowCache || Date.now() - nowCache.getTime() > 60000) nowCache = new Date();
  return nowCache;
}

/** Current time on the client (refreshed each minute), null during server prerender. */
export function useNow(): Date | null {
  return useSyncExternalStore(minuteSubscribe, getNow, () => null);
}

export function setState(updater: (s: AppState) => AppState, countActivity = false) {
  load();
  let next = updater(state);
  if (countActivity) {
    const k = todayKey();
    next = { ...next, activity: { ...next.activity, [k]: (next.activity[k] ?? 0) + 1 } };
  }
  state = next;
  persist();
  emit();
}

const blankTopic = (): TopicProgress => ({
  status: "todo",
  confidence: 0,
  revisions: 0,
  updatedAt: new Date().toISOString(),
});

export const actions = {
  setTopicStatus(id: string, status: TopicStatus) {
    setState(
      (s) => ({
        ...s,
        topics: {
          ...s.topics,
          [id]: { ...(s.topics[id] ?? blankTopic()), status, updatedAt: new Date().toISOString() },
        },
      }),
      true,
    );
  },
  cycleTopic(id: string) {
    const cur = state.topics[id]?.status ?? "todo";
    const next: TopicStatus = cur === "todo" ? "doing" : cur === "doing" ? "done" : "todo";
    actions.setTopicStatus(id, next);
  },
  setConfidence(id: string, confidence: number) {
    setState(
      (s) => ({
        ...s,
        topics: {
          ...s.topics,
          [id]: { ...(s.topics[id] ?? blankTopic()), confidence, updatedAt: new Date().toISOString() },
        },
      }),
      true,
    );
  },
  addRevision(id: string) {
    setState(
      (s) => {
        const t = s.topics[id] ?? blankTopic();
        return {
          ...s,
          topics: {
            ...s.topics,
            [id]: { ...t, revisions: t.revisions + 1, updatedAt: new Date().toISOString() },
          },
        };
      },
      true,
    );
  },
  markSubject(ids: string[], status: TopicStatus) {
    setState(
      (s) => {
        const topics = { ...s.topics };
        for (const id of ids) {
          topics[id] = { ...(topics[id] ?? blankTopic()), status, updatedAt: new Date().toISOString() };
        }
        return { ...s, topics };
      },
      true,
    );
  },
  addMock(m: MockEntry) {
    setState((s) => ({ ...s, mocks: [...s.mocks, m] }), true);
  },
  removeMock(id: string) {
    setState((s) => ({ ...s, mocks: s.mocks.filter((m) => m.id !== id) }));
  },
  addQuiz(q: QuizRecord, wrongIds: string[], rightIds: string[]) {
    setState(
      (s) => {
        const mistakes = new Set(s.mistakes);
        wrongIds.forEach((id) => mistakes.add(id));
        rightIds.forEach((id) => mistakes.delete(id));
        return { ...s, quizzes: [...s.quizzes, q].slice(-200), mistakes: [...mistakes] };
      },
      true,
    );
  },
  toggleBookmark(id: string) {
    setState((s) => ({
      ...s,
      bookmarks: s.bookmarks.includes(id) ? s.bookmarks.filter((b) => b !== id) : [...s.bookmarks, id],
    }));
  },
  clearMistake(id: string) {
    setState((s) => ({ ...s, mistakes: s.mistakes.filter((m) => m !== id) }));
  },
  togglePlan(id: string) {
    setState((s) => ({ ...s, plan: { ...s.plan, [id]: !s.plan[id] } }), true);
  },
  setNote(id: string, text: string) {
    setState((s) => ({ ...s, notes: { ...s.notes, [id]: text } }));
  },
  setFlashKnown(id: string, known: boolean) {
    setState((s) => {
      const set = new Set(s.flashKnown);
      if (known) set.add(id);
      else set.delete(id);
      return { ...s, flashKnown: [...set] };
    }, true);
  },
  setProfile(p: { name?: string; examDate?: string; dailyGoal?: number }) {
    setState((s) => ({ ...s, ...p }));
  },
  importData(json: string): boolean {
    try {
      const parsed = JSON.parse(json) as Partial<AppState>;
      if (typeof parsed !== "object" || parsed === null || !("topics" in parsed)) return false;
      setState(() => ({ ...defaultState, ...parsed }));
      return true;
    } catch {
      return false;
    }
  },
  exportData(): string {
    return JSON.stringify(state, null, 2);
  },
  reset() {
    setState(() => defaultState);
  },
};
