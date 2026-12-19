"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import { useRef } from "react";
import { ButtonLink } from "@/components/ui/primitives";
import { Countdown } from "./Countdown";

const words = ["Crack", "IBPS", "SO", "IT", "Officer"];

export function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section ref={ref} className="relative grid items-center gap-12 pb-16 pt-10 sm:pt-20 lg:grid-cols-[1.15fr_1fr]">
      <motion.div style={{ y, opacity }}>
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6 inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-1.5 text-xs font-medium text-muted backdrop-blur"
        >
          <Sparkles size={13} className="text-accent" />
          Updated for the new 2026 pattern: IT now counts in Prelims too
        </motion.div>
        <h1 className="font-display text-4xl font-semibold leading-[1.05] sm:text-6xl lg:text-7xl">
          {words.map((w, i) => (
            <motion.span
              key={w}
              className={`mr-3 inline-block ${i >= 1 ? "text-gradient" : ""}`}
              initial={{ opacity: 0, y: 40, rotateX: -60, filter: "blur(8px)" }}
              animate={{ opacity: 1, y: 0, rotateX: 0, filter: "blur(0px)" }}
              transition={{ duration: 0.7, delay: 0.08 * i, ease: [0.2, 0.8, 0.2, 1] }}
            >
              {w}
            </motion.span>
          ))}
        </h1>
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="mt-6 max-w-xl text-lg text-muted"
        >
          Syllabus with priorities and difficulty, 360+ practice questions with explanations, full timed mock tests, the topics 2026
          actually asked, and a tracker that shows exactly where you stand.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.65, duration: 0.6 }}
          className="mt-8 flex flex-wrap gap-3"
        >
          <ButtonLink href="/practice">
            Start practising <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
          </ButtonLink>
          <ButtonLink href="/syllabus" variant="ghost">
            Explore the syllabus
          </ButtonLink>
        </motion.div>
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8 }} className="mt-10">
          <div className="mb-3 text-xs font-semibold uppercase tracking-widest text-faint">Expected Prelims 2027</div>
          <Countdown />
        </motion.div>
      </motion.div>

      <HeroVisual />
    </section>
  );
}

const orbit = [
  { label: "DBMS", c: "#8b5cf6" },
  { label: "Networks", c: "#06b6d4" },
  { label: "OS", c: "#f59e0b" },
  { label: "DSA", c: "#10b981" },
  { label: "OOP", c: "#ec4899" },
  { label: "Security", c: "#ef4444" },
  { label: "Cloud", c: "#14b8a6" },
  { label: "COA", c: "#f97316" },
];

function HeroVisual() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.9, delay: 0.2 }}
      className="relative mx-auto aspect-square w-full max-w-[460px]"
    >
      <div className="absolute inset-[12%] rounded-full border border-line" />
      <div className="absolute inset-[26%] rounded-full border border-dashed border-line-strong" />
      <div className="absolute inset-0 animate-spin-slow" style={{ animationDuration: "60s" }}>
        {orbit.map((o, i) => {
          const angle = (i / orbit.length) * Math.PI * 2;
          const x = 50 + 38 * Math.cos(angle);
          const y = 50 + 38 * Math.sin(angle);
          return (
            <div key={o.label} className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left: `${x}%`, top: `${y}%` }}>
              <div className="animate-spin-slow" style={{ animationDuration: "60s", animationDirection: "reverse" }}>
                <motion.div
                  whileHover={{ scale: 1.15 }}
                  className="glass rounded-xl px-3 py-1.5 text-xs font-semibold shadow-lg"
                  style={{ boxShadow: `0 10px 30px -10px ${o.c}` }}
                >
                  <span className="mr-1.5 inline-block h-2 w-2 rounded-full" style={{ background: o.c }} />
                  {o.label}
                </motion.div>
              </div>
            </div>
          );
        })}
      </div>
      <div className="absolute inset-[30%] grid place-items-center rounded-full bg-gradient-to-br from-violet-600/30 via-fuchsia-500/20 to-cyan-400/30 blur-2xl" />
      <div className="absolute inset-[32%] grid place-items-center rounded-full border border-line-strong bg-surface-solid/80 text-center shadow-2xl backdrop-blur">
        <div>
          <div className="font-display text-4xl font-bold text-gradient">225</div>
          <div className="text-[11px] uppercase tracking-widest text-faint">Mains marks</div>
          <div className="mt-1 text-xs text-muted">100 from IT</div>
        </div>
      </div>
    </motion.div>
  );
}
