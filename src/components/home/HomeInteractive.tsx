"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { Play, Download, ArrowRight, Layers, Cpu, X, CheckCircle2 } from "lucide-react";
import { DynamicIsland, type IslandState } from "@/components/DynamicIsland";
import { GlassXWatermark } from "@/components/brand/CircuitMotifs";
import { StatusBadge } from "@/components/ui/badge";
import { SplitTextReveal } from "@/components/fx/SplitTextReveal";
import { MagneticButton } from "@/components/fx/MagneticButton";
import { SpotlightCard } from "@/components/fx/SpotlightCard";
import { GlowRing } from "@/components/fx/GlowRing";
import { ScrambleText } from "@/components/fx/ScrambleText";
import { Counter } from "@/components/fx/Counter";
import { IntegrationMarquee } from "@/components/fx/IntegrationMarquee";
import { MOTION_EASE } from "@/lib/motion";

const PROMPT_CHIPS = [
  {
    label: "Mute audio & snap VS Code left",
    progressText: "Tier 0 Core Audio mute + Win32 SetWindowPos…",
    verifiedText: "Muted + VS Code snapped left (4 ms)",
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

export function HomeHeroSection() {
  const reduced = useReducedMotion();
  const [islandState, setIslandState] = useState<IslandState>("listening");
  const [islandTitle, setIslandTitle] = useState("Listening…");
  const [islandSub, setIslandSub] = useState("Click a prompt chip below to see live actuation");
  const [demoOpen, setDemoOpen] = useState(false);
  const openerRef = useRef<HTMLDivElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!demoOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    // Move focus into dialog
    const closeBtn = dialogRef.current?.querySelector<HTMLElement>("button");
    closeBtn?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setDemoOpen(false);
        return;
      }
      if (e.key === "Tab" && dialogRef.current) {
        const focusables = dialogRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
      const openerBtn = openerRef.current?.querySelector<HTMLElement>("button");
      openerBtn?.focus();
    };
  }, [demoOpen]);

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
    <section className="relative overflow-x-clip px-4 pb-16 pt-16 sm:px-6 lg:px-8 lg:pt-24">
      <div className="relative mx-auto max-w-7xl">
        <GlowRing className="-top-36 left-1/2 h-[660px] w-[660px] -translate-x-1/2 opacity-70" />
        <div className="pointer-events-none">
          <GlassXWatermark className="right-6 top-16 hidden h-72 w-72 sm:block" />
        </div>

        <div className="relative z-10 mx-auto max-w-4xl text-center">
          <div className="mb-6 flex flex-wrap items-center justify-center gap-2.5">
            <StatusBadge status="available" />
            <ScrambleText text="AMBIENT PERSONAL OPERATING LAYER" className="tech-label text-ink-muted" />
          </div>

          <SplitTextReveal
            as="h1"
            text="Your OS, With Intent."
            accentWord="Intent."
            shimmerWord="OS,"
            className="heading-hero"
          />

          <p className="mx-auto mt-6 max-w-2xl text-base text-ink-body sm:text-lg">
            Stop copy-pasting from chat boxes. AIOS floats above your apps as a Dynamic Island,
            controls your desktop and devices with verifiable precision, and keeps your memory
            local-first.
          </p>

          <div className="mx-auto mt-8 flex max-w-sm flex-col items-stretch justify-center gap-3 sm:max-w-none sm:flex-row sm:items-center sm:gap-4">
            <MagneticButton href="/download" size="lg" variant="primary" className="w-full sm:w-auto">
              <Download className="h-4 w-4 shrink-0" />
              Download Windows Alpha
            </MagneticButton>
            <div ref={openerRef} className="inline-flex w-full sm:w-auto">
              <MagneticButton
                size="lg"
                variant="secondary"
                onClick={() => setDemoOpen(true)}
                className="w-full sm:w-auto"
              >
                <Play className="h-4 w-4 shrink-0" />
                See a 3-step walkthrough
              </MagneticButton>
            </div>
          </div>
        </div>

        {/* Desktop Mockup with Floating Dynamic Island */}
        <div className="relative z-10 mx-auto mt-14 max-w-5xl">
          <div className="glass-card relative overflow-hidden rounded-card p-4 sm:p-6">
            <div className="mb-6 pt-1">
              <DynamicIsland state={islandState} title={islandTitle} subtitle={islandSub} />
            </div>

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

            <div className="grid gap-4 rounded-inner border border-white/10 bg-black/70 p-4 sm:grid-cols-3">
              <SpotlightCard className="p-4">
                <ScrambleText text="HWND 0x001A0F · Code.exe" className="tech-label" />
                <p className="mt-1.5 text-sm font-semibold text-white">Visual Studio Code</p>
                <p className="mt-2 font-mono text-xs text-ink-muted">
                  workArea: left-half · verified via SetWindowPos
                </p>
              </SpotlightCard>
              <SpotlightCard className="p-4">
                <ScrambleText text="CORE AUDIO · WASAPI" className="tech-label" />
                <p className="mt-1.5 text-sm font-semibold text-white">System Audio Endpoint</p>
                <p className="mt-2 font-mono text-xs text-ink-muted">
                  Tier 0 Deterministic · 0 LLM calls · <Counter to={5} prefix="< " suffix=" ms" />
                </p>
              </SpotlightCard>
              <SpotlightCard className="p-4">
                <ScrambleText text="WS 127.0.0.1:49222" className="tech-label" />
                <p className="mt-1.5 text-sm font-semibold text-white">Chrome Browser Bridge</p>
                <p className="mt-2 font-mono text-xs text-ink-muted">
                  tabs.create · dom.read_accessible · Domain Blacklist ON
                </p>
              </SpotlightCard>
            </div>
          </div>
        </div>

        <div className="mt-10">
          <IntegrationMarquee />
        </div>
      </div>

      {/* 3-Step Live Control Walkthrough Modal */}
      {demoOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="3-step Live Control Walkthrough"
          onClick={(e) => {
            if (e.target === e.currentTarget) setDemoOpen(false);
          }}
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
        >
          <div ref={dialogRef} className="glass-card relative w-full max-w-2xl rounded-card p-6">
            <button
              type="button"
              aria-label="Close demo modal"
              onClick={() => setDemoOpen(false)}
              className="absolute right-4 top-4 rounded-full border border-white/15 p-1.5 text-ink-body hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
            <p className="tech-label">3-STEP LIVE CONTROL WALKTHROUGH</p>
            <h3 className="heading-display mt-1 text-xl font-medium">
              From Spoken Intent to Verified OS Effect
            </h3>
            <div className="mt-4 space-y-3 rounded-inner border border-neon/25 bg-black/80 p-5 font-mono text-xs">
              <div className="flex items-center gap-2 text-white">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-neon" />
                <span>00:00 — User: &quot;Set volume to 35% and open Notepad&quot;</span>
              </div>
              <div className="flex items-center gap-2 text-ink-body">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-neon" />
                <span>00:01 — Tier 0 Deterministic: Core Audio 35% verified in 4 ms ($0)</span>
              </div>
              <div className="flex items-center gap-2 text-ink-body">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-neon" />
                <span>00:02 — App Catalog match → Notepad focused (no duplicate window)</span>
              </div>
              <div className="flex items-center gap-2 text-neon">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-neon" />
                <span>00:03 — ControlTrace written with EV-U01 redaction ✓</span>
              </div>
            </div>
            <div className="mt-5 flex justify-end">
              <MagneticButton href="/download" size="sm" onClick={() => setDemoOpen(false)}>
                Download Windows Alpha
              </MagneticButton>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export function DualSurfaceSection() {
  const [activeSurface, setActiveSurface] = useState<"island" | "hub">("island");

  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
        <div>
          <ScrambleText text="DUAL-SURFACE ARCHITECTURE" className="tech-label" />
          <SplitTextReveal text="Two Surfaces. Zero Friction." accentWord="Zero" className="heading-section mt-2" />
        </div>
        <div className="inline-flex flex-wrap rounded-full border border-neon/30 bg-black p-1">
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
              <h3 className="heading-display text-2xl font-medium">Dynamic Island Overlay</h3>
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
              <h3 className="heading-display text-2xl font-medium">Mission Control Hub</h3>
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
  );
}
