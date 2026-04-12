"use client";

const clippers = [1, 2, 3, 4, 5, 6, 7, 8, 9].map(
  (n) => `/all clippers/CLIPPER ${n}.png`
);

function MarqueeRow({ direction }: { direction: "ltr" | "rtl" }) {
  const images = [...clippers, ...clippers, ...clippers]; // triple for seamless loop
  const animationName = direction === "ltr" ? "marquee-ltr" : "marquee-rtl";

  return (
    <div style={{ overflow: "hidden", width: "100%" }}>
      <div
        style={{
          display: "flex",
          width: "max-content",
          animation: `${animationName} 30s linear infinite`,
        }}
      >
        {images.map((src, i) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            key={i}
            src={src}
            alt={`Clipper ${(i % 9) + 1}`}
            style={{
              height: "140px",
              width: "auto",
              marginRight: "3rem",
              flexShrink: 0,
            }}
          />
        ))}
      </div>
      <style>{`
        @keyframes marquee-rtl {
          from { transform: translateX(0); }
          to   { transform: translateX(-33.333%); }
        }
        @keyframes marquee-ltr {
          from { transform: translateX(-33.333%); }
          to   { transform: translateX(0); }
        }
      `}</style>
    </div>
  );
}

export default function Marquee() {
  return (
    <>
      <MarqueeRow direction="ltr" />
      <MarqueeRow direction="rtl" />
    </>
  );
}
