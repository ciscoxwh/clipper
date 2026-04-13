"use client";

const clippers = [1, 2, 3, 4, 5, 6, 7, 8, 9].map(
  (n) => `/all clippers/CLIPPER ${n}.png`
);

const COUNT = clippers.length;

const rings = [
  { radius: 420,  duration: 60, opacity: 1.0,  size: 90 },
  { radius: 590,  duration: 40, opacity: 0.6,  size: 75 },
  { radius: 780,  duration: 28, opacity: 0.35, size: 65 },
  { radius: 980,  duration: 18, opacity: 0.15, size: 55 },
];

export default function OrbitSection({ bg, nextBg }: { bg: string; nextBg?: string }) {
  return (
    <section
      id="page-3"
      style={{
        backgroundColor: bg,
        height: "100vh",
        scrollSnapAlign: "start",
        position: "relative",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        overflow: "hidden",
      }}
    >
      <style>{`
        @keyframes orbit {
          from { transform: rotate(0deg)   translateX(var(--orbit-radius)) rotate(0deg); }
          to   { transform: rotate(360deg) translateX(var(--orbit-radius)) rotate(-360deg); }
        }
      `}</style>

      {rings.map(({ radius, duration, opacity, size }, ringIndex) =>
        clippers.map((src, i) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            key={`${ringIndex}-${i}`}
            src={src}
            alt=""
            style={{
              position: "absolute",
              top: "50%",
              left: "50%",
              width: `${size}px`,
              height: "auto",
              marginTop: `-${size / 2}px`,
              marginLeft: `-${size / 2}px`,
              opacity,
              animation: `orbit ${duration}s linear infinite`,
              animationDelay: `-${(i / COUNT) * duration}s`,
              ["--orbit-radius" as string]: `${radius}px`,
            }}
          />
        ))
      )}

      {/* Center: label + video */}
      <div
        style={{
          position: "relative",
          zIndex: 10,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "1rem",
          backgroundColor: "#f3db51",
          padding: "1.5rem 2rem",
          borderRadius: "3rem",
          width: "min(560px, 80vw)",
        }}
      >
        <div
          style={{
            fontFamily: "var(--font-roboto), sans-serif",
            fontSize: "1.1rem",
            fontWeight: 700,
            color: "#1a1a1a",
            letterSpacing: "0.05em",
          }}
        >
          see a Clipper in action
        </div>
        <div
          style={{
            position: "relative",
            width: "100%",
            aspectRatio: "16 / 9",
            marginBottom: "1rem",
          }}
        >
          <iframe
            src="https://www.youtube.com/embed/LV213Gn31uY?controls=1&modestbranding=1"
            title="Clipper in action"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; fullscreen"
          {...{ disablePictureInPicture: true }}
            allowFullScreen
            style={{
              border: "none",
              position: "absolute",
              inset: 0,
              width: "100%",
              height: "100%",
            }}
          />
        </div>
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
