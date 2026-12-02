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
  if (!game) return { title: "PlayzoGame" };
  const desc = game.desc[0].replace(/<[^>]*>/g, "");
  return {
    title: `Play ${game.name} Online Free - No Download | PlayzoGame`,
    description: `Play ${game.name} online for free on PlayzoGame. No download, no signup required. ${desc} Play instantly in your browser on any device!`,
    keywords: [
      `play ${game.name.toLowerCase()} online`,
      `play ${game.name.toLowerCase()} online free`,
      `${game.name.toLowerCase()} game online`,
      `${game.name.toLowerCase()} free no download`,
      `play ${game.name.toLowerCase()} browser`,
      ...game.tags.map(t => t.toLowerCase()),
      "free online game", "play online", "no download game", "browser game",
    ],
    openGraph: {
      title: `Play ${game.name} Free Online | PlayzoGame`,
      description: desc,
      url: `https://www.playzogame.com/game/${slug}`,
      siteName: "PlayzoGame",
      images: [{ url: `https://www.playzogame.com/og?title=${encodeURIComponent(`Play ${game.name} Online Free`)}`, width: 1200, height: 630, alt: game.name }],
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: `Play ${game.name} Free Online`,
      description: desc,
      images: [`https://www.playzogame.com/og?title=${encodeURIComponent(`Play ${game.name} Online Free`)}`],
    },
    alternates: {
      canonical: `https://www.playzogame.com/game/${slug}`,
    },
  };
}

export default async function GamePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const game = getGameBySlug(slug);
  if (!game) notFound();

  const otherGames = games.filter((g) => g.id !== game.id);

  return <GameContent game={game} otherGames={otherGames} />;
}
