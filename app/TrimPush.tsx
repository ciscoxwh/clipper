"use client";

import { useState, useRef, useCallback, useEffect, CSSProperties } from "react";

const NATURAL_W = 2359;
const NATURAL_H = 1633;
const RENDER_W = 500;
const RENDER_H = Math.round(RENDER_W * (NATURAL_H / NATURAL_W));

export default function TrimPush({ style }: { style?: CSSProperties }) {
  const [active, setActive] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const canvases = useRef<(HTMLCanvasElement | null)[]>([null, null, null, null]);
  const audioRefs = useRef<(HTMLAudioElement | null)[]>([null, null, null, null]);
  const loaded = useRef([false, false, false, false]);

  useEffect(() => {
    [1, 2, 3, 4].forEach((n, i) => {
      const img = new window.Image();
      img.crossOrigin = "anonymous";
      img.src = `/trimpush/pushbox${n}.png`;
      img.onload = () => {
        const canvas = document.createElement("canvas");
        canvas.width = NATURAL_W;
        canvas.height = NATURAL_H;
        canvas.getContext("2d")!.drawImage(img, 0, 0);
        canvases.current[i] = canvas;
        loaded.current[i] = true;
      };
    });
  }, []);

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const rect = containerRef.current!.getBoundingClientRect();
    const scaleX = NATURAL_W / rect.width;
    const scaleY = NATURAL_H / rect.height;
    const x = Math.floor((e.clientX - rect.left) * scaleX);
    const y = Math.floor((e.clientY - rect.top) * scaleY);

    for (let i = 0; i < 4; i++) {
      const canvas = canvases.current[i];
      if (!canvas || !loaded.current[i]) continue;
      const pixel = canvas.getContext("2d")!.getImageData(x, y, 1, 1).data;
      if (pixel[3] > 10) {
        const btn = i + 1;
        if (active !== btn) {
          setActive(btn);
          const audio = audioRefs.current[i];
          if (audio) {
            audio.currentTime = 0;
            audio.play().catch(() => {});
          }
        }
        return;
      }
    }
    if (active !== 0) setActive(0);
  }, [active]);

  const handleMouseLeave = useCallback(() => setActive(0), []);

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        position: "relative",
        width: `${RENDER_W}px`,
        height: `${RENDER_H}px`,
        cursor: "pointer",
        ...style,
      }}
    >
      {[0, 1, 2, 3, 4].map((n) => (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          key={n}
          src={`/trimpush/trimpush${n}.png`}
          alt=""
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: `${RENDER_W}px`,
            height: "auto",
            opacity: active === n ? 1 : 0,
          }}
        />
      ))}

      {/* Audio elements preloaded in DOM for reliable playback */}
      {[1, 2, 3, 4].map((n, i) => (
        <audio
          key={n}
          ref={(el) => { audioRefs.current[i] = el; }}
          src={`/trimpush/trimpush${n}.wav`}
          preload="auto"
        />
      ))}
    </div>
  );
}
