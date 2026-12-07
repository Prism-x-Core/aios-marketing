"use client";

import { useRef } from "react";
import { useInView, useReducedMotion } from "framer-motion";

const INTEGRATIONS = [
  "Windows 11 UIA",
  "Core Audio WASAPI",
  "Chrome Bridge MV3",
  "VS Code",
  "Notepad",
  "File Explorer",
  "SQLite FTS5 Vault",
  "Rust Sidecar 1.2",
  "Gemini + Groq",
];

export function IntegrationMarquee() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: "some" });
  const reduced = useReducedMotion();
  const items = [...INTEGRATIONS, ...INTEGRATIONS];

  return (
    <div
      ref={ref}
      className="relative overflow-hidden py-6 [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]"
    >
      <div
        className={`flex w-max gap-4 will-change-transform ${
          !reduced && inView ? "animate-marquee hover:[animation-play-state:paused]" : ""
        }`}
      >
        {items.map((name, i) => (
          <div
            key={`${name}-${i}`}
            className="glass-card rounded-full px-5 py-2 font-mono text-xs uppercase tracking-wider text-ink-body transition-colors hover:border-neon hover:text-neon"
          >
            {name}
          </div>
        ))}
      </div>
    </div>
  );
}
