import { games } from "@/lib/games";
import { categories } from "@/lib/categories";
import GameCard from "@/components/GameCard";
import InstallButton from "@/components/InstallButton";
import ContinuePlaying from "@/components/ContinuePlaying";
import DailyChallenge from "@/components/DailyChallenge";
import HighScores from "@/components/HighScores";
import { SCORE_SELECTORS } from "@/lib/scores";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";

export const metadata: Metadata = {
  alternates: { canonical: "https://www.playzogame.com" },
};

const FEATURED_SLUGS = ["solitaire", "sudoku", "2048", "chess"];

export default function Home() {
  const featured = FEATURED_SLUGS.map((s) => games.find((g) => g.slug === s)).filter((g) => g !== undefined);

  return (
    <>
      <div className="text-center" style={{ padding: "32px max(16px, env(safe-area-inset-left, 0px)) 20px" }}>
        <h1
          className="text-[2.6rem] font-black leading-tight"
          style={{ fontFamily: "'Nunito', sans-serif", letterSpacing: "0.06em" }}
        >
          PLAY{" "}
          <span
            className="italic"
            style={{
              background: "var(--gradient)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            UNLIMITED.
          </span>{" "}
          ANYTIME.
        </h1>
        <p
          className="mt-2 text-[0.88rem] font-semibold uppercase"
          style={{ color: "var(--fg-muted)", letterSpacing: "0.06em" }}
        >
          30 FREE GAMES — TAP ANY GAME TO PLAY INSTANTLY. NO DOWNLOADS, NO SIGNUPS.
        </p>
        <div>
          <InstallButton />
        </div>
      </div>

      <DailyChallenge games={games.map((g) => ({ slug: g.slug, name: g.name, img: g.img }))} />

      <ContinuePlaying games={games.map((g) => ({ ...g, desc: [] }))} />

      <HighScores games={games.filter((g) => g.slug in SCORE_SELECTORS).map((g) => ({ slug: g.slug, name: g.name }))} />

      {/* Featured */}
      <div className="max-w-[1200px] mx-auto mb-8" style={{ padding: "0 max(16px, env(safe-area-inset-left, 0px))" }}>
        <h2 className="text-[1.1rem] font-black uppercase mb-3" style={{ letterSpacing: "0.06em" }}>
          POPULAR GAMES
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {featured.map((g) => (
            <Link
              key={g.id}
              href={`/game/${g.slug}#play`}
              className="block no-underline rounded-[var(--radius)] overflow-hidden relative transition-all duration-200 hover:translate-y-[-5px]"
              style={{ border: "1px solid var(--border)", boxShadow: "var(--shadow-hover)" }}
            >
              <div className="aspect-[4/5] relative">
                <Image
                  src={g.img}
                  alt={`Play ${g.name} Online Free - PlayzoGame`}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 50vw, 25vw"
                  priority
                />
                <div
                  className="absolute inset-x-0 bottom-0 flex flex-col items-center gap-2 p-3 pt-10"
                  style={{ background: "linear-gradient(to top, rgba(17,10,31,0.92), rgba(17,10,31,0))" }}
                >
                  <span className="text-[0.95rem] font-black uppercase text-white" style={{ letterSpacing: "0.04em" }}>
                    {g.name.toUpperCase()}
                  </span>
                  <span
                    className="flex items-center gap-1.5 px-5 py-1.5 rounded-full text-[0.78rem] font-extrabold uppercase text-white"
                    style={{ background: "var(--accent)", letterSpacing: "0.08em" }}
                  >
                    <svg viewBox="0 0 24 24" className="w-3.5 h-3.5" fill="white" aria-hidden="true">
                      <polygon points="6,3 20,12 6,21" />
                    </svg>
                    PLAY NOW
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Categories */}
      <div className="max-w-[1200px] mx-auto mb-6" style={{ padding: "0 max(16px, env(safe-area-inset-left, 0px))" }}>
        <div className="flex flex-wrap justify-center gap-2.5">
          {categories.map((c) => (
            <Link
              key={c.slug}
              href={`/category/${c.slug}`}
              className="no-underline px-4 py-1.5 rounded-full text-[0.75rem] font-bold uppercase transition-all duration-200 hover:translate-y-[-1px] hover:text-[var(--accent)] hover:border-[var(--accent)]"
              style={{ border: "1.5px solid var(--border)", color: "var(--fg-muted)", letterSpacing: "0.04em" }}
            >
              {c.name.toUpperCase()}
            </Link>
          ))}
        </div>
      </div>

      <div className="max-w-[1200px] mx-auto" style={{ padding: "0 max(16px, env(safe-area-inset-left, 0px)) 48px" }}>
        <h2 className="text-[1.1rem] font-black uppercase mb-3" style={{ letterSpacing: "0.06em" }}>
          ALL GAMES
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
          {games.map((g, i) => (
            <GameCard key={g.id} game={g} index={i + 4} />
          ))}
        </div>
      </div>
    </>
  );
}
