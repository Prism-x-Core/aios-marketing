"use client";

import { useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";
import { fadeUp } from "@/lib/motion";

interface SpotlightCardProps {
  children: React.ReactNode;
  className?: string;
  cursorLabel?: string;
  tilt3d?: boolean;
  /** Set true only when rendered inside a parent with initial="hidden" whileInView="visible" */
  withVariants?: boolean;
}

export function SpotlightCard({
  children,
  className,
  cursorLabel,
  tilt3d = false,
  withVariants = false,
}: SpotlightCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const tiltRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reduced || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    cardRef.current.style.setProperty("--x", `${x}px`);
    cardRef.current.style.setProperty("--y", `${y}px`);
    cardRef.current.style.setProperty("--spot-opacity", "1");

    if (tilt3d && tiltRef.current) {
      const rx = ((y / rect.height) - 0.5) * -8;
      const ry = ((x / rect.width) - 0.5) * 8;
      tiltRef.current.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) scale(1.015)`;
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
        "glass-card relative flex flex-col overflow-hidden rounded-card transition-colors duration-200 hover:border-neon/55",
        className
      )}
    >
      {!reduced && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-px transition-opacity duration-200"
          style={{
            opacity: "var(--spot-opacity, 0)",
            background:
              "radial-gradient(340px circle at var(--x, -999px) var(--y, -999px), rgba(0, 255, 106, 0.14), transparent 65%)",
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
