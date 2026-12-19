"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  BarChart3,
  BookMarked,
  CalendarRange,
  ChevronDown,
  FileQuestion,
  GraduationCap,
  History,
  Home,
  Layers,
  ListChecks,
  Menu,
  NotebookPen,
  PenLine,
  Sparkles,
  Target,
  Timer,
  TrendingUp,
  X,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { ThemeToggle } from "./ThemeToggle";

export const primaryLinks = [
  { href: "/", label: "Home", icon: Home },
  { href: "/exam", label: "Exam", icon: GraduationCap },
  { href: "/syllabus", label: "Syllabus", icon: Layers },
  { href: "/practice", label: "Practice", icon: FileQuestion },
  { href: "/mock", label: "Mock test", icon: Timer },
  { href: "/tracker", label: "Tracker", icon: BarChart3 },
];

export const moreLinks = [
  { href: "/pyq", label: "Previous year topics", icon: History, desc: "What 2026 asked, and themes that repeat" },
  { href: "/plan", label: "Study plan", icon: CalendarRange, desc: "Phase-wise plan to Prelims and Mains" },
  { href: "/notes", label: "Revision notes", icon: NotebookPen, desc: "Cheat sheets and tables for quick recall" },
  { href: "/flashcards", label: "Flashcards", icon: Sparkles, desc: "Flip cards to lock in facts" },
  { href: "/cutoffs", label: "Cutoffs & trends", icon: TrendingUp, desc: "Six years of cutoffs and vacancies" },
  { href: "/strategy", label: "Strategy", icon: Target, desc: "Section plans, guessing maths, interview" },
  { href: "/descriptive", label: "Descriptive English", icon: PenLine, desc: "Letter and essay formats, topics" },
  { href: "/mistakes", label: "Mistake book", icon: BookMarked, desc: "Questions you got wrong or saved" },
  { href: "/checklist", label: "Topic checklist", icon: ListChecks, desc: "Every topic on one page" },
];

function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname.startsWith(href);
}

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [more, setMore] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const moreRef = useRef<HTMLDivElement>(null);
  const [lastPath, setLastPath] = useState(pathname);

  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
    setMore(false);
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!more) return;
    const onDown = (e: MouseEvent) => {
      if (moreRef.current && !moreRef.current.contains(e.target as Node)) setMore(false);
    };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, [more]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header className={cn("sticky top-0 z-50 transition-all duration-300", scrolled ? "py-2" : "py-3")}>
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <nav
            className={cn(
              "flex items-center justify-between gap-3 rounded-2xl px-3 py-2 transition-all duration-300",
              scrolled ? "glass ring-glow" : "border border-transparent",
            )}
          >
            <Link href="/" className="group flex items-center gap-2.5">
              <span className="relative grid h-9 w-9 place-items-center overflow-hidden rounded-xl bg-gradient-to-br from-violet-600 via-fuchsia-500 to-cyan-400 font-display text-sm font-bold text-white shadow-lg shadow-violet-500/30">
                <span className="absolute inset-0 animate-spin-slow bg-[conic-gradient(from_0deg,transparent,rgba(255,255,255,0.35),transparent)] opacity-60" />
                <span className="relative">SO</span>
              </span>
              <span className="leading-tight">
                <span className="block font-display text-sm font-semibold">IT Officer Prep</span>
                <span className="block text-[10px] uppercase tracking-widest text-faint">IBPS SO 2027</span>
              </span>
            </Link>

            <div className="hidden items-center gap-1 lg:flex">
              {primaryLinks.map((l) => {
                const active = isActive(pathname, l.href);
                return (
                  <Link
                    key={l.href}
                    href={l.href}
                    className={cn("relative rounded-lg px-3 py-1.5 text-sm font-medium transition-colors", active ? "text-fg" : "text-muted hover:text-fg")}
                  >
                    {active && (
                      <motion.span
                        layoutId="nav-active"
                        className="absolute inset-0 rounded-lg bg-surface-2 ring-1 ring-line-strong"
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      />
                    )}
                    <span className="relative">{l.label}</span>
                  </Link>
                );
              })}
              <div className="relative" ref={moreRef}>
                <button
                  type="button"
                  onClick={() => setMore((m) => !m)}
                  className={cn(
                    "flex items-center gap-1 rounded-lg px-3 py-1.5 text-sm font-medium transition-colors",
                    moreLinks.some((l) => isActive(pathname, l.href)) ? "text-fg" : "text-muted hover:text-fg",
                  )}
                  aria-expanded={more}
                >
                  More <ChevronDown size={14} className={cn("transition-transform", more && "rotate-180")} />
                </button>
                <AnimatePresence>
                  {more && (
                    <motion.div
                      initial={{ opacity: 0, y: 8, scale: 0.97 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 8, scale: 0.97 }}
                      transition={{ duration: 0.18 }}
                      className="absolute right-0 top-11 grid w-[560px] grid-cols-2 gap-1 rounded-2xl border border-line bg-surface-solid p-2 shadow-2xl shadow-black/30"
                    >
                      {moreLinks.map((l) => (
                        <Link
                          key={l.href}
                          href={l.href}
                          className={cn(
                            "flex gap-3 rounded-xl p-3 transition-colors hover:bg-surface-2",
                            isActive(pathname, l.href) && "bg-surface-2",
                          )}
                        >
                          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-gradient-to-br from-violet-500/20 to-cyan-500/20 text-accent">
                            <l.icon size={17} />
                          </span>
                          <span>
                            <span className="block text-sm font-medium">{l.label}</span>
                            <span className="block text-xs text-muted">{l.desc}</span>
                          </span>
                        </Link>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <ThemeToggle />
              <button
                type="button"
                aria-label="Open menu"
                onClick={() => setOpen(true)}
                className="glass grid h-9 w-9 place-items-center rounded-xl text-muted hover:text-fg lg:hidden"
              >
                <Menu size={18} />
              </button>
            </div>
          </nav>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              className="fixed inset-0 z-[60] bg-black/50 backdrop-blur-sm lg:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
            />
            <motion.aside
              className="fixed inset-y-0 right-0 z-[70] flex w-[86%] max-w-sm flex-col overflow-y-auto border-l border-line bg-surface-solid p-5 lg:hidden"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 320, damping: 34 }}
            >
              <div className="mb-6 flex items-center justify-between">
                <span className="font-display text-lg font-semibold">Menu</span>
                <button type="button" aria-label="Close menu" onClick={() => setOpen(false)} className="glass grid h-9 w-9 place-items-center rounded-xl">
                  <X size={18} />
                </button>
              </div>
              <div className="space-y-1">
                {[...primaryLinks, ...moreLinks].map((l, i) => (
                  <motion.div key={l.href} initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.03 * i }}>
                    <Link
                      href={l.href}
                      className={cn(
                        "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors",
                        isActive(pathname, l.href) ? "bg-surface-2 text-fg" : "text-muted hover:bg-surface-2 hover:text-fg",
                      )}
                    >
                      <l.icon size={17} className="text-accent" />
                      {l.label}
                    </Link>
                  </motion.div>
                ))}
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

const tabLinks = [
  { href: "/", label: "Home", icon: Home },
  { href: "/syllabus", label: "Syllabus", icon: Layers },
  { href: "/practice", label: "Practice", icon: FileQuestion },
  { href: "/mock", label: "Mock", icon: Timer },
  { href: "/tracker", label: "Tracker", icon: BarChart3 },
];

export function MobileTabBar() {
  const pathname = usePathname();
  return (
    <nav className="fixed inset-x-3 bottom-3 z-40 lg:hidden" aria-label="Quick navigation">
      <div className="glass ring-glow flex items-center justify-around rounded-2xl px-1 py-1.5">
        {tabLinks.map((l) => {
          const active = isActive(pathname, l.href);
          return (
            <Link key={l.href} href={l.href} className="relative flex flex-1 flex-col items-center gap-0.5 rounded-xl py-1.5 text-[10px] font-medium">
              {active && (
                <motion.span
                  layoutId="tab-active"
                  className="absolute inset-0 rounded-xl bg-gradient-to-br from-violet-600/25 to-cyan-500/20"
                  transition={{ type: "spring", stiffness: 420, damping: 34 }}
                />
              )}
              <l.icon size={18} className={cn("relative transition-colors", active ? "text-accent" : "text-faint")} />
              <span className={cn("relative", active ? "text-fg" : "text-faint")}>{l.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
