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
}

export function SpotlightCard({
  children,
  className,
  cursorLabel,
  tilt3d = false,
}: SpotlightCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const spotRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reduced || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    if (spotRef.current) {
      spotRef.current.style.opacity = "1";
      spotRef.current.style.background = `radial-gradient(340px circle at ${x}px ${y}px, rgba(0, 255, 106, 0.14), transparent 65%)`;
    }

    if (tilt3d) {
      const rx = ((y / rect.height) - 0.5) * -8;
      const ry = ((x / rect.width) - 0.5) * 8;
      ref.current.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) scale(1.015)`;
    }
  };

  const handleLeave = () => {
    if (spotRef.current) {
      spotRef.current.style.opacity = "0";
    }
    if (tilt3d && ref.current) {
      ref.current.style.transform = "perspective(900px) rotateX(0deg) rotateY(0deg) scale(1)";
    }
  };

  return (
    <motion.div
      ref={ref}
      variants={fadeUp}
      data-cursor={cursorLabel}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className={cn(
        "glass-card relative overflow-hidden rounded-card transition-[transform,border-color] duration-200 ease-out hover:border-neon/55",
        className
      )}
    >
      {!reduced && (
        <div
          ref={spotRef}
          aria-hidden="true"
          className="pointer-events-none absolute -inset-px opacity-0 transition-opacity duration-200"
        />
      )}
      <div className="relative z-10">{children}</div>
    </motion.div>
  );
}
