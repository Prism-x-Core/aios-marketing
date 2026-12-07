import Link from "next/link";

export const metadata = {
  title: "Privacy Policy",
  description: "How AIOS by Prism handles data with local-first storage and EV-U01 trace redaction.",
};

const SECTIONS = [
  { id: "local-first", title: "1. Local-First Memory", body: "Your Local Brain Vault (SQLite WAL + FTS5) is stored locally on your workstation at AppData\\Local\\AIOS. Personal facts, app usage patterns, and execution history remain on-device." },
  { id: "redaction", title: "2. EV-U01 Trace Redaction", body: "ControlTrace logs automatically redact API keys, Bearer tokens, and base64 screenshot payloads before persistence." },
  { id: "blocked-surfaces", title: "3. Sensitive Surface Protection", body: "Password managers (1Password, Bitwarden, KeePass), Incognito/InPrivate windows, Windows Security prompts, and banking domains are hard-blocked from capture and input injection." },
  { id: "contact", title: "4. Privacy Requests", body: "Contact hello@prismx.ai for data export or deletion requests regarding cloud account metadata." },
];

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
      <h1 className="heading-display heading-hero font-bold">Privacy Policy</h1>
      <p className="mt-2 font-mono text-xs text-neon">Effective Date: 2026-12-06 · Local-First Architecture</p>

      <details className="glass-card mt-6 rounded-card p-4 lg:hidden">
        <summary className="cursor-pointer font-mono text-xs uppercase tracking-wider text-neon">
          On this page
        </summary>
        <nav aria-label="Privacy sections mobile" className="mt-3 space-y-2 border-l border-neon/25 pl-3 text-sm text-ink-body">
          {SECTIONS.map((s) => (
            <a key={s.id} href={`#${s.id}`} className="block hover:text-neon">
              {s.title}
            </a>
          ))}
        </nav>
      </details>

      <div className="mt-10 grid gap-10 lg:grid-cols-4">
        <aside className="hidden lg:block">
          <nav aria-label="Privacy sections" className="sticky top-24 space-y-2 border-l border-neon/25 pl-4 text-xs text-ink-body">
            {SECTIONS.map((s) => (
              <a key={s.id} href={`#${s.id}`} className="block hover:text-neon">
                {s.title}
              </a>
            ))}
          </nav>
        </aside>

        <div className="space-y-8 lg:col-span-3">
          {SECTIONS.map((s) => (
            <section key={s.id} id={s.id} className="glass-card rounded-card p-6">
              <h2 className="text-lg font-bold text-white">{s.title}</h2>
              <p className="mt-3 text-sm leading-relaxed text-ink-body">{s.body}</p>
            </section>
          ))}

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-ink-muted">
            <p>
              Questions?{" "}
              <a href="mailto:hello@prismx.ai" className="text-neon hover:underline">hello@prismx.ai</a>
            </p>
            <Link href="/legal/terms" className="font-mono text-neon hover:underline">
              Read Terms of Service →
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
