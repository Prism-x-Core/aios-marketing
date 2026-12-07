"use client";

import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

const CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#$%";

export function ScrambleText({ text, className }: { text: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const reduced = useReducedMotion();
  const [display, setDisplay] = useState(text);

  useEffect(() => {
    if (!inView || reduced) {
      setDisplay(text);
      return;
    }
    let frame = 0;
    const total = Math.max(10, text.length * 2);
    const id = setInterval(() => {
      frame += 1;
      const revealed = Math.floor((frame / total) * text.length);
      const next = text
        .split("")
        .map((ch, i) => {
          if (ch === " ") return " ";
          if (i <= revealed) return ch;
          return CHARS[(frame + i * 7) % CHARS.length];
        })
        .join("");
      setDisplay(next);
      if (frame >= total) {
        setDisplay(text);
        clearInterval(id);
      }
    }, 28);
    return () => clearInterval(id);
  }, [inView, reduced, text]);

  return (
    <span ref={ref} className={cn("font-mono", className)}>
      {display}
    </span>
  );
}
