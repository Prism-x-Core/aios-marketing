import { cn } from "@/lib/utils";

export function StatusBadge({
  status,
  className,
}: {
  status: "available" | "in-dev" | "planned" | "popular";
  className?: string;
}) {
  const styles = {
    available: "border-neon/60 bg-surface-deep/80 text-neon shadow-[0_0_12px_rgba(0,255,106,0.22)]",
    "in-dev": "border-amber-400/50 bg-amber-950/50 text-amber-300",
    planned: "border-white/20 bg-white/5 text-ink-body",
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
        "inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border px-3 py-1 font-mono text-xs uppercase tracking-wider",
        styles[status],
        className
      )}
    >
      {status === "available" && <span className="h-1.5 w-1.5 rounded-full bg-neon" />}
      {status === "in-dev" && <span className="h-1.5 w-1.5 rounded-full bg-amber-300" />}
      {status === "planned" && <span className="h-1.5 w-1.5 rounded-full bg-ink-muted" />}
      {labels[status]}
    </span>
  );
}
