import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { games, getGameBySlug } from "@/lib/games";
import GameContent from "@/components/GameContent";

export function generateStaticParams() {
  return games.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const game = getGameBySlug(slug);
  return { title: game ? `${game.name} - PlayzoGame` : "PlayzoGame" };
}

export default async function GamePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const game = getGameBySlug(slug);
  if (!game) notFound();

  const otherGames = games.filter((g) => g.id !== game.id);

  return <GameContent game={game} otherGames={otherGames} />;
}
