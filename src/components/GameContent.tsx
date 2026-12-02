"use client";

import { useState, useEffect } from "react";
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

  useEffect(() => {
    if (playing) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [playing]);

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
            <button
              onClick={() => setPlaying(false)}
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
        <div className="mb-10">
          <h2 className="text-[1.3rem] font-black uppercase mb-5" style={{ letterSpacing: "0.04em" }}>
            FREQUENTLY ASKED QUESTIONS
          </h2>
          {[
            { q: `HOW TO PLAY ${game.name.toUpperCase()} ONLINE FOR FREE?`, a: `You can play ${game.name} online for free on PlayzoGame. Simply click the "Start Game" button above — no download or signup required. The game runs directly in your browser on any device.` },
            { q: `IS ${game.name.toUpperCase()} FREE TO PLAY?`, a: `Yes! ${game.name} is completely free to play on PlayzoGame. There are no hidden charges, no in-app purchases, and no subscriptions. Just visit our website and start playing instantly.` },
            { q: `CAN I PLAY ${game.name.toUpperCase()} ON MY PHONE?`, a: `Absolutely! ${game.name} on PlayzoGame is fully responsive and works on all devices — smartphones, tablets, laptops, and desktops. No app download needed.` },
            { q: `DO I NEED TO DOWNLOAD ${game.name.toUpperCase()}?`, a: `No download is needed. ${game.name} is an HTML5 browser game that runs directly in your web browser. Just open the page and play instantly.` },
          ].map((faq, i) => (
            <div
              key={i}
              className="rounded-lg p-4 mb-3"
              style={{ background: "var(--card)", border: "1px solid var(--border)" }}
            >
              <h3 className="text-[0.85rem] font-bold uppercase mb-2" style={{ color: "var(--fg)", letterSpacing: "0.03em" }}>
                {faq.q}
              </h3>
              <p className="text-[0.85rem] leading-relaxed" style={{ color: "var(--fg-muted)" }}>
                {faq.a}
              </p>
            </div>
          ))}
        </div>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "FAQPage",
              mainEntity: [
                { "@type": "Question", name: `How to play ${game.name} online for free?`, acceptedAnswer: { "@type": "Answer", text: `You can play ${game.name} online for free on PlayzoGame. Simply click the "Start Game" button — no download or signup required. The game runs directly in your browser on any device.` } },
                { "@type": "Question", name: `Is ${game.name} free to play?`, acceptedAnswer: { "@type": "Answer", text: `Yes! ${game.name} is completely free to play on PlayzoGame. There are no hidden charges, no in-app purchases, and no subscriptions.` } },
                { "@type": "Question", name: `Can I play ${game.name} on my phone?`, acceptedAnswer: { "@type": "Answer", text: `Absolutely! ${game.name} on PlayzoGame is fully responsive and works on all devices — smartphones, tablets, laptops, and desktops. No app download needed.` } },
                { "@type": "Question", name: `Do I need to download ${game.name}?`, acceptedAnswer: { "@type": "Answer", text: `No download is needed. ${game.name} is an HTML5 browser game that runs directly in your web browser. Just open the page and play instantly.` } },
              ],
            }),
          }}
        />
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
