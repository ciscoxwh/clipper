"use client";
import { useState } from "react";
import type { ReactNode } from "react";

const faqs: { q: string; a: ReactNode }[] = [
  {
    q: "What if I'm a total beginner?",
    a: "If you're a total beginner, that's completely fine! Our guide will walk you through, step-by-step, how to make your own unique Clipper without any prior knowledge on electronics :)\n\nWe provide everything in the guide, from the libraries for PCB design, and tutorials on how to plug your Clipper into your computer to get started with Reaper.",
  },
  {
    q: "Can I use Clipper with Ableton, FL Studio, or other DAWs beside Reaper...?",
    a: "YES!!! Reaper is just free is all, so we teach you how to use it in our guide. However, your MIDI input from Clipper will work great with any DAW (Digital Audio Workstation) that accepts it.",
  },
  {
    q: `What counts as "meaningfully unique"?`,
    a: <>{"Everything from the layout of your PCB to how your case is shaped. Does your design look like a Goose? A drum? A smug face? Whatever works as long as you have clearly made deliberate design decisions in the eyes of your reviewer.\n\nWe have a "}<span style={{ textDecoration: "underline" }}>Clipper design guide</span>{" online if you'd like to take a look!"}</>,
  },
];

export default function FAQSection({ bg }: { bg: string }) {
  const [open, setOpen] = useState<Set<number>>(new Set());

  function toggle(i: number) {
    setOpen((prev) => {
      const next = new Set(prev);
      next.has(i) ? next.delete(i) : next.add(i);
      return next;
    });
  }

  return (
    <section
      id="page-5"
      style={{
        backgroundColor: bg,
        height: "100vh",
        scrollSnapAlign: "start",
        position: "relative",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "flex-start",
        padding: "4rem 2rem",
        boxSizing: "border-box",
      }}
    >
      <div
        style={{
          fontFamily: '"Decima Mono Pro", monospace',
          fontSize: "1.75rem",
          letterSpacing: "0.15em",
          fontWeight: 700,
          color: "#1a1a1a",
          marginBottom: "2rem",
        }}
      >
        FAQ
      </div>

      <div style={{ width: "100%", maxWidth: "640px", display: "flex", flexDirection: "column", gap: "0.75rem" }}>
        {faqs.map(({ q, a }, i) => (
          <div key={i} style={{ borderBottom: "2px solid #1a1a1a" }}>
            <button
              onClick={() => toggle(i)}
              style={{
                width: "100%",
                background: "none",
                border: "none",
                cursor: "pointer",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                padding: "0.75rem 0",
                fontFamily: "var(--font-roboto), sans-serif",
                fontSize: "0.9rem",
                fontWeight: 700,
                color: "#1a1a1a",
                textAlign: "left",
                gap: "1rem",
              }}
            >
              <span>{q}</span>
              <span
                style={{
                  fontSize: "1.25rem",
                  transition: "transform 0.2s",
                  transform: open.has(i) ? "rotate(180deg)" : "rotate(0deg)",
                  flexShrink: 0,
                }}
              >
                ▾
              </span>
            </button>

            {open.has(i) && (
              <div
                style={{
                  fontFamily: "var(--font-roboto), sans-serif",
                  fontSize: "0.85rem",
                  color: "#1a1a1a",
                  paddingBottom: "0.75rem",
                  lineHeight: 1.7,
                  whiteSpace: "pre-line",
                }}
              >
                {a}
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
