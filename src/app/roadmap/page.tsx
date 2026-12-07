import { StatusBadge } from "@/components/ui/badge";
import { SplitTextReveal } from "@/components/fx/SplitTextReveal";
import { SpotlightCard } from "@/components/fx/SpotlightCard";
import { MagneticButton } from "@/components/fx/MagneticButton";
import { ScrambleText } from "@/components/fx/ScrambleText";
import { GlowRing } from "@/components/fx/GlowRing";
import { CircuitLine, SectionDivider } from "@/components/fx/CircuitLine";
import { RevealGroup, RevealItem } from "@/components/fx/RevealGroup";
import {
  CheckCircle2,
  Cpu,
  ShieldCheck,
  Globe,
  Smartphone,
  Clock,
  Layers,
  Sparkles,
  Laptop,
  ArrowLeft,
  ArrowRight,
} from "lucide-react";

export const metadata = {
  title: "Roadmap",
  description: "Transparent Prism / AIOS roadmap: what is Available Now (Alpha), In Active Development, and Planned.",
};

const COLUMNS = [
  {
    title: "Available Now",
    horizon: "NOW · ALPHA",
    accent: "neon" as const,
    badge: "available" as const,
    accentBorder: "border-l-neon",
    tagColor: "text-neon",
    items: [
      {
        icon: Layers,
        tag: "HUD",
        name: "Windows Desktop Dual-Surface HUD",
        desc: "Always-on-top Dynamic Island overlay + Mission Control Hub.",
      },
      {
        icon: Cpu,
        tag: "Engine",
        name: "5-Tier Verified PC Control",
        desc: "Tier-0 deterministic (<5ms), Rust UIA Ghost Fingers, conditional Set-of-Mark Vision.",
      },
      {
        icon: ShieldCheck,
        tag: "Trust",
        name: "Zero-Trust Guards & Local Brain Vault",
        desc: "Action gates, sensitive surface blocking, human-interrupt yield, SQLite FTS5 memory.",
      },
      {
        icon: Globe,
        tag: "Browser",
        name: "Chrome Browser Bridge (MV3)",
        desc: "Localhost WebSocket tab & DOM RPC with domain blacklist.",
      },
    ],
  },
  {
    title: "In Development",
    horizon: "H1 2027",
    accent: "amber" as const,
    badge: "in-dev" as const,
    accentBorder: "border-l-amber-400/80",
    tagColor: "text-amber-300",
    items: [
      {
        icon: Globe,
        tag: "Mesh",
        name: "Unified Device Mesh (P2P)",
        desc: "Encrypted WebRTC cross-device clipboard, screen teleport, and remote task dispatch.",
      },
      {
        icon: Smartphone,
        tag: "Mobile",
        name: "Android & iOS Companion Apps",
        desc: "Android AccessibilityService overlay and iOS ActivityKit Live Activities.",
      },
      {
        icon: Clock,
        tag: "Agents",
        name: "24/7 Background Agents",
        desc: "Durable Temporal workflows, inbox/calendar digests, and scheduled automations.",
      },
    ],
  },
  {
    title: "Planned",
    horizon: "HORIZON",
    accent: "sky" as const,
    badge: "planned" as const,
    accentBorder: "border-l-sky-400/70",
    tagColor: "text-sky-300",
    items: [
      {
        icon: Laptop,
        tag: "macOS",
        name: "macOS Native Backend",
        desc: "AXUIElement, CGEvent, and ScreenCaptureKit implementation behind OsAutomation.",
      },
      {
        icon: ShieldCheck,
        tag: "Enterprise",
        name: "Team Knowledge Graph & Enterprise SSO",
        desc: "Shared workspace memory, SAML SSO, and centralized policy governance.",
      },
      {
        icon: Sparkles,
        tag: "Local SLM",
        name: "On-Device Fine-Tuned SLM (AIOS-Nano)",
        desc: "Offline-opt-in local planner for zero-cloud private workflows.",
      },
    ],
  },
];

export default function RoadmapPage() {
  return (
    <div className="relative mx-auto max-w-7xl overflow-x-clip px-4 py-16 sm:px-6 lg:px-8">
      <GlowRing className="-top-40 right-[-12%] h-[560px] w-[560px] opacity-40" />

      <div className="relative z-10 flex flex-wrap items-center justify-between gap-4">
        <MagneticButton href="/" variant="ghost" size="sm">
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to home
        </MagneticButton>
        <StatusBadge status="available" />
      </div>

      <div className="relative z-10 mt-6 max-w-3xl space-y-4">
        <ScrambleText text="TRANSPARENT ENGINEERING" className="tech-label" />
        <SplitTextReveal
          as="h1"
          text="Product Roadmap"
          accentWord="Roadmap"
          className="heading-hero"
        />
        <p className="text-base text-ink-body">
          We separate shipped reality from active work. Windows Desktop + Local PC Control is
          available today; Mesh, mobile companions, and 24/7 agents are actively being built.
        </p>
      </div>

      {/* Summary Horizon Strip */}
      <RevealGroup className="relative z-10 mt-10 grid gap-4 sm:grid-cols-3">
        <RevealItem>
          <div className="glass-card flex items-center justify-between rounded-card border-l-2 border-l-neon px-5 py-4">
            <div>
              <p className="font-mono text-xs text-neon">SHIPPED NOW</p>
              <p className="mt-0.5 text-sm font-semibold text-white">4 Core Pillars Live</p>
            </div>
            <CheckCircle2 className="h-5 w-5 text-neon" />
          </div>
        </RevealItem>
        <RevealItem>
          <div className="glass-card flex items-center justify-between rounded-card border-l-2 border-l-amber-400/80 px-5 py-4">
            <div>
              <p className="font-mono text-xs text-amber-300">IN PROGRESS</p>
              <p className="mt-0.5 text-sm font-semibold text-white">3 Mesh &amp; Agent Tracks</p>
            </div>
            <Clock className="h-5 w-5 text-amber-300" />
          </div>
        </RevealItem>
        <RevealItem>
          <div className="glass-card flex items-center justify-between rounded-card border-l-2 border-l-sky-400/75 px-5 py-4">
            <div>
              <p className="font-mono text-xs text-sky-300">NEXT HORIZON</p>
              <p className="mt-0.5 text-sm font-semibold text-white">3 Platform Expansions</p>
            </div>
            <Sparkles className="h-5 w-5 text-sky-300" />
          </div>
        </RevealItem>
      </RevealGroup>

      <CircuitLine className="my-8 opacity-70" />

      {/* 3 Equal-Height Roadmap Columns */}
      <RevealGroup className="grid items-stretch gap-6 lg:grid-cols-3">
        {COLUMNS.map((col) => (
          <RevealItem key={col.title} className="h-full">
            <SpotlightCard key={col.title} accent={col.accent} className="h-full p-6" tilt3d>
              <div className="flex h-full flex-col">
                <div className="mb-6 space-y-3 border-b border-white/10 pb-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-full border border-white/15 bg-black/70 px-2.5 py-0.5 font-mono text-xs text-ink-muted">
                      {col.horizon}
                    </span>
                    <StatusBadge status={col.badge} />
                  </div>
                  <h2 className="heading-display text-2xl font-bold text-white">{col.title}</h2>
                </div>

                <div className="flex-1 space-y-4">
                  {col.items.map((item) => (
                    <div
                      key={item.name}
                      className={`rounded-inner border border-white/10 border-l-2 ${col.accentBorder} bg-black/75 p-4 transition-colors hover:border-neon/35`}
                    >
                      <div className="mb-2 flex items-center justify-between gap-2">
                        <span className={`inline-flex items-center gap-1.5 font-mono text-xs ${col.tagColor}`}>
                          <item.icon className="h-3.5 w-3.5" />
                          {item.tag}
                        </span>
                      </div>
                      <h3 className="text-sm font-bold text-white">{item.name}</h3>
                      <p className="mt-1.5 text-sm text-ink-body">{item.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </SpotlightCard>
          </RevealItem>
        ))}
      </RevealGroup>

      <SectionDivider className="my-12" />

      {/* Bottom CTA Band */}
      <section className="glass-card flex flex-col items-start justify-between gap-6 rounded-card p-8 sm:flex-row sm:items-center">
        <div>
          <h2 className="heading-display text-xl font-bold text-white">Want to shape what ships next?</h2>
          <p className="mt-1 text-sm text-ink-body">
            Try the Windows Desktop Alpha today or tell us which workflows matter most.
          </p>
        </div>
        <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
          <MagneticButton href="/download" variant="primary" className="w-full sm:w-auto">
            Download Windows Alpha <ArrowRight className="h-4 w-4" />
          </MagneticButton>
          <MagneticButton href="/contact" variant="secondary" className="w-full sm:w-auto">
            Request a feature
          </MagneticButton>
        </div>
      </section>
    </div>
  );
}
