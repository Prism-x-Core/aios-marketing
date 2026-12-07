"use client";

import { useState } from "react";
import { DynamicIsland, type IslandState } from "@/components/DynamicIsland";
import { StatusBadge } from "@/components/ui/badge";
import { NeonRing, GlassXWatermark } from "@/components/brand/CircuitMotifs";
import { Cpu, Network, CalendarClock, Laptop, Shield, ScrollText } from "lucide-react";

const GALLERY_STATES: Array<{ state: IslandState; label: string; title?: string; subtitle?: string }> = [
  { state: "idle", label: "Idle" },
  { state: "listening", label: "Listening", title: "Listening…", subtitle: "Ctrl+Space active · Voice waveform" },
  { state: "progress", label: "Progress", title: "Running ControlSession v2", subtitle: "Step 2/3 · Verified SetWindowPos" },
  { state: "disambiguation", label: "Disambiguation", title: "Multiple Chrome windows match" },
  { state: "verified", label: "Verified ✓", title: "Saved note.txt", subtitle: "file_exists predicate confirmed" },
  { state: "approval", label: "Approval Needed", title: "Delete 3 files to Recycle Bin?", subtitle: "Medium-risk scoped file operation" },
];

export default function ProductPage() {
  const [selectedHubTab, setSelectedHubTab] = useState<"graph" | "threads" | "audit" | "devices">("graph");

  return (
    <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <NeonRing className="-top-40 right-0 h-[520px] w-[520px] opacity-40" />
      <GlassXWatermark className="left-4 top-20 h-64 w-64" />

      <div className="relative z-10 max-w-3xl space-y-4">
        <div className="flex flex-wrap gap-2">
          <StatusBadge status="available" />
          <StatusBadge status="in-dev" />
        </div>
        <h1 className="heading-display text-4xl font-extrabold sm:text-5xl">
          Two Surfaces. One <span className="text-neon">Ambient Layer.</span>
        </h1>
        <p className="text-base text-ink-body">
          AIOS pairs a lightweight, always-on-top Dynamic Island HUD with a deep Mission Control Hub
          so daily actions take milliseconds while full observability is always one click away.
        </p>
      </div>

      {/* Dynamic Island States Gallery */}
      <section className="relative z-10 mt-16">
        <h2 className="heading-display text-2xl font-bold">Dynamic Island States Gallery</h2>
        <p className="mt-2 text-sm text-ink-body">
          Six morphing states engineered for zero focus-stealing and honest completion feedback.
        </p>

        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {GALLERY_STATES.map((item) => (
            <div key={item.label} className="glass-card flex flex-col justify-between rounded-card p-5">
              <p className="mb-4 font-mono text-xs uppercase tracking-wider text-neon">{item.label}</p>
              <DynamicIsland state={item.state} title={item.title} subtitle={item.subtitle} />
            </div>
          ))}
        </div>
      </section>

      {/* Generative Micro-Widgets */}
      <section className="relative z-10 mt-20">
        <h2 className="heading-display text-2xl font-bold">Generative Micro-Widgets</h2>
        <p className="mt-2 text-sm text-ink-body">
          Instead of static menus, AIOS synthesizes declarative interactive cards on the fly.
        </p>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {[
            { title: "Audio & Display Mixer", meta: "Core Audio WASAPI · Real-time", body: "Volume 35% · Mic Active · Snap Left/Right" },
            { title: "Disambiguation Picker", meta: "HWND Resolver · Zero Guessing", body: "Choose exact target window before input" },
            { title: "Trust Confirmation Card", meta: "EV-U01 Guard · Never Auto-Approves", body: "Inspect exact PowerShell or file target before execution" },
          ].map((w) => (
            <div key={w.title} className="glass-card-hover rounded-card p-6">
              <p className="font-mono text-[11px] text-neon">{w.meta}</p>
              <h3 className="mt-2 text-lg font-bold text-white">{w.title}</h3>
              <p className="mt-2 text-sm text-ink-body">{w.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Mission Control Hub Tour */}
      <section className="relative z-10 mt-20">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <h2 className="heading-display text-2xl font-bold">Mission Control Hub Tour</h2>
            <p className="mt-2 text-sm text-ink-body">
              Inspect your 3D Knowledge Graph, threads, schedules, paired devices, permissions, and Audit Ledger.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {[
              { id: "graph", label: "3D Knowledge Graph", icon: Network },
              { id: "threads", label: "Threads & Schedules", icon: CalendarClock },
              { id: "devices", label: "Devices & Mesh", icon: Laptop },
              { id: "audit", label: "Audit Ledger", icon: ScrollText },
            ].map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setSelectedHubTab(t.id as any)}
                className={`inline-flex items-center gap-1.5 rounded-full border px-4 py-1.5 text-xs font-medium transition ${
                  selectedHubTab === t.id
                    ? "border-neon bg-neon text-black font-semibold shadow-neon"
                    : "border-white/15 bg-black/60 text-ink-body hover:border-neon/40 hover:text-white"
                }`}
              >
                <t.icon className="h-3.5 w-3.5" />
                {t.label}
              </button>
            ))}
          </div>
        </div>

        <div className="glass-card mt-6 rounded-card p-6">
          {selectedHubTab === "graph" && (
            <div className="grid gap-6 lg:grid-cols-2 lg:items-center">
              <div className="space-y-3">
                <p className="font-mono text-xs text-neon">LOCAL SQLITE + FTS5 GRAPH</p>
                <h3 className="text-xl font-bold text-white">Interactive Knowledge Graph</h3>
                <p className="text-sm text-ink-body">
                  Entities, people, projects, and app usage patterns linked locally on your machine
                  with zero cloud telemetry leakage.
                </p>
              </div>
              <svg viewBox="0 0 420 220" className="w-full rounded-inner border border-neon/25 bg-black/80 p-3">
                <line x1="210" y1="110" x2="90" y2="55" stroke="rgba(0,255,106,0.35)" strokeWidth="1.5" />
                <line x1="210" y1="110" x2="330" y2="60" stroke="rgba(0,255,106,0.35)" strokeWidth="1.5" />
                <line x1="210" y1="110" x2="110" y2="170" stroke="rgba(0,255,106,0.35)" strokeWidth="1.5" />
                <line x1="210" y1="110" x2="320" y2="165" stroke="rgba(0,255,106,0.35)" strokeWidth="1.5" />
                <circle cx="210" cy="110" r="22" fill="#0B3D1F" stroke="#00FF6A" strokeWidth="2" />
                <text x="210" y="114" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontFamily="monospace">YOU</text>
                {[
                  { x: 90, y: 55, label: "VS Code" },
                  { x: 330, y: 60, label: "PRISMX" },
                  { x: 110, y: 170, label: "Notes" },
                  { x: 320, y: 165, label: "Chrome" },
                ].map((n) => (
                  <g key={n.label}>
                    <circle cx={n.x} cy={n.y} r="15" fill="#050805" stroke="#22E07A" strokeWidth="1.5" />
                    <text x={n.x} y={n.y + 4} textAnchor="middle" fill="#A3B3A8" fontSize="9" fontFamily="monospace">{n.label}</text>
                  </g>
                ))}
              </svg>
            </div>
          )}

          {selectedHubTab === "threads" && (
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-inner border border-white/10 bg-black/70 p-4">
                <Cpu className="mb-2 h-5 w-5 text-neon" />
                <h3 className="font-bold text-white">Isolated Conversation Threads</h3>
                <p className="mt-1 text-sm text-ink-body">Chat and Island keep separate conversation keys so quick voice actions never clutter deep work threads.</p>
              </div>
              <div className="rounded-inner border border-white/10 bg-black/70 p-4">
                <Shield className="mb-2 h-5 w-5 text-neon" />
                <h3 className="font-bold text-white">Granular Permissions &amp; Kill Switches</h3>
                <p className="mt-1 text-sm text-ink-body">Toggle Auto / Confirm / Deny per capability or freeze all high-risk actions with one click.</p>
              </div>
            </div>
          )}

          {selectedHubTab === "devices" && (
            <div className="grid gap-4 sm:grid-cols-3">
              <div className="rounded-inner border border-neon/40 bg-black/70 p-4">
                <StatusBadge status="available" />
                <h3 className="mt-3 font-bold text-white">Windows 11 Workstation</h3>
                <p className="mt-1 font-mono text-xs text-ink-body">Rust Sidecar · Named Pipe 1.2.0</p>
              </div>
              <div className="rounded-inner border border-white/10 bg-black/70 p-4">
                <StatusBadge status="in-dev" />
                <h3 className="mt-3 font-bold text-white">Android Mesh Node</h3>
                <p className="mt-1 font-mono text-xs text-ink-body">Accessibility &amp; Live Overlay</p>
              </div>
              <div className="rounded-inner border border-white/10 bg-black/70 p-4">
                <StatusBadge status="in-dev" />
                <h3 className="mt-3 font-bold text-white">iOS Companion</h3>
                <p className="mt-1 font-mono text-xs text-ink-body">ActivityKit Live Activities</p>
              </div>
            </div>
          )}

          {selectedHubTab === "audit" && (
            <div className="overflow-x-auto">
              <table className="w-full text-left font-mono text-xs">
                <thead>
                  <tr className="border-b border-white/10 text-ink-muted">
                    <th className="py-2 pr-4">Time</th>
                    <th className="py-2 pr-4">Action</th>
                    <th className="py-2 pr-4">Tier</th>
                    <th className="py-2">Oracle Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5 text-ink-body">
                  <tr>
                    <td className="py-2.5 pr-4">14:22:08</td>
                    <td className="py-2.5 pr-4 text-white">volume(35)</td>
                    <td className="py-2.5 pr-4 text-neon">Tier 0</td>
                    <td className="py-2.5 text-neon">verified (4 ms)</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 pr-4">14:23:14</td>
                    <td className="py-2.5 pr-4 text-white">uia_invoke(Save)</td>
                    <td className="py-2.5 pr-4 text-neon">Tier 2</td>
                    <td className="py-2.5 text-neon">verified (68 ms)</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 pr-4">14:24:01</td>
                    <td className="py-2.5 pr-4 text-white">type_text(Bitwarden)</td>
                    <td className="py-2.5 pr-4 text-amber-300">Guard</td>
                    <td className="py-2.5 text-red-400">SENSITIVE_SURFACE_BLOCKED</td>
                  </tr>
                </tbody>
              </table>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
