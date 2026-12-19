"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Check, RotateCcw, Shuffle, X } from "lucide-react";
import { useCallback, useEffect, useMemo, useState } from "react";
import { flashcards } from "@/data/flashcards";
import { getSubject } from "@/data/syllabus";
import { actions, useAppState, useHydrated } from "@/lib/store";
import { cn, pct, shuffle } from "@/lib/utils";
import { Button, Card, ProgressBar } from "@/components/ui/primitives";

export function FlashcardsView() {
  const { flashKnown } = useAppState();
  const hydrated = useHydrated();
  const known = useMemo(() => new Set(hydrated ? flashKnown : []), [flashKnown, hydrated]);
  const [subject, setSubject] = useState("all");
  const [onlyUnknown, setOnlyUnknown] = useState(false);
  const [order, setOrder] = useState<string[] | null>(null);
  const [idx, setIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [dir, setDir] = useState(1);

  const subjectIds = [...new Set(flashcards.map((f) => f.subject))];
  const deck = useMemo(() => {
    let d = flashcards.filter((f) => subject === "all" || f.subject === subject);
    if (onlyUnknown) d = d.filter((f) => !known.has(f.id));
    if (order) d = order.map((id) => d.find((f) => f.id === id)).filter(Boolean) as typeof d;
    return d;
  }, [subject, onlyUnknown, known, order]);

  const card = deck[Math.min(idx, Math.max(0, deck.length - 1))];
  const move = useCallback(
    (d: number) => {
      if (!deck.length) return;
      setDir(d);
      setFlipped(false);
      setIdx((i) => (i + d + deck.length) % deck.length);
    },
    [deck.length],
  );

  const mark = (k: boolean) => {
    if (!card) return;
    actions.setFlashKnown(card.id, k);
    if (!onlyUnknown || !k) move(1);
    else setFlipped(false);
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === " ") {
        e.preventDefault();
        setFlipped((f) => !f);
      } else if (e.key === "ArrowRight") move(1);
      else if (e.key === "ArrowLeft") move(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [move]);

  const knownCount = flashcards.filter((f) => known.has(f.id)).length;
  const subj = card ? getSubject(card.subject) : undefined;

  return (
    <div className="space-y-6 pb-10">
      <div className="flex flex-wrap items-center gap-2">
        {["all", ...subjectIds].map((s) => (
          <button
            key={s}
            type="button"
            onClick={() => {
              setSubject(s);
              setIdx(0);
              setOrder(null);
              setFlipped(false);
            }}
            className={cn("rounded-lg px-3 py-1.5 text-sm transition-colors", subject === s ? "bg-accent text-white" : "glass text-muted hover:text-fg")}
          >
            {s === "all" ? "All" : getSubject(s)?.short}
          </button>
        ))}
      </div>

      <div className="mx-auto max-w-2xl">
        <div className="mb-3 flex items-center justify-between text-sm text-muted">
          <span>
            Card {deck.length ? Math.min(idx, deck.length - 1) + 1 : 0} of {deck.length}
          </span>
          <span>
            {knownCount}/{flashcards.length} known
          </span>
        </div>
        <ProgressBar value={pct(knownCount, flashcards.length)} className="mb-6" />

        <div className="relative h-[300px] [perspective:1400px] sm:h-[320px]">
          <AnimatePresence mode="popLayout" custom={dir}>
            {card ? (
              <motion.div
                key={card.id}
                custom={dir}
                initial={{ opacity: 0, x: dir * 80, rotate: dir * 4 }}
                animate={{ opacity: 1, x: 0, rotate: 0 }}
                exit={{ opacity: 0, x: -dir * 80, rotate: -dir * 4 }}
                transition={{ duration: 0.3 }}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                onDragEnd={(_, info) => {
                  if (info.offset.x < -80) move(1);
                  else if (info.offset.x > 80) move(-1);
                }}
                className="absolute inset-0 cursor-pointer"
                onClick={() => setFlipped((f) => !f)}
              >
                <motion.div
                  animate={{ rotateY: flipped ? 180 : 0 }}
                  transition={{ duration: 0.55, ease: [0.2, 0.8, 0.2, 1] }}
                  className="relative h-full w-full [transform-style:preserve-3d]"
                >
                  <Card className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center [backface-visibility:hidden]">
                    <span className="mb-4 text-xs font-semibold uppercase tracking-widest" style={{ color: subj?.color }}>
                      {subj?.short}
                    </span>
                    <div className="font-display text-2xl font-semibold sm:text-3xl">{card.front}</div>
                    <div className="mt-6 text-xs text-faint">Tap or press space to flip · swipe for next</div>
                    {known.has(card.id) && <span className="absolute right-4 top-4 rounded-full bg-emerald-500/15 px-2 py-0.5 text-xs text-emerald-500">Known</span>}
                  </Card>
                  <Card className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-violet-600/25 to-cyan-500/15 p-8 text-center [backface-visibility:hidden] [transform:rotateY(180deg)]">
                    <span className="mb-4 text-xs font-semibold uppercase tracking-widest text-faint">Answer</span>
                    <div className="text-lg font-medium sm:text-xl">{card.back}</div>
                  </Card>
                </motion.div>
              </motion.div>
            ) : (
              <motion.div key="empty" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0">
                <Card className="grid h-full place-items-center p-8 text-center">
                  <div>
                    <div className="font-display text-xl font-semibold">All known here 🎉</div>
                    <p className="mt-2 text-sm text-muted">Switch off &quot;only unknown&quot; to review everything again.</p>
                  </div>
                </Card>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
          <Button variant="ghost" onClick={() => move(-1)} title="Previous">
            <ArrowLeft size={16} />
          </Button>
          <Button variant="danger" onClick={() => mark(false)}>
            <X size={15} /> Still learning
          </Button>
          <Button onClick={() => mark(true)}>
            <Check size={15} /> I know it
          </Button>
          <Button variant="ghost" onClick={() => move(1)} title="Next">
            <ArrowRight size={16} />
          </Button>
        </div>
        <div className="mt-4 flex flex-wrap justify-center gap-2">
          <Button
            variant="soft"
            onClick={() => {
              setOrder(shuffle(flashcards.map((f) => f.id)));
              setIdx(0);
              setFlipped(false);
            }}
          >
            <Shuffle size={14} /> Shuffle
          </Button>
          <Button variant="soft" onClick={() => setOnlyUnknown((o) => !o)} className={onlyUnknown ? "ring-1 ring-accent" : ""}>
            {onlyUnknown ? "Showing only unknown" : "Only unknown"}
          </Button>
          <Button
            variant="soft"
            onClick={() => {
              setOrder(null);
              setIdx(0);
              setFlipped(false);
            }}
          >
            <RotateCcw size={14} /> Reset order
          </Button>
        </div>
      </div>
    </div>
  );
}
