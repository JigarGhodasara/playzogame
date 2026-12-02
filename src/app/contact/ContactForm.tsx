"use client";

export default function ContactForm() {
  return (
    <div
      className="rounded-[var(--radius)] p-9"
      style={{ background: "var(--bg-card)", border: "1px solid var(--border)" }}
    >
      <form onSubmit={(e) => e.preventDefault()}>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
          <div className="flex flex-col gap-1.5">
            <label className="text-[0.82rem] font-bold uppercase" style={{ letterSpacing: "0.04em" }}>YOUR NAME</label>
            <input
              type="text"
              placeholder="Enter your name"
              className="rounded-lg px-3.5 py-2.5 text-[0.9rem] outline-none transition-colors duration-200 focus:border-[var(--accent)]"
              style={{ background: "var(--bg)", border: "1px solid var(--border)", color: "var(--fg)", fontFamily: "'Nunito', sans-serif" }}
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="text-[0.82rem] font-bold uppercase" style={{ letterSpacing: "0.04em" }}>YOUR EMAIL</label>
            <input
              type="email"
              placeholder="Enter your email"
              className="rounded-lg px-3.5 py-2.5 text-[0.9rem] outline-none transition-colors duration-200 focus:border-[var(--accent)]"
              style={{ background: "var(--bg)", border: "1px solid var(--border)", color: "var(--fg)", fontFamily: "'Nunito', sans-serif" }}
            />
          </div>
        </div>
        <div className="flex flex-col gap-1.5 mb-4">
          <label className="text-[0.82rem] font-bold uppercase" style={{ letterSpacing: "0.04em" }}>SUBJECT</label>
          <input
            type="text"
            placeholder="Enter subject"
            className="rounded-lg px-3.5 py-2.5 text-[0.9rem] outline-none transition-colors duration-200 focus:border-[var(--accent)]"
            style={{ background: "var(--bg)", border: "1px solid var(--border)", color: "var(--fg)", fontFamily: "'Nunito', sans-serif" }}
          />
        </div>
        <div className="flex flex-col gap-1.5 mb-4">
          <label className="text-[0.82rem] font-bold uppercase" style={{ letterSpacing: "0.04em" }}>MESSAGE</label>
          <textarea
            placeholder="Write your message here..."
            rows={5}
            className="rounded-lg px-3.5 py-2.5 text-[0.9rem] outline-none resize-y transition-colors duration-200 focus:border-[var(--accent)]"
            style={{ background: "var(--bg)", border: "1px solid var(--border)", color: "var(--fg)", fontFamily: "'Nunito', sans-serif" }}
          />
        </div>
        <button
          type="submit"
          className="mt-2 px-9 py-3 rounded-lg text-[0.9rem] font-bold uppercase text-white border-none cursor-pointer transition-all duration-200 hover:translate-y-[-2px]"
          style={{ background: "var(--accent)", letterSpacing: "0.06em", fontFamily: "'Nunito', sans-serif" }}
        >
          SEND MESSAGE
        </button>
      </form>
    </div>
  );
}
