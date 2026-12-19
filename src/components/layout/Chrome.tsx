"use client";

import Link from "next/link";
import { motion, useScroll, useSpring } from "framer-motion";
import { primaryLinks, moreLinks } from "./Navbar";

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });
  return (
    <motion.div
      className="fixed inset-x-0 top-0 z-[80] h-[2px] origin-left bg-gradient-to-r from-violet-500 via-fuchsia-500 to-cyan-400"
      style={{ scaleX }}
    />
  );
}

export function AuroraBackground() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="grid-bg absolute inset-0" />
      <div className="animate-float absolute -left-40 -top-40 h-[520px] w-[520px] rounded-full bg-violet-600/25 blur-[120px] dark:bg-violet-600/30" />
      <div
        className="animate-float absolute -right-32 top-24 h-[460px] w-[460px] rounded-full bg-cyan-400/20 blur-[120px] dark:bg-cyan-500/20"
        style={{ animationDelay: "-6s" }}
      />
      <div
        className="animate-float absolute bottom-[-200px] left-1/3 h-[520px] w-[520px] rounded-full bg-fuchsia-500/15 blur-[140px] dark:bg-fuchsia-600/20"
        style={{ animationDelay: "-12s" }}
      />
    </div>
  );
}

export function Footer() {
  return (
    <footer className="relative mt-24 border-t border-line">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <div className="font-display text-lg font-semibold">
            IT Officer <span className="text-gradient">Prep</span>
          </div>
          <p className="mt-3 max-w-sm text-sm text-muted">
            A free, self-contained study companion for the IBPS SO IT Officer exam. Your progress stays in this browser; nothing is sent
            anywhere.
          </p>
          <p className="mt-4 text-xs text-faint">
            Not affiliated with IBPS. Exam facts come from the 2026 official notice and public exam analyses; always confirm with the
            latest notification on ibps.in.
          </p>
        </div>
        <div>
          <div className="mb-3 text-xs font-semibold uppercase tracking-widest text-faint">Study</div>
          <ul className="space-y-2 text-sm">
            {primaryLinks.map((l) => (
              <li key={l.href}>
                <Link className="text-muted transition-colors hover:text-fg" href={l.href}>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <div className="mb-3 text-xs font-semibold uppercase tracking-widest text-faint">More</div>
          <ul className="space-y-2 text-sm">
            {moreLinks.map((l) => (
              <li key={l.href}>
                <Link className="text-muted transition-colors hover:text-fg" href={l.href}>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
