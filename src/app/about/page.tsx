import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us",
  description: "About PlayzoGame — a free browser games site with no downloads and no signups.",
  alternates: { canonical: "https://www.playzogame.com/about" },
};

export default function AboutPage() {
  return (
    <>
      <div className="text-center" style={{ padding: "60px max(16px, env(safe-area-inset-left, 0px)) 40px" }}>
        <h1 className="text-[2.6rem] font-black" style={{ letterSpacing: "0.06em" }}>
          ABOUT{" "}
          <span
            style={{
              background: "var(--gradient)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            PLAYZOGAME
          </span>
        </h1>
        <p className="mt-2 text-[0.88rem] font-semibold uppercase" style={{ color: "var(--fg-muted)", letterSpacing: "0.06em" }}>
          YOUR FAVORITE DESTINATION FOR FREE ONLINE GAMES
        </p>
      </div>

      <div className="max-w-[900px] mx-auto" style={{ padding: "0 max(16px, env(safe-area-inset-left, 0px)) 60px" }}>
        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-12">
          {[
            { num: "1M+", label: "MONTHLY PLAYERS" },
            { num: "24/7", label: "AVAILABLE" },
          ].map((s) => (
            <div
              key={s.label}
              className="text-center py-8 rounded-[var(--radius)] transition-all duration-200 hover:translate-y-[-3px]"
              style={{ background: "var(--bg-card)", border: "1px solid var(--border)", boxShadow: "var(--shadow)" }}
            >
              <div className="text-[2rem] font-black" style={{ background: "var(--gradient)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
                {s.num}
              </div>
              <div className="text-[0.78rem] font-bold mt-1 uppercase" style={{ color: "var(--fg-muted)", letterSpacing: "0.08em" }}>
                {s.label}
              </div>
            </div>
          ))}
        </div>

        {/* Who We Are */}
        <div className="mb-12">
          <h2 className="text-[1.4rem] font-extrabold mb-4 uppercase" style={{ color: "var(--accent-2)", letterSpacing: "0.02em" }}>
            WHO WE ARE
          </h2>
          <p className="text-[0.95rem] leading-[1.8] mb-3" style={{ color: "var(--fg-muted)" }}>
            PLAYZOGAME IS A FREE ONLINE GAMING PLATFORM DEDICATED TO PROVIDING THE BEST GAMING EXPERIENCE FOR PLAYERS WORLDWIDE. OUR MISSION IS SIMPLE: MAKE GAMING ACCESSIBLE, ENJOYABLE, AND COMPLETELY FREE FOR EVERYONE.
          </p>
          <p className="text-[0.95rem] leading-[1.8]" style={{ color: "var(--fg-muted)" }}>
            WE BELIEVE THAT GREAT GAMES SHOULD BE AVAILABLE TO EVERYONE, REGARDLESS OF DEVICE OR LOCATION. THAT&apos;S WHY ALL OUR GAMES WORK DIRECTLY IN YOUR BROWSER — NO DOWNLOADS, NO INSTALLATIONS, NO HASSLE.
          </p>
        </div>

        {/* Values */}
        <div className="mb-12">
          <h2 className="text-[1.4rem] font-extrabold mb-4 uppercase" style={{ color: "var(--accent-2)", letterSpacing: "0.02em" }}>
            WHAT WE STAND FOR
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            {[
              { icon: "🎮", title: "FREE GAMING", desc: "EVERY GAME ON OUR PLATFORM IS COMPLETELY FREE TO PLAY. NO HIDDEN FEES, NO PAYWALLS." },
              { icon: "🌍", title: "ACCESSIBLE", desc: "PLAY ON ANY DEVICE WITH A BROWSER. DESKTOP, TABLET, OR MOBILE — WE'VE GOT YOU COVERED." },
              { icon: "🛡️", title: "SAFE & SECURE", desc: "WE PRIORITIZE YOUR SAFETY. NO DOWNLOADS MEANS NO RISK OF MALWARE OR VIRUSES." },
            ].map((v) => (
              <div
                key={v.title}
                className="text-center p-6 rounded-[var(--radius)] transition-all duration-200 hover:translate-y-[-3px]"
                style={{ background: "var(--bg-card)", border: "1px solid var(--border)" }}
              >
                <div className="text-[2rem] mb-3">{v.icon}</div>
                <h3 className="text-[0.9rem] font-bold mb-2">{v.title}</h3>
                <p className="text-[0.82rem] leading-[1.6]" style={{ color: "var(--fg-muted)" }}>{v.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Our Story */}
        <div className="mb-12">
          <h2 className="text-[1.4rem] font-extrabold mb-4 uppercase" style={{ color: "var(--accent-2)", letterSpacing: "0.02em" }}>
            OUR STORY
          </h2>
          <p className="text-[0.95rem] leading-[1.8] mb-3" style={{ color: "var(--fg-muted)" }}>
            PLAYZOGAME WAS BORN FROM A SIMPLE IDEA: WHAT IF ANYONE COULD PLAY HIGH-QUALITY GAMES WITHOUT BARRIERS? WE STARTED AS A SMALL PROJECT AND HAVE GROWN INTO A PLATFORM SERVING MILLIONS OF PLAYERS EVERY MONTH.
          </p>
          <p className="text-[0.95rem] leading-[1.8]" style={{ color: "var(--fg-muted)" }}>
            TODAY, WE CONTINUE TO EXPAND OUR LIBRARY WITH NEW AND EXCITING GAMES, ALWAYS KEEPING OUR CORE PROMISE: FREE, ACCESSIBLE, AND FUN GAMING FOR ALL.
          </p>
        </div>

        {/* Why Choose Us */}
        <div className="mb-12">
          <h2 className="text-[1.4rem] font-extrabold mb-4 uppercase" style={{ color: "var(--accent-2)", letterSpacing: "0.02em" }}>
            WHY CHOOSE PLAYZOGAME
          </h2>
          <p className="text-[0.95rem] leading-[1.8]" style={{ color: "var(--fg-muted)" }}>
            WITH THOUSANDS OF GAMES ACROSS EVERY GENRE, INSTANT BROWSER-BASED PLAY, AND A COMMUNITY OF MILLIONS, PLAYZOGAME IS THE ULTIMATE DESTINATION FOR FREE ONLINE GAMING. JOIN US AND START PLAYING TODAY!
          </p>
        </div>
      </div>
    </>
  );
}
