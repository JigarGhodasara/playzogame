import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import { blogPosts, getBlogBySlug } from "@/lib/blog";

export function generateStaticParams() {
  return blogPosts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogBySlug(slug);
  if (!post) return { title: "PlayzoGame" };
  return {
    title: `${post.title} | Blog`,
    description: post.excerpt,
    keywords: [...post.tags.map((t) => t.toLowerCase()), "free online games", "browser games", "playzogame"],
    openGraph: {
      title: post.title,
      description: post.excerpt,
      url: `https://www.playzogame.com/blog/${slug}`,
      siteName: "PlayzoGame",
      type: "article",
      publishedTime: post.date,
    },
    alternates: { canonical: `https://www.playzogame.com/blog/${slug}` },
  };
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getBlogBySlug(slug);
  if (!post) notFound();

  return (
    <>
      <div className="text-center" style={{ padding: "60px max(16px, env(safe-area-inset-left, 0px)) 40px" }}>
        <div className="flex flex-wrap justify-center gap-2 mb-4">
          {post.tags.map((tag) => (
            <span
              key={tag}
              className="text-[0.7rem] font-bold px-2.5 py-0.5 rounded-full uppercase"
              style={{ background: "var(--accent)", color: "white", letterSpacing: "0.04em" }}
            >
              {tag}
            </span>
          ))}
        </div>
        <h1 className="text-[2rem] sm:text-[2.4rem] font-black uppercase" style={{ letterSpacing: "0.04em" }}>
          {post.title}
        </h1>
        <p className="mt-3 text-[0.85rem] font-semibold uppercase" style={{ color: "var(--fg-muted)", letterSpacing: "0.06em" }}>
          {new Date(post.date).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}
        </p>
      </div>

      <div className="max-w-[800px] mx-auto" style={{ padding: "0 max(16px, env(safe-area-inset-left, 0px)) 40px" }}>
        <div
          className="rounded-xl p-6 sm:p-8"
          style={{ background: "var(--card)", border: "1px solid var(--border)" }}
        >
          {post.content.map((para, i) => {
            const heading = para.match(/^<strong>([^<]+)<\/strong>$/);
            return heading ? (
              <h2
                key={i}
                className="text-[1.05rem] font-black uppercase mt-7 mb-3"
                style={{ color: "var(--fg)", letterSpacing: "0.03em" }}
              >
                {heading[1]}
              </h2>
            ) : (
            <p
              key={i}
              className="text-[0.95rem] leading-[1.9] mb-4"
              style={{ color: "var(--fg-muted)" }}
              dangerouslySetInnerHTML={{ __html: para }}
            />
            );
          })}
        </div>
      </div>

      <div className="max-w-[800px] mx-auto text-center" style={{ padding: "40px max(16px, env(safe-area-inset-left, 0px)) 60px" }}>
        <Link
          href="/blog"
          className="inline-block no-underline px-7 py-2.5 rounded-md text-[0.85rem] font-semibold uppercase text-white transition-all duration-200 hover:translate-y-[-1px]"
          style={{ background: "var(--accent)", letterSpacing: "0.04em" }}
        >
          ← BACK TO BLOG
        </Link>
      </div>
    </>
  );
}
