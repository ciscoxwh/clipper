import Image from "next/image";
import TrimPush from "./TrimPush";
import ScrollButton from "./ScrollButton";
import Marquee from "./Marquee";
import ActionButtons from "./ActionButtons";
import OrbitSection from "./OrbitSection";
import GallerySection from "./GallerySection";
import FAQSection from "./FAQSection";

const sections = [
  { bg: "#f2ecce" },
  { bg: "#d6c89a" },
  { bg: "#f2ecce" },
  { bg: "#d6c89a" },
  { bg: "#f2ecce" },
];

function SectionGradient({ to }: { from: string; to: string }) {
  return (
    <div
      style={{
        position: "absolute",
        bottom: 0,
        left: 0,
        right: 0,
        height: "20vh",
        background: `linear-gradient(to bottom, transparent, ${to})`,
        pointerEvents: "none",
        zIndex: 5,
      }}
    />
  );
}

export default function Home() {
  return (
    <div
      style={{
        scrollSnapType: "y mandatory",
        overflowY: "scroll",
        height: "100vh",
      }}
    >
      {/* Page 1: logos */}
      <section
        style={{
          backgroundColor: sections[0].bg,
          height: "100vh",
          scrollSnapAlign: "start",
          position: "relative",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          paddingTop: "10vh",
          overflowY: "auto",
        }}
      >
        <Image
          src="/OrpheusFlag.svg"
          alt="Hack Club"
          width={280}
          height={158}
          loading="eager"
          style={{
            position: "absolute",
            top: 0,
            left: "3%",
            width: "8%",
            height: "auto",
            zIndex: 10,
          }}
        />
        <div
          style={{
            fontFamily: '"Decima Mono Pro", monospace',
            fontSize: "0.75rem",
            letterSpacing: "0.12em",
            color: "#1a1a1a",
            opacity: 0.6,
          }}
        >
          create your own unique
        </div>
        <Image
          src="/clipper3d.png"
          alt="Clipper"
          width={1200}
          height={1200}
          loading="eager"
          style={{
            width: "1200px",
            height: "auto",
          }}
        />
        <div
          style={{
            fontFamily: '"Decima Mono Pro", monospace',
            fontSize: "0.75rem",
            letterSpacing: "0.12em",
            color: "#1a1a1a",
            opacity: 0.6,
          }}
        >
          design a PCB, design a case, code firmware, get a Clipper
        </div>
        <div style={{ position: "relative", marginTop: "10vh" }}>
          <TrimPush />
          <Image
            src="/TRYME.png"
            alt="Try me"
            width={100}
            height={100}
            style={{
              position: "absolute",
              bottom: "-5rem",
              left: "-20px",
              width: "30%",
              height: "auto",
            }}
          />
        </div>
        <div style={{ position: "absolute", bottom: "4vh", zIndex: 6 }}>
          <ScrollButton />
        </div>
        <SectionGradient from={sections[0].bg} to={sections[1].bg} />
      </section>

      {/* Page 2: general instructions a */}
      <section
        id="page-2"
        style={{
          backgroundColor: sections[1].bg,
          height: "100vh",
          scrollSnapAlign: "start",
          position: "relative",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "1.5rem",
        }}
      >
        <Marquee />
        <div
          style={{
            fontFamily: "var(--font-roboto), sans-serif",
            fontSize: "1rem",
            color: "#1a1a1a",
            maxWidth: "600px",
            width: "100%",
            margin: "0 auto",
            display: "flex",
            flexDirection: "column",
            gap: "1rem",
            textAlign: "center",
          }}
        >
          <div style={{ fontWeight: 700, fontSize: "1.1rem" }}>
            how it works:
          </div>
          <div>
            Clipper is a YSWS (You Ship, We Ship) where you can design your very
            own MIDI-powered music controller, and we&apos;ll ship it to you!
            With a MIDI controller, you can communicate with musical
            instruments, computers, and other software.
          </div>
          <div>
            Additionally offered is a free online software where you can upload
            your own sounds freely, or choose between 50+ triggerable sounds and
            loops so you can get jamming right away!
          </div>
        </div>
        <ActionButtons />
        <Marquee />
        <SectionGradient from={sections[1].bg} to={sections[2].bg} />
      </section>

      {/* Page 3 */}
      <OrbitSection bg={sections[2].bg} nextBg={sections[3].bg} />

      {/* Page 4: gallery */}
      <GallerySection bg={sections[3].bg} nextBg={sections[4].bg} />

      {/* Page 5: FAQ */}
      <FAQSection bg={sections[4].bg} />
    </div>
  );
}
