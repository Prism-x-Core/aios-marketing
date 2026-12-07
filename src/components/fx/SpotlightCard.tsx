"use client";

import { useRef, useState } from "react";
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
  const reduced = useReducedMotion();
  const [mouse, setMouse] = useState({ x: -200, y: -200, rx: 0, ry: 0, active: false });

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reduced || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const rx = tilt3d ? ((y / rect.height) - 0.5) * -10 : 0;
    const ry = tilt3d ? ((x / rect.width) - 0.5) * 10 : 0;
    setMouse({ x, y, rx, ry, active: true });
  };

  return (
    <motion.div
      ref={ref}
      variants={fadeUp}
      data-cursor={cursorLabel}
      onMouseMove={handleMove}
      onMouseLeave={() => setMouse((m) => ({ ...m, rx: 0, ry: 0, active: false }))}
      animate={
        reduced
          ? undefined
          : {
              rotateX: mouse.rx,
              rotateY: mouse.ry,
              scale: mouse.active ? 1.015 : 1,
            }
      }
      transition={{ type: "spring", stiffness: 260, damping: 24 }}
      style={tilt3d ? { transformStyle: "preserve-3d", perspective: 900 } : undefined}
      className={cn(
        "glass-card relative overflow-hidden rounded-card transition-colors duration-300 hover:border-neon/55",
        className
      )}
    >
      {/* Cursor-following radial spotlight */}
      {!reduced && mouse.active && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-px transition-opacity duration-300"
          style={{
            background: `radial-gradient(360px circle at ${mouse.x}px ${mouse.y}px, rgba(0, 255, 106, 0.14), transparent 65%)`,
          }}
        />
      )}
      <div className="relative z-10">{children}</div>
    </motion.div>
  );
}
