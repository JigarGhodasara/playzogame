import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import { games } from "@/lib/games";
import { getGuide, getAllGuides } from "@/lib/guides";
import { getExtra } from "@/lib/extra";

export function generateStaticParams() {
  return getAllGuides().map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) return { title: "PlayzoGame" };
  return {
    title: `How to Play ${guide.gameName} Online - Guide & Tips`,
    description: `Learn how to play ${guide.gameName} online for free. Step-by-step guide, pro tips, controls, and strategies. Play ${guide.gameName} instantly on PlayzoGame!`,
    keywords: [
      `how to play ${guide.gameName.toLowerCase()}`,
      `${guide.gameName.toLowerCase()} guide`,
      `${guide.gameName.toLowerCase()} tips`,
      `${guide.gameName.toLowerCase()} strategy`,
      `play ${guide.gameName.toLowerCase()} online`,
      "free online games", "playzogame",
    ],
    openGraph: {
      title: `How to Play ${guide.gameName} | PlayzoGame`,
      description: `Step-by-step guide to play ${guide.gameName} online for free.`,
      url: `https://www.playzogame.com/how-to-play/${slug}`,
      siteName: "PlayzoGame",
      type: "article",
    },
    alternates: { canonical: `https://www.playzogame.com/how-to-play/${slug}` },
  };
}

export default async function HowToPlayPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) notFound();

  const game = games.find((g) => g.slug === slug)!;
  const extra = getExtra(slug);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "HowTo",
            name: `How to Play ${guide.gameName} Online`,
            description: `Step-by-step guide to play ${guide.gameName} online for free on PlayzoGame.`,
            step: guide.steps.map((s, i) => ({
              "@type": "HowToStep",
              position: i + 1,
              text: s,
            })),
          }),
        }}
      />

      <div className="text-center" style={{ padding: "48px max(16px, env(safe-area-inset-left, 0px)) 24px" }}>
        <h1 className="text-[2rem] sm:text-[2.4rem] font-black uppercase" style={{ letterSpacing: "0.04em" }}>
          HOW TO PLAY{" "}
          <span
            style={{
              background: "var(--gradient)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            {guide.gameName.toUpperCase()}
          </span>
        </h1>
        <p className="mt-2 text-[0.88rem] font-semibold uppercase" style={{ color: "var(--fg-muted)", letterSpacing: "0.06em" }}>
          STEP-BY-STEP GUIDE, TIPS & CONTROLS
        </p>
      </div>

      <div className="max-w-[800px] mx-auto" style={{ padding: "0 max(16px, env(safe-area-inset-left, 0px)) 48px" }}>
        {/* Play Now CTA */}
        <div className="flex justify-center mb-8">
          <Link
            href={`/game/${guide.gameSlug}`}
            className="inline-flex items-center gap-2.5 no-underline px-10 py-3.5 rounded-[var(--radius)] text-[1.05rem] font-extrabold uppercase text-white border-none transition-all duration-200 hover:translate-y-[-2px]"
            style={{ background: "var(--accent)", letterSpacing: "0.08em", fontFamily: "'Nunito', sans-serif" }}
          >
            <svg viewBox="0 0 24 24" className="w-5 h-5" fill="white">
              <polygon points="5,3 19,12 5,21" />
            </svg>
            PLAY {guide.gameName.toUpperCase()} NOW
          </Link>
        </div>

        {/* Steps */}
        <div className="rounded-xl p-6 sm:p-8 mb-6" style={{ background: "var(--card)", border: "1px solid var(--border)" }}>
          <h2 className="text-[1.1rem] font-black uppercase mb-5" style={{ letterSpacing: "0.04em" }}>
            HOW TO PLAY — STEP BY STEP
          </h2>
          <ol className="list-none p-0 m-0 flex flex-col gap-4">
            {guide.steps.map((step, i) => (
              <li key={i} className="flex gap-3 items-start">
                <span
                  className="flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center text-[0.75rem] font-black text-white"
                  style={{ background: "var(--accent)" }}
                >
                  {i + 1}
                </span>
                <p className="text-[0.9rem] leading-relaxed pt-0.5" style={{ color: "var(--fg-muted)" }}>
                  {step}
                </p>
              </li>
            ))}
          </ol>
        </div>

        {/* Controls */}
        <div className="rounded-xl p-6 sm:p-8 mb-6" style={{ background: "var(--card)", border: "1px solid var(--border)" }}>
          <h2 className="text-[1.1rem] font-black uppercase mb-4" style={{ letterSpacing: "0.04em" }}>
            CONTROLS
          </h2>
          <ul className="list-none p-0 m-0 flex flex-col gap-2.5">
            {guide.controls.map((c, i) => (
              <li key={i} className="flex gap-2 items-start">
                <span style={{ color: "var(--accent)" }}>→</span>
                <p className="text-[0.9rem] leading-relaxed" style={{ color: "var(--fg-muted)" }}>
                  {c}
                </p>
              </li>
            ))}
          </ul>
        </div>

        {/* Tips */}
        <div className="rounded-xl p-6 sm:p-8 mb-8" style={{ background: "var(--card)", border: "1px solid var(--border)" }}>
          <h2 className="text-[1.1rem] font-black uppercase mb-4" style={{ letterSpacing: "0.04em" }}>
            PRO TIPS & STRATEGIES
          </h2>
          <ul className="list-none p-0 m-0 flex flex-col gap-2.5">
            {guide.tips.map((t, i) => (
              <li key={i} className="flex gap-2 items-start">
                <span style={{ color: "var(--accent)" }}>★</span>
                <p className="text-[0.9rem] leading-relaxed" style={{ color: "var(--fg-muted)" }}>
                  {t}
                </p>
              </li>
            ))}
          </ul>
        </div>

        {extra && (
          <>
            <div className="rounded-xl p-6 sm:p-8 mb-6" style={{ background: "var(--card)", border: "1px solid var(--border)" }}>
              <h2 className="text-[1.1rem] font-black uppercase mb-4" style={{ letterSpacing: "0.04em" }}>
                {guide.gameName.toUpperCase()} STRATEGY IN DEPTH
              </h2>
              <div className="flex flex-col gap-5">
                {extra.strategy.map((st, i) => (
                  <div key={i}>
                    <h3 className="text-[0.9rem] font-extrabold uppercase mb-1.5" style={{ color: "var(--accent)", letterSpacing: "0.03em" }}>
                      {st.title}
                    </h3>
                    <p className="text-[0.92rem] leading-relaxed" style={{ color: "var(--fg-muted)" }}>{st.body}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-xl p-6 sm:p-8 mb-6" style={{ background: "var(--card)", border: "1px solid var(--border)" }}>
              <h2 className="text-[1.1rem] font-black uppercase mb-4" style={{ letterSpacing: "0.04em" }}>
                COMMON MISTAKES TO AVOID
              </h2>
              <ul className="list-none p-0 m-0 flex flex-col gap-3">
                {extra.mistakes.map((m, i) => (
                  <li key={i} className="flex gap-2 items-start">
                    <span style={{ color: "var(--accent)" }}>✕</span>
                    <p className="text-[0.92rem] leading-relaxed" style={{ color: "var(--fg-muted)" }}>{m}</p>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl p-6 sm:p-8 mb-8" style={{ background: "var(--card)", border: "1px solid var(--border)" }}>
              <h2 className="text-[1.1rem] font-black uppercase mb-4" style={{ letterSpacing: "0.04em" }}>
                A SHORT HISTORY OF {guide.gameName.toUpperCase()}
              </h2>
              <p className="text-[0.92rem] leading-relaxed" style={{ color: "var(--fg-muted)" }}>{extra.history}</p>
            </div>
          </>
        )}

        {/* Play Now */}
        <div className="text-center mb-8">
          <Link
            href={`/game/${guide.gameSlug}`}
            className="inline-block no-underline px-8 py-3 rounded-[var(--radius)] text-[0.9rem] font-bold uppercase text-white transition-all duration-200 hover:translate-y-[-2px]"
            style={{ background: "var(--accent)", letterSpacing: "0.06em" }}
          >
            PLAY {guide.gameName.toUpperCase()} NOW — FREE!
          </Link>
        </div>
      </div>
    </>
  );
}
