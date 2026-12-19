"use client";

import { motion } from "framer-motion";
import { useNow } from "@/lib/store";
import { cn, dateKey } from "@/lib/utils";

const WEEKS = 22;

export function Heatmap({ activity }: { activity: Record<string, number> }) {
  const now = useNow();
  const cells: { key: string; count: number; future: boolean }[][] = [];
  if (now) {
    const end = new Date(now);
    const start = new Date(end);
    start.setDate(end.getDate() - (WEEKS * 7 - 1) - end.getDay());
    const cur = new Date(start);
    for (let w = 0; w < WEEKS + 1; w++) {
      const col: { key: string; count: number; future: boolean }[] = [];
      for (let d = 0; d < 7; d++) {
        const k = dateKey(cur);
        col.push({ key: k, count: activity[k] ?? 0, future: cur > end });
        cur.setDate(cur.getDate() + 1);
      }
      cells.push(col);
    }
  }
  const level = (c: number) => (c === 0 ? 0 : c < 3 ? 1 : c < 8 ? 2 : c < 15 ? 3 : 4);
  const colors = ["bg-surface-2", "bg-violet-500/30", "bg-violet-500/55", "bg-violet-500/80", "bg-gradient-to-br from-violet-400 to-cyan-300"];

  return (
    <div>
      <div className="overflow-x-auto pb-2">
        <div className="flex min-w-max gap-[3px]">
          {now
            ? cells.map((col, wi) => (
                <div key={wi} className="flex flex-col gap-[3px]">
                  {col.map((c, di) => (
                    <motion.div
                      key={c.key}
                      initial={{ opacity: 0, scale: 0.4 }}
                      animate={{ opacity: c.future ? 0.15 : 1, scale: 1 }}
                      transition={{ delay: (wi * 7 + di) * 0.002 }}
                      title={`${c.key}: ${c.count} actions`}
                      className={cn("h-3 w-3 rounded-[3px] sm:h-3.5 sm:w-3.5", colors[level(c.count)])}
                    />
                  ))}
                </div>
              ))
            : Array.from({ length: WEEKS + 1 }).map((_, i) => (
                <div key={i} className="flex flex-col gap-[3px]">
                  {Array.from({ length: 7 }).map((__, j) => (
                    <div key={j} className="h-3 w-3 rounded-[3px] bg-surface-2 sm:h-3.5 sm:w-3.5" />
                  ))}
                </div>
              ))}
        </div>
      </div>
      <div className="mt-2 flex items-center justify-end gap-1.5 text-[11px] text-faint">
        Less
        {colors.map((c, i) => (
          <span key={i} className={cn("h-3 w-3 rounded-[3px]", c)} />
        ))}
        More
      </div>
    </div>
  );
}
