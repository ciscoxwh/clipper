"use client";
import { useState } from "react";

const clippers = [
  { n: 1, name: "CLIPPER" },
  { n: 2, name: "SLAPPER" },
  { n: 3, name: "MINYUN" },
  { n: 4, name: "BUSINESS" },
  { n: 5, name: "HORSESHOE" },
  { n: 6, name: "BOAT" },
  { n: 7, name: "DECLINE" },
  { n: 8, name: "JELLY" },
  { n: 9, name: "SLACKER" },
];

export default function GallerySection({ bg, nextBg }: { bg: string; nextBg?: string }) {
  const [offset, setOffset] = useState(0);

  const displayed = clippers.map((_, i) => clippers[(i + offset) % clippers.length]);

  function prev() {
    setOffset((o) => (o - 1 + clippers.length) % clippers.length);
  }
  function next() {
    setOffset((o) => (o + 1) % clippers.length);
  }

  return (
    <section
      id="page-4"
      style={{
        backgroundColor: bg,
        height: "100vh",
        scrollSnapAlign: "start",
        position: "relative",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: "1.5rem",
      }}
    >
      <div
        style={{
          fontFamily: '"Decima Mono Pro", monospace',
          fontSize: "1.75rem",
          letterSpacing: "0.15em",
          fontWeight: 700,
          color: "#1a1a1a",
        }}
      >
        THE CLIPPER GALLERY
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: "1.5rem" }}>
        {/* Left arrow */}
        <button
          onClick={prev}
          aria-label="Previous"
          style={{
            backgroundColor: "#1a1a1a",
            border: "4px solid #1a1a1a",
            color: "#fff",
            fontFamily: '"Decima Mono Pro", monospace',
            fontSize: "1.5rem",
            width: "3rem",
            height: "3rem",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
          }}
        >
          ←
        </button>

        {/* 3×3 grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: "1.25rem",
          }}
        >
          {displayed.map(({ n, name }, i) => (
            <div
              key={i}
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: "0.4rem",
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={`/all%20clippers/CLIPPER%20${n}.png`}
                alt={name}
                style={{ width: "min(160px, 16vw)", height: "auto" }}
              />
              <div
                style={{
                  fontFamily: '"Decima Mono Pro", monospace',
                  fontSize: "0.65rem",
                  letterSpacing: "0.12em",
                  color: "#1a1a1a",
                  textAlign: "center",
                  lineHeight: 1.6,
                }}
              >
                <span style={{ fontWeight: 700 }}>{name}</span>
                <br />
                by <span style={{ fontWeight: 700 }}>CISCO</span>
              </div>
            </div>
          ))}
        </div>

        {/* Right arrow */}
        <button
          onClick={next}
          aria-label="Next"
          style={{
            backgroundColor: "#1a1a1a",
            border: "4px solid #1a1a1a",
            color: "#fff",
            fontFamily: '"Decima Mono Pro", monospace',
            fontSize: "1.5rem",
            width: "3rem",
            height: "3rem",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
          }}
        >
          →
        </button>
      </div>

      {nextBg && (
        <div
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            height: "20vh",
            background: `linear-gradient(to bottom, transparent, ${nextBg})`,
            pointerEvents: "none",
            zIndex: 5,
          }}
        />
      )}
    </section>
  );
}
