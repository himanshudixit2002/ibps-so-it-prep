"use client";

import Link from "next/link";
import { Play, Trash2 } from "lucide-react";
import { useState } from "react";
import { questionById } from "@/data/questions";
import { getSubject } from "@/data/syllabus";
import { actions, useAppState, useHydrated } from "@/lib/store";
import type { Question } from "@/lib/types";
import { shuffle } from "@/lib/utils";
import { Button, EmptyState, Segmented } from "@/components/ui/primitives";
import { ReviewItem, TestSession, type SessionSection } from "@/components/practice/TestSession";

export function MistakesView() {
  const { mistakes, bookmarks } = useAppState();
  const hydrated = useHydrated();
  const [tab, setTab] = useState<"mistakes" | "bookmarks">("mistakes");
  const [session, setSession] = useState<SessionSection[] | null>(null);

  const ids = hydrated ? (tab === "mistakes" ? mistakes : bookmarks) : [];
  const list = ids.map((id) => questionById.get(id)).filter(Boolean) as Question[];
  const bySubject = list.reduce<Record<string, number>>((a, q) => ((a[q.subject] = (a[q.subject] ?? 0) + 1), a), {});

  const start = () => {
    setSession([{ id: tab, name: tab, questions: shuffle(list), marksPerQ: 1 }]);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (session) {
    return <TestSession key={session[0].questions.map((q) => q.id).join()} title={tab === "mistakes" ? "Mistake book revision" : "Bookmarked questions"} mode="practice" sections={session} recordMode="mistakes" onExit={() => setSession(null)} />;
  }

  return (
    <div className="space-y-6 pb-10">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Segmented
          layoutId="mk-tab"
          value={tab}
          onChange={setTab}
          options={[
            { value: "mistakes", label: `Mistakes ${hydrated ? mistakes.length : 0}` },
            { value: "bookmarks", label: `Bookmarks ${hydrated ? bookmarks.length : 0}` },
          ]}
        />
        {list.length > 0 && (
          <Button onClick={start}>
            <Play size={15} /> Revise all {list.length}
          </Button>
        )}
      </div>
      {Object.keys(bySubject).length > 0 && (
        <div className="flex flex-wrap gap-2">
          {Object.entries(bySubject)
            .sort((a, b) => b[1] - a[1])
            .map(([s, n]) => (
              <span key={s} className="glass rounded-lg px-3 py-1 text-sm">
                <span style={{ color: getSubject(s)?.color }}>{getSubject(s)?.short}</span> <span className="text-muted">{n}</span>
              </span>
            ))}
        </div>
      )}
      {list.length === 0 ? (
        <EmptyState
          title={tab === "mistakes" ? "No mistakes saved" : "No bookmarks yet"}
          text={tab === "mistakes" ? "Questions you answer wrongly in any quiz land here. Answer them right later and they leave automatically." : "Tap the bookmark icon on any question to save it here."}
          action={
            <Link href="/practice" className="text-sm font-medium text-accent hover:underline">
              Go to practice
            </Link>
          }
        />
      ) : (
        <div className="space-y-3">
          {list.map((q) => (
            <div key={q.id} className="relative">
              <ReviewItem q={q} bookmarked={bookmarks.includes(q.id)} />
              {tab === "mistakes" && (
                <button type="button" onClick={() => actions.clearMistake(q.id)} className="absolute bottom-4 right-4 flex items-center gap-1 text-xs text-faint hover:text-danger">
                  <Trash2 size={13} /> Remove
                </button>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
