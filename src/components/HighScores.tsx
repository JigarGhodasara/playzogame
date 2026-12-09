"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { readBest } from "@/lib/scores";

export default function HighScores({ games }: { games: { slug: string; name: string }[] }) {
  const [rows, setRows] = useState<{ slug: string; name: string; score: number }[]>([]);

  useEffect(() => {
    const update = () => {
      const best = readBest();
      setRows(
        games
          .filter((g) => best[g.slug] > 0)
          .map((g) => ({ ...g, score: best[g.slug] }))
      );
    };
    update();
    window.addEventListener("pageshow", update);
    return () => window.removeEventListener("pageshow", update);
  }, [games]);

  if (rows.length === 0) return null;

  return (
    <div className="max-w-[1200px] mx-auto mb-8" style={{ padding: "0 max(16px, env(safe-area-inset-left, 0px))" }}>
      <h2 className="text-[1.1rem] font-black uppercase mb-3" style={{ letterSpacing: "0.06em" }}>
        YOUR HIGH SCORES
      </h2>
      <div className="flex flex-wrap gap-2.5">
        {rows.map((r) => (
          <Link
            key={r.slug}
            href={`/game/${r.slug}#play`}
            className="no-underline flex items-center gap-2 pl-4 pr-1.5 py-1.5 rounded-full text-[0.75rem] font-extrabold uppercase"
            style={{ background: "var(--card)", border: "1.5px solid var(--border)", color: "var(--fg)", letterSpacing: "0.04em" }}
          >
            {r.name.toUpperCase()}
            <span className="px-2.5 py-0.5 rounded-full text-white" style={{ background: "var(--accent)" }}>
              {r.score.toLocaleString("en-US")}
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
