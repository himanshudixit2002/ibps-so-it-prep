import { clsx, type ClassValue } from "clsx";

export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}

export function slugify(s: string) {
  return s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export function pad(n: number) {
  return n.toString().padStart(2, "0");
}

export function dateKey(d: Date) {
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

export function todayKey() {
  return dateKey(new Date());
}

export function uid() {
  return Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4);
}

export function formatDate(iso: string, opts: Intl.DateTimeFormatOptions = { day: "numeric", month: "short", year: "numeric" }) {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString("en-IN", opts);
}

export function formatDuration(sec: number) {
  const m = Math.floor(sec / 60);
  const s = Math.round(sec % 60);
  return m > 0 ? `${m}m ${pad(s)}s` : `${s}s`;
}

export function pct(part: number, whole: number) {
  if (!whole) return 0;
  return Math.round((part / whole) * 100);
}

/** Fisher-Yates shuffle that returns a new array. Call only from event handlers or effects. */
export function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function streakFrom(activity: Record<string, number>, now: Date | null) {
  if (!now) return { current: 0, best: 0, activeDays: 0 };
  let current = 0;
  const d = new Date(now.getTime());
  if (!activity[dateKey(d)]) d.setDate(d.getDate() - 1);
  while (activity[dateKey(d)]) {
    current++;
    d.setDate(d.getDate() - 1);
  }
  const days = Object.keys(activity)
    .filter((k) => activity[k] > 0)
    .sort();
  let best = 0;
  let run = 0;
  let prev: Date | null = null;
  for (const k of days) {
    const cur = new Date(k + "T00:00:00");
    if (prev && (cur.getTime() - prev.getTime()) / 86400000 === 1) run++;
    else run = 1;
    best = Math.max(best, run);
    prev = cur;
  }
  return { current, best: Math.max(best, current), activeDays: days.length };
}

export function daysUntil(iso: string, nowMs: number) {
  const target = new Date(iso + "T09:00:00+05:30").getTime();
  return Math.ceil((target - nowMs) / 86400000);
}
