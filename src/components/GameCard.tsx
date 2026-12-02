import Image from "next/image";
import Link from "next/link";
import type { Game } from "@/lib/games";

export default function GameCard({ game, index }: { game: Game; index: number }) {
  return (
    <Link
      href={`/game/${game.slug}`}
      className="block no-underline rounded-[var(--radius)] overflow-hidden transition-all duration-200 hover:translate-y-[-5px]"
      style={{
        background: "var(--bg-card)",
        border: "1px solid var(--border)",
        boxShadow: "var(--shadow)",
        animation: `fadeUp 0.3s ease ${index * 30}ms both`,
      }}
    >
      <div className="aspect-square overflow-hidden relative">
        <Image
          src={game.img}
          alt={`Play ${game.name} Online Free - PlayzoGame`}
          fill
          className="object-cover"
          sizes="(max-width: 480px) 50vw, (max-width: 860px) 33vw, 20vw"
          loading={index < 10 ? "eager" : "lazy"}
          priority={index < 5}
        />
      </div>
      <div className="p-2 text-center">
        <span className="text-[0.75rem] font-bold uppercase" style={{ color: "var(--fg)", letterSpacing: "0.03em" }}>
          {game.name.toUpperCase()}
        </span>
      </div>
    </Link>
  );
}
