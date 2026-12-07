"use client";

import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

export function GlowRing({ className }: { className?: string }) {
  const reduced = useReducedMotion();

  return (
    <motion.div
      aria-hidden="true"
      animate={reduced ? undefined : { rotate: 360 }}
      transition={{ duration: 44, repeat: Infinity, ease: "linear" }}
      className={cn(
        "pointer-events-none absolute rounded-full p-[1.5px]",
        className
      )}
      style={{
        background:
          "conic-gradient(from 0deg, transparent 0deg, rgba(0,255,106,0.65) 45deg, rgba(34,224,122,0.12) 110deg, transparent 220deg, rgba(0,255,106,0.35) 300deg, transparent 360deg)",
      }}
    >
      <div className="h-full w-full rounded-full bg-black/95" />
    </motion.div>
  );
}
