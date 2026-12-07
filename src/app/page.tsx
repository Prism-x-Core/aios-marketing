"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Play,
  Download,
  ShieldCheck,
  EyeOff,
  OctagonX,
  Database,
  ArrowRight,
  Layers,
  Cpu,
  X,
  CheckCircle2,
} from "lucide-react";
import { DynamicIsland, type IslandState } from "@/components/DynamicIsland";
import { NeonRing, GlassXWatermark, CircuitTraces } from "@/components/brand/CircuitMotifs";
import { StatusBadge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { CASCADE_TIERS, PRICING_TIERS } from "@/data/site-data";

const PROMPT_CHIPS = [
  {
    label: "Mute audio & snap VS Code left",
    progressText: "Tier 0 Core Audio mute + Win32 SetWindowPos…",
    verifiedText: "Muted + VS Code snapped left (18 ms)",
  },
  {
    label: "Organize Downloads",
    progressText: "Scoped FS scan → grouping 14 files by YYYY-MM…",
    verifiedText: "14 files organized into 3 folders ✓",
  },
  {
    label: "Open a new tab and summarize this",
    progressText: "Browser Bridge tabs.create + DOM read_accessible…",
    verifiedText: "Summary card ready in Dynamic Island ✓",
  },
];

export default function HomePage() {
  const [islandState, setIslandState] = useState<IslandState>("listening");
  const [islandTitle, setIslandTitle] = useState("Listening…");
  const [islandSub, setIslandSub] = useState("Click a prompt chip below to see live actuation");
  const [activeSurface, setActiveSurface] = useState<"island" | "hub">("island");
  const [demoOpen, setDemoOpen] = useState(false);

  const runPromptChip = (chip: (typeof PROMPT_CHIPS)[number]) => {
    setIslandState("listening");
    setIslandTitle(`"${chip.label}"`);
    setIslandSub("Routing intent through 5-Tier Cascade…");

    setTimeout(() => {
      setIslandState("progress");
      setIslandTitle("Executing & Verifying");
      setIslandSub(chip.progressText);
    }, 650);

    setTimeout(() => {
      setIslandState("verified");
      setIslandTitle("Verified ✓");
      setIslandSub(chip.verifiedText);
    }, 1700);
  };

  return (
    <div className="relative overflow-hidden">
      {/* 1a. HERO */}
      <section className="relative mx-auto max-w-7xl px-4 pb-20 pt-16 sm:px-6 lg:px-8 lg:pt-24">
        <div className="dot-grid pointer-events-none absolute inset-0 opacity-60" />
        <NeonRing className="-top-32 left-1/2 h-[640px] w-[640px] -translate-x-1/2" />
        <GlassXWatermark className="right-6 top-16 h-72 w-72" />

        <div className="relative z-10 mx-auto max-w-4xl text-center">
          <div className="mb-6 flex flex-wrap items-center justify-center gap-2.5">
            <StatusBadge status="available" />
            <span className="font-mono text-xs text-ink-muted">Ambient Personal Operating Layer</span>
          </div>

          <h1 className="heading-display text-4xl font-extrabold leading-tight sm:text-6xl lg:text-7xl">
            Your OS, With <span className="text-neon drop-shadow-[0_0_24px_rgba(0,255,106,0.5)]">Intent.</span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base text-ink-body sm:text-lg">
            Stop copy-pasting from chat boxes. AIOS floats above your apps as a Dynamic Island,
            controls your desktop and devices with verifiable precision, and keeps your memory
            local-first.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link href="/download">
              <Button size="lg" variant="primary">
                <Download className="h-4 w-4" />
                Download Windows Alpha
              </Button>
            </Link>
            <Button size="lg" variant="secondary" onClick={() => setDemoOpen(true)}>
              <Play className="h-4 w-4" />
              Watch 45s Live Control Demo
            </Button>
          </div>
        </div>

        {/* Blurred Windows Desktop Mockup with Floating Dynamic Island */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="relative z-10 mx-auto mt-14 max-w-5xl"
        >
          <div className="glass-card relative overflow-hidden rounded-card p-4 sm:p-6">
            {/* Floating Dynamic Island at Top */}
            <div className="mb-6 pt-1">
              <DynamicIsland state={islandState} title={islandTitle} subtitle={islandSub} />
            </div>

            {/* Clickable Prompt Chips */}
            <div className="mb-6 flex flex-wrap items-center justify-center gap-2">
              {PROMPT_CHIPS.map((chip) => (
                <button
                  key={chip.label}
                  type="button"
                  onClick={() => runPromptChip(chip)}
                  className="rounded-full border border-neon/35 bg-surface-deep/40 px-4 py-1.5 font-mono text-xs text-white transition hover:border-neon hover:bg-neon/15 hover:shadow-neon"
                >
                  {chip.label}
                </button>
              ))}
            </div>

            {/* Blurred Windows Desktop Surface Mockup */}
            <div className="grid gap-4 rounded-inner border border-white/10 bg-black/70 p-4 backdrop-blur-md sm:grid-cols-3">
              <div className="rounded-inner border border-white/10 bg-surface-elevated/60 p-4">
                <p className="font-mono text-[11px] text-neon">HWND 0x001A0F · Code.exe</p>
                <p className="mt-1 text-sm font-semibold text-white">Visual Studio Code</p>
                <p className="mt-2 font-mono text-xs text-ink-muted">
                  workArea: left-half · verified via SetWindowPos
                </p>
              </div>
              <div className="rounded-inner border border-white/10 bg-surface-elevated/60 p-4">
                <p className="font-mono text-[11px] text-neon">Core Audio · WASAPI</p>
                <p className="mt-1 text-sm font-semibold text-white">System Audio Endpoint</p>
                <p className="mt-2 font-mono text-xs text-ink-muted">
                  Tier 0 Deterministic · 0 LLM calls · &lt; 5 ms
                </p>
              </div>
              <div className="rounded-inner border border-white/10 bg-surface-elevated/60 p-4">
                <p className="font-mono text-[11px] text-neon">WS 127.0.0.1:49222</p>
                <p className="mt-1 text-sm font-semibold text-white">Chrome Browser Bridge</p>
                <p className="mt-2 font-mono text-xs text-ink-muted">
                  tabs.create · dom.read_accessible · Domain Blacklist ON
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* 1b. PARADIGM SHIFT */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <p className="font-mono text-xs uppercase tracking-widest text-neon">The Paradigm Shift</p>
          <h2 className="heading-display mt-2 text-3xl font-extrabold sm:text-4xl">
            Why Chatbots Aren&apos;t Enough
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          <div className="glass-card-hover rounded-card p-6">
            <p className="text-sm text-ink-muted line-through">Chatbots give advice</p>
            <h3 className="mt-2 text-lg font-bold text-neon">AIOS takes action.</h3>
            <p className="mt-3 text-sm text-ink-body">
              No more alt-tabbing or manual menu hunting. AIOS operates native Windows apps, tabs,
              and files directly and verifies the outcome.
            </p>
          </div>

          <div className="glass-card-hover rounded-card p-6">
            <div className="mb-2">
              <StatusBadge status="in-dev" />
            </div>
            <p className="text-sm text-ink-muted line-through">Devices are silos</p>
            <h3 className="mt-2 text-lg font-bold text-neon">AIOS is one mesh.</h3>
            <p className="mt-3 text-sm text-ink-body">
              Android, iOS, and desktop converging into a single encrypted device fabric so you can
              trigger and verify tasks anywhere.
            </p>
          </div>

          <div className="glass-card-hover rounded-card p-6">
            <p className="text-sm text-ink-muted line-through">Cloud AI forgets &amp; meters usage</p>
            <h3 className="mt-2 text-lg font-bold text-neon">AIOS is local-first &amp; outcome-priced.</h3>
            <p className="mt-3 text-sm text-ink-body">
              Personal memory stays in your encrypted Local Brain Vault on-device. Simple capability
              tiers—never usage meter anxiety.
            </p>
          </div>
        </div>
      </section>

      {/* 1c. DUAL-SURFACE EXPERIENCE */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-neon">Dual-Surface Architecture</p>
            <h2 className="heading-display mt-2 text-3xl font-extrabold sm:text-4xl">
              Two Surfaces. Zero Friction.
            </h2>
          </div>
          <div className="inline-flex rounded-full border border-neon/30 bg-black p-1">
            <button
              type="button"
              onClick={() => setActiveSurface("island")}
              className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
                activeSurface === "island" ? "bg-neon text-black shadow-neon" : "text-ink-body hover:text-white"
              }`}
            >
              Surface 1: Dynamic Island
            </button>
            <button
              type="button"
              onClick={() => setActiveSurface("hub")}
              className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
                activeSurface === "hub" ? "bg-neon text-black shadow-neon" : "text-ink-body hover:text-white"
              }`}
            >
              Surface 2: Mission Control Hub
            </button>
          </div>
        </div>

        <div className="glass-card mt-8 grid gap-8 rounded-card p-6 sm:p-8 lg:grid-cols-2 lg:items-center">
          {activeSurface === "island" ? (
            <>
              <div className="space-y-4">
                <StatusBadge status="available" />
                <h3 className="heading-display text-2xl font-bold">Dynamic Island Overlay</h3>
                <p className="text-sm text-ink-body">
                  Always-on-top and click-through when idle. Morphs fluidly into voice waveforms,
                  live step progress, inline disambiguation, and Generative Micro-Widgets without
                  stealing focus.
                </p>
                <ul className="space-y-2 font-mono text-xs text-neon">
                  <li>• Click-through transparent HWND when resting</li>
                  <li>• Inline Approve / Cancel cards for risky ops</li>
                  <li>• Synthesizes micro-UIs on the fly</li>
                </ul>
                <Link href="/product" className="inline-flex items-center gap-2 text-sm font-semibold text-neon hover:underline">
                  Explore all Island states <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
              <div className="space-y-4 rounded-inner border border-neon/25 bg-black/70 p-6">
                <DynamicIsland state="progress" title="Set-of-Mark UIA Invoke" subtitle="Clicking 'Save' in Notepad (e17)" progressPct={78} />
                <DynamicIsland state="disambiguation" title="Two Notepad windows open" options={["notes.txt", "Untitled"]} />
              </div>
            </>
          ) : (
            <>
              <div className="space-y-4">
                <StatusBadge status="available" />
                <h3 className="heading-display text-2xl font-bold">Mission Control Hub</h3>
                <p className="text-sm text-ink-body">
                  Your full workspace for multi-thread conversations, 3D Knowledge Graph exploration,
                  schedules, paired devices, granular permission policies, and the immutable Audit Ledger.
                </p>
                <ul className="space-y-2 font-mono text-xs text-neon">
                  <li>• Multi-thread chat + live ControlTrace telemetry</li>
                  <li>• 3D Knowledge Graph Studio</li>
                  <li>• Granular Kill Switches &amp; Audit Ledger</li>
                </ul>
                <Link href="/product" className="inline-flex items-center gap-2 text-sm font-semibold text-neon hover:underline">
                  Tour Mission Control Hub <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
              <div className="grid grid-cols-2 gap-3 rounded-inner border border-neon/25 bg-black/70 p-4 font-mono text-xs">
                <div className="rounded-lg border border-white/10 bg-surface-elevated p-3">
                  <Layers className="mb-2 h-4 w-4 text-neon" />
                  <p className="text-white">3D Knowledge Graph</p>
                  <p className="text-ink-muted">Local SQLite + FTS5</p>
                </div>
                <div className="rounded-lg border border-white/10 bg-surface-elevated p-3">
                  <Cpu className="mb-2 h-4 w-4 text-neon" />
                  <p className="text-white">ControlTrace</p>
                  <p className="text-ink-muted">Per-hop latency &amp; oracle</p>
                </div>
                <div className="col-span-2 rounded-lg border border-neon/20 bg-surface-deep/30 p-3">
                  <p className="text-neon">Audit Ledger · Verified</p>
                  <p className="mt-1 text-ink-body">14:22:08 · volume(35) · CoreAudio readback OK</p>
                </div>
              </div>
            </>
          )}
        </div>
      </section>

      {/* 1d. 5-TIER VERIFIED CASCADE */}
      <section className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <CircuitTraces className="mb-8 opacity-60" />
        <div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-neon">Execution Engine</p>
            <h2 className="heading-display mt-2 text-3xl font-extrabold sm:text-4xl">
              5-Tier Verified Cascade
            </h2>
          </div>
          <Link href="/how-it-works">
            <Button variant="secondary" size="sm">
              See tier-by-tier breakdown <ArrowRight className="h-3.5 w-3.5" />
            </Button>
          </Link>
        </div>

        <div className="grid gap-4 lg:grid-cols-5">
          {CASCADE_TIERS.map((t) => (
            <div key={t.tier} className="glass-card-hover flex flex-col justify-between rounded-card p-5">
              <div>
                <div className="flex items-center justify-between font-mono text-xs">
                  <span className="text-neon">TIER {t.tier}</span>
                  <span className="text-ink-muted">{t.latency}</span>
                </div>
                <h3 className="mt-3 text-base font-bold text-white">{t.name}</h3>
                <p className="mt-2 text-xs text-ink-body">{t.summary}</p>
              </div>
              <p className="mt-4 border-t border-white/10 pt-3 font-mono text-[11px] text-neon">
                {t.cost}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 1e. TRUST TEASER */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-neon">Zero-Trust Architecture</p>
            <h2 className="heading-display mt-2 text-3xl font-extrabold sm:text-4xl">
              Guardrails Built Into Rust
            </h2>
          </div>
          <Link href="/trust">
            <Button variant="secondary" size="sm">
              Read Trust &amp; Safety <ArrowRight className="h-3.5 w-3.5" />
            </Button>
          </Link>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { icon: ShieldCheck, title: "Action Gates", desc: "Read/observe runs automatically; destructive & security ops wait for Approve / Cancel." },
            { icon: EyeOff, title: "Blocked Sensitive Surfaces", desc: "1Password, Bitwarden, KeePass, Incognito & banking domains are hard-blocked." },
            { icon: OctagonX, title: "Human-Interrupt & Panic Kill", desc: "Move your mouse or hit the panic hotkey and input injection stops immediately." },
            { icon: Database, title: "Local Brain Vault", desc: "SQLite WAL + FTS5 personalization stays encrypted on your own machine." },
          ].map((item) => (
            <div key={item.title} className="glass-card-hover rounded-card p-6">
              <item.icon className="h-6 w-6 text-neon" />
              <h3 className="mt-4 text-base font-bold text-white">{item.title}</h3>
              <p className="mt-2 text-sm text-ink-body">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 1f. PRICING TEASER */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-neon">The Capability Ladder</p>
            <h2 className="heading-display mt-2 text-3xl font-extrabold sm:text-4xl">
              Priced for Outcomes
            </h2>
          </div>
          <Link href="/pricing">
            <Button variant="secondary" size="sm">
              Compare all plans <ArrowRight className="h-3.5 w-3.5" />
            </Button>
          </Link>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PRICING_TIERS.map((tier) => (
            <div
              key={tier.id}
              className={`glass-card-hover rounded-card p-6 ${tier.popular ? "border-neon/60 shadow-neon" : ""}`}
            >
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-base font-bold text-white">{tier.name}</h3>
                {tier.popular && <StatusBadge status="popular" />}
              </div>
              <p className="mt-3 font-display text-3xl font-extrabold text-white">
                {tier.monthlyPrice}
                <span className="font-sans text-xs font-normal text-ink-muted">/mo</span>
              </p>
              <p className="mt-2 text-xs text-ink-body">{tier.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 1g. FINAL CTA BAND */}
      <section className="mx-auto max-w-7xl px-4 pb-24 pt-10 sm:px-6 lg:px-8">
        <div className="glass-card relative overflow-hidden rounded-card p-8 text-center sm:p-14">
          <GlassXWatermark className="-left-10 -top-10 h-64 w-64" />
          <div className="relative z-10 mx-auto max-w-2xl space-y-5">
            <div className="flex flex-wrap justify-center gap-2">
              <StatusBadge status="available" />
              <StatusBadge status="in-dev" />
            </div>
            <h2 className="heading-display text-3xl font-extrabold sm:text-5xl">
              Ready to stop clicking?
            </h2>
            <p className="text-sm text-ink-body sm:text-base">
              Download the Windows Desktop Alpha today, or join early access for Android/iOS Mesh
              and 24/7 Background Agents.
            </p>
            <div className="flex flex-wrap justify-center gap-4 pt-2">
              <Link href="/download">
                <Button size="lg" variant="primary">Download Windows Build</Button>
              </Link>
              <Link href="/download">
                <Button size="lg" variant="secondary">Join Early Access</Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 45s Live Control Demo Modal */}
      {demoOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="45 second Live Control Demo"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
        >
          <div className="glass-card relative w-full max-w-2xl rounded-card p-6">
            <button
              type="button"
              aria-label="Close demo modal"
              onClick={() => setDemoOpen(false)}
              className="absolute right-4 top-4 rounded-full border border-white/15 p-1.5 text-ink-body hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
            <p className="font-mono text-xs text-neon">45s LIVE CONTROL WALKTHROUGH</p>
            <h3 className="heading-display mt-1 text-xl font-bold">
              From Spoken Intent to Verified OS Effect
            </h3>
            <div className="mt-4 space-y-3 rounded-inner border border-neon/25 bg-black/80 p-5 font-mono text-xs">
              <div className="flex items-center gap-2 text-white">
                <CheckCircle2 className="h-4 w-4 text-neon" />
                <span>00:00 — User: &quot;Set volume to 35% and open Notepad&quot;</span>
              </div>
              <div className="flex items-center gap-2 text-ink-body">
                <CheckCircle2 className="h-4 w-4 text-neon" />
                <span>00:01 — Tier 0 Deterministic: Core Audio 35% verified in 4 ms ($0)</span>
              </div>
              <div className="flex items-center gap-2 text-ink-body">
                <CheckCircle2 className="h-4 w-4 text-neon" />
                <span>00:02 — App Catalog match → Notepad focused (no duplicate window)</span>
              </div>
              <div className="flex items-center gap-2 text-neon">
                <CheckCircle2 className="h-4 w-4 text-neon" />
                <span>00:03 — ControlTrace written with EV-U01 redaction ✓</span>
              </div>
            </div>
            <div className="mt-5 flex justify-end">
              <Link href="/download">
                <Button size="sm" onClick={() => setDemoOpen(false)}>
                  Try Windows Alpha Now
                </Button>
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
