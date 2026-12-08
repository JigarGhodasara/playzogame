"use client";

import { useEffect, useState } from "react";
import GameCard from "@/components/GameCard";
import type { Game } from "@/lib/games";

export const RECENT_KEY = "pz_recent_games";

export function rememberGame(slug: string) {
  try {
    const prev: string[] = JSON.parse(localStorage.getItem(RECENT_KEY) || "[]");
    const next = [slug, ...prev.filter((s) => s !== slug)].slice(0, 5);
    localStorage.setItem(RECENT_KEY, JSON.stringify(next));
  } catch {}
}

export default function ContinuePlaying({ games }: { games: Game[] }) {
  const [recent, setRecent] = useState<Game[]>([]);

  useEffect(() => {
    try {
      const slugs: string[] = JSON.parse(localStorage.getItem(RECENT_KEY) || "[]");
      setRecent(slugs.map((s) => games.find((g) => g.slug === s)).filter((g): g is Game => g !== undefined));
    } catch {}
  }, [games]);

  if (recent.length === 0) return null;

  return (
    <div className="max-w-[1200px] mx-auto mb-8" style={{ padding: "0 max(16px, env(safe-area-inset-left, 0px))" }}>
      <h2 className="text-[1.1rem] font-black uppercase mb-3" style={{ letterSpacing: "0.06em" }}>
        CONTINUE PLAYING
      </h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
        {recent.map((g, i) => (
          <GameCard key={g.id} game={g} index={i + 10} />
        ))}
      </div>
    </div>
  );
}
