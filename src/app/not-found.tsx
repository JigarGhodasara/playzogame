import Link from "next/link";
import { games } from "@/lib/games";

export default function NotFound() {
  const randomGames = games.slice(0, 5);

  return (
    <div className="text-center" style={{ padding: "80px max(16px, env(safe-area-inset-left, 0px)) 60px" }}>
      <h1
        className="text-[6rem] font-black leading-none"
        style={{
          background: "var(--gradient)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          backgroundClip: "text",
        }}
      >
        404
      </h1>
      <h2 className="text-[1.5rem] font-black uppercase mt-4 mb-2" style={{ letterSpacing: "0.04em" }}>
        PAGE NOT FOUND
      </h2>
      <p className="text-[0.9rem] font-semibold uppercase mb-8" style={{ color: "var(--fg-muted)", letterSpacing: "0.04em" }}>
        THE PAGE YOU&apos;RE LOOKING FOR DOESN&apos;T EXIST. BUT DON&apos;T WORRY — THERE ARE GAMES TO PLAY!
      </p>
      <div className="flex flex-wrap justify-center gap-3 mb-8">
        {randomGames.map((g) => (
          <Link
            key={g.id}
            href={`/game/${g.slug}`}
            className="no-underline px-5 py-2 rounded-full text-[0.8rem] font-bold uppercase transition-all duration-200 hover:translate-y-[-2px] hover:text-[var(--accent)] hover:border-[var(--accent)]"
            style={{ border: "1.5px solid var(--border)", color: "var(--fg-muted)", letterSpacing: "0.04em" }}
          >
            PLAY {g.name.toUpperCase()}
          </Link>
        ))}
      </div>
      <Link
        href="/"
        className="inline-block no-underline px-8 py-3 rounded-[var(--radius)] text-[0.9rem] font-bold uppercase text-white transition-all duration-200 hover:translate-y-[-2px]"
        style={{ background: "var(--accent)", letterSpacing: "0.06em" }}
      >
        ← BACK TO HOME
      </Link>
    </div>
  );
}
