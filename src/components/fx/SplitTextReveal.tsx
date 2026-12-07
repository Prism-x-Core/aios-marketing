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

  return (
    <Tag className={cn("heading-display", className)}>
      {words.map((word, idx) => {
        const clean = word.replace(/[.,!?]/g, "").toLowerCase();
        const isAccent = accentWord && clean === accentWord.toLowerCase();
        const isShimmer = shimmerWord && clean === shimmerWord.toLowerCase();

        return (
          <motion.span
            key={`${word}-${idx}`}
            initial={reduced ? { opacity: 0 } : { opacity: 0, y: 40, filter: "blur(10px)" }}
            whileInView={reduced ? { opacity: 1 } : { opacity: 1, y: 0, filter: "blur(0px)" }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.75,
              delay: delay + idx * MOTION_STAGGER,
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
