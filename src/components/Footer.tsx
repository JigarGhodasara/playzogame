import Link from "next/link";

export default function Footer() {
  return (
    <footer style={{ background: "var(--bg)", padding: "48px max(16px, env(safe-area-inset-left, 0px)) 24px" }}>
      <div className="max-w-[1200px] mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10 pb-8">
        <div>
          <h4 className="text-[0.9rem] font-semibold mb-4" style={{ color: "var(--fg)" }}>RESOURCES</h4>
          {[
            { href: "/", label: "HOME" },
            { href: "/about", label: "ABOUT US" },
            { href: "/developer", label: "DEVELOPER" },
            { href: "/blog", label: "BLOG" },
            { href: "/privacy-policy", label: "PRIVACY POLICY" },
            { href: "/terms", label: "TERMS & CONDITIONS" },
          ].map((l) => (
            <Link
              key={l.label}
              href={l.href}
              className="block no-underline text-[0.85rem] py-1 uppercase tracking-wide transition-colors duration-200 hover:text-[var(--accent)]"
              style={{ color: "var(--fg-muted)", letterSpacing: "0.03em" }}
            >
              {l.label}
            </Link>
          ))}
        </div>
        <div>
          <h4 className="text-[0.9rem] font-semibold mb-4" style={{ color: "var(--fg)" }}>CATEGORIES</h4>
          {[
            { href: "/category/puzzle", label: "PUZZLE GAMES" },
            { href: "/category/arcade", label: "ARCADE GAMES" },
            { href: "/category/strategy", label: "STRATEGY GAMES" },
            { href: "/category/classic", label: "CLASSIC GAMES" },
            { href: "/category/brain", label: "BRAIN GAMES" },
          ].map((l) => (
            <Link
              key={l.label}
              href={l.href}
              className="block no-underline text-[0.85rem] py-1 uppercase tracking-wide transition-colors duration-200 hover:text-[var(--accent)]"
              style={{ color: "var(--fg-muted)", letterSpacing: "0.03em" }}
            >
              {l.label}
            </Link>
          ))}
        </div>
        <div>
          <h4 className="text-[0.9rem] font-semibold mb-4" style={{ color: "var(--fg)" }}>TOP GAMES</h4>
          {[
            { href: "/game/tetris", label: "TETRIS" },
            { href: "/game/space-invaders", label: "SPACE INVADERS" },
            { href: "/game/pong", label: "PONG" },
            { href: "/game/connect-four", label: "CONNECT FOUR" },
            { href: "/game/wordle", label: "WORDLE" },
          ].map((l) => (
            <Link
              key={l.label}
              href={l.href}
              className="block no-underline text-[0.85rem] py-1 uppercase tracking-wide transition-colors duration-200 hover:text-[var(--accent)]"
              style={{ color: "var(--fg-muted)", letterSpacing: "0.03em" }}
            >
              {l.label}
            </Link>
          ))}
        </div>
        <div>
          <h4 className="text-[0.9rem] font-semibold mb-4" style={{ color: "var(--fg)" }}>GUIDES</h4>
          {[
            { href: "/how-to-play", label: "ALL GAME GUIDES" },
            { href: "/how-to-play/tetris", label: "HOW TO PLAY TETRIS" },
            { href: "/how-to-play/snake", label: "HOW TO PLAY SNAKE" },
            { href: "/how-to-play/2048", label: "HOW TO PLAY 2048" },
            { href: "/how-to-play/wordle", label: "HOW TO PLAY WORDLE" },
            { href: "/how-to-play/flappy-bird", label: "HOW TO PLAY FLAPPY BIRD" },
          ].map((l) => (
            <Link
              key={l.label}
              href={l.href}
              className="block no-underline text-[0.85rem] py-1 uppercase tracking-wide transition-colors duration-200 hover:text-[var(--accent)]"
              style={{ color: "var(--fg-muted)", letterSpacing: "0.03em" }}
            >
              {l.label}
            </Link>
          ))}
        </div>
        <div>
          <Link
            href="/contact"
            className="inline-block no-underline px-7 py-2.5 rounded-md text-[0.85rem] font-semibold uppercase text-white mt-2 transition-all duration-200 hover:translate-y-[-1px]"
            style={{ background: "var(--accent)", letterSpacing: "0.04em" }}
          >
            Contact Us
          </Link>
        </div>
      </div>
      <div
        className="max-w-[1200px] mx-auto pt-5 flex items-center justify-between flex-wrap gap-3"
        style={{ borderTop: "1px solid var(--border)" }}
      >
        <div className="flex gap-3">
          <a href="#" aria-label="Facebook" className="transition-colors duration-200 hover:text-[var(--accent)]" style={{ color: "var(--fg-muted)" }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" /></svg>
          </a>
          <a href="#" aria-label="Instagram" className="transition-colors duration-200 hover:text-[var(--accent)]" style={{ color: "var(--fg-muted)" }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="2" width="20" height="20" rx="5" /><circle cx="12" cy="12" r="5" /></svg>
          </a>
        </div>
        <span className="text-[0.78rem]" style={{ color: "var(--fg-muted)" }}>
          Copyright &copy; 2026 Playzogame.com
        </span>
      </div>
    </footer>
  );
}
