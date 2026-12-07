import type { Metadata } from "next";
import { MagneticButton } from "@/components/fx/MagneticButton";

export const metadata: Metadata = {
  title: "FAQ",
  description: "Frequently asked questions about AIOS by Prism: Windows Alpha, Zero-Trust safety, pricing, and roadmap.",
};

const FAQ_GROUPS = [
  {
    title: "Product & Platforms",
    items: [
      {
        q: "What is available right now?",
        a: "Windows Desktop + Local PC Control is Available Now (Alpha). Android/iOS Device Mesh and 24/7 Background Agents are In Active Development.",
      },
      {
        q: "How does AIOS control desktop apps without pixel guessing?",
        a: "AIOS uses a 5-Tier Verified Cascade: Tier 0 deterministic OS APIs (<5ms), Tier 1 Direct API & Chrome Bridge, Tier 2 Rust UI Automation ('Ghost Fingers'), Tier 3 conditional Set-of-Mark Vision, and Tier 4 Two-Phase Verification.",
      },
    ],
  },
  {
    title: "Security & Privacy",
    items: [
      {
        q: "Can AIOS run destructive commands without asking?",
        a: "No. Destructive actions, file writes outside your sandbox, and non-read-only commands pause at a Zero-Trust Approve / Cancel gate.",
      },
      {
        q: "Where is my memory stored?",
        a: "Your Local Brain Vault (SQLite WAL + FTS5) lives locally on your PC at AppData\\Local\\AIOS. Password managers and Incognito windows are hard-blocked.",
      },
    ],
  },
  {
    title: "Pricing & Billing",
    items: [
      {
        q: "Do I pay per token or compute unit?",
        a: "Never. Plans are priced around capabilities and completed outcomes. Tier-0 local controls are unlimited on every plan, including Free Explorer ($0).",
      },
      {
        q: "How does yearly billing work?",
        a: "Yearly plans are billed annually upfront at roughly 17% off the monthly price.",
      },
    ],
  },
];

export default function FaqPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="space-y-3">
        <p className="font-mono text-xs uppercase tracking-widest text-neon">Answers</p>
        <h1 className="heading-display heading-hero font-bold">
          Frequently Asked <span className="accent-serif">Questions</span>
        </h1>
        <p className="text-base text-ink-body">
          Everything you need to know about Windows Alpha, Zero-Trust guardrails, and capability tiers.
        </p>
      </div>

      <div className="mt-12 space-y-12">
        {FAQ_GROUPS.map((group) => (
          <section key={group.title} className="space-y-4">
            <h2 className="heading-display text-2xl font-medium">{group.title}</h2>
            <div className="space-y-3">
              {group.items.map((item) => (
                <details key={item.q} className="glass-card group rounded-card p-5">
                  <summary className="cursor-pointer list-none font-semibold text-white">
                    <span className="flex items-start justify-between gap-4">
                      <span>{item.q}</span>
                      <span className="font-mono text-neon transition-transform group-open:rotate-45">+</span>
                    </span>
                  </summary>
                  <p className="mt-3 border-t border-white/10 pt-3 text-sm text-ink-body">{item.a}</p>
                </details>
              ))}
            </div>
          </section>
        ))}
      </div>

      <section className="glass-card mt-16 flex flex-col items-start justify-between gap-6 rounded-card p-8 sm:flex-row sm:items-center">
        <div>
          <h2 className="heading-display text-xl font-medium">Still have questions?</h2>
          <p className="mt-1 text-sm text-ink-body">Reach out directly or try the Windows Alpha locally.</p>
        </div>
        <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
          <MagneticButton href="/contact" variant="secondary" className="w-full sm:w-auto">
            Contact Prism
          </MagneticButton>
          <MagneticButton href="/download" variant="primary" className="w-full sm:w-auto">
            Download Windows Alpha
          </MagneticButton>
        </div>
      </section>
    </div>
  );
}
