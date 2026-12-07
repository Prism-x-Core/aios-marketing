import Link from "next/link";

export const metadata = {
  title: "Terms of Service",
  description: "Terms of Service for AIOS by Prism software and early-access alpha builds.",
};

const SECTIONS = [
  { id: "alpha", title: "1. Alpha Software Notice", body: "Windows Desktop + Local PC Control is provided as an Available Now (Alpha) release. You are responsible for reviewing confirmation prompts before approving destructive or system-level actions." },
  { id: "acceptable", title: "2. Acceptable Use", body: "You may not use AIOS to bypass authentication, automate unauthorized access to third-party systems, or violate applicable laws." },
  { id: "liability", title: "3. Limitation of Liability", body: "AIOS is provided 'as is' during the alpha period without warranties of uninterrupted availability." },
];

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
      <h1 className="heading-display heading-hero font-bold">Terms of Service</h1>
      <p className="mt-2 font-mono text-xs text-neon">Effective Date: 2026-12-06</p>

      <details className="glass-card mt-6 rounded-card p-4 lg:hidden">
        <summary className="cursor-pointer font-mono text-xs uppercase tracking-wider text-neon">
          On this page
        </summary>
        <nav aria-label="Terms sections mobile" className="mt-3 space-y-2 border-l border-neon/25 pl-3 text-sm text-ink-body">
          {SECTIONS.map((s) => (
            <a key={s.id} href={`#${s.id}`} className="block hover:text-neon">
              {s.title}
            </a>
          ))}
        </nav>
      </details>

      <div className="mt-10 grid gap-10 lg:grid-cols-4">
        <aside className="hidden lg:block">
          <nav aria-label="Terms sections" className="sticky top-24 space-y-2 border-l border-neon/25 pl-4 text-xs text-ink-body">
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
            <Link href="/legal/privacy" className="font-mono text-neon hover:underline">
              Read Privacy Policy →
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
