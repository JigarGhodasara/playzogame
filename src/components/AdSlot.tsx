export default function AdSlot({ className = "" }: { className?: string }) {
  return (
    <div
      className={`flex items-center justify-center rounded-[var(--radius)] ${className}`}
      style={{
        background: "var(--ad-bg)",
        border: "1.5px dashed var(--ad-border)",
        minHeight: "100px",
      }}
    >
      <span
        className="text-[0.7rem] font-bold"
        style={{ color: "var(--ad-text)", letterSpacing: "0.12em" }}
      >
        ADVERTISEMENT
      </span>
    </div>
  );
}
