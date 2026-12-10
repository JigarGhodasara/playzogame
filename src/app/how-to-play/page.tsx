import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { games } from "@/lib/games";
import { getAllGuides } from "@/lib/guides";

export const metadata: Metadata = {
  title: "How to Play - Game Guides, Rules & Tips",
  description:
    "Step-by-step guides for every game on PlayzoGame. Learn the rules, controls and tips for Ludo, Chess, Sudoku, Snake, Tetris, 2048 and more, then play free in your browser.",
  alternates: { canonical: "https://www.playzogame.com/how-to-play" },
};

export default function HowToPlayIndex() {
  const guides = getAllGuides();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ItemList",
            name: "How to Play Guides",
            itemListElement: guides.map((g, i) => ({
              "@type": "ListItem",
              position: i + 1,
              name: `How to Play ${g.gameName}`,
              url: `https://www.playzogame.com/how-to-play/${g.slug}`,
            })),
          }),
        }}
      />

      <div className="text-center" style={{ padding: "60px max(16px, env(safe-area-inset-left, 0px)) 32px" }}>
        <h1 className="text-[2.6rem] font-black" style={{ letterSpacing: "0.06em" }}>
          HOW TO{" "}
          <span
            style={{
              background: "var(--gradient)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            PLAY
          </span>
        </h1>
        <p className="mt-2 text-[0.88rem] font-semibold uppercase" style={{ color: "var(--fg-muted)", letterSpacing: "0.06em" }}>
          RULES, CONTROLS AND TIPS FOR ALL {guides.length} GAMES
        </p>
      </div>

      <div className="max-w-[900px] mx-auto" style={{ padding: "0 max(16px, env(safe-area-inset-left, 0px)) 60px" }}>
        <p className="text-[0.92rem] leading-relaxed mb-8 text-center" style={{ color: "var(--fg-muted)" }}>
          New to a game? Pick it below for a short step-by-step guide: how the game works, which keys or touch
          controls to use, and a few tips to score higher. Every guide links straight to the game, so you can
          read for a minute and start playing.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {guides.map((g) => {
            const game = games.find((x) => x.slug === g.slug)!;
            return (
              <Link
                key={g.slug}
                href={`/how-to-play/${g.slug}`}
                className="no-underline flex items-center gap-4 rounded-xl p-3 transition-all duration-200 hover:translate-y-[-2px]"
                style={{ background: "var(--card)", border: "1px solid var(--border)", color: "var(--fg)" }}
              >
                <span className="relative shrink-0 w-[64px] h-[64px] rounded-lg overflow-hidden block">
                  <Image src={game.img} alt={`How to play ${g.gameName}`} fill className="object-cover" sizes="64px" />
                </span>
                <span className="min-w-0">
                  <span className="block text-[0.95rem] font-black uppercase" style={{ letterSpacing: "0.04em" }}>
                    HOW TO PLAY {g.gameName.toUpperCase()}
                  </span>
                  <span className="block text-[0.8rem] mt-0.5 line-clamp-2" style={{ color: "var(--fg-muted)" }}>
                    {g.steps[0]}
                  </span>
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </>
  );
}
