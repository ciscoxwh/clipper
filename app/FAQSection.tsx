"use client";
import { useState } from "react";

const faqs = [
  {
    q: "Lorem ipsum dolor sit amet, consectetur adipiscing elit?",
    a: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.",
  },
  {
    q: "Ut enim ad minim veniam, quis nostrud exercitation ullamco?",
    a: "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim.",
  },
  {
    q: "Duis aute irure dolor in reprehenderit in voluptate velit?",
    a: "Sunt in culpa qui officia deserunt mollit anim id est laborum. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
  },
  {
    q: "Excepteur sint occaecat cupidatat non proident deserunt?",
    a: "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore.",
  },
  {
    q: "Sed ut perspiciatis unde omnis iste natus error sit voluptatem?",
    a: "Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt. Neque porro quisquam est.",
  },
  {
    q: "Quis autem vel eum iure reprehenderit qui voluptate velit?",
    a: "At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium voluptatum deleniti atque corrupti quos dolores et quas molestias excepturi sint occaecati cupiditate.",
  },
];

export default function FAQSection({ bg }: { bg: string }) {
  const [open, setOpen] = useState<number | null>(null);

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
              onClick={() => setOpen(open === i ? null : i)}
              style={{
                width: "100%",
                background: "none",
                border: "none",
                cursor: "pointer",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                padding: "0.75rem 0",
                fontFamily: '"Decima Mono Pro", monospace',
                fontSize: "0.8rem",
                letterSpacing: "0.08em",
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
                  transform: open === i ? "rotate(180deg)" : "rotate(0deg)",
                  flexShrink: 0,
                }}
              >
                ▾
              </span>
            </button>

            {open === i && (
              <div
                style={{
                  fontFamily: "var(--font-roboto), sans-serif",
                  fontSize: "0.85rem",
                  color: "#1a1a1a",
                  paddingBottom: "0.75rem",
                  lineHeight: 1.6,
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
