"use client";

import { useState } from "react";
import Link from "next/link";
import { PRICING_TIERS } from "@/data/site-data";
import { StatusBadge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { NeonRing } from "@/components/brand/CircuitMotifs";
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
        <p className="font-mono text-xs uppercase tracking-widest text-neon">The Capability Ladder</p>
        <h1 className="heading-display mt-2 text-4xl font-extrabold sm:text-5xl">
          Capabilities &amp; Autonomy, Not Usage Anxiety
        </h1>
        <p className="mt-4 text-base text-ink-body">
          You buy completed outcomes across your devices—never raw compute meters.
        </p>

        <div className="mt-8 inline-flex items-center gap-2 rounded-full border border-neon/30 bg-black p-1">
          <button
            type="button"
            onClick={() => setYearly(false)}
            className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
              !yearly ? "bg-neon text-black shadow-neon" : "text-ink-body hover:text-white"
            }`}
          >
            Monthly
          </button>
          <button
            type="button"
            onClick={() => setYearly(true)}
            className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
              yearly ? "bg-neon text-black shadow-neon" : "text-ink-body hover:text-white"
            }`}
          >
            Yearly (Save ~17%)
          </button>
        </div>
      </div>

      {/* 4 Pricing Cards */}
      <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {PRICING_TIERS.map((tier) => (
          <div
            key={tier.id}
            className={`glass-card relative flex flex-col justify-between overflow-hidden rounded-card p-6 ${
              tier.popular ? "border-neon shadow-neon-strong" : ""
            }`}
          >
            {tier.popular && <NeonRing className="-right-20 -top-20 h-52 w-52 opacity-50" />}
            <div className="relative z-10">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-lg font-bold text-white">{tier.name}</h2>
                {tier.popular && <StatusBadge status="popular" />}
                {!tier.popular && tier.badge && <StatusBadge status={tier.badge} />}
              </div>

              <div className="mt-4 flex items-baseline gap-1">
                <span className="font-display text-4xl font-extrabold text-white">
                  {yearly ? tier.yearlyPrice : tier.monthlyPrice}
                </span>
                <span className="text-xs text-ink-muted">
                  {tier.id === "team" ? "/ seat / mo" : "/ mo"}
                </span>
              </div>

              <p className="mt-3 text-sm text-ink-body">{tier.description}</p>

              <ul className="mt-6 space-y-2.5 text-xs text-ink-body">
                {tier.features.map((f) => (
                  <li key={f} className="flex items-start gap-2">
                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-neon" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>

            <Link href={tier.ctaHref} className="relative z-10 mt-8 block">
              <Button variant={tier.popular ? "primary" : "secondary"} className="w-full">
                {tier.cta}
              </Button>
            </Link>
          </div>
        ))}
      </div>

      {/* Feature Comparison Table */}
      <section className="glass-card mt-20 overflow-x-auto rounded-card p-6">
        <h2 className="heading-display mb-6 text-xl font-bold">Full Feature Comparison</h2>
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead>
            <tr className="border-b border-white/10 font-mono text-xs text-neon">
              <th className="py-3 pr-4">Capability</th>
              <th className="py-3 pr-4">Free Explorer</th>
              <th className="py-3 pr-4">Personal Mesh</th>
              <th className="py-3 pr-4">Autonomous Pro</th>
              <th className="py-3">Team / Workspace</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5 text-xs text-ink-body">
            {COMPARISON_ROWS.map((r) => (
              <tr key={r.feature}>
                <td className="py-3.5 pr-4 font-medium text-white">{r.feature}</td>
                {[r.free, r.personal, r.pro, r.team].map((val, i) => (
                  <td key={i} className="py-3.5 pr-4 font-mono">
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
