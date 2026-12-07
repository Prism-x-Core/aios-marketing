"use client";

import { motion } from "framer-motion";

export function NeonRing({ className = "" }: { className?: string }) {
  return (
    <motion.div
      aria-hidden="true"
      animate={{ rotate: 360 }}
      transition={{ duration: 48, repeat: Infinity, ease: "linear" }}
      className={`pointer-events-none absolute rounded-full border border-neon/20 ${className}`}
    >
      <div className="absolute -top-[1px] left-1/4 h-[2px] w-1/3 rounded-full bg-gradient-to-r from-transparent via-neon to-transparent shadow-[0_0_18px_#00FF6A]" />
    </motion.div>
  );
}

export function GlassXWatermark({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 200 200"
      fill="none"
      className={`pointer-events-none absolute opacity-20 ${className}`}
    >
      <polygon
        points="20,20 70,20 115,100 70,180 20,180 65,100"
        fill="rgba(11, 61, 31, 0.25)"
        stroke="rgba(0, 255, 106, 0.35)"
        strokeWidth="1.5"
      />
      <polygon
        points="180,20 130,20 85,100 130,180 180,180 135,100"
        fill="rgba(255, 255, 255, 0.02)"
        stroke="rgba(0, 255, 106, 0.25)"
        strokeWidth="1.5"
      />
    </svg>
  );
}

export function CircuitTraces({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1200 220"
      fill="none"
      className={`pointer-events-none w-full ${className}`}
    >
      <motion.path
        d="M0 110 H240 L280 70 H520 L560 110 H820 L860 150 H1200"
        stroke="rgba(0, 255, 106, 0.28)"
        strokeWidth="1.5"
        strokeDasharray="1300"
        initial={{ strokeDashoffset: 1300, opacity: 0.2 }}
        whileInView={{ strokeDashoffset: 0, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.6, ease: "easeOut" }}
      />
      <circle cx="240" cy="110" r="4" fill="#00FF6A" />
      <circle cx="560" cy="110" r="4" fill="#00FF6A" />
      <circle cx="860" cy="150" r="4" fill="#22E07A" />
    </svg>
  );
}
