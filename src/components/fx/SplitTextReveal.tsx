"use client";

import { motion, useReducedMotion } from "framer-motion";
import { MOTION_EASE, MOTION_STAGGER } from "@/lib/motion";
import { cn } from "@/lib/utils";

interface SplitTextRevealProps {
  text: string;
  accentWord?: string;
  shimmerWord?: string;
  as?: "h1" | "h2" | "h3" | "p";
  className?: string;
  delay?: number;
}

export function SplitTextReveal({
  text,
  accentWord,
  shimmerWord,
  as: Tag = "h2",
  className,
  delay = 0,
}: SplitTextRevealProps) {
  const reduced = useReducedMotion();
  const words = text.split(" ");
  const isHero = Tag === "h1";

  return (
    <Tag className={cn("heading-display", className)}>
      {words.map((word, idx) => {
        const clean = word.replace(/[.,!?]/g, "").toLowerCase();
        const isAccent = accentWord && clean === accentWord.toLowerCase();
        const isShimmer = shimmerWord && clean === shimmerWord.toLowerCase();

        return (
          <motion.span
            key={`${word}-${idx}`}
            initial={reduced ? false : { opacity: 0, y: 24 }}
            animate={isHero ? { opacity: 1, y: 0 } : undefined}
            whileInView={isHero ? undefined : { opacity: 1, y: 0 }}
            viewport={isHero ? undefined : { once: true, amount: "some" }}
            transition={{
              duration: 0.55,
              delay: delay + idx * Math.min(MOTION_STAGGER, 0.045),
              ease: MOTION_EASE,
            }}
            className={cn(
              "inline-block will-change-transform",
              isAccent && "accent-serif pr-1",
              isShimmer && !isAccent && "shimmer-text"
            )}
          >
            {word}
            {idx < words.length - 1 ? "\u00A0" : ""}
          </motion.span>
        );
      })}
    </Tag>
  );
}
