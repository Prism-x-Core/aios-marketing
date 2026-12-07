"use client";

import { useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

interface MagneticButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost";
  size?: "sm" | "md" | "lg";
  cursorLabel?: string;
}

export function MagneticButton({
  children,
  variant = "primary",
  size = "md",
  cursorLabel,
  className,
  onClick,
  ...props
}: MagneticButtonProps) {
  const ref = useRef<HTMLButtonElement>(null);
  const reduced = useReducedMotion();
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [burst, setBurst] = useState(false);

  const sizeClass =
    size === "sm" ? "h-9 px-4 text-xs" : size === "lg" ? "h-12 px-7 text-base" : "h-11 px-6 text-sm";

  const handleMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (reduced || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.2;
    const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.2;
    setPos({ x: dx, y: dy });
  };

  return (
    <motion.button
      ref={ref}
      type={props.type ?? "button"}
      data-cursor={cursorLabel}
      onMouseMove={handleMove}
      onMouseLeave={() => setPos({ x: 0, y: 0 })}
      onClick={(e) => {
        setBurst(true);
        setTimeout(() => setBurst(false), 380);
        onClick?.(e);
      }}
      animate={reduced ? undefined : { x: pos.x, y: pos.y }}
      transition={{ type: "spring", stiffness: 320, damping: 22 }}
      className={cn(
        "group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full font-medium transition-shadow duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon focus-visible:ring-offset-2 focus-visible:ring-offset-black",
        sizeClass,
        variant === "primary" &&
          "bg-neon font-semibold text-black shadow-neon hover:bg-neon-glow hover:shadow-neon-strong",
        variant === "secondary" &&
          "border border-neon/45 bg-surface-deep/35 text-neon hover:border-neon hover:bg-neon/10 hover:shadow-neon",
        variant === "ghost" && "text-ink-body hover:bg-white/5 hover:text-white",
        className
      )}
      {...(props as any)}
    >
      {/* Shine sweep on hover */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/35 to-transparent transition-transform duration-700 group-hover:translate-x-full"
      />
      {/* Soft glow burst on click */}
      {burst && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 animate-ping rounded-full bg-neon/35"
        />
      )}
      <span className="relative z-10 inline-flex items-center gap-2">{children}</span>
    </motion.button>
  );
}
