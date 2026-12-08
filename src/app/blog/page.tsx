import type { Metadata } from "next";
import Link from "next/link";
import { blogPosts } from "@/lib/blog";

export const metadata: Metadata = {
  title: "Blog - Free Online Gaming Tips & News",
  description: "Read the latest articles about free online games, gaming tips, HTML5 technology, and classic arcade game history on PlayzoGame Blog.",
  alternates: { canonical: "https://www.playzogame.com/blog" },
};

export default function BlogPage() {
  return (
    <>
      <div className="text-center" style={{ padding: "60px max(16px, env(safe-area-inset-left, 0px)) 40px" }}>
        <h1 className="text-[2.6rem] font-black" style={{ letterSpacing: "0.06em" }}>
          OUR{" "}
          <span
            style={{
              background: "var(--gradient)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            BLOG
          </span>
        </h1>
        <p className="mt-2 text-[0.88rem] font-semibold uppercase" style={{ color: "var(--fg-muted)", letterSpacing: "0.06em" }}>
          GAMING TIPS, NEWS & GUIDES
        </p>
      </div>

      <div className="max-w-[900px] mx-auto" style={{ padding: "0 max(16px, env(safe-area-inset-left, 0px)) 60px" }}>
        <div className="flex flex-col gap-6">
          {[...blogPosts].sort((a, b) => b.date.localeCompare(a.date) || b.id - a.id).map((post) => (
            <Link
              key={post.id}
              href={`/blog/${post.slug}`}
              className="block no-underline rounded-xl p-6 transition-all duration-200 hover:translate-y-[-2px]"
              style={{
                background: "var(--card)",
                border: "1px solid var(--border)",
                boxShadow: "0 2px 8px rgba(0,0,0,0.04)",
              }}
            >
              <div className="flex flex-wrap gap-2 mb-3">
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
              <h2
                className="text-[1.15rem] font-bold mb-2 uppercase"
                style={{ color: "var(--fg)", letterSpacing: "0.03em" }}
              >
                {post.title}
              </h2>
              <p
                className="text-[0.88rem] leading-relaxed mb-3 uppercase"
                style={{ color: "var(--fg-muted)", letterSpacing: "0.02em" }}
              >
                {post.excerpt}
              </p>
              <span className="text-[0.78rem] font-semibold uppercase" style={{ color: "var(--accent)" }}>
                READ MORE →
              </span>
            </Link>
          ))}
        </div>
      </div>
    </>
  );
}
