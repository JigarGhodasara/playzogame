"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import GameCard from "@/components/GameCard";
import { rememberGame } from "@/components/ContinuePlaying";
import { markDailyPlayed } from "@/components/DailyChallenge";
import { SCORE_SELECTORS, readBest, saveBest } from "@/lib/scores";

interface Game {
  id: number;
  name: string;
  slug: string;
  img: string;
  desc: string[];
  tags: string[];
}

interface Props {
  game: Game;
  relatedGames: Game[];
  otherGames: Game[];
  guide?: { steps: string[]; controls: string[] };
  categories: { name: string; slug: string }[];
  allSlugs: string[];
  faq?: { q: string; a: string }[];
}

export default function GameContent({ game, relatedGames, otherGames, guide, categories, allSlugs, faq = [] }: Props) {
  const [playing, setPlaying] = useState(false);
  const [best, setBest] = useState(0);
  const [newBest, setNewBest] = useState(false);
  const frameRef = useRef<HTMLIFrameElement>(null);
  const scoreSelector = SCORE_SELECTORS[game.slug];

  const plainDesc = game.desc[0].replace(/<[^>]*>/g, "");

  useEffect(() => {
    const openFromHash = () => {
      if (window.location.hash === "#play") setPlaying(true);
    };
    openFromHash();
    window.addEventListener("hashchange", openFromHash);
    return () => window.removeEventListener("hashchange", openFromHash);
  }, []);

  const closeGame = () => {
    setPlaying(false);
    if (window.location.hash === "#play") {
      history.replaceState(null, "", window.location.pathname);
    }
  };

  useEffect(() => {
    if (playing) {
      rememberGame(game.slug);
      markDailyPlayed(game.slug, allSlugs);
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [playing, game.slug, allSlugs]);

  // Read the live score out of the game while it is open and keep the player's best.
  useEffect(() => {
    if (!scoreSelector || !playing) return;
    const start = readBest()[game.slug] || 0;
    const id = setInterval(() => {
      let saved = start;
      try {
        const text = frameRef.current?.contentDocument?.querySelector(scoreSelector)?.textContent || "";
        const score = parseInt(text.replace(/[^0-9]/g, ""), 10);
        saved = Number.isFinite(score) && score > 0 ? saveBest(game.slug, score) : readBest()[game.slug] || 0;
      } catch {}
      setBest(saved);
      setNewBest(saved > start);
    }, 1000);
    return () => clearInterval(id);
  }, [playing, game.slug, scoreSelector]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "VideoGame",
            name: game.name,
            description: plainDesc,
            image: `https://www.playzogame.com${game.img}`,
            url: `https://www.playzogame.com/game/${game.slug}`,
            genre: game.tags.map((t) => t.toLowerCase()),
            gamePlatform: "Web Browser",
            applicationCategory: "Game",
            operatingSystem: "Any",
            offers: { "@type": "Offer", price: "0", priceCurrency: "USD", availability: "https://schema.org/InStock" },
            author: { "@type": "Organization", name: "PlayzoGame", url: "https://www.playzogame.com" },
          }),
        }}
      />

      {/* Fullscreen Game Overlay */}
      {playing && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 9999,
            background: "#0a0a0a",
            display: "flex",
            flexDirection: "column",
          }}
        >
          {/* Top bar with game name and close */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              padding: "8px 12px",
              paddingTop: "max(8px, env(safe-area-inset-top, 0px))",
              background: "rgba(0,0,0,0.9)",
              flexShrink: 0,
            }}
          >
            <span
              className="text-[0.85rem] font-bold uppercase"
              style={{ color: "#fff", letterSpacing: "0.04em" }}
            >
              {game.name}
            </span>
            {scoreSelector && best > 0 && (
              <span
                className="text-[0.75rem] font-extrabold uppercase"
                style={{ color: newBest ? "#fbbf24" : "#a78bfa", letterSpacing: "0.06em", marginLeft: "auto", marginRight: 12 }}
              >
                {newBest ? "★ NEW BEST " : "BEST "}
                {best.toLocaleString("en-US")}
              </span>
            )}
            <button
              onClick={closeGame}
              className="text-[0.8rem] font-bold uppercase cursor-pointer"
              style={{
                background: "rgba(255,255,255,0.1)",
                border: "1px solid rgba(255,255,255,0.2)",
                color: "#fff",
                padding: "6px 16px",
                borderRadius: "20px",
                letterSpacing: "0.04em",
                fontFamily: "'Nunito', sans-serif",
              }}
            >
              ✕ CLOSE
            </button>
          </div>
          {/* Game iframe fills remaining space */}
          <div style={{ flex: 1, position: "relative" }}>
            <iframe
              ref={frameRef}
              src={`/games/${game.slug}/index.html`}
              style={{
                position: "absolute",
                inset: 0,
                width: "100%",
                height: "100%",
                border: "none",
                touchAction: "none",
              }}
              allow="autoplay; fullscreen"
            />
          </div>
        </div>
      )}

      <div className="max-w-[720px] mx-auto" style={{ padding: "0 max(16px, env(safe-area-inset-left, 0px))" }}>
        {/* Title */}
        <div className="text-center py-10">
          <h1 className="text-[2.2rem] font-black uppercase" style={{ letterSpacing: "0.04em" }}>
            {game.name}
          </h1>
        </div>

        {/* Poster */}
        <div className="flex justify-center mb-5">
          <div className="w-[320px] max-w-full relative aspect-square rounded-[var(--radius)] overflow-hidden" style={{ boxShadow: "var(--shadow-hover)" }}>
            <Image src={game.img} alt={game.name} fill className="object-cover" sizes="320px" priority />
          </div>
        </div>

        {/* Start Button */}
        <div className="flex justify-center mb-8">
          <button
            onClick={() => setPlaying(true)}
            className="flex items-center gap-2.5 px-15 py-3.5 rounded-[var(--radius)] text-[1.05rem] font-extrabold uppercase text-white border-none cursor-pointer transition-all duration-200 hover:translate-y-[-2px]"
            style={{ background: "var(--accent)", letterSpacing: "0.08em", fontFamily: "'Nunito', sans-serif" }}
          >
            <svg viewBox="0 0 24 24" className="w-5 h-5" fill="white">
              <polygon points="5,3 19,12 5,21" />
            </svg>
            START GAME
          </button>
        </div>

        {/* Description */}
        <div className="mb-8">
          {game.desc.map((line, i) => (
            <p
              key={i}
              className="text-[0.95rem] leading-[1.9] mb-3.5"
              style={{ color: "var(--fg-muted)" }}
              dangerouslySetInnerHTML={{ __html: line }}
            />
          ))}
        </div>

        {/* How to Play */}
        {guide && (
          <div className="mb-8">
            <h2 className="text-[1.3rem] font-black uppercase mb-5" style={{ letterSpacing: "0.04em" }}>
              HOW TO PLAY {game.name.toUpperCase()}
            </h2>
            <ol className="list-none p-0 m-0 mb-5 flex flex-col gap-2.5">
              {guide.steps.map((step, i) => (
                <li key={i} className="flex gap-3 items-start text-[0.95rem] leading-[1.7]" style={{ color: "var(--fg-muted)" }}>
                  <span
                    className="shrink-0 w-7 h-7 rounded-full flex items-center justify-center text-[0.8rem] font-black text-white"
                    style={{ background: "var(--accent)" }}
                  >
                    {i + 1}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
            <div className="rounded-lg p-4" style={{ background: "var(--card)", border: "1px solid var(--border)" }}>
              <h3 className="text-[0.85rem] font-bold uppercase mb-2" style={{ color: "var(--fg)", letterSpacing: "0.03em" }}>
                CONTROLS
              </h3>
              <ul className="m-0 pl-5 text-[0.85rem] leading-relaxed" style={{ color: "var(--fg-muted)" }}>
                {guide.controls.map((c, i) => (
                  <li key={i}>{c}</li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {/* Categories */}
        {categories.length > 0 && (
          <div className="flex flex-wrap gap-2.5 mb-4">
            {categories.map((c) => (
              <Link
                key={c.slug}
                href={`/category/${c.slug}`}
                className="no-underline px-4.5 py-1.5 rounded-full text-[0.8rem] font-bold uppercase text-white transition-all duration-200 hover:translate-y-[-2px]"
                style={{ background: "var(--accent)", letterSpacing: "0.04em" }}
              >
                MORE {c.name.toUpperCase()} →
              </Link>
            ))}
          </div>
        )}

        {/* Tags */}
        <div
          className="flex flex-wrap gap-2.5 mb-10 pb-10"
          style={{ borderBottom: "1px solid var(--border)" }}
        >
          {game.tags.map((t) => (
            <span
              key={t}
              className="px-4.5 py-1.5 rounded-full text-[0.8rem] font-bold uppercase transition-colors duration-200 cursor-default hover:text-[var(--accent)] hover:border-[var(--accent)]"
              style={{ border: "1.5px solid var(--border)", color: "var(--fg-muted)", letterSpacing: "0.04em" }}
            >
              {t}
            </span>
          ))}
        </div>

        {/* FAQ Section */}
        {faq.length > 0 && (
          <div className="mb-10">
            <h2 className="text-[1.3rem] font-black uppercase mb-5" style={{ letterSpacing: "0.04em" }}>
              {game.name.toUpperCase()} — QUESTIONS & ANSWERS
            </h2>
            {faq.map((f, i) => (
              <div
                key={i}
                className="rounded-lg p-4 mb-3"
                style={{ background: "var(--card)", border: "1px solid var(--border)" }}
              >
                <h3 className="text-[0.85rem] font-bold uppercase mb-2" style={{ color: "var(--fg)", letterSpacing: "0.03em" }}>
                  {f.q}
                </h3>
                <p className="text-[0.9rem] leading-relaxed" style={{ color: "var(--fg-muted)" }}>
                  {f.a}
                </p>
              </div>
            ))}
            <script
              type="application/ld+json"
              dangerouslySetInnerHTML={{
                __html: JSON.stringify({
                  "@context": "https://schema.org",
                  "@type": "FAQPage",
                  mainEntity: faq.map((f) => ({
                    "@type": "Question",
                    name: f.q,
                    acceptedAnswer: { "@type": "Answer", text: f.a },
                  })),
                }),
              }}
            />
          </div>
        )}
      </div>

      {/* How to Play & Blog CTAs */}
      <div className="max-w-[720px] mx-auto mb-10 flex flex-col gap-3" style={{ padding: "0 max(16px, env(safe-area-inset-left, 0px))" }}>
        <Link
          href={`/how-to-play/${game.slug}`}
          className="block no-underline rounded-xl p-5 text-center transition-all duration-200 hover:translate-y-[-2px]"
          style={{ background: "var(--card)", border: "1px solid var(--border)" }}
        >
          <p className="text-[0.9rem] font-bold uppercase mb-1" style={{ color: "var(--fg)", letterSpacing: "0.04em" }}>
            HOW TO PLAY {game.name.toUpperCase()}
          </p>
          <p className="text-[0.8rem] uppercase" style={{ color: "var(--fg-muted)", letterSpacing: "0.03em" }}>
            STEP-BY-STEP GUIDE, TIPS & CONTROLS →
          </p>
        </Link>
        <Link
          href="/blog"
          className="block no-underline rounded-xl p-5 text-center transition-all duration-200 hover:translate-y-[-2px]"
          style={{ background: "var(--card)", border: "1px solid var(--border)" }}
        >
          <p className="text-[0.9rem] font-bold uppercase mb-1" style={{ color: "var(--fg)", letterSpacing: "0.04em" }}>
            READ OUR GAMING BLOG
          </p>
          <p className="text-[0.8rem] uppercase" style={{ color: "var(--fg-muted)", letterSpacing: "0.03em" }}>
            TIPS, TRICKS & GAMING NEWS →
          </p>
        </Link>
      </div>

      {/* Related Games */}
      {relatedGames.length > 0 && (
        <div className="max-w-[1200px] mx-auto" style={{ padding: "0 max(16px, env(safe-area-inset-left, 0px)) 40px" }}>
          <div className="text-center mb-7">
            <h2 className="text-[1.5rem] font-black uppercase" style={{ letterSpacing: "0.04em" }}>
              GAMES LIKE {game.name.toUpperCase()}
            </h2>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
            {relatedGames.map((g, i) => (
              <GameCard key={g.id} game={g} index={i + 5} />
            ))}
          </div>
        </div>
      )}

      {/* More Games */}
      <div className="max-w-[1200px] mx-auto" style={{ padding: "0 max(16px, env(safe-area-inset-left, 0px)) 48px" }}>
        <div className="text-center mb-7">
          <h2 className="text-[1.8rem] font-black" style={{ letterSpacing: "0.04em" }}>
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
          </h2>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
          {otherGames.map((g, i) => (
            <GameCard key={g.id} game={g} index={i + 10} />
          ))}
        </div>
      </div>
    </>
  );
}
