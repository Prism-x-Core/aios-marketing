"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { DynamicIsland } from "@/components/DynamicIsland";
import { StatusBadge } from "@/components/ui/badge";
import { SplitTextReveal } from "@/components/fx/SplitTextReveal";
import { SpotlightCard } from "@/components/fx/SpotlightCard";
import { ScrambleText } from "@/components/fx/ScrambleText";
import { CircuitLine, SectionDivider } from "@/components/fx/CircuitLine";
import { GlowRing } from "@/components/fx/GlowRing";
import { MagneticButton } from "@/components/fx/MagneticButton";
import { RevealGroup, RevealItem } from "@/components/fx/RevealGroup";
import {
  ShieldAlert,
  Lock,
  EyeOff,
  OctagonX,
  Database,
  ScrollText,
  Plus,
  ArrowLeft,
  ArrowRight,
  ShieldCheck,
} from "lucide-react";
import { MOTION_EASE } from "@/lib/motion";

const TRUST_PILLARS = [
  { icon: ShieldCheck, label: "TRUST GATE", value: "Approve / Cancel on Risk", border: "border-l-amber-400/80", color: "text-amber-300" },
  { icon: EyeOff, label: "SURFACE GUARD", value: "Sensitive Apps Blocked", border: "border-l-sky-400/80", color: "text-sky-300" },
  { icon: OctagonX, label: "PANIC KILL", value: "Instant Interrupt Yield", border: "border-l-rose-400/80", color: "text-rose-300" },
  { icon: Database, label: "LOCAL VAULT", value: "SQLite + EV-U01 Redact", border: "border-l-neon", color: "text-neon" },
];

const SECURITY_FAQS = [
  {
    q: "Can AIOS run arbitrary PowerShell commands without asking?",
    a: "No. Arbitrary exec is disabled by default (AIOS_ENABLE_EXEC=1). Even when enabled, -ExecutionPolicy Bypass is stripped and any non-read-only command forces an explicit Approve / Cancel confirmation card.",
  },
  {
    q: "What happens if a malicious webpage says 'ignore previous instructions'?",
    a: "Screen text, window titles, web content, and files are treated strictly as data—never system authority. High-risk actions cannot bypass the Trust Gate or Rust Foreground Lease guards.",
  },
  {
    q: "How do I stop AIOS immediately mid-action?",
    a: "Move your mouse or press a key (human-interrupt yield pauses injection), or trigger the Panic Kill hotkey to release all leases and halt within milliseconds.",
  },
  {
    q: "Are screenshots or passwords stored in logs?",
    a: "No. EV-U01 redaction strips API keys, Bearer tokens, and base64 screenshots from ControlTrace JSONL logs, and password managers / Incognito windows are blocked before capture or input.",
  },
];

export default function TrustPage() {
  const [confirmState, setConfirmState] = useState<"pending" | "approved" | "cancelled">("pending");
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="relative mx-auto max-w-7xl overflow-x-clip px-4 py-16 sm:px-6 lg:px-8">
      <GlowRing className="-top-40 right-[-10%] h-[540px] w-[540px] opacity-35" />

      <div className="relative z-10 flex flex-wrap items-center justify-between gap-4">
        <MagneticButton href="/" variant="ghost" size="sm">
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to home
        </MagneticButton>
        <StatusBadge status="available" />
      </div>

      <div className="relative z-10 mt-6 max-w-3xl space-y-4">
        <ScrambleText text="ZERO-TRUST ARCHITECTURE" className="tech-label" />
        <SplitTextReveal
          as="h1"
          text="Trust & Zero-Trust Safety"
          accentWord="Zero-Trust"
          className="heading-hero"
        />
        <p className="text-base text-ink-body">
          OS automation is only useful if you can trust it with your workstation. AIOS enforces
          typed risk policies in TypeScript and hardware-level input guards in Rust.
        </p>
      </div>

      {/* Trust Pillars Strip — equal height & aligned */}
      <RevealGroup className="relative z-10 mt-10 grid items-stretch gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {TRUST_PILLARS.map((p) => (
          <RevealItem key={p.label} className="h-full">
            <div className={`glass-card flex h-full items-center gap-3 rounded-card border-l-2 ${p.border} px-5 py-4`}>
              <p.icon className={`h-5 w-5 shrink-0 ${p.color}`} />
              <div className="min-w-0">
                <p className={`font-mono text-xs ${p.color}`}>{p.label}</p>
                <p className="mt-0.5 text-sm font-semibold text-white">{p.value}</p>
              </div>
            </div>
          </RevealItem>
        ))}
      </RevealGroup>

      {/* Interactive Action Gate Demo */}
      <section className="glass-card mt-12 grid gap-8 rounded-card border-l-2 border-l-amber-400/80 p-6 sm:p-8 lg:grid-cols-2 lg:items-center">
        <div className="space-y-4">
          <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/40 bg-amber-950/35 px-3 py-1 font-mono text-xs text-amber-300">
            <ShieldAlert className="h-3.5 w-3.5" />
            INTERACTIVE ACTION GATE
          </div>
          <h2 className="heading-display text-2xl font-bold text-white">Zero-Trust Action Gates</h2>
          <p className="text-sm text-ink-body">
            Observe-only and benign local actions run automatically. Destructive commands, file
            writes outside your sandbox, closing unsaved windows, and security changes pause and
            present an explicit <strong className="text-white">Approve / Cancel</strong> card.
          </p>
          <div aria-live="polite">
            <ScrambleText
              text={`STATUS // ${confirmState === "pending" ? "AWAITING USER DECISION" : confirmState.toUpperCase()}`}
              className="tech-label block"
            />
          </div>
        </div>
        <div className="rounded-inner border border-neon/25 bg-black/80 p-6">
          <DynamicIsland
            state={confirmState === "approved" ? "verified" : confirmState === "cancelled" ? "error" : "approval"}
            title={
              confirmState === "approved"
                ? "Approved & Executed"
                : confirmState === "cancelled"
                  ? "Cancelled by User"
                  : "Confirm: file_write → Documents/report.txt"
            }
            subtitle={
              confirmState === "pending"
                ? "Click Approve or Cancel to test the gate"
                : "Click below to reset demo"
            }
            onApprove={() => setConfirmState("approved")}
            onCancel={() => setConfirmState("cancelled")}
          />
          {confirmState !== "pending" && (
            <button
              type="button"
              onClick={() => setConfirmState("pending")}
              className="mt-4 block w-full text-center font-mono text-xs text-neon hover:underline"
            >
              Reset confirmation demo
            </button>
          )}
        </div>
      </section>

      <CircuitLine className="my-10 opacity-70" />

      {/* 4 Guardrail Cards — equal height & aligned */}
      <RevealGroup className="grid items-stretch gap-6 md:grid-cols-2">
        <RevealItem className="h-full">
          <SpotlightCard accent="sky" className="h-full border-l-2 border-l-sky-400/80 p-6" tilt3d>
            <div className="flex h-full flex-col">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-xs text-sky-300">SURFACE GUARD</span>
                <EyeOff className="h-5 w-5 text-sky-300" />
              </div>
              <h3 className="mt-4 text-lg font-bold text-white">Blocked Sensitive Surfaces</h3>
              <p className="mt-2 flex-1 text-sm text-ink-body">
                Password managers (<span className="font-mono text-white">1Password, Bitwarden, KeePass</span>),
                Incognito/InPrivate windows, Windows Security credential prompts, and banking domains
                (<span className="font-mono text-white">chase.com, paypal.com, wellsfargo.com</span>) are
                hard-blocked from input injection and redacted from traces.
              </p>
            </div>
          </SpotlightCard>
        </RevealItem>

        <RevealItem className="h-full">
          <SpotlightCard accent="rose" className="h-full border-l-2 border-l-rose-400/80 p-6" tilt3d>
            <div className="flex h-full flex-col">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-xs text-rose-300">LEASE CONTROL</span>
                <OctagonX className="h-5 w-5 text-rose-300" />
              </div>
              <h3 className="mt-4 text-lg font-bold text-white">Human-Interrupt Yield &amp; Panic Kill</h3>
              <p className="mt-2 flex-1 text-sm text-ink-body">
                Before every <span className="font-mono text-white">SendInput</span> call, Rust re-checks
                that the foreground HWND matches the active lease target. Moving your mouse or pressing
                the panic hotkey yields the lease immediately.
              </p>
            </div>
          </SpotlightCard>
        </RevealItem>

        <RevealItem className="h-full">
          <SpotlightCard accent="neon" className="h-full border-l-2 border-l-neon p-6" tilt3d>
            <div className="flex h-full flex-col">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-xs text-neon">LOCAL VAULT</span>
                <Database className="h-5 w-5 text-neon" />
              </div>
              <h3 className="mt-4 text-lg font-bold text-white">Local Brain Vault</h3>
              <p className="mt-2 flex-1 text-sm text-ink-body">
                Your personal facts, execution patterns, and memory graph live on your PC in SQLite WAL
                + FTS5 (<span className="font-mono text-white">AppData\Local\AIOS</span>) — never sold or
                used to train public models.
              </p>
            </div>
          </SpotlightCard>
        </RevealItem>

        <RevealItem className="h-full">
          <SpotlightCard accent="amber" className="h-full border-l-2 border-l-amber-400/80 p-6" tilt3d>
            <div className="flex h-full flex-col">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-xs text-amber-300">AUDIT LEDGER</span>
                <ScrollText className="h-5 w-5 text-amber-300" />
              </div>
              <h3 className="mt-4 text-lg font-bold text-white">Immutable Audit Ledger</h3>
              <p className="mt-2 flex-1 text-sm text-ink-body">
                Every proposed, confirmed, denied, or executed action is recorded with timestamps,
                risk tier, and hash-chained verification in your Audit Ledger.
              </p>
            </div>
          </SpotlightCard>
        </RevealItem>
      </RevealGroup>

      <SectionDivider className="my-12" />

      <section>
        <div className="mb-6 flex items-center gap-2">
          <Lock className="h-5 w-5 text-neon" />
          <h2 className="heading-display text-2xl font-medium">Security FAQ</h2>
        </div>
        <div className="space-y-3">
          {SECURITY_FAQS.map((item, idx) => {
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
                  <motion.span
                    animate={{ rotate: open ? 45 : 0 }}
                    transition={{ duration: 0.25 }}
                    className="mt-0.5 shrink-0"
                  >
                    <Plus className="h-4 w-4 text-neon" />
                  </motion.span>
                </button>
                <AnimatePresence initial={false}>
                  {open && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: MOTION_EASE }}
                      className="overflow-hidden border-t border-white/10"
                    >
                      <div className="px-6 py-4 text-sm text-ink-body">{item.a}</div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </section>

      <section className="glass-card mt-14 flex flex-col items-start justify-between gap-6 rounded-card p-8 sm:flex-row sm:items-center">
        <div>
          <h2 className="heading-display text-xl font-bold text-white">Verify the guardrails locally</h2>
          <p className="mt-1 text-sm text-ink-body">
            Install the Windows Alpha and inspect ControlTrace logs directly on your workstation.
          </p>
        </div>
        <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
          <MagneticButton href="/download" variant="primary" className="w-full sm:w-auto">
            Download Windows Alpha <ArrowRight className="h-4 w-4" />
          </MagneticButton>
          <MagneticButton href="/faq" variant="secondary" className="w-full sm:w-auto">
            View Full FAQ
          </MagneticButton>
        </div>
      </section>
    </div>
  );
}
