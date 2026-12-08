import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Developers",
  description: "Information for game developers who want to work with PlayzoGame.",
  alternates: { canonical: "https://www.playzogame.com/developer" },
};

export default function DeveloperPage() {
  return (
    <div className="max-w-[720px] mx-auto" style={{ padding: "60px max(16px, env(safe-area-inset-left, 0px))" }}>
      <h1 className="text-center text-[2.2rem] font-black mb-10 uppercase" style={{ letterSpacing: "0.04em" }}>
        DEVELOPERS -{" "}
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

      <div className="flex flex-col gap-6 mb-16">
        <p className="text-[0.95rem] leading-[1.9]" style={{ color: "var(--fg-muted)" }}>
          PLAYZOGAME IS A FREE ONLINE GAMING PLATFORM THAT HOSTS BROWSER-BASED GAMES FOR MILLIONS OF PLAYERS WORLDWIDE. OUR PLATFORM PROVIDES A CURATED SPACE WHERE DEVELOPERS CAN SHOWCASE THEIR CREATIONS TO A MASSIVE AND ENGAGED AUDIENCE.
        </p>
        <p className="text-[0.95rem] leading-[1.9]" style={{ color: "var(--fg-muted)" }}>
          WE GIVE CREATORS FULL CONTROL OVER HOW THEIR GAMES ARE PRESENTED. FROM GAME DESCRIPTIONS AND THUMBNAILS TO CATEGORIES AND TAGS, YOU DECIDE HOW PLAYERS DISCOVER YOUR WORK. OUR TEAM ENSURES YOUR GAME IS HIGHLIGHTED TO THE RIGHT AUDIENCE.
        </p>
        <p className="text-[0.95rem] leading-[1.9]" style={{ color: "var(--fg-muted)" }}>
          WITH OVER A MILLION MONTHLY VISITORS, YOUR GAME GETS THE EXPOSURE IT DESERVES. OUR PLATFORM IS OPTIMIZED FOR DISCOVERABILITY, SO WHETHER YOUR GAME IS A CASUAL PUZZLER OR AN INTENSE ACTION TITLE, PLAYERS WILL FIND IT.
        </p>
        <p className="text-[0.95rem] leading-[1.9]" style={{ color: "var(--fg-muted)" }}>
          WE SUPPORT MULTIPLE MONETIZATION OPTIONS INCLUDING IN-GAME ADS AND SPONSORSHIP OPPORTUNITIES. OUR DEVELOPER DASHBOARD GIVES YOU REAL-TIME ANALYTICS ON PLAYS, ENGAGEMENT, AND REVENUE SO YOU CAN MAKE DATA-DRIVEN DECISIONS.
        </p>
      </div>

      <div className="text-center mb-16">
        <h2 className="text-[1.4rem] font-extrabold mb-4 uppercase" style={{ letterSpacing: "0.04em" }}>
          CONTACT US AND JOIN NOW
        </h2>
        <p className="text-[0.95rem]" style={{ color: "var(--fg-muted)" }}>
          help.playzogame@gmail.com
        </p>
      </div>
    </div>
  );
}
