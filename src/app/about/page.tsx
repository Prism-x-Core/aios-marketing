import { MagneticButton } from "@/components/fx/MagneticButton";
import { SpotlightCard } from "@/components/fx/SpotlightCard";
import { GlowRing } from "@/components/fx/GlowRing";
import { RevealGroup, RevealItem } from "@/components/fx/RevealGroup";
import { GlassXWatermark } from "@/components/brand/CircuitMotifs";

export const metadata = {
  title: "About Prism",
  description: "The mission, engineering principles, and team building AIOS — the post-chatbot operating layer.",
};

const PRINCIPLES = [
  { title: "Action over advice", border: "border-l-neon", color: "text-neon", desc: "Software should finish the workflow, not hand you a paragraph of instructions." },
  { title: "Local-first", border: "border-l-sky-400/80", color: "text-sky-300", desc: "Your personal context, facts, and execution traces belong on your hardware." },
  { title: "Verified, not guessed", border: "border-l-emerald-400/80", color: "text-emerald-300", desc: "Every OS mutation is checked against a real predicate before claiming completion." },
  { title: "Human in control", border: "border-l-amber-400/80", color: "text-amber-300", desc: "Risky actions pause for confirmation; moving your mouse yields control immediately." },
];

const TEAM = [
  { name: "Faizan B.", role: "Founder & Systems Architect", initials: "FB" },
  { name: "Amina K.", role: "Security & Zero-Trust Lead", initials: "AK" },
  { name: "Devon R.", role: "Desktop & Rust UIA Engineer", initials: "DR" },
  { name: "Sora T.", role: "Ambient HUD & Motion Designer", initials: "ST" },
];

export default function AboutPage() {
  return (
    <div className="relative mx-auto max-w-7xl overflow-x-clip px-4 py-16 sm:px-6 lg:px-8">
      <GlowRing className="-top-36 right-[-10%] h-[500px] w-[500px] opacity-30" />
      <GlassXWatermark className="right-0 top-12 hidden h-72 w-72 sm:block" />

      <div className="relative z-10 max-w-3xl space-y-5">
        <p className="font-mono text-xs uppercase tracking-widest text-neon">About Prism</p>
        <h1 className="heading-display heading-hero font-bold">
          Building the <span className="accent-serif">Post-Chatbot</span> Operating Layer
        </h1>
        <p className="text-base text-ink-body">
          We started Prism because copying answers out of browser chat windows felt like a
          temporary detour. Real personal computing needs an ambient layer that sees your workspace,
          respects your privacy, and operates your tools with verifiable safety.
        </p>
      </div>

      <RevealGroup className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {PRINCIPLES.map((p) => (
          <RevealItem key={p.title} className="h-full">
            <SpotlightCard className={`h-full border-l-2 ${p.border} p-6`}>
              <h2 className={`text-base font-bold ${p.color}`}>{p.title}</h2>
              <p className="mt-2 text-sm text-ink-body">{p.desc}</p>
            </SpotlightCard>
          </RevealItem>
        ))}
      </RevealGroup>

      <section className="mt-20">
        <h2 className="heading-display text-2xl font-bold">Core Team</h2>
        <RevealGroup className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {TEAM.map((m) => (
            <RevealItem key={m.name}>
              <SpotlightCard className="p-6 text-center">
                <div
                  aria-hidden="true"
                  className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border-2 border-neon bg-surface-deep/50 font-display text-lg font-bold text-white shadow-neon"
                >
                  {m.initials}
                </div>
                <h3 className="mt-4 text-base font-bold text-white">{m.name}</h3>
                <p className="mt-1 font-mono text-xs text-ink-body">{m.role}</p>
              </SpotlightCard>
            </RevealItem>
          ))}
        </RevealGroup>
      </section>

      <section className="glass-card mt-20 flex flex-col items-start justify-between gap-6 rounded-card p-8 sm:flex-row sm:items-center">
        <div>
          <h2 className="heading-display text-xl font-bold">Join us at Prism</h2>
          <p className="mt-1 text-sm text-ink-body">
            Looking for Rust Win32/macOS systems engineers and ambient UI builders.
          </p>
        </div>
        <MagneticButton href="/contact">Get in touch</MagneticButton>
      </section>
    </div>
  );
}
