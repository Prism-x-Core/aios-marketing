"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { VariantProps } from "class-variance-authority";

interface MagneticButtonProps extends VariantProps<typeof buttonVariants> {
  children: React.ReactNode;
  href?: string;
  onClick?: React.MouseEventHandler<HTMLElement>;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  className?: string;
  cursorLabel?: string;
  "aria-label"?: string;
}

export function MagneticButton({
  children,
  variant = "primary",
  size = "md",
  href,
  onClick,
  type = "button",
  disabled,
  className,
  cursorLabel,
  "aria-label": ariaLabel,
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const [burst, setBurst] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const isFinePointerRef = useRef(false);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, { stiffness: 320, damping: 22 });
  const y = useSpring(rawY, { stiffness: 320, damping: 22 });

  useEffect(() => {
    isFinePointerRef.current = window.matchMedia("(pointer: fine)").matches;
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reduced || !isFinePointerRef.current || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    rawX.set((e.clientX - (rect.left + rect.width / 2)) * 0.18);
    rawY.set((e.clientY - (rect.top + rect.height / 2)) * 0.18);
  };

  const handleLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  const triggerBurst = (e: React.MouseEvent<HTMLElement>) => {
    if (!reduced) {
      setBurst(true);
      if (timerRef.current) clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => setBurst(false), 380);
    }
    onClick?.(e);
  };

  const classes = cn(
    buttonVariants({ variant, size }),
    "group relative overflow-hidden whitespace-normal text-center sm:whitespace-nowrap",
    className
  );

  const inner = (
    <>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 group-hover:translate-x-full"
      />
      {burst && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 animate-ping rounded-full bg-neon/35"
        />
      )}
      <span className="relative z-10 inline-flex items-center justify-center gap-2">{children}</span>
    </>
  );

  return (
    <motion.div
      ref={ref}
      style={reduced ? undefined : { x, y }}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className={cn("inline-flex", className?.includes("w-full") && "w-full sm:w-auto")}
    >
      {href ? (
        <Link href={href} onClick={triggerBurst} data-cursor={cursorLabel} aria-label={ariaLabel} className={classes}>
          {inner}
        </Link>
      ) : (
        <button
          type={type}
          disabled={disabled}
          onClick={triggerBurst}
          data-cursor={cursorLabel}
          aria-label={ariaLabel}
          className={classes}
        >
          {inner}
        </button>
      )}
    </motion.div>
  );
}
