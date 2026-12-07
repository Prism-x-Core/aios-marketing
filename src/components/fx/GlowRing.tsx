"use client";

import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

export function GlowRing({ className }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: "some" });
  const reduced = useReducedMotion();

  return (
    <motion.div
      ref={ref}
      aria-hidden="true"
      animate={!reduced && inView ? { rotate: 360 } : undefined}
      transition={{ duration: 44, repeat: Infinity, ease: "linear" }}
      className={cn(
        "pointer-events-none absolute hidden rounded-full p-[1.5px] lg:block",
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
