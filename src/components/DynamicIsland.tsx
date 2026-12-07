"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Check, Mic, ShieldAlert, Loader2, AlertTriangle, HelpCircle } from "lucide-react";
import { cn } from "@/lib/utils";

export type IslandState =
  | "idle"
  | "listening"
  | "progress"
  | "disambiguation"
  | "verified"
  | "approval"
  | "error";

export interface DynamicIslandProps {
  state: IslandState;
  title?: string;
  subtitle?: string;
  progressPct?: number;
  options?: string[];
  onSelectOption?: (option: string) => void;
  onApprove?: () => void;
  onCancel?: () => void;
  className?: string;
}

export function DynamicIsland({
  state,
  title,
  subtitle,
  progressPct = 64,
  options = ["Notepad (Untitled)", "Notepad (notes.txt)"],
  onSelectOption,
  onApprove,
  onCancel,
  className,
}: DynamicIslandProps) {
  const isExpanded = state !== "idle";

  return (
    <motion.div
      layout
      transition={{ type: "spring", stiffness: 360, damping: 30 }}
      className={cn(
        "relative mx-auto overflow-hidden rounded-[26px] border border-neon/40 bg-black/90 text-white shadow-[0_0_30px_rgba(0,255,106,0.22)] backdrop-blur-xl",
        isExpanded ? "w-full max-w-[440px] px-4 py-3.5" : "w-[210px] px-4 py-2",
        className
      )}
    >
      <AnimatePresence mode="wait">
        {state === "idle" && (
          <motion.div
            key="idle"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex items-center justify-between gap-2 text-xs"
          >
            <span className="flex items-center gap-2 font-mono text-ink-body">
              <span className="h-2 w-2 rounded-full bg-neon shadow-[0_0_10px_#00FF6A]" />
              AIOS Ambient
            </span>
            <span className="font-mono text-[10px] text-ink-muted">Ctrl+Space</span>
          </motion.div>
        )}

        {state === "listening" && (
          <motion.div
            key="listening"
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            className="flex items-center justify-between gap-3"
          >
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-neon/15 text-neon">
                <Mic className="h-4 w-4" />
              </div>
              <div>
                <p className="text-xs font-semibold text-white">{title || "Listening…"}</p>
                <p className="font-mono text-[11px] text-ink-body">{subtitle || "Speak or type an OS intent"}</p>
              </div>
            </div>
            <div className="flex items-center gap-1" aria-hidden="true">
              {[12, 22, 16, 26, 14].map((h, i) => (
                <motion.span
                  key={i}
                  animate={{ height: [6, h, 8] }}
                  transition={{ duration: 0.7, repeat: Infinity, delay: i * 0.1 }}
                  className="w-1 rounded-full bg-neon"
                />
              ))}
            </div>
          </motion.div>
        )}

        {state === "progress" && (
          <motion.div
            key="progress"
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            className="space-y-2"
          >
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Loader2 className="h-4 w-4 animate-spin text-neon" />
                <span className="text-xs font-semibold text-white">{title || "Executing via UIA…"}</span>
              </div>
              <span className="font-mono text-[11px] text-neon">{progressPct}%</span>
            </div>
            {subtitle && <p className="font-mono text-[11px] text-ink-body">{subtitle}</p>}
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
              <motion.div
                className="h-full rounded-full bg-gradient-to-r from-surface-deep via-neon to-neon-glow"
                initial={{ width: "15%" }}
                animate={{ width: `${progressPct}%` }}
                transition={{ duration: 0.5 }}
              />
            </div>
          </motion.div>
        )}

        {state === "verified" && (
          <motion.div
            key="verified"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="flex items-center gap-3"
          >
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-neon text-black shadow-neon">
              <Check className="h-4 w-4 stroke-[3]" />
            </div>
            <div className="min-w-0">
              <p className="truncate text-xs font-semibold text-white">{title || "Verified ✓"}</p>
              <p className="truncate font-mono text-[11px] text-neon">{subtitle || "OS effect confirmed via readback"}</p>
            </div>
          </motion.div>
        )}

        {state === "disambiguation" && (
          <motion.div
            key="disambiguation"
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="space-y-2.5"
          >
            <div className="flex items-center gap-2">
              <HelpCircle className="h-4 w-4 text-neon" />
              <p className="text-xs font-semibold text-white">{title || "Multiple windows match — which one?"}</p>
            </div>
            <div className="flex flex-wrap gap-2">
              {options.map((opt) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => onSelectOption?.(opt)}
                  className="rounded-full border border-neon/40 bg-surface-deep/50 px-3 py-1 font-mono text-[11px] text-white transition hover:border-neon hover:bg-neon/15"
                >
                  {opt}
                </button>
              ))}
            </div>
          </motion.div>
        )}

        {state === "approval" && (
          <motion.div
            key="approval"
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="space-y-2.5"
          >
            <div className="flex items-start gap-2.5">
              <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" />
              <div>
                <p className="text-xs font-semibold text-white">{title || "Approval needed: Delete 14 temp files"}</p>
                <p className="font-mono text-[11px] text-ink-body">{subtitle || "High-risk filesystem mutation outside sandbox"}</p>
              </div>
            </div>
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={onCancel}
                className="rounded-full border border-white/15 px-3 py-1 text-xs text-ink-body hover:bg-white/5 hover:text-white"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={onApprove}
                className="rounded-full bg-neon px-3.5 py-1 text-xs font-semibold text-black shadow-neon hover:bg-neon-glow"
              >
                Approve
              </button>
            </div>
          </motion.div>
        )}

        {state === "error" && (
          <motion.div
            key="error"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex items-center gap-3"
          >
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-red-500/20 text-red-400">
              <AlertTriangle className="h-4 w-4" />
            </div>
            <div>
              <p className="text-xs font-semibold text-white">{title || "Couldn't verify this page"}</p>
              <p className="font-mono text-[11px] text-ink-body">{subtitle || "Route oracle returned 404"}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
