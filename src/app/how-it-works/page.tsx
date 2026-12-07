import { CASCADE_TIERS } from "@/data/site-data";
import { StatusBadge } from "@/components/ui/badge";
import { SplitTextReveal } from "@/components/fx/SplitTextReveal";
import { SpotlightCard } from "@/components/fx/SpotlightCard";
import { CircuitLine, SectionDivider } from "@/components/fx/CircuitLine";
import { GlowRing } from "@/components/fx/GlowRing";
import { ScrambleText } from "@/components/fx/ScrambleText";
import { MagneticButton } from "@/components/fx/MagneticButton";
import { RevealGroup, RevealItem } from "@/components/fx/RevealGroup";
import { ArrowLeft, ArrowRight, CheckCircle2, Cpu, Eye, ShieldCheck, Zap } from "lucide-react";

export const metadata = {
  title: "How It Works — 5-Tier Verified Cascade",
  description: "Explore how AIOS routes OS intents from sub-5ms deterministic actions to UI Automation, conditional Vision, and two-phase verification.",
};

const HIGHLIGHTS = [
  { icon: Zap, label: "TIER 0 FAST PATH", value: "< 5 ms · 0 LLM Calls", border: "border-l-neon", color: "text-neon" },
  { icon: Cpu, label: "NATIVE ACCESSIBILITY", value: "Rust UIA Ghost Fingers", border: "border-l-sky-400/80", color: "text-sky-300" },
  { icon: Eye, label: "CONDITIONAL VISION", value: "Set-of-Mark Fallback", border: "border-l-amber-400/80", color: "text-amber-300" },
  { icon: ShieldCheck, label: "ORACLE GATE", value: "Two-Phase Verification", border: "border-l-emerald-400/80", color: "text-emerald-300" },
];

const TIER_THEMES = [
  { accent: "neon" as const, border: "border-l-neon", pill: "bg-neon text-black", latency: "border-neon/35 bg-surface-deep/50 text-neon" },
  { accent: "sky" as const, border: "border-l-sky-400/80", pill: "bg-sky-400 text-black", latency: "border-sky-400/35 bg-sky-950/40 text-sky-300" },
  { accent: "neon" as const, border: "border-l-neon", pill: "bg-neon text-black", latency: "border-neon/35 bg-surface-deep/50 text-neon" },
  { accent: "amber" as const, border: "border-l-amber-400/80", pill: "bg-amber-300 text-black", latency: "border-amber-400/35 bg-amber-950/40 text-amber-300" },
  { accent: "emerald" as const, border: "border-l-emerald-400/80", pill: "bg-emerald-400 text-black", latency: "border-emerald-400/35 bg-emerald-950/40 text-emerald-300" },
];

export default function HowItWorksPage() {
  return (
    <div className="relative mx-auto max-w-7xl overflow-x-clip px-4 py-16 sm:px-6 lg:px-8">
      <GlowRing className="-top-44 left-[-12%] h-[560px] w-[560px] opacity-35" />

      <div className="relative z-10 flex flex-wrap items-center justify-between gap-4">
        <MagneticButton href="/" variant="ghost" size="sm">
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to home
        </MagneticButton>
        <StatusBadge status="available" />
      </div>

      <div className="relative z-10 mt-6 max-w-3xl space-y-4">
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

      {/* Summary Strip — equal height & aligned */}
      <RevealGroup className="relative z-10 mt-10 grid items-stretch gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {HIGHLIGHTS.map((h) => (
          <RevealItem key={h.label} className="h-full">
            <div className={`glass-card flex h-full items-center gap-3 rounded-card border-l-2 ${h.border} px-5 py-4`}>
              <h.icon className={`h-5 w-5 shrink-0 ${h.color}`} />
              <div className="min-w-0">
                <p className={`font-mono text-xs ${h.color}`}>{h.label}</p>
                <p className="mt-0.5 text-sm font-semibold text-white">{h.value}</p>
              </div>
            </div>
          </RevealItem>
        ))}
      </RevealGroup>

      <CircuitLine className="my-10 opacity-75" />

      {/* 5-Tier Cascade Cards — uniform height & grid rhythm */}
      <RevealGroup className="space-y-5">
        {CASCADE_TIERS.map((tier, idx) => {
          const theme = TIER_THEMES[idx % TIER_THEMES.length];
          return (
            <RevealItem key={tier.tier}>
              <SpotlightCard accent={theme.accent} className={`border-l-2 ${theme.border} p-6 sm:p-7 lg:min-h-[168px]`} cursorLabel="Inspect">
                <div className="grid h-full gap-6 lg:grid-cols-12 lg:items-center">
                  <div className="space-y-3 lg:col-span-4">
                    <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
                      <span className={`rounded-full px-3 py-1 font-bold ${theme.pill}`}>
                        <ScrambleText text={`TIER ${tier.tier}`} />
                      </span>
                      <span className={`rounded-full border px-2.5 py-0.5 ${theme.latency}`}>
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
                        className="rounded-full border border-white/15 bg-black/75 px-3 py-1 font-mono text-xs text-white/90"
                      >
                        {ex}
                      </span>
                    ))}
                  </div>
                </div>
              </SpotlightCard>
            </RevealItem>
          );
        })}
      </RevealGroup>

      <SectionDivider className="my-12" />

      {/* End-to-End Walkthrough — equal height step cards */}
      <section className="glass-card rounded-card p-6 sm:p-8">
        <ScrambleText text="END-TO-END WALKTHROUGH" className="tech-label" />
        <p className="mt-2 font-mono text-base text-white sm:text-lg">
          Intent: &ldquo;Open Notepad, type my standup summary, and save note.txt&rdquo;
        </p>

        <RevealGroup className="relative mt-8 grid items-stretch gap-4 lg:grid-cols-4">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-8 right-8 top-7 hidden h-px bg-gradient-to-r from-neon/20 via-sky-400/50 to-neon/20 lg:block"
          />
          {[
            { num: "01", step: "Plan", border: "border-l-sky-400/80", color: "text-sky-300", text: "/ai/control-plan returns a 3-step DesktopStepContract plan in 1 LLM call." },
            { num: "02", step: "Launch (Tier 0)", border: "border-l-neon", color: "text-neon", text: "App Catalog matches notepad.exe; focuses existing HWND or launches cleanly." },
            { num: "03", step: "Act (Tier 2)", border: "border-l-amber-400/80", color: "text-amber-300", text: "Rust UIA types text and invokes 'Save' via AutomationId inside active lease." },
            { num: "04", step: "Verify (Tier 4)", border: "border-l-emerald-400/80", color: "text-emerald-300", text: "WinEvent settle + file_exists oracle confirm note.txt in sandbox before saying Done." },
          ].map((item) => (
            <RevealItem key={item.step} className="relative z-10 h-full">
              <div className={`flex h-full flex-col justify-between rounded-inner border border-white/10 border-l-2 ${item.border} bg-black/85 p-5`}>
                <div>
                  <div className="mb-3 flex items-center gap-2">
                    <span className={`inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-white/20 bg-black font-mono text-xs font-bold ${item.color}`}>
                      {item.num}
                    </span>
                    <CheckCircle2 className={`h-4 w-4 ${item.color}`} />
                  </div>
                  <p className="font-mono text-xs font-bold uppercase tracking-wider text-white">
                    {item.step}
                  </p>
                  <p className="mt-1.5 text-sm text-ink-body">{item.text}</p>
                </div>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>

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
