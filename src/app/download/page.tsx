"use client";

import { useState } from "react";
import { StatusBadge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { SpotlightCard } from "@/components/fx/SpotlightCard";
import { GlowRing } from "@/components/fx/GlowRing";
import { RevealGroup, RevealItem } from "@/components/fx/RevealGroup";
import { Download, CheckCircle2, Monitor, Smartphone } from "lucide-react";

export default function DownloadPage() {
  const [email, setEmail] = useState("");
  const [platform, setPlatform] = useState("macOS");
  const [submitted, setSubmitted] = useState(false);

  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="max-w-3xl space-y-4">
        <StatusBadge status="available" />
        <h1 className="heading-display text-4xl font-extrabold sm:text-5xl">
          Download <span className="text-neon">AIOS Desktop</span>
        </h1>
        <p className="text-base text-ink-body">
          Start with the Windows Desktop Alpha today, or join the waitlist for macOS, Android, and
          iOS Mesh companions.
        </p>
      </div>

      {/* Windows Alpha Card */}
      <section className="glass-card mt-12 grid gap-8 rounded-card border-neon/45 p-6 sm:p-8 lg:grid-cols-3 lg:items-center">
        <div className="space-y-4 lg:col-span-2">
          <div className="flex items-center gap-3">
            <Monitor className="h-6 w-6 text-neon" />
            <h2 className="heading-display text-2xl font-bold">Windows Desktop + Local PC Control</h2>
          </div>
          <div className="lg:hidden">
            <a href="#install-steps">
              <Button size="lg" className="w-full">
                <Download className="h-4 w-4" />
                Get the Alpha (waitlist / instructions)
              </Button>
            </a>
          </div>
          <p className="text-sm text-ink-body">
            Includes the Electron Dual-Surface HUD (Dynamic Island + Mission Control Hub), Rust
            Win32/UIA Sidecar (<span className="font-mono text-white">aios-host.exe</span>), and
            Local Brain Vault.
          </p>
          <div className="grid gap-3 font-mono text-xs text-ink-body sm:grid-cols-3">
            <div className="rounded-inner border border-white/10 bg-black/70 p-3">
              <p className="text-ink-muted">Version</p>
              <p className="mt-1 text-white">v0.4.0-alpha (x64)</p>
            </div>
            <div className="rounded-inner border border-white/10 bg-black/70 p-3">
              <p className="text-ink-muted">Installer Size</p>
              <p className="mt-1 text-white">84.2 MB (.msi)</p>
            </div>
            <div className="rounded-inner border border-white/10 bg-black/70 p-3">
              <p className="text-ink-muted">Requirements</p>
              <p className="mt-1 text-white">Windows 11 · 8GB+ RAM</p>
            </div>
          </div>
        </div>

        <div className="hidden flex-col gap-3 lg:flex">
          <a href="#install-steps">
            <Button size="lg" className="w-full">
              <Download className="h-4 w-4" />
              Get the Alpha (waitlist / instructions)
            </Button>
          </a>
          <p className="text-center font-mono text-xs text-ink-muted">
            Free Explorer tier · Instructions below
          </p>
        </div>
      </section>

      {/* Waitlist Cards */}
      <RevealGroup className="mt-12 grid gap-6 md:grid-cols-3">
        {[
          { name: "macOS (Apple Silicon)", border: "border-l-sky-400/80", color: "text-sky-300", detail: "AppKit NSPanel + AXUIElement + ScreenCaptureKit OsAutomation backend." },
          { name: "Android Mesh Node", border: "border-l-neon", color: "text-neon", detail: "System-wide Overlay Island + AccessibilityService 'Ghost Fingers'." },
          { name: "iOS Companion", border: "border-l-amber-400/80", color: "text-amber-300", detail: "ActivityKit Dynamic Island Live Activities + Encrypted Mesh Control." },
        ].map((item) => (
          <RevealItem key={item.name} className="h-full">
            <SpotlightCard className={`h-full border-l-2 ${item.border} p-6`}>
              <StatusBadge status="in-dev" />
              <div className="mt-4 flex items-center gap-2">
                <Smartphone className={`h-5 w-5 ${item.color}`} />
                <h3 className="font-bold text-white">{item.name}</h3>
              </div>
              <p className="mt-2 text-sm text-ink-body">{item.detail}</p>
            </SpotlightCard>
          </RevealItem>
        ))}
      </RevealGroup>

      {/* Early Access Signup + Install Steps */}
      <div className="mt-16 grid gap-8 lg:grid-cols-2">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (email.trim()) setSubmitted(true);
          }}
          className="glass-card rounded-card p-6 sm:p-8"
        >
          <h2 className="heading-display text-xl font-bold">Join Early Access Waitlist</h2>
          <p className="mt-2 text-sm text-ink-body">
            Get notified when macOS, Android/iOS Mesh, and 24/7 Background Agents open for your cohort.
          </p>
          <div className="mt-6 space-y-4">
            <div>
              <label htmlFor="ea-email" className="block text-xs font-medium text-white">Email</label>
              <input
                id="ea-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@company.com"
                className="mt-1.5 h-11 w-full rounded-inner border border-neon/25 bg-black/80 px-4 text-sm text-white focus:border-neon focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="ea-platform" className="block text-xs font-medium text-white">Primary Waitlist Platform</label>
              <select
                id="ea-platform"
                value={platform}
                onChange={(e) => setPlatform(e.target.value)}
                className="mt-1.5 h-11 w-full rounded-inner border border-neon/25 bg-black/80 px-4 text-sm text-white focus:border-neon focus:outline-none"
              >
                <option value="macOS">macOS</option>
                <option value="Android">Android</option>
                <option value="iOS">iOS</option>
              </select>
            </div>
            <Button type="submit" className="w-full">
              {submitted ? "Added to Waitlist ✓" : "Request Early Access"}
            </Button>
          </div>
        </form>

        <div id="install-steps" className="glass-card rounded-card p-6 sm:p-8">
          <h2 className="heading-display text-xl font-bold">Install Steps (Windows Alpha)</h2>
          <ol className="mt-6 space-y-4 text-sm text-ink-body">
            {[
              "Run the signed AIOS Desktop installer and launch the app.",
              "Add your Gemini (or Groq) key in local backend config and sign in to your Hub.",
              "Press Ctrl+Space anywhere to summon the Dynamic Island and issue your first OS intent.",
            ].map((s, i) => (
              <li key={s} className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-neon" />
                <span><strong className="text-white">Step {i + 1}:</strong> {s}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
}
