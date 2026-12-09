"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { SCORE_SELECTORS, readBest } from "@/lib/scores";

export const DAILY_KEY = "pz_daily";

type DailyGame = { slug: string; name: string; img: string };
type DailyState = { last: string; streak: number; best: number };

function dateKey(d: Date) {
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${d.getFullYear()}-${m}-${day}`;
}

/** Index of today's game. 17 shares no factor with the game count, so every game gets a turn before any repeats. */
export function dailyIndex(count: number, d: Date = new Date()) {
  const dayNumber = Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 86400000);
  return (dayNumber * 17 + 3) % count;
}

function readState(): DailyState {
  try {
    const s = JSON.parse(localStorage.getItem(DAILY_KEY) || "null");
    if (s && typeof s.last === "string" && typeof s.streak === "number") {
      return { last: s.last, streak: s.streak, best: typeof s.best === "number" ? s.best : s.streak };
    }
  } catch {}
  return { last: "", streak: 0, best: 0 };
}

/** Streak as it stands today: it is lost once a whole day is missed. */
function liveStreak(s: DailyState, now: Date) {
  const yesterday = new Date(now.getFullYear(), now.getMonth(), now.getDate() - 1);
  return s.last === dateKey(now) || s.last === dateKey(yesterday) ? s.streak : 0;
}

/** Call when a game is opened. Counts it if it is today's challenge and not counted yet. */
export function markDailyPlayed(slug: string, allSlugs: string[]) {
  try {
    const now = new Date();
    if (allSlugs[dailyIndex(allSlugs.length, now)] !== slug) return;
    const s = readState();
    const today = dateKey(now);
    if (s.last === today) return;
    const streak = liveStreak(s, now) + 1;
    localStorage.setItem(DAILY_KEY, JSON.stringify({ last: today, streak, best: Math.max(s.best, streak) }));
  } catch {}
}

function timeLeft(now: Date) {
  const midnight = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
  const mins = Math.max(1, Math.ceil((midnight.getTime() - now.getTime()) / 60000));
  const h = Math.floor(mins / 60);
  return h > 0 ? `${h}H ${mins % 60}M` : `${mins}M`;
}

export default function DailyChallenge({ games }: { games: DailyGame[] }) {
  const [view, setView] = useState<{ game: DailyGame; done: boolean; streak: number; best: number; left: string; score: number | null } | null>(null);

  useEffect(() => {
    const update = () => {
      const now = new Date();
      const s = readState();
      const game = games[dailyIndex(games.length, now)];
      setView({
        game,
        score: game.slug in SCORE_SELECTORS ? readBest()[game.slug] || 0 : null,
        done: s.last === dateKey(now),
        streak: liveStreak(s, now),
        best: s.best,
        left: timeLeft(now),
      });
    };
    update();
    const id = setInterval(update, 60000);
    window.addEventListener("pageshow", update);
    return () => {
      clearInterval(id);
      window.removeEventListener("pageshow", update);
    };
  }, [games]);

  return (
    <div className="max-w-[1200px] mx-auto mb-8" style={{ padding: "0 max(16px, env(safe-area-inset-left, 0px))" }}>
      <div
        className="rounded-[var(--radius)] flex items-center gap-4 p-3 sm:p-4"
        style={{
          minHeight: 132,
          background: "var(--card)",
          border: "1.5px solid var(--accent)",
          boxShadow: "var(--shadow-hover)",
        }}
      >
        {view && (
          <>
            <Link
              href={`/game/${view.game.slug}#play`}
              className="relative shrink-0 w-[104px] h-[104px] sm:w-[120px] sm:h-[120px] rounded-xl overflow-hidden block"
            >
              <Image src={view.game.img} alt={`${view.game.name} - today's daily challenge`} fill className="object-cover" sizes="120px" />
            </Link>
            <div className="flex-1 min-w-0 flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
              <div className="flex-1 min-w-0">
                <p className="text-[0.7rem] font-extrabold uppercase" style={{ color: "var(--accent)", letterSpacing: "0.1em" }}>
                  DAILY CHALLENGE
                </p>
                <h2 className="text-[1.15rem] sm:text-[1.25rem] font-black uppercase leading-tight" style={{ letterSpacing: "0.04em" }}>
                  {view.game.name.toUpperCase()}
                </h2>
                <p className="text-[0.72rem] font-bold uppercase mt-0.5" style={{ color: "var(--fg-muted)", letterSpacing: "0.05em" }}>
                  {view.streak > 0 ? `🔥 ${view.streak} DAY STREAK` : "PLAY TODAY TO START A STREAK"}
                  {view.best > view.streak ? ` · BEST ${view.best}` : ""}
                </p>
                {view.score !== null && (
                  <p className="text-[0.72rem] font-extrabold uppercase mt-0.5" style={{ color: "var(--accent)", letterSpacing: "0.05em" }}>
                    {view.score > 0 ? `BEAT YOUR BEST: ${view.score.toLocaleString("en-US")}` : "SET YOUR FIRST HIGH SCORE"}
                  </p>
                )}
                <p className="text-[0.68rem] font-semibold uppercase mt-0.5" style={{ color: "var(--fg-muted)", letterSpacing: "0.05em" }}>
                  NEW GAME IN {view.left}
                </p>
              </div>
              <Link
                href={`/game/${view.game.slug}#play`}
                className="no-underline self-start sm:self-center flex items-center gap-1.5 px-5 py-2 rounded-full text-[0.78rem] font-extrabold uppercase whitespace-nowrap"
                style={
                  view.done
                    ? { border: "1.5px solid var(--accent)", color: "var(--accent)", letterSpacing: "0.08em" }
                    : { background: "var(--accent)", color: "#fff", letterSpacing: "0.08em" }
                }
              >
                {view.done ? "✓ DONE · REPLAY" : "PLAY NOW"}
              </Link>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
