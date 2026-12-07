export default function Loading() {
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-7xl items-center justify-center px-4">
      <div className="flex items-center gap-3 rounded-full border border-neon/30 bg-surface px-5 py-2.5">
        <span className="h-2 w-2 animate-pulse rounded-full bg-neon" />
        <span className="font-mono text-xs uppercase tracking-[0.15em] text-neon">
          Loading…
        </span>
      </div>
    </div>
  );
}

