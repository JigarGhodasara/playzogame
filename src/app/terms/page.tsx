import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: "Terms and conditions for using PlayzoGame.com and playing our free online browser games.",
  alternates: { canonical: "https://www.playzogame.com/terms" },
};

export default function TermsPage() {
  return (
    <>
      <div className="text-center" style={{ padding: "60px max(16px, env(safe-area-inset-left, 0px)) 40px" }}>
        <h1 className="text-[2.6rem] font-black" style={{ letterSpacing: "0.06em" }}>
          TERMS &amp;{" "}
          <span
            style={{
              background: "var(--gradient)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            CONDITIONS
          </span>
        </h1>
        <p className="mt-2 text-[0.88rem] font-semibold uppercase" style={{ color: "var(--fg-muted)", letterSpacing: "0.06em" }}>
          LAST UPDATED: DECEMBER 8, 2026
        </p>
      </div>

      <div className="max-w-[900px] mx-auto" style={{ padding: "0 max(16px, env(safe-area-inset-left, 0px)) 60px" }}>
        {[
          {
            title: "ACCEPTANCE OF TERMS",
            content:
              "WELCOME TO PLAYZOGAME.COM. BY ACCESSING OR USING THIS WEBSITE AND PLAYING OUR GAMES, YOU AGREE TO THESE TERMS & CONDITIONS. IF YOU DO NOT AGREE WITH ANY PART OF THESE TERMS, PLEASE DO NOT USE THE WEBSITE.",
          },
          {
            title: "USE OF THE WEBSITE",
            content:
              "PLAYZOGAME OFFERS FREE BROWSER GAMES FOR PERSONAL, NON-COMMERCIAL ENTERTAINMENT. NO ACCOUNT, DOWNLOAD, OR PAYMENT IS REQUIRED. YOU AGREE NOT TO:\n\n• USE THE WEBSITE FOR ANY UNLAWFUL PURPOSE.\n• ATTEMPT TO DISRUPT, DAMAGE, OR GAIN UNAUTHORIZED ACCESS TO THE WEBSITE OR ITS SERVERS.\n• USE BOTS, SCRAPERS, OR AUTOMATED TOOLS TO ACCESS THE WEBSITE IN A WAY THAT HARMS ITS PERFORMANCE.\n• COPY, RESELL, OR REDISTRIBUTE OUR GAMES OR CONTENT WITHOUT PERMISSION.",
          },
          {
            title: "INTELLECTUAL PROPERTY",
            content:
              "THE PLAYZOGAME NAME, LOGO, WEBSITE DESIGN, ARTICLES, AND GAME CODE ON THIS WEBSITE ARE OWNED BY PLAYZOGAME UNLESS STATED OTHERWISE. NAMES OF CLASSIC GAMES ARE USED ONLY TO DESCRIBE THE STYLE OF GAMEPLAY AND MAY BE TRADEMARKS OF THEIR RESPECTIVE OWNERS. PLAYZOGAME IS NOT AFFILIATED WITH OR ENDORSED BY THOSE OWNERS.",
          },
          {
            title: "ADVERTISEMENTS",
            content:
              "THIS WEBSITE IS SUPPORTED BY ADVERTISING, INCLUDING ADS SERVED BY GOOGLE ADSENSE. ADS ARE PROVIDED BY THIRD PARTIES AND WE DO NOT CONTROL OR ENDORSE THE PRODUCTS OR SERVICES ADVERTISED. YOUR DEALINGS WITH ANY ADVERTISER ARE SOLELY BETWEEN YOU AND THAT ADVERTISER.",
          },
          {
            title: "THIRD-PARTY LINKS",
            content:
              "THE WEBSITE MAY CONTAIN LINKS TO OTHER WEBSITES. WE ARE NOT RESPONSIBLE FOR THE CONTENT, POLICIES, OR PRACTICES OF ANY THIRD-PARTY WEBSITE. VISITING THOSE WEBSITES IS AT YOUR OWN RISK.",
          },
          {
            title: "GAME DATA AND SCORES",
            content:
              "SCORES AND GAME PROGRESS MAY BE STORED ONLY IN YOUR OWN BROWSER AND CAN BE LOST IF YOU CLEAR YOUR BROWSER DATA, CHANGE DEVICES, OR IF WE UPDATE A GAME. WE DO NOT GUARANTEE THAT SCORES OR PROGRESS WILL BE SAVED.",
          },
          {
            title: "DISCLAIMER OF WARRANTIES",
            content:
              "THE WEBSITE AND ALL GAMES ARE PROVIDED \"AS IS\" AND \"AS AVAILABLE\" WITHOUT WARRANTIES OF ANY KIND. WE DO NOT GUARANTEE THAT THE WEBSITE WILL ALWAYS BE AVAILABLE, ERROR-FREE, OR WORK ON EVERY DEVICE AND BROWSER.",
          },
          {
            title: "LIMITATION OF LIABILITY",
            content:
              "TO THE FULLEST EXTENT PERMITTED BY LAW, PLAYZOGAME SHALL NOT BE LIABLE FOR ANY DIRECT, INDIRECT, OR INCIDENTAL DAMAGES ARISING FROM YOUR USE OF, OR INABILITY TO USE, THE WEBSITE OR ITS GAMES.",
          },
          {
            title: "CHILDREN",
            content:
              "OUR GAMES ARE SUITABLE FOR A GENERAL AUDIENCE. IF YOU ARE UNDER 13, PLEASE USE THIS WEBSITE WITH THE PERMISSION AND SUPERVISION OF A PARENT OR GUARDIAN.",
          },
          {
            title: "PRIVACY",
            content:
              "YOUR USE OF THE WEBSITE IS ALSO GOVERNED BY OUR PRIVACY POLICY, WHICH EXPLAINS HOW WE COLLECT AND USE INFORMATION, INCLUDING COOKIES USED FOR ANALYTICS AND ADVERTISING.",
          },
          {
            title: "CHANGES TO THESE TERMS",
            content:
              "WE MAY UPDATE THESE TERMS & CONDITIONS FROM TIME TO TIME. ANY CHANGES WILL BE POSTED ON THIS PAGE WITH AN UPDATED DATE. CONTINUING TO USE THE WEBSITE AFTER CHANGES MEANS YOU ACCEPT THE UPDATED TERMS.",
          },
          {
            title: "CONTACT US",
            content:
              "IF YOU HAVE ANY QUESTIONS ABOUT THESE TERMS & CONDITIONS, PLEASE CONTACT US THROUGH OUR CONTACT PAGE OR EMAIL HELP.PLAYZOGAME@GMAIL.COM.",
          },
        ].map((section) => (
          <div
            key={section.title}
            className="mb-8 rounded-xl p-6"
            style={{ background: "var(--card)", border: "1px solid var(--border)" }}
          >
            <h2
              className="text-[1.1rem] font-bold mb-3"
              style={{ color: "var(--accent)", letterSpacing: "0.05em" }}
            >
              {section.title}
            </h2>
            <p
              className="text-[0.88rem] leading-relaxed whitespace-pre-line"
              style={{ color: "var(--fg-muted)", letterSpacing: "0.02em" }}
            >
              {section.content}
            </p>
          </div>
        ))}
      </div>
    </>
  );
}
