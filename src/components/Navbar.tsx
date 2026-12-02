"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const links = [
  { href: "/", label: "Home" },
  { href: "/blog", label: "Blog" },
  { href: "/about", label: "About Us" },
  { href: "/developer", label: "Developer" },
  { href: "/contact", label: "Contact Us" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <>
      <nav
        className="sticky top-0 z-100 border-b"
        style={{
          background: "var(--bg-nav)",
          backdropFilter: "blur(20px)",
          WebkitBackdropFilter: "blur(20px)",
          borderColor: "var(--border)",
          padding: "0 max(16px, env(safe-area-inset-left, 0px))",
        }}
      >
        <div className="max-w-[1200px] mx-auto flex items-center h-[60px] relative">
          <Link href="/" className="flex items-center gap-[9px] no-underline shrink-0">
            <span
              className="font-normal text-[1.2rem]"
              style={{ fontFamily: "'Sigmar One', sans-serif", letterSpacing: "-0.02em" }}
            >
              <span style={{ color: "#4c1d95" }}>Playzo</span>
              <span style={{ color: "#a78bfa" }}>Game</span>
            </span>
          </Link>

          <ul
            className="hidden md:flex items-center gap-[2px] list-none absolute left-1/2"
            style={{ transform: "translateX(-50%)" }}
          >
            {links.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="no-underline text-[0.82rem] font-medium px-3 py-1.5 rounded-[7px] transition-all duration-200"
                  style={{
                    color:
                      pathname === l.href || (l.href !== "/" && pathname.startsWith(l.href))
                        ? "var(--accent)"
                        : "var(--fg-muted)",
                  }}
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>

          <button
            className="md:hidden ml-auto bg-transparent border-none cursor-pointer p-1.5"
            style={{ color: "var(--fg)" }}
            onClick={() => setOpen(!open)}
            aria-label="Menu"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <line x1="3" y1="6" x2="21" y2="6" />
              <line x1="3" y1="12" x2="21" y2="12" />
              <line x1="3" y1="18" x2="21" y2="18" />
            </svg>
          </button>
        </div>
      </nav>

      {open && (
        <div
          className="md:hidden fixed top-[60px] left-0 right-0 z-99 flex flex-col gap-0.5"
          style={{
            background: "var(--bg-card)",
            borderBottom: "1px solid var(--border)",
            padding: "12px max(16px, env(safe-area-inset-left, 0px))",
            boxShadow: "0 10px 25px rgba(0,0,0,0.08)",
          }}
        >
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="no-underline text-[0.85rem] font-medium px-3.5 py-2 rounded-lg"
              style={{ color: "var(--fg)" }}
              onClick={() => setOpen(false)}
            >
              {l.label}
            </Link>
          ))}
        </div>
      )}
    </>
  );
}
