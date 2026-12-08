import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How PlayzoGame collects, uses and protects information, including cookies used for analytics and advertising.",
  alternates: { canonical: "https://www.playzogame.com/privacy-policy" },
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <div className="text-center" style={{ padding: "60px max(16px, env(safe-area-inset-left, 0px)) 40px" }}>
        <h1 className="text-[2.6rem] font-black" style={{ letterSpacing: "0.06em" }}>
          PRIVACY{" "}
          <span
            style={{
              background: "var(--gradient)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            POLICY
          </span>
        </h1>
        <p className="mt-2 text-[0.88rem] font-semibold uppercase" style={{ color: "var(--fg-muted)", letterSpacing: "0.06em" }}>
          LAST UPDATED: DECEMBER 2, 2026
        </p>
      </div>

      <div className="max-w-[900px] mx-auto" style={{ padding: "0 max(16px, env(safe-area-inset-left, 0px)) 60px" }}>
        {[
          {
            title: "INTRODUCTION",
            content:
              "WELCOME TO PLAYZOGAME.COM. YOUR PRIVACY IS IMPORTANT TO US. THIS PRIVACY POLICY EXPLAINS HOW WE COLLECT, USE, AND PROTECT YOUR INFORMATION WHEN YOU VISIT OUR WEBSITE AND PLAY OUR FREE ONLINE GAMES.",
          },
          {
            title: "INFORMATION WE COLLECT",
            content:
              "WE MAY COLLECT THE FOLLOWING TYPES OF INFORMATION:\n\n• USAGE DATA: PAGES VISITED, TIME SPENT ON THE SITE, GAMES PLAYED, AND OTHER INTERACTION DATA.\n• DEVICE INFORMATION: BROWSER TYPE, OPERATING SYSTEM, SCREEN RESOLUTION, AND DEVICE TYPE.\n• COOKIES AND SIMILAR TECHNOLOGIES: WE USE COOKIES TO IMPROVE YOUR EXPERIENCE AND FOR ANALYTICS PURPOSES.\n• INFORMATION YOU PROVIDE: IF YOU CONTACT US THROUGH OUR CONTACT FORM, WE COLLECT YOUR NAME, EMAIL ADDRESS, AND MESSAGE.",
          },
          {
            title: "HOW WE USE YOUR INFORMATION",
            content:
              "WE USE THE COLLECTED INFORMATION TO:\n\n• PROVIDE AND MAINTAIN OUR WEBSITE AND GAMES.\n• IMPROVE USER EXPERIENCE AND WEBSITE PERFORMANCE.\n• ANALYZE WEBSITE TRAFFIC AND USAGE PATTERNS.\n• DISPLAY RELEVANT ADVERTISEMENTS THROUGH GOOGLE ADSENSE.\n• RESPOND TO YOUR INQUIRIES AND SUPPORT REQUESTS.",
          },
          {
            title: "GOOGLE ADSENSE & ADVERTISING",
            content:
              "WE USE GOOGLE ADSENSE TO DISPLAY ADVERTISEMENTS ON OUR WEBSITE. GOOGLE ADSENSE MAY USE COOKIES AND WEB BEACONS TO SERVE ADS BASED ON YOUR PRIOR VISITS TO OUR WEBSITE OR OTHER WEBSITES. GOOGLE'S USE OF ADVERTISING COOKIES ENABLES IT AND ITS PARTNERS TO SERVE ADS BASED ON YOUR VISIT TO OUR SITE AND/OR OTHER SITES ON THE INTERNET. YOU MAY OPT OUT OF PERSONALIZED ADVERTISING BY VISITING GOOGLE ADS SETTINGS.",
          },
          {
            title: "COOKIES",
            content:
              "COOKIES ARE SMALL TEXT FILES STORED ON YOUR DEVICE. WE USE COOKIES FOR:\n\n• ESSENTIAL WEBSITE FUNCTIONALITY.\n• ANALYTICS AND PERFORMANCE MONITORING.\n• ADVERTISING PURPOSES (GOOGLE ADSENSE).\n\nYOU CAN CONTROL COOKIES THROUGH YOUR BROWSER SETTINGS. DISABLING COOKIES MAY AFFECT SOME WEBSITE FEATURES.",
          },
          {
            title: "THIRD-PARTY SERVICES",
            content:
              "OUR WEBSITE MAY USE THIRD-PARTY SERVICES INCLUDING:\n\n• GOOGLE ADSENSE FOR ADVERTISING.\n• GOOGLE ANALYTICS FOR WEBSITE ANALYTICS.\n• VERCEL FOR WEBSITE HOSTING.\n\nTHESE SERVICES MAY COLLECT INFORMATION AS DESCRIBED IN THEIR OWN PRIVACY POLICIES.",
          },
          {
            title: "CHILDREN'S PRIVACY",
            content:
              "OUR WEBSITE IS DESIGNED FOR A GENERAL AUDIENCE. WE DO NOT KNOWINGLY COLLECT PERSONAL INFORMATION FROM CHILDREN UNDER 13. IF YOU BELIEVE WE HAVE COLLECTED INFORMATION FROM A CHILD UNDER 13, PLEASE CONTACT US IMMEDIATELY.",
          },
          {
            title: "DATA SECURITY",
            content:
              "WE TAKE REASONABLE MEASURES TO PROTECT YOUR INFORMATION FROM UNAUTHORIZED ACCESS, ALTERATION, OR DESTRUCTION. HOWEVER, NO METHOD OF TRANSMISSION OVER THE INTERNET IS 100% SECURE.",
          },
          {
            title: "YOUR RIGHTS",
            content:
              "YOU HAVE THE RIGHT TO:\n\n• ACCESS THE PERSONAL DATA WE HOLD ABOUT YOU.\n• REQUEST CORRECTION OR DELETION OF YOUR DATA.\n• OPT OUT OF PERSONALIZED ADVERTISING.\n• DISABLE COOKIES THROUGH YOUR BROWSER SETTINGS.",
          },
          {
            title: "CHANGES TO THIS POLICY",
            content:
              "WE MAY UPDATE THIS PRIVACY POLICY FROM TIME TO TIME. ANY CHANGES WILL BE POSTED ON THIS PAGE WITH AN UPDATED DATE. WE ENCOURAGE YOU TO REVIEW THIS POLICY PERIODICALLY.",
          },
          {
            title: "CONTACT US",
            content:
              "IF YOU HAVE ANY QUESTIONS ABOUT THIS PRIVACY POLICY, PLEASE CONTACT US THROUGH OUR CONTACT PAGE.",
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
