import type { Metadata } from "next";
import ContactForm from "./ContactForm";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Contact the PlayzoGame team with questions, feedback or game suggestions.",
  alternates: { canonical: "https://www.playzogame.com/contact" },
};

export default function ContactPage() {
  return (
    <>
      <div className="text-center" style={{ padding: "60px max(16px, env(safe-area-inset-left, 0px)) 40px" }}>
        <h1 className="text-[2.6rem] font-black" style={{ letterSpacing: "0.06em" }}>
          CONTACT{" "}
          <span
            style={{
              background: "var(--gradient)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            US
          </span>
        </h1>
        <p className="mt-2 text-[0.88rem] font-semibold uppercase" style={{ color: "var(--fg-muted)", letterSpacing: "0.06em" }}>
          WE&apos;D LOVE TO HEAR FROM YOU — GET IN TOUCH WITH OUR TEAM
        </p>
      </div>

      <div className="max-w-[900px] mx-auto" style={{ padding: "0 max(16px, env(safe-area-inset-left, 0px)) 60px" }}>
        {/* Contact Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-10">
          {[
            {
              icon: (
                <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" stroke="var(--accent)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" /><polyline points="22,6 12,13 2,6" />
                </svg>
              ),
              title: "EMAIL",
              text: "help.playzogame@gmail.com",
            },
            {
              icon: (
                <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" stroke="var(--accent)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" />
                </svg>
              ),
              title: "LOCATION",
              text: "Worldwide — 100% Online Platform",
            },
            {
              icon: (
                <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" stroke="var(--accent)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" />
                </svg>
              ),
              title: "RESPONSE TIME",
              text: "Within 24 - 48 Hours",
            },
          ].map((c) => (
            <div
              key={c.title}
              className="text-center py-7 px-5 rounded-[var(--radius)] transition-all duration-200 hover:translate-y-[-3px]"
              style={{ background: "var(--bg-card)", border: "1px solid var(--border)" }}
            >
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-4"
                style={{ background: "var(--gradient-soft)" }}
              >
                {c.icon}
              </div>
              <h3 className="text-[0.9rem] font-bold mb-1.5">{c.title}</h3>
              <p className="text-[0.85rem]" style={{ color: "var(--fg-muted)" }}>{c.text}</p>
            </div>
          ))}
        </div>

        {/* Contact Form */}
        <h2 className="text-[1.4rem] font-extrabold mb-4 uppercase" style={{ color: "var(--accent-2)", letterSpacing: "0.02em" }}>
          SEND US A MESSAGE
        </h2>
        <ContactForm />
      </div>
    </>
  );
}
