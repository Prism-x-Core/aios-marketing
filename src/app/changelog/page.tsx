import { CHANGELOG_ENTRIES } from "@/data/site-data";
import { StatusBadge } from "@/components/ui/badge";

export const metadata = {
  title: "Changelog",
  description: "Release history and verified engineering improvements for AIOS by Prism.",
};

const TAG_STYLE: Record<string, string> = {
  Added: "border-neon/50 bg-surface-deep/60 text-neon",
  Improved: "border-sky-400/40 bg-sky-950/40 text-sky-300",
  Fixed: "border-amber-400/40 bg-amber-950/40 text-amber-300",
};

export default function ChangelogPage() {
  return (
    <div className="mx-auto max-w-4xl px-5 py-16 sm:px-6">
      <div className="space-y-3">
        <StatusBadge status="available" />
        <h1 className="heading-display heading-hero font-bold">Changelog</h1>
        <p className="text-base text-ink-body">
          Every release of AIOS Desktop, Rust Sidecar, and Local Backend.
        </p>
      </div>

      <div className="mt-12 space-y-8 border-l border-neon/25 pl-4 sm:pl-6">
        {CHANGELOG_ENTRIES.map((entry) => (
          <section
            key={entry.version}
            id={entry.version}
            className="glass-card group relative rounded-card p-6"
          >
            <span className="absolute -left-[22px] top-7 h-3 w-3 rounded-full border-2 border-neon bg-black shadow-neon sm:-left-[31px]" />
            <div className="flex flex-wrap items-center justify-between gap-2">
              <a
                href={`#${entry.version}`}
                className="inline-flex items-center gap-1.5 font-mono text-sm font-bold text-neon hover:underline"
              >
                <span>{entry.version}</span>
                <span className="opacity-0 transition-opacity group-hover:opacity-100">#</span>
              </a>
              <span className="font-mono text-xs text-ink-muted">{entry.date}</span>
            </div>
            <h2 className="mt-2 text-lg font-bold text-white">{entry.title}</h2>
            <ul className="mt-4 space-y-3 text-sm text-ink-body">
              {entry.changes.map((c, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <span
                    className={`mt-0.5 shrink-0 rounded-full border px-2.5 py-0.5 font-mono text-xs uppercase ${
                      TAG_STYLE[c.tag] || "border-white/20 text-white"
                    }`}
                  >
                    {c.tag}
                  </span>
                  <span>{c.text}</span>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
