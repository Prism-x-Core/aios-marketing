"use client";

import { useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";
import { fadeUp } from "@/lib/motion";

export type CardAccent = "neon" | "sky" | "amber" | "rose" | "emerald";

const ACCENT_MAP: Record<
  CardAccent,
  { rgb: string; topBar: string; hoverBorder: string; cornerGlow: string }
> = {
  neon: {
    rgb: "0, 255, 106",
    topBar: "from-transparent via-neon/80 to-transparent",
    hoverBorder: "hover:border-neon/60",
    cornerGlow: "rgba(0, 255, 106, 0.09)",
  },
  sky: {
    rgb: "56, 189, 248",
    topBar: "from-transparent via-sky-400/80 to-transparent",
    hoverBorder: "hover:border-sky-400/60",
    cornerGlow: "rgba(56, 189, 248, 0.09)",
  },
  amber: {
    rgb: "251, 191, 36",
    topBar: "from-transparent via-amber-400/80 to-transparent",
    hoverBorder: "hover:border-amber-400/60",
    cornerGlow: "rgba(251, 191, 36, 0.09)",
  },
  rose: {
    rgb: "251, 113, 133",
    topBar: "from-transparent via-rose-400/80 to-transparent",
    hoverBorder: "hover:border-rose-400/60",
    cornerGlow: "rgba(251, 113, 133, 0.09)",
  },
  emerald: {
    rgb: "52, 211, 153",
    topBar: "from-transparent via-emerald-400/80 to-transparent",
    hoverBorder: "hover:border-emerald-400/60",
    cornerGlow: "rgba(52, 211, 153, 0.09)",
  },
};

interface SpotlightCardProps {
  children: React.ReactNode;
  className?: string;
  cursorLabel?: string;
  tilt3d?: boolean;
  accent?: CardAccent;
  /** Set true only when rendered inside a parent with initial="hidden" whileInView="visible" */
  withVariants?: boolean;
}

export function SpotlightCard({
  children,
  className,
  cursorLabel,
  tilt3d = false,
  accent = "neon",
  withVariants = false,
}: SpotlightCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const tiltRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const theme = ACCENT_MAP[accent];

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reduced || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    cardRef.current.style.setProperty("--x", `${x}px`);
    cardRef.current.style.setProperty("--y", `${y}px`);
    cardRef.current.style.setProperty("--spot-opacity", "1");

    if (tilt3d && tiltRef.current) {
      const rx = ((y / rect.height) - 0.5) * -7;
      const ry = ((x / rect.width) - 0.5) * 7;
      tiltRef.current.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) scale(1.012)`;
    }
  };

  const handleLeave = () => {
    if (cardRef.current) {
      cardRef.current.style.setProperty("--spot-opacity", "0");
    }
    if (tilt3d && tiltRef.current) {
      tiltRef.current.style.transform = "perspective(900px) rotateX(0deg) rotateY(0deg) scale(1)";
    }
  };

  const Wrapper = withVariants ? motion.div : "div";

  return (
    <Wrapper
      ref={cardRef}
      {...(withVariants ? { variants: fadeUp } : {})}
      data-cursor={cursorLabel}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className={cn(
        "glass-card group relative flex flex-col overflow-hidden rounded-card transition-[transform,border-color,box-shadow] duration-300 hover:-translate-y-0.5",
        theme.hoverBorder,
        className
      )}
    >
      {/* Top gradient accent hairline */}
      <div
        aria-hidden="true"
        className={cn("pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r opacity-70 transition-opacity duration-300 group-hover:opacity-100", theme.topBar)}
      />

      {/* Subtle ambient corner glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full"
        style={{ background: `radial-gradient(circle, ${theme.cornerGlow} 0%, transparent 70%)` }}
      />

      {!reduced && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-px transition-opacity duration-200"
          style={{
            opacity: "var(--spot-opacity, 0)",
            background: `radial-gradient(340px circle at var(--x, -999px) var(--y, -999px), rgba(${theme.rgb}, 0.16), transparent 65%)`,
          }}
        />
      )}

      <div
        ref={tiltRef}
        className={cn(
          "relative z-10 flex flex-1 flex-col",
          tilt3d && "transition-transform duration-200 ease-out will-change-transform"
        )}
      >
        {children}
      </div>
    </Wrapper>
  );
}
