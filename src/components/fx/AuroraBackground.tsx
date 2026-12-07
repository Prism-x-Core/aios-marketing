"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

export function AuroraBackground() {
  const reduced = useReducedMotion();
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  useEffect(() => {
    if (reduced) return;
    const onMove = (e: MouseEvent) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * -18;
      const ny = (e.clientY / window.innerHeight - 0.5) * -18;
      setOffset({ x: nx, y: ny });
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, [reduced]);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-black">
      {/* Deep green animated aurora blobs */}
      <motion.div
        animate={
          reduced
            ? undefined
            : {
                scale: [1, 1.08, 1],
                opacity: [0.32, 0.48, 0.32],
              }
        }
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -top-48 left-1/2 h-[640px] w-[960px] -translate-x-1/2 rounded-full bg-surface-deep/60 blur-[140px]"
      />
      <motion.div
        animate={
          reduced
            ? undefined
            : {
                x: [-30, 40, -30],
                opacity: [0.16, 0.28, 0.16],
              }
        }
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-0 right-[-10%] h-[460px] w-[560px] rounded-full bg-neon/10 blur-[150px]"
      />

      {/* Parallax dot-grid */}
      <div
        className="dot-grid absolute inset-0 opacity-45 transition-transform duration-300 ease-out"
        style={reduced ? undefined : { transform: `translate3d(${offset.x}px, ${offset.y}px, 0)` }}
      />

      {/* Subtle film-grain SVG noise overlay */}
      <div
        className="absolute inset-0 opacity-[0.035] mix-blend-overlay"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
        }}
      />
    </div>
  );
}
