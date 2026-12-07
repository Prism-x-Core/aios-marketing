"use client";

import { useEffect, useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";

export function AuroraBackground() {
  const reduced = useReducedMotion();
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (reduced) return;
    let raf = 0;
    let targetX = 0;
    let targetY = 0;

    const onMove = (e: MouseEvent) => {
      targetX = (e.clientX / window.innerWidth - 0.5) * -14;
      targetY = (e.clientY / window.innerHeight - 0.5) * -14;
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
  }, [reduced]);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-black">
      {/* Lightweight hardware-composited radial aurora gradients (no heavy full-screen CSS blur/SVG turbulence) */}
      <motion.div
        animate={reduced ? undefined : { scale: [1, 1.06, 1], opacity: [0.55, 0.78, 0.55] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -top-48 left-1/2 h-[680px] w-[1040px] -translate-x-1/2 rounded-full will-change-transform"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(11, 61, 31, 0.45) 0%, rgba(0, 255, 106, 0.08) 40%, transparent 72%)",
        }}
      />
      <motion.div
        animate={reduced ? undefined : { x: [-24, 32, -24], opacity: [0.35, 0.55, 0.35] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-[-120px] right-[-8%] h-[520px] w-[620px] rounded-full will-change-transform"
        style={{
          background:
            "radial-gradient(circle at center, rgba(0, 255, 106, 0.14) 0%, rgba(11, 61, 31, 0.18) 42%, transparent 72%)",
        }}
      />

      {/* Parallax dot-grid updated via rAF without React re-renders */}
      <div
        ref={gridRef}
        className="dot-grid absolute inset-0 opacity-45 will-change-transform"
      />
    </div>
  );
}
