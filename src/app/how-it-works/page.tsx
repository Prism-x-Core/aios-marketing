import { CASCADE_TIERS } from "@/data/site-data";
import { StatusBadge } from "@/components/ui/badge";
import { SplitTextReveal } from "@/components/fx/SplitTextReveal";
import { SpotlightCard } from "@/components/fx/SpotlightCard";
import { CircuitLine } from "@/components/fx/CircuitLine";
import { ScrambleText } from "@/components/fx/ScrambleText";
import { MagneticButton } from "@/components/fx/MagneticButton";
import { ArrowRight, CheckCircle2 } from "lucide-react";

export const metadata = {
  title: "How It Works — 5-Tier Verified Cascade",
  description: "Explore how AIOS routes OS intents from sub-5ms deterministic actions to UI Automation, conditional Vision, and two-phase verification.",
};

export default function HowItWorksPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="max-w-3xl space-y-4">
        <StatusBadge status="available" />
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

      <CircuitLine className="my-10 opacity-75" />

      <div className="space-y-6">
        {CASCADE_TIERS.map((tier) => (
          <SpotlightCard key={tier.tier} className="p-6">
            <div className="grid gap-6 lg:grid-cols-3 lg:items-center">
              <div className="space-y-2">
                <div className="flex items-center gap-3 font-mono text-xs">
                  <span className="rounded-full bg-neon px-2.5 py-0.5 font-bold text-black">
                    <ScrambleText text={`TIER ${tier.tier}`} />
                  </span>
                  <span className="text-neon">{tier.latency}</span>
                  <span className="text-ink-muted">{tier.cost}</span>
                </div>
                <h2 className="heading-display text-xl font-medium">{tier.name}</h2>
              </div>

              <div className="space-y-2 text-sm text-ink-body">
                <p className="text-white">{tier.summary}</p>
                <p className="text-xs text-ink-muted">{tier.details}</p>
              </div>

              <div className="flex flex-wrap gap-2">
                {tier.examples.map((ex) => (
                  <span
                    key={ex}
                    className="rounded-full border border-neon/30 bg-black/70 px-3 py-1 font-mono text-xs text-neon"
                  >
                    {ex}
                  </span>
                ))}
              </div>
            </div>
          </SpotlightCard>
        ))}
      </div>

      <section className="glass-card mt-16 rounded-card p-6 sm:p-8">
        <ScrambleText text="END-TO-END WALKTHROUGH" className="tech-label" />
        <p className="mt-2 font-mono text-base text-white sm:text-lg">
          Intent: &ldquo;Open Notepad, type my standup summary, and save note.txt&rdquo;
        </p>
        <div className="relative mt-6 grid gap-4 lg:grid-cols-4">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-8 right-8 top-7 hidden h-px bg-gradient-to-r from-neon/20 via-neon/60 to-neon/20 lg:block"
          />
          {[
            { step: "1. Plan", text: "/ai/control-plan returns a 3-step DesktopStepContract plan in 1 LLM call." },
            { step: "2. Launch (Tier 0)", text: "App Catalog matches notepad.exe; focuses existing HWND or launches cleanly." },
            { step: "3. Act (Tier 2)", text: "Rust UIA types text and invokes 'Save' via AutomationId inside active lease." },
            { step: "4. Verify (Tier 4)", text: "WinEvent settle + file_exists oracle confirm note.txt in sandbox before saying Done." },
          ].map((item) => (
            <div key={item.step} className="relative z-10 flex items-start gap-3 rounded-inner border border-white/10 bg-black/85 p-4 lg:block">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-neon lg:mb-2 lg:mt-0" />
              <div>
                <p className="font-mono text-xs font-bold text-white">{item.step}</p>
                <p className="mt-1.5 text-sm text-ink-body lg:text-xs">{item.text}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6">
          <p className="text-sm text-ink-body">
            When something cannot be verified, AIOS reports <span className="font-mono text-white">&quot;unverified&quot;</span> honestly.
          </p>
          <MagneticButton href="/download">
            Download Windows Alpha <ArrowRight className="h-4 w-4" />
          </MagneticButton>
        </div>
      </section>
    </div>
  );
}
