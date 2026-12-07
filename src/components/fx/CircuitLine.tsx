"use client";

import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

export function CircuitLine({ className }: { className?: string }) {
  const reduced = useReducedMotion();

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1200 180"
      fill="none"
      className={cn("pointer-events-none w-full overflow-visible", className)}
    >
      <motion.path
        d="M0 90 H240 L280 50 H520 L560 90 H820 L860 130 H1200"
        stroke="rgba(0, 255, 106, 0.25)"
        strokeWidth="1.5"
        strokeDasharray="1350"
        initial={reduced ? { opacity: 0.5 } : { strokeDashoffset: 1350, opacity: 0.2 }}
        whileInView={reduced ? { opacity: 1 } : { strokeDashoffset: 0, opacity: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
      />
      {/* Traveling light pulse */}
      {!reduced && (
        <motion.path
          d="M0 90 H240 L280 50 H520 L560 90 H820 L860 130 H1200"
          stroke="#00FF6A"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeDasharray="65 1300"
          animate={{ strokeDashoffset: [1365, 0] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: "linear" }}
          style={{ filter: "drop-shadow(0 0 8px #00FF6A)" }}
        />
      )}
      <circle cx="240" cy="90" r="3.5" fill="#00FF6A" />
      <circle cx="560" cy="90" r="3.5" fill="#00FF6A" />
      <circle cx="860" cy="130" r="3.5" fill="#22E07A" />
    </svg>
  );
}

export function SectionDivider({ className }: { className?: string }) {
  const reduced = useReducedMotion();

  return (
    <div className={cn("mx-auto my-8 flex max-w-7xl items-center justify-center px-4", className)}>
      <motion.div
        initial={reduced ? { opacity: 0.4 } : { scaleX: 0, opacity: 0 }}
        whileInView={reduced ? { opacity: 1 } : { scaleX: 1, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="h-px w-full origin-center bg-gradient-to-r from-transparent via-neon/50 to-transparent shadow-[0_0_12px_rgba(0,255,106,0.35)]"
      />
    </div>
  );
}
