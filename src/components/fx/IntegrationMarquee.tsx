"use client";

import { motion, useReducedMotion } from "framer-motion";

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
  const reduced = useReducedMotion();
  const items = [...INTEGRATIONS, ...INTEGRATIONS];

  return (
    <div className="relative overflow-hidden py-6 [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
      <motion.div
        animate={reduced ? undefined : { x: ["0%", "-50%"] }}
        transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
        className="flex w-max gap-4 hover:[animation-play-state:paused]"
      >
        {items.map((name, i) => (
          <div
            key={`${name}-${i}`}
            className="glass-card rounded-full px-5 py-2 font-mono text-xs uppercase tracking-wider text-ink-body transition hover:border-neon hover:text-neon"
          >
            {name}
          </div>
        ))}
      </motion.div>
    </div>
  );
}
