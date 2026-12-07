"use client";

import { useEffect, useRef } from "react";

export function AuroraBackground() {
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (window.matchMedia("(pointer: coarse)").matches) return;

    let raf = 0;
    let targetX = 0;
    let targetY = 0;

    const onMove = (e: MouseEvent) => {
      targetX = (e.clientX / window.innerWidth - 0.5) * -12;
      targetY = (e.clientY / window.innerHeight - 0.5) * -12;
      if (!raf) {
        raf = requestAnimationFrame(() => {
          if (gridRef.current) {
            gridRef.current.style.transform = `translate3d(${targetX}px, ${targetY}px, 0)`;
          }
          raf = 0;
        });
      }
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    return () => {
      window.removeEventListener("mousemove", onMove);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-black">
      {/* Continuous GPU-composited drifting aurora blobs */}
      <div
        className="absolute -top-48 left-1/2 h-[640px] w-[1040px] rounded-full will-change-transform"
        style={{
          animation: "auroraDrift1 16s ease-in-out infinite",
          background:
            "radial-gradient(ellipse at center, rgba(11, 61, 31, 0.55) 0%, rgba(0, 255, 106, 0.12) 38%, transparent 72%)",
        }}
      />
      <div
        className="absolute bottom-[-140px] right-[-8%] h-[520px] w-[620px] rounded-full will-change-transform"
        style={{
          animation: "auroraDrift2 20s ease-in-out infinite",
          background:
            "radial-gradient(circle at center, rgba(56, 189, 248, 0.12) 0%, rgba(0, 255, 106, 0.1) 36%, transparent 72%)",
        }}
      />

      {/* Continuous subtle neon scanline sweep */}
      <div
        className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-neon/35 to-transparent will-change-transform"
        style={{ animation: "scanSweep 12s linear infinite" }}
      />

      {/* Breathing dot-grid with static mask */}
      <div className="dot-grid-mask absolute inset-0" style={{ animation: "gridPulse 8s ease-in-out infinite" }}>
        <div ref={gridRef} className="dot-grid absolute -inset-4 will-change-transform" />
      </div>
    </div>
  );
}
