"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import GameCard from "@/components/GameCard";

interface Game {
  id: number;
  name: string;
  slug: string;
  img: string;
  desc: string[];
  tags: string[];
}

export default function GameContent({ game, otherGames }: { game: Game; otherGames: Game[] }) {
  const [playing, setPlaying] = useState(false);

  const plainDesc = game.desc[0].replace(/<[^>]*>/g, "");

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
      <div className="max-w-[720px] mx-auto" style={{ padding: "0 max(16px, env(safe-area-inset-left, 0px))" }}>
        {/* Title */}
        <div className="text-center py-10">
          <h1 className="text-[2.2rem] font-black uppercase" style={{ letterSpacing: "0.04em" }}>
            {game.name}
          </h1>
        </div>

        {playing ? (
          /* Game iframe */
          <div className="mb-8">
            <div
              className="relative w-full rounded-[var(--radius)] overflow-hidden"
              style={{ aspectRatio: "4/3", boxShadow: "var(--shadow-hover)" }}
            >
              <iframe
                src={`/games/${game.slug}/index.html`}
                className="absolute inset-0 w-full h-full border-none"
                allow="autoplay"
              />
            </div>
            <div className="flex justify-center mt-4">
              <button
                onClick={() => setPlaying(false)}
                className="flex items-center gap-2 px-8 py-2.5 rounded-[var(--radius)] text-[0.9rem] font-bold uppercase cursor-pointer transition-all duration-200 hover:translate-y-[-2px]"
                style={{ background: "var(--bg-card)", border: "1.5px solid var(--border)", color: "var(--fg)", letterSpacing: "0.06em", fontFamily: "'Nunito', sans-serif" }}
              >
                CLOSE GAME
              </button>
            </div>
          </div>
        ) : (
          <>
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
          </>
        )}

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

        {/* Tags */}
        <div
          className="flex flex-wrap gap-2.5 mb-12 pb-10"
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
      </div>

      {/* Blog CTA */}
      <div className="max-w-[720px] mx-auto mb-10" style={{ padding: "0 max(16px, env(safe-area-inset-left, 0px))" }}>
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
            <GameCard key={g.id} game={g} index={i} />
          ))}
        </div>
      </div>
    </>
  );
}
