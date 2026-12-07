import Link from "next/link";
import { RevealGroup, RevealItem } from "@/components/fx/RevealGroup";
import { ShieldCheck, EyeOff, OctagonX, Database, ArrowRight } from "lucide-react";
import { HomeHeroSection, DualSurfaceSection } from "@/components/home/HomeInteractive";
import { GlassXWatermark } from "@/components/brand/CircuitMotifs";
import { StatusBadge } from "@/components/ui/badge";
import { SplitTextReveal } from "@/components/fx/SplitTextReveal";
import { MagneticButton } from "@/components/fx/MagneticButton";
import { SpotlightCard } from "@/components/fx/SpotlightCard";
import { CircuitLine, SectionDivider } from "@/components/fx/CircuitLine";
import { ScrambleText } from "@/components/fx/ScrambleText";
import { CASCADE_TIERS, PRICING_TIERS } from "@/data/site-data";

export default function HomePage() {
  return (
    <div className="relative overflow-x-clip">
      <HomeHeroSection />

      <SectionDivider />

      {/* 1b. PARADIGM SHIFT */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <ScrambleText text="THE PARADIGM SHIFT" className="tech-label" />
          <SplitTextReveal
            text="Why Chatbots Aren't Enough"
            accentWord="Enough"
            className="heading-section mt-2"
          />
        </div>

        <RevealGroup className="grid gap-6 md:grid-cols-3">
          <RevealItem className="h-full">
            <SpotlightCard accent="neon" className="h-full border-l-2 border-l-neon p-6" cursorLabel="View" tilt3d>
              <p className="text-sm text-ink-muted line-through">Chatbots give advice</p>
              <h3 className="mt-2 text-lg font-bold text-neon">AIOS takes action.</h3>
              <p className="mt-3 text-sm text-ink-body">
                No more alt-tabbing or manual menu hunting. AIOS operates native Windows apps, tabs,
                and files directly and verifies the outcome.
              </p>
            </SpotlightCard>
          </RevealItem>

          <RevealItem className="h-full">
            <SpotlightCard accent="amber" className="h-full border-l-2 border-l-amber-400/80 p-6" cursorLabel="View" tilt3d>
              <div className="mb-2">
                <StatusBadge status="in-dev" />
              </div>
              <p className="text-sm text-ink-muted line-through">Devices are silos</p>
              <h3 className="mt-2 text-lg font-bold text-amber-300">AIOS is one mesh.</h3>
              <p className="mt-3 text-sm text-ink-body">
                Android, iOS, and desktop converging into a single encrypted device fabric so you can
                trigger and verify tasks anywhere.
              </p>
            </SpotlightCard>
          </RevealItem>

          <RevealItem className="h-full">
            <SpotlightCard accent="sky" className="h-full border-l-2 border-l-sky-400/80 p-6" cursorLabel="View" tilt3d>
              <p className="text-sm text-ink-muted line-through">Cloud AI forgets &amp; meters usage</p>
              <h3 className="mt-2 text-lg font-bold text-sky-300">AIOS is local-first &amp; outcome-priced.</h3>
              <p className="mt-3 text-sm text-ink-body">
                Personal memory stays in your encrypted Local Brain Vault on-device. Simple capability
                tiers—never usage meter anxiety.
              </p>
            </SpotlightCard>
          </RevealItem>
        </RevealGroup>
      </section>

      <SectionDivider />

      <DualSurfaceSection />

      {/* 1d. 5-TIER VERIFIED CASCADE */}
      <section className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <CircuitLine className="mb-8 opacity-75" />
        <div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <ScrambleText text="EXECUTION ENGINE" className="tech-label" />
            <SplitTextReveal text="5-Tier Verified Cascade" accentWord="Verified" className="heading-section mt-2" />
          </div>
          <MagneticButton href="/how-it-works" variant="secondary" size="sm">
            See tier-by-tier breakdown <ArrowRight className="h-3.5 w-3.5" />
          </MagneticButton>
        </div>

        <RevealGroup className="grid gap-4 lg:grid-cols-5">
          {CASCADE_TIERS.map((t, idx) => {
            const accents = ["neon", "sky", "neon", "amber", "emerald"] as const;
            const borders = [
              "border-l-neon",
              "border-l-sky-400/80",
              "border-l-neon",
              "border-l-amber-400/80",
              "border-l-emerald-400/80",
            ];
            return (
              <RevealItem key={t.tier} className="h-full">
                <SpotlightCard accent={accents[idx % accents.length]} className={`flex h-full flex-col justify-between border-l-2 ${borders[idx % borders.length]} p-5`} cursorLabel="View">
                  <div>
                    <div className="flex items-center justify-between font-mono text-xs">
                      <ScrambleText text={`TIER ${t.tier}`} className="text-neon" />
                      <span className="text-ink-muted">{t.latency}</span>
                    </div>
                    <h3 className="mt-3 text-base font-bold text-white">{t.name}</h3>
                    <p className="mt-2 text-sm text-ink-body">{t.summary}</p>
                  </div>
                  <p className="mt-4 border-t border-white/10 pt-3 font-mono text-xs text-neon">
                    {t.cost}
                  </p>
                </SpotlightCard>
              </RevealItem>
            );
          })}
        </RevealGroup>
      </section>

      <SectionDivider />

      {/* 1e. TRUST TEASER */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <ScrambleText text="ZERO-TRUST ARCHITECTURE" className="tech-label" />
            <SplitTextReveal text="Guardrails Built Into Rust" accentWord="Rust" className="heading-section mt-2" />
          </div>
          <MagneticButton href="/trust" variant="secondary" size="sm">
            Read Trust &amp; Safety <ArrowRight className="h-3.5 w-3.5" />
          </MagneticButton>
        </div>

        <RevealGroup className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { icon: ShieldCheck, accent: "amber" as const, border: "border-l-amber-400/80", color: "text-amber-300", title: "Action Gates", desc: "Read/observe runs automatically; destructive & security ops wait for Approve / Cancel." },
            { icon: EyeOff, accent: "sky" as const, border: "border-l-sky-400/80", color: "text-sky-300", title: "Blocked Sensitive Surfaces", desc: "1Password, Bitwarden, KeePass, Incognito & banking domains are hard-blocked." },
            { icon: OctagonX, accent: "rose" as const, border: "border-l-rose-400/80", color: "text-rose-300", title: "Human-Interrupt & Panic Kill", desc: "Move your mouse or hit the panic hotkey and input injection stops immediately." },
            { icon: Database, accent: "neon" as const, border: "border-l-neon", color: "text-neon", title: "Local Brain Vault", desc: "SQLite WAL + FTS5 personalization stays encrypted on your own machine." },
          ].map((item) => (
            <RevealItem key={item.title} className="h-full">
              <SpotlightCard accent={item.accent} className={`h-full border-l-2 ${item.border} p-6`}>
                <item.icon className={`h-6 w-6 ${item.color}`} />
                <h3 className="mt-4 text-base font-bold text-white">{item.title}</h3>
                <p className="mt-2 text-sm text-ink-body">{item.desc}</p>
              </SpotlightCard>
            </RevealItem>
          ))}
        </RevealGroup>
      </section>

      <SectionDivider />

      {/* 1f. PRICING TEASER */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <ScrambleText text="THE CAPABILITY LADDER" className="tech-label" />
            <SplitTextReveal text="Priced for Outcomes" accentWord="Outcomes" className="heading-section mt-2" />
          </div>
          <MagneticButton href="/pricing" variant="secondary" size="sm">
            Compare all plans <ArrowRight className="h-3.5 w-3.5" />
          </MagneticButton>
        </div>

        <RevealGroup className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PRICING_TIERS.map((tier, idx) => {
            const accents = ["emerald", "sky", "neon", "amber"] as const;
            const borders = [
              "border-l-2 border-l-emerald-400/80",
              "border-l-2 border-l-sky-400/80",
              "border-neon/60 border-l-2 border-l-neon shadow-neon",
              "border-l-2 border-l-amber-400/80",
            ];
            return (
              <RevealItem key={tier.id} className="h-full">
                <SpotlightCard
                  accent={accents[idx % accents.length]}
                  className={`flex h-full flex-col justify-between p-6 ${borders[idx % borders.length]}`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-base font-bold text-white">{tier.name}</h3>
                      {tier.popular && <StatusBadge status="popular" />}
                    </div>
                    <p className="mt-3 font-display text-3xl font-semibold text-white">
                      {tier.monthlyPrice}
                      <span className="font-sans text-xs font-normal text-ink-muted">/mo</span>
                    </p>
                    <p className="mt-2 text-sm text-ink-body">{tier.description}</p>
                  </div>
                  <Link
                    href={tier.ctaHref}
                    className="mt-4 inline-flex items-center gap-1.5 font-mono text-xs text-neon hover:underline"
                  >
                    {tier.cta} <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </SpotlightCard>
              </RevealItem>
            );
          })}
        </RevealGroup>
      </section>

      {/* 1g. FINAL CTA BAND */}
      <section className="mx-auto max-w-7xl px-4 pb-24 pt-10 sm:px-6 lg:px-8">
        <div className="glass-card relative overflow-hidden rounded-card p-8 text-center sm:p-14">
          <GlassXWatermark className="-left-10 -top-10 hidden h-64 w-64 sm:block" />
          <div className="relative z-10 mx-auto max-w-2xl space-y-5">
            <div className="flex flex-wrap justify-center gap-2">
              <StatusBadge status="available" />
              <StatusBadge status="in-dev" />
            </div>
            <SplitTextReveal text="Ready to stop clicking?" accentWord="clicking?" className="heading-section" />
            <p className="text-sm text-ink-body sm:text-base">
              Download the Windows Desktop Alpha today, or join early access for Android/iOS Mesh
              and 24/7 Background Agents.
            </p>
            <div className="flex flex-col items-stretch justify-center gap-3 pt-2 sm:flex-row sm:items-center sm:gap-4">
              <MagneticButton href="/download" size="lg" variant="primary" className="w-full sm:w-auto">
                Download Windows Alpha
              </MagneticButton>
              <MagneticButton href="/download" size="lg" variant="secondary" className="w-full sm:w-auto">
                Join Early Access
              </MagneticButton>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
