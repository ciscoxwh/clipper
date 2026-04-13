"use client";

const buttons = [
  { label: "watch a video of Clipper in action", bg: "#F2A8B8", bold: false, scrollTo: "page-3" },
  { label: "get started with a guide!",          bg: "#A8BAF2", bold: true,  scrollTo: null },
  { label: "listen to some Clipper-made tunes",  bg: "#F2D4A8", bold: false, scrollTo: null },
];

export default function ActionButtons() {
  function handleClick(scrollTo: string | null) {
    if (!scrollTo) return;
    document.getElementById(scrollTo)?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap", justifyContent: "center" }}>
      {buttons.map(({ label, bg, bold, scrollTo }) => (
        <button
          key={label}
          onClick={() => handleClick(scrollTo)}
          style={{
            backgroundColor: bg,
            color: "#000",
            border: "4px solid #fff",
            fontFamily: '"Decima Mono Pro", monospace',
            fontSize: "0.85rem",
            letterSpacing: "0.08em",
            padding: "0.75rem 1.25rem",
            cursor: "pointer",
            whiteSpace: "nowrap",
            fontWeight: bold ? 700 : 400,
          }}
        >
          {label}
        </button>
      ))}
    </div>
  );
}
