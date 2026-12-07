import { CASCADE_TIERS } from "@/data/site-data";
import { StatusBadge } from "@/components/ui/badge";
import { SplitTextReveal } from "@/components/fx/SplitTextReveal";
import { SpotlightCard } from "@/components/fx/SpotlightCard";
import { CircuitLine } from "@/components/fx/CircuitLine";
import { ScrambleText } from "@/components/fx/ScrambleText";
import { MagneticButton } from "@/components/fx/MagneticButton";
import { ArrowLeft, ArrowRight, CheckCircle2, Cpu, Eye, ShieldCheck, Zap } from "lucide-react";

export const metadata = {
  title: "How It Works — 5-Tier Verified Cascade",
  description: "Explore how AIOS routes OS intents from sub-5ms deterministic actions to UI Automation, conditional Vision, and two-phase verification.",
};

const HIGHLIGHTS = [
  { icon: Zap, label: "TIER 0 FAST PATH", value: "< 5 ms · 0 LLM Calls" },
  { icon: Cpu, label: "NATIVE ACCESSIBILITY", value: "Rust UIA Ghost Fingers" },
  { icon: Eye, label: "CONDITIONAL VISION", value: "Set-of-Mark Only When Needed" },
  { icon: ShieldCheck, label: "ORACLE GATE", value: "Two-Phase Verification" },
];

export default function HowItWorksPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <MagneticButton href="/" variant="ghost" size="sm">
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to home
        </MagneticButton>
        <StatusBadge status="available" />
      </div>

      <div className="mt-6 max-w-3xl space-y-4">
        <ScrambleText text="EXECUTION ARCHITECTURE" className="tech-label" />
        <SplitTextReveal
          as="h1"
          text="How It Works: Fast & Honest"
          accentWord="Honest"
          className="heading-hero"
        />
        <p className="text-base text-ink-body">
          Most computer-use agents take a screenshot on every click and guess pixel coordinates.
          AIOS climbs a 5-tier cascade—only paying cloud or vision latency when lower tiers cannot
          resolve the target.
        </p>
      </div>

      {/* Summary Strip */}
      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {HIGHLIGHTS.map((h) => (
          <div key={h.label} className="glass-card flex items-center gap-3 rounded-card px-5 py-4">
            <h.icon className="h-5 w-5 shrink-0 text-neon" />
            <div>
              <p className="font-mono text-xs text-neon">{h.label}</p>
              <p className="mt-0.5 text-sm font-semibold text-white">{h.value}</p>
            </div>
          </div>
        ))}
      </div>

      <CircuitLine className="my-10 opacity-75" />

      {/* 5-Tier Cascade Cards */}
      <div className="space-y-5">
        {CASCADE_TIERS.map((tier) => (
          <SpotlightCard key={tier.tier} className="border-l-2 border-l-neon/80 p-6 sm:p-7">
            <div className="grid gap-6 lg:grid-cols-12 lg:items-center">
              <div className="space-y-3 lg:col-span-4">
                <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
                  <span className="rounded-full bg-neon px-3 py-1 font-bold text-black">
                    <ScrambleText text={`TIER ${tier.tier}`} />
                  </span>
                  <span className="rounded-full border border-neon/35 bg-surface-deep/50 px-2.5 py-0.5 text-neon">
                    {tier.latency}
                  </span>
                  <span className="rounded-full border border-white/15 bg-black/70 px-2.5 py-0.5 text-ink-muted">
                    {tier.cost}
                  </span>
                </div>
                <h2 className="heading-display text-xl font-bold text-white sm:text-2xl">
                  {tier.name}
                </h2>
              </div>

              <div className="space-y-2 text-sm text-ink-body lg:col-span-5">
                <p className="font-medium text-white">{tier.summary}</p>
                <p className="text-sm text-ink-muted">{tier.details}</p>
              </div>

              <div className="flex flex-wrap gap-2 lg:col-span-3 lg:justify-end">
                {tier.examples.map((ex) => (
                  <span
                    key={ex}
                    className="rounded-full border border-neon/30 bg-black/75 px-3 py-1 font-mono text-xs text-neon"
                  >
                    {ex}
                  </span>
                ))}
              </div>
            </div>
          </SpotlightCard>
        ))}
      </div>

      {/* End-to-End Walkthrough */}
      <section className="glass-card mt-16 rounded-card p-6 sm:p-8">
        <ScrambleText text="END-TO-END WALKTHROUGH" className="tech-label" />
        <p className="mt-2 font-mono text-base text-white sm:text-lg">
          Intent: &ldquo;Open Notepad, type my standup summary, and save note.txt&rdquo;
        </p>

        <div className="relative mt-8 grid gap-4 lg:grid-cols-4">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-8 right-8 top-7 hidden h-px bg-gradient-to-r from-neon/20 via-neon/60 to-neon/20 lg:block"
          />
          {[
            { num: "01", step: "Plan", text: "/ai/control-plan returns a 3-step DesktopStepContract plan in 1 LLM call." },
            { num: "02", step: "Launch (Tier 0)", text: "App Catalog matches notepad.exe; focuses existing HWND or launches cleanly." },
            { num: "03", step: "Act (Tier 2)", text: "Rust UIA types text and invokes 'Save' via AutomationId inside active lease." },
            { num: "04", step: "Verify (Tier 4)", text: "WinEvent settle + file_exists oracle confirm note.txt in sandbox before saying Done." },
          ].map((item) => (
            <div
              key={item.step}
              className="relative z-10 flex items-start gap-3 rounded-inner border border-white/10 bg-black/85 p-5 lg:block"
            >
              <div className="flex items-center gap-2 lg:mb-3">
                <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-neon/50 bg-surface-deep/70 font-mono text-xs font-bold text-neon">
                  {item.num}
                </span>
                <CheckCircle2 className="hidden h-4 w-4 text-neon lg:inline-block" />
              </div>
              <div>
                <p className="font-mono text-xs font-bold uppercase tracking-wider text-white">
                  {item.step}
                </p>
                <p className="mt-1.5 text-sm text-ink-body">{item.text}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 sm:flex-row sm:items-center">
          <p className="text-sm text-ink-body">
            When something cannot be verified, AIOS reports{" "}
            <span className="font-mono text-white">&ldquo;unverified&rdquo;</span> honestly.
          </p>
          <MagneticButton href="/download" className="w-full sm:w-auto">
            Download Windows Alpha <ArrowRight className="h-4 w-4" />
          </MagneticButton>
        </div>
      </section>
    </div>
  );
}
