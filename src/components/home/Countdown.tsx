"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { useAppState } from "@/lib/store";
import { formatDate, pad } from "@/lib/utils";

function diff(target: string, now: number) {
  const t = new Date(target + "T09:00:00+05:30").getTime();
  const ms = Math.max(0, t - now);
  return {
    days: Math.floor(ms / 86400000),
    hours: Math.floor((ms / 3600000) % 24),
    minutes: Math.floor((ms / 60000) % 60),
    seconds: Math.floor((ms / 1000) % 60),
  };
}

export function Countdown({ compact = false }: { compact?: boolean }) {
  const { examDate } = useAppState();
  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    const tick = () => setNow(Date.now());
    const first = setTimeout(tick, 0);
    const id = setInterval(tick, 1000);
    return () => {
      clearTimeout(first);
      clearInterval(id);
    };
  }, []);

  const d = now === null ? null : diff(examDate, now);
  const units: [string, number | null][] = [
    ["Days", d?.days ?? null],
    ["Hours", d?.hours ?? null],
    ["Mins", d?.minutes ?? null],
    ["Secs", d?.seconds ?? null],
  ];

  return (
    <div>
      <div className={compact ? "flex gap-2" : "flex gap-2 sm:gap-3"}>
        {units.map(([label, v]) => (
          <div
            key={label}
            className="glass relative min-w-[64px] overflow-hidden rounded-2xl px-3 py-3 text-center sm:min-w-[78px] sm:px-4"
          >
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/60 to-transparent" />
            <motion.div
              key={`${label}-${v}`}
              initial={{ y: label === "Secs" ? -10 : 0, opacity: label === "Secs" ? 0.3 : 1 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.3 }}
              className="font-display text-2xl font-semibold tabular-nums sm:text-3xl"
            >
              {v === null ? "--" : label === "Days" ? v : pad(v)}
            </motion.div>
            <div className="mt-0.5 text-[10px] uppercase tracking-widest text-faint">{label}</div>
          </div>
        ))}
      </div>
      {!compact && (
        <p className="mt-3 text-xs text-faint">
          Counting to {formatDate(examDate, { day: "numeric", month: "long", year: "numeric" })}. Default is an estimate for Prelims 2027
          (late August); change it in the tracker once IBPS announces the date.
        </p>
      )}
    </div>
  );
}
