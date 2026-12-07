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
import { Check, Minus } from "lucide-react";

const COMPARISON_ROWS = [
  { feature: "Windows Desktop + Local PC Control", free: true, personal: true, pro: true, team: true },
  { feature: "Tier-0 Deterministic OS Controls (< 5 ms)", free: "Unlimited", personal: "Unlimited", pro: "Unlimited", team: "Unlimited" },
  { feature: "Cloud-Planned Multi-Step Actions", free: "50 / mo", personal: "500 / mo", pro: "Unlimited", team: "Unlimited" },
  { feature: "Dynamic Island HUD + Generative Widgets", free: "Basic", personal: "Full", pro: "Full", team: "Shared Templates" },
  { feature: "Device Mesh (In Active Development)", free: "1 Device", personal: "2 Devices", pro: "Unlimited", team: "Unlimited" },
  { feature: "24/7 Background Agents (In Active Development)", free: false, personal: false, pro: true, team: true },
  { feature: "Shared Knowledge Graph & SSO/SAML", free: false, personal: false, pro: false, team: true },
];

export default function PricingPage() {
  const [yearly, setYearly] = useState(false);

  return (
    <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-3xl text-center">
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

      <div className="mt-12 grid items-stretch gap-6 md:grid-cols-2 lg:grid-cols-4">
        {PRICING_TIERS.map((tier) => {
          const price = yearly ? tier.yearlyPrice : tier.monthlyPrice;
          return (
            <SpotlightCard
              key={tier.id}
              className={`h-full p-6 ${tier.popular ? "border-neon shadow-neon-strong lg:scale-[1.03]" : ""}`}
            >
              {tier.popular && <GlowRing className="-right-20 -top-20 h-52 w-52 opacity-50" />}
              <div className="relative z-10 flex h-full flex-col">
                {/* Fixed-height badge row so prices align across all 4 cards */}
                <div className="mb-2 flex min-h-[26px] items-center justify-between gap-2">
                  {tier.popular ? (
                    <StatusBadge status="popular" />
                  ) : tier.badge ? (
                    <StatusBadge status={tier.badge} />
                  ) : (
                    <span className="font-mono text-xs uppercase tracking-wider text-ink-muted">
                      Plan
                    </span>
                  )}
                </div>

                <h2 className="text-lg font-bold text-white">{tier.name}</h2>

                <div className="mt-4 flex items-baseline gap-1 overflow-hidden">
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
                    {tier.id === "team" ? "/ seat / mo" : "/ mo"}
                  </span>
                </div>

                <p className="mt-3 text-sm text-ink-body">{tier.description}</p>

                <ul className="mt-6 flex-1 space-y-2.5 text-sm text-ink-body">
                  {tier.features.map((f) => (
                    <li key={f} className="flex items-start gap-2">
                      <Check className="mt-1 h-3.5 w-3.5 shrink-0 text-neon" />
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
          );
        })}
      </div>

      <section className="glass-card mt-20 overflow-x-auto rounded-card p-6">
        <h2 className="heading-display mb-6 text-xl font-medium">Full Feature Comparison</h2>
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
      </section>
    </div>
  );
}
