import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { games, getGameBySlug } from "@/lib/games";
import GameContent from "@/components/GameContent";
import { getGuide } from "@/lib/guides";
import { getCategoriesForGame, getRelatedGames } from "@/lib/categories";
import { getExtra } from "@/lib/extra";
import { gameSeo } from "@/lib/seo";

export function generateStaticParams() {
  return games.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const game = getGameBySlug(slug);
  if (!game) return { title: "PlayzoGame" };
  const desc = (getExtra(slug)?.desc ?? game.desc)[0].replace(/<[^>]*>/g, "");
  const seo = gameSeo[slug];
  return {
    title: seo?.title ?? `Play ${game.name} Online Free - No Download`,
    description:
      seo?.description ??
      `${game.name} game online free on PlayzoGame — play instantly with no download and no login. ${desc} Works in your browser on PC and mobile!`,
    keywords: [
      `play ${game.name.toLowerCase()} online`,
      `play ${game.name.toLowerCase()} online free`,
      `${game.name.toLowerCase()} game online free`,
      `${game.name.toLowerCase()} game online`,
      `${game.name.toLowerCase()} free no download`,
      `play ${game.name.toLowerCase()} browser`,
      ...game.tags.map(t => t.toLowerCase()),
      "free online game", "play online", "no download game", "browser game",
    ],
    openGraph: {
      title: seo ? `${seo.title} | PlayzoGame` : `Play ${game.name} Free Online | PlayzoGame`,
      description: seo?.description ?? desc,
      url: `https://www.playzogame.com/game/${slug}`,
      siteName: "PlayzoGame",
      images: [{ url: `https://www.playzogame.com/og?title=${encodeURIComponent(`Play ${game.name} Online Free`)}`, width: 1200, height: 630, alt: game.name }],
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: seo?.title ?? `Play ${game.name} Free Online`,
      description: seo?.description ?? desc,
      images: [`https://www.playzogame.com/og?title=${encodeURIComponent(`Play ${game.name} Online Free`)}`],
    },
    alternates: {
      canonical: `https://www.playzogame.com/game/${slug}`,
    },
  };
}

export default async function GamePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const base = getGameBySlug(slug);
  if (!base) notFound();
  const extra = getExtra(slug);
  const game = extra ? { ...base, desc: extra.desc } : base;

  const related = getRelatedGames(game.id, game.tags);
  const guide = getGuide(game.slug);
  const gameCategories = getCategoriesForGame(game.tags).map((c) => ({ name: c.name, slug: c.slug }));

  return (
    <GameContent
      game={game}
      relatedGames={related.slice(0, 5)}
      otherGames={related.slice(5)}
      guide={guide ? { steps: guide.steps, controls: guide.controls } : undefined}
      categories={gameCategories}
      allSlugs={games.map((g) => g.slug)}
      faq={extra?.faq}
    />
  );
}
