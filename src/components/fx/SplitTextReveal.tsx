"use client";

import { motion, useReducedMotion } from "framer-motion";
import { MOTION_EASE } from "@/lib/motion";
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

  const cleanAccent = accentWord?.replace(/[.,!?]/g, "").toLowerCase();
  const cleanShimmer = shimmerWord?.replace(/[.,!?]/g, "").toLowerCase();

  const renderedWords = words.map((word, idx) => {
    const clean = word.replace(/[.,!?]/g, "").toLowerCase();
    const isAccent = Boolean(cleanAccent && clean === cleanAccent);
    const isShimmer = Boolean(cleanShimmer && clean === cleanShimmer);

    return (
      <span key={`${word}-${idx}`}>
        <span
          className={cn(
            "inline-block",
            isAccent && "accent-serif",
            isShimmer && !isAccent && "shimmer-text"
          )}
        >
          {word}
        </span>
        {idx < words.length - 1 ? " " : ""}
      </span>
    );
  });

  // Render hero H1 immediately at opacity: 1 so LCP is never delayed by JS hydration
  if (isHero || reduced) {
    return <Tag className={cn("heading-display", className)}>{renderedWords}</Tag>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.5, delay, ease: MOTION_EASE }}
    >
      <Tag className={cn("heading-display", className)}>{renderedWords}</Tag>
    </motion.div>
  );
}
