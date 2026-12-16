import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { categories, getCategoryBySlug, getGamesByCategory } from "@/lib/categories";
import GameCard from "@/components/GameCard";
import Link from "next/link";
import { getExtra } from "@/lib/extra";

export function generateStaticParams() {
  return categories.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const cat = getCategoryBySlug(slug);
  if (!cat) return { title: "PlayzoGame" };
  return {
    title: `Free ${cat.name} Online - Play Now`,
    description: cat.description,
    keywords: [...cat.keywords, "free online games", "no download games", "playzogame"],
    openGraph: {
      title: `Free ${cat.name} Online | PlayzoGame`,
      description: cat.description,
      url: `https://www.playzogame.com/category/${slug}`,
      siteName: "PlayzoGame",
      type: "website",
    },
    alternates: { canonical: `https://www.playzogame.com/category/${slug}` },
  };
}

export default async function CategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const cat = getCategoryBySlug(slug);
  if (!cat) notFound();

  const categoryGames = getGamesByCategory(slug);
  const otherCategories = categories.filter((c) => c.slug !== slug);

  return (
    <>
      <div className="text-center" style={{ padding: "48px max(16px, env(safe-area-inset-left, 0px)) 24px" }}>
        <h1 className="text-[2.2rem] font-black uppercase" style={{ letterSpacing: "0.04em" }}>
          FREE{" "}
          <span
            style={{
              background: "var(--gradient)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            {cat.name.toUpperCase()}
          </span>{" "}
          ONLINE
        </h1>
        <p className="mt-2 text-[0.88rem] font-semibold uppercase" style={{ color: "var(--fg-muted)", letterSpacing: "0.06em" }}>
          {cat.description.toUpperCase().slice(0, 80)}...
        </p>
      </div>

      <div className="max-w-[1200px] mx-auto" style={{ padding: "0 max(16px, env(safe-area-inset-left, 0px)) 48px" }}>
        {categoryGames.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
            {categoryGames.map((g, i) => (
              <GameCard key={g.id} game={g} index={i} />
            ))}
          </div>
        ) : (
          <p className="text-center text-[0.9rem] uppercase" style={{ color: "var(--fg-muted)" }}>
            NO GAMES IN THIS CATEGORY YET.
          </p>
        )}
      </div>

      <div className="max-w-[800px] mx-auto" style={{ padding: "0 max(16px, env(safe-area-inset-left, 0px)) 48px" }}>
        <h2 className="text-[1.3rem] font-black uppercase mb-4" style={{ letterSpacing: "0.04em" }}>
          ABOUT {cat.name.toUpperCase()}
        </h2>
        {cat.intro.map((para, i) => (
          <p key={i} className="text-[0.95rem] leading-[1.8] mb-4" style={{ color: "var(--fg-muted)" }}>
            {para}
          </p>
        ))}
        <h2 className="text-[1.1rem] font-black uppercase mt-8 mb-4" style={{ letterSpacing: "0.04em" }}>
          {cat.name.toUpperCase()} ON PLAYZOGAME
        </h2>
        <ul className="list-none p-0 m-0 flex flex-col gap-3">
          {categoryGames.map((g) => (
            <li key={g.id} className="text-[0.92rem] leading-relaxed" style={{ color: "var(--fg-muted)" }}>
              <Link href={`/game/${g.slug}`} className="no-underline font-extrabold uppercase" style={{ color: "var(--accent)" }}>
                {g.name}
              </Link>
              {" — "}
              {(getExtra(g.slug)?.desc ?? g.desc)[0].replace(/<[^>]*>/g, "")}
            </li>
          ))}
        </ul>
      </div>

      <div className="max-w-[1200px] mx-auto" style={{ padding: "0 max(16px, env(safe-area-inset-left, 0px)) 48px" }}>
        <h2 className="text-[1.3rem] font-black uppercase mb-5 text-center" style={{ letterSpacing: "0.04em" }}>
          MORE CATEGORIES
        </h2>
        <div className="flex flex-wrap justify-center gap-3">
          {otherCategories.map((c) => (
            <Link
              key={c.slug}
              href={`/category/${c.slug}`}
              className="no-underline px-5 py-2 rounded-full text-[0.8rem] font-bold uppercase transition-all duration-200 hover:translate-y-[-2px]"
              style={{ border: "1.5px solid var(--border)", color: "var(--fg-muted)", letterSpacing: "0.04em" }}
            >
              {c.name.toUpperCase()}
            </Link>
          ))}
        </div>
      </div>
    </>
  );
}
