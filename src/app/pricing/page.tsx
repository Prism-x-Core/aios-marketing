"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { PRICING_TIERS } from "@/data/site-data";
import { StatusBadge } from "@/components/ui/badge";
import { SplitTextReveal } from "@/components/fx/SplitTextReveal";
import { SpotlightCard } from "@/components/fx/SpotlightCard";
import { MagneticButton } from "@/components/fx/MagneticButton";
import { GlowRing } from "@/components/fx/GlowRing";
import { ScrambleText } from "@/components/fx/ScrambleText";
import { SectionDivider } from "@/components/fx/CircuitLine";
import { RevealGroup, RevealItem } from "@/components/fx/RevealGroup";
import { Check, Minus, Plus } from "lucide-react";

const COMPARISON_ROWS = [
  { feature: "Windows Desktop + Local PC Control", free: true, personal: true, pro: true, team: true },
  { feature: "Tier-0 Deterministic OS Controls (< 5 ms)", free: "Unlimited", personal: "Unlimited", pro: "Unlimited", team: "Unlimited" },
  { feature: "Cloud-Planned Multi-Step Actions", free: "50 / mo", personal: "500 / mo", pro: "Unlimited", team: "Unlimited" },
  { feature: "Dynamic Island HUD + Generative Widgets", free: "Basic", personal: "Full", pro: "Full", team: "Shared Templates" },
  { feature: "Device Mesh (In Active Development)", free: "1 Device", personal: "2 Devices", pro: "Unlimited", team: "Unlimited" },
  { feature: "24/7 Background Agents (In Active Development)", free: false, personal: false, pro: true, team: true },
  { feature: "Shared Knowledge Graph & SSO/SAML", free: false, personal: false, pro: false, team: true },
];

const PRICING_FAQS = [
  {
    q: "How does billing work on yearly plans?",
    a: "Yearly plans are billed annually upfront at roughly 17% off the monthly rate. Free Explorer stays $0 forever.",
  },
  {
    q: "What counts as a cloud-planned action?",
    a: "Tier-0 local controls (audio, media, window snap, app launch) run deterministically on-device with zero cloud calls and are unlimited on every plan. Cloud-planned actions apply only when multi-step LLM planning is needed.",
  },
  {
    q: "Are Device Mesh and 24/7 Background Agents live today?",
    a: "Windows Desktop + Local PC Control is Available Now (Alpha). Android/iOS Mesh and 24/7 Background Agents are In Active Development and included as they ship.",
  },
];

export default function PricingPage() {
  const [yearly, setYearly] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="relative mx-auto max-w-7xl overflow-x-clip px-4 py-16 sm:px-6 lg:px-8">
      <GlowRing className="-top-40 left-[-10%] h-[540px] w-[540px] opacity-35" />
      <div className="relative z-10 mx-auto max-w-3xl text-center">
        <ScrambleText text="THE CAPABILITY LADDER" className="tech-label" />
        <SplitTextReveal
          as="h1"
          text="Capabilities & Autonomy, Not Usage Anxiety"
          accentWord="Autonomy,"
          className="heading-hero mt-2"
        />
        <p className="mt-4 text-base text-ink-body">
          You buy completed outcomes across your devices—never raw compute meters.
        </p>

        {/* Spring-animated toggle pill */}
        <div className="mt-8 inline-flex items-center gap-1 rounded-full border border-neon/30 bg-black p-1">
          <button
            type="button"
            onClick={() => setYearly(false)}
            className="relative rounded-full px-4 py-1.5 text-xs font-semibold text-white"
          >
            {!yearly && (
              <motion.span
                layoutId="pricing-pill"
                transition={{ type: "spring", stiffness: 360, damping: 28 }}
                className="absolute inset-0 rounded-full bg-neon shadow-neon"
              />
            )}
            <span className={`relative z-10 ${!yearly ? "text-black" : "text-ink-body"}`}>Monthly</span>
          </button>
          <button
            type="button"
            onClick={() => setYearly(true)}
            className="relative rounded-full px-4 py-1.5 text-xs font-semibold text-white"
          >
            {yearly && (
              <motion.span
                layoutId="pricing-pill"
                transition={{ type: "spring", stiffness: 360, damping: 28 }}
                className="absolute inset-0 rounded-full bg-neon shadow-neon"
              />
            )}
            <span className={`relative z-10 ${yearly ? "text-black" : "text-ink-body"}`}>Yearly (Save ~17%)</span>
          </button>
        </div>
      </div>

      <RevealGroup className="mt-12 grid items-stretch gap-6 md:grid-cols-2 lg:grid-cols-4">
        {PRICING_TIERS.map((tier, idx) => {
          const price = yearly ? tier.yearlyPrice : tier.monthlyPrice;
          const tierConfig = [
            { accent: "emerald" as const, border: "border-l-2 border-l-emerald-400/80", check: "text-emerald-300", tag: "LOCAL STARTER" },
            { accent: "sky" as const, border: "border-l-2 border-l-sky-400/80", check: "text-sky-300", tag: "MULTI-DEVICE" },
            { accent: "neon" as const, border: "border-neon border-l-2 border-l-neon shadow-neon-strong", check: "text-neon", tag: "FULL AUTONOMY" },
            { accent: "amber" as const, border: "border-l-2 border-l-amber-400/80", check: "text-amber-300", tag: "ENTERPRISE" },
          ][idx % 4];
          return (
            <RevealItem key={tier.id} className="h-full">
              <SpotlightCard
                accent={tierConfig.accent}
                className={`h-full p-6 ${tierConfig.border}`}
                cursorLabel="Select"
                tilt3d
              >
              <div className="relative z-10 flex flex-1 flex-col">
                {/* Fixed-height badge row so prices align across all 4 cards */}
                <div className="mb-2 flex min-h-[26px] items-center justify-between gap-2">
                  {tier.popular ? (
                    <StatusBadge status="popular" />
                  ) : tier.badge ? (
                    <StatusBadge status={tier.badge} />
                  ) : (
                    <span className={`font-mono text-xs uppercase tracking-wider ${tierConfig.check}`}>
                      {tierConfig.tag}
                    </span>
                  )}
                </div>

                <h2 className="text-lg font-bold text-white">{tier.name}</h2>

                <div className="mt-4 flex min-h-[56px] flex-wrap items-baseline gap-x-1.5 gap-y-0.5 overflow-hidden">
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={price}
                      initial={{ y: 20, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      exit={{ y: -20, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="font-display text-4xl font-semibold text-white tabular-nums"
                    >
                      {price}
                    </motion.span>
                  </AnimatePresence>
                  <span className="text-xs text-ink-muted">
                    {tier.id === "team"
                      ? yearly
                        ? "/ seat / mo, billed annually"
                        : "/ seat / mo"
                      : yearly && tier.yearlyPrice !== "$0"
                        ? "/ mo, billed annually"
                        : "/ mo"}
                  </span>
                </div>

                <p className="mt-3 min-h-[64px] text-sm text-ink-body">{tier.description}</p>

                <ul className="mt-6 flex-1 space-y-2.5 text-sm text-ink-body">
                  {tier.features.map((f) => (
                    <li key={f} className="flex items-start gap-2">
                      <Check className={`mt-1 h-3.5 w-3.5 shrink-0 ${tierConfig.check}`} />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-auto pt-8">
                  <MagneticButton
                    href={tier.ctaHref}
                    variant={tier.popular ? "primary" : "secondary"}
                    className="w-full"
                  >
                    {tier.cta}
                  </MagneticButton>
                </div>
              </div>
              </SpotlightCard>
            </RevealItem>
          );
        })}
      </RevealGroup>

      <SectionDivider className="my-14" />

      <section className="glass-card rounded-card p-6">
        <div className="mb-4 flex items-center justify-between gap-4">
          <h2 className="heading-display text-xl font-medium">Full Feature Comparison</h2>
          <span className="font-mono text-xs text-neon sm:hidden">Swipe to compare →</span>
        </div>
        <div className="overflow-x-auto">
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead>
            <tr className="border-b border-white/10 font-mono text-xs text-neon">
              <th className="sticky left-0 z-10 bg-[#080c09] py-3 pr-4">Capability</th>
              <th className="py-3 pr-4">Free Explorer</th>
              <th className="py-3 pr-4">Personal Mesh</th>
              <th className="py-3 pr-4">Autonomous Pro</th>
              <th className="py-3">Team / Workspace</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5 text-sm text-ink-body">
            {COMPARISON_ROWS.map((r) => (
              <tr key={r.feature}>
                <td className="sticky left-0 z-10 bg-[#080c09] py-3.5 pr-4 font-medium text-white">
                  {r.feature}
                </td>
                {[r.free, r.personal, r.pro, r.team].map((val, i) => (
                  <td key={i} className="py-3.5 pr-4 font-mono text-[13px]">
                    {val === true ? (
                      <Check className="h-4 w-4 text-neon" />
                    ) : val === false ? (
                      <Minus className="h-4 w-4 text-ink-muted" />
                    ) : (
                      <span>{val}</span>
                    )}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
        </div>
      </section>

      {/* Pricing FAQ */}
      <section className="mt-16">
        <h2 className="heading-display mb-6 text-2xl font-medium">Pricing FAQ</h2>
        <div className="space-y-3">
          {PRICING_FAQS.map((item, idx) => {
            const open = openFaq === idx;
            return (
              <div key={item.q} className="glass-card overflow-hidden rounded-card">
                <button
                  type="button"
                  aria-expanded={open}
                  onClick={() => setOpenFaq(open ? null : idx)}
                  className="flex w-full items-start justify-between gap-3 px-6 py-4 text-left text-sm font-semibold text-white"
                >
                  <span className="pr-2">{item.q}</span>
                  <Plus className={`mt-0.5 h-4 w-4 shrink-0 text-neon transition-transform duration-200 ${open ? "rotate-45" : ""}`} />
                </button>
                {open && (
                  <div className="border-t border-white/10 px-6 py-4 text-sm text-ink-body">
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Closing CTA */}
      <section className="glass-card mt-16 flex flex-col items-start justify-between gap-6 rounded-card p-8 sm:flex-row sm:items-center">
        <div>
          <h2 className="heading-display text-xl font-medium">Ready to start on Windows?</h2>
          <p className="mt-1 text-sm text-ink-body">
            Try Free Explorer locally or talk with our team about Workspace deployments.
          </p>
        </div>
        <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
          <MagneticButton href="/download" variant="primary" className="w-full sm:w-auto">
            Download Windows Alpha
          </MagneticButton>
          <MagneticButton href="/contact" variant="secondary" className="w-full sm:w-auto">
            Contact sales
          </MagneticButton>
        </div>
      </section>
    </div>
  );
}
