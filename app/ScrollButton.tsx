"use client";

export default function ScrollButton() {
  return (
    <button
      onClick={() => document.getElementById("page-2")?.scrollIntoView({ behavior: "smooth" })}
      style={{
        backgroundColor: "#b0d4f1",
        color: "#000",
        border: "4px solid #fff",
        fontFamily: '"Decima Mono Pro", monospace',
        fontSize: "1rem",
        letterSpacing: "0.1em",
        padding: "0.75rem 2rem",
        cursor: "pointer",
        whiteSpace: "nowrap",
      }}
    >
      make your own Clipper
    </button>
  );
}
