import { cn } from "@/lib/utils";

export function StatusBadge({
  status,
  className,
}: {
  status: "available" | "in-dev" | "planned" | "popular";
  className?: string;
}) {
  const styles = {
    available: "border-neon/50 bg-surface-deep/70 text-neon shadow-[0_0_12px_rgba(0,255,106,0.2)]",
    "in-dev": "border-amber-400/40 bg-amber-950/40 text-amber-300",
    planned: "border-white/15 bg-white/5 text-ink-body",
    popular: "border-neon bg-neon text-black font-bold shadow-neon",
  };
  const labels = {
    available: "Available Now (Alpha)",
    "in-dev": "In Active Development",
    planned: "Planned",
    popular: "Most Popular",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[11px] uppercase tracking-wider",
        styles[status],
        className
      )}
    >
      {status === "available" && <span className="h-1.5 w-1.5 rounded-full bg-neon animate-pulse" />}
      {status === "in-dev" && <span className="h-1.5 w-1.5 rounded-full bg-amber-300" />}
      {labels[status]}
    </span>
  );
}
