import { games } from "@/lib/games";
import GameCard from "@/components/GameCard";
import AdSlot from "@/components/AdSlot";

export default function Home() {
  const half = Math.ceil(games.length / 2);
  const firstHalf = games.slice(0, half);
  const secondHalf = games.slice(half);

  return (
    <>
      <div className="text-center" style={{ padding: "48px max(16px, env(safe-area-inset-left, 0px)) 24px" }}>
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
          THOUSANDS OF FREE GAMES AT YOUR FINGERTIPS — NO DOWNLOADS, NO SIGNUPS.
        </p>
      </div>

      <div className="max-w-[1200px] mx-auto" style={{ padding: "0 max(16px, env(safe-area-inset-left, 0px)) 24px" }}>
        <AdSlot />
      </div>

      <div className="max-w-[1200px] mx-auto" style={{ padding: "0 max(16px, env(safe-area-inset-left, 0px))" }}>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
          {firstHalf.map((g, i) => (
            <GameCard key={g.id} game={g} index={i} />
          ))}
        </div>
      </div>

      <div className="max-w-[1200px] mx-auto my-6" style={{ padding: "0 max(16px, env(safe-area-inset-left, 0px))" }}>
        <AdSlot />
      </div>

      <div className="max-w-[1200px] mx-auto" style={{ padding: "0 max(16px, env(safe-area-inset-left, 0px)) 48px" }}>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
          {secondHalf.map((g, i) => (
            <GameCard key={g.id} game={g} index={i} />
          ))}
        </div>
      </div>
    </>
  );
}
