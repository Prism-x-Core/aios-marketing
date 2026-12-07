import { StatusBadge } from "@/components/ui/badge";

export const metadata = {
  title: "Roadmap",
  description: "Transparent Prism / AIOS roadmap: what is Available Now (Alpha), In Active Development, and Planned.",
};

const COLUMNS = [
  {
    title: "Available Now",
    horizon: "Now",
    badge: "available" as const,
    items: [
      { name: "Windows Desktop Dual-Surface HUD", desc: "Always-on-top Dynamic Island + Mission Control Hub." },
      { name: "5-Tier Verified PC Control", desc: "Tier-0 deterministic (<5ms), Rust UIA Ghost Fingers, conditional Set-of-Mark Vision." },
      { name: "Zero-Trust Guards & Local Brain Vault", desc: "Action gates, sensitive surface blocking, human-interrupt yield, SQLite FTS5 memory." },
      { name: "Chrome Browser Bridge (MV3)", desc: "Localhost WebSocket tab & DOM RPC with domain blacklist." },
    ],
  },
  {
    title: "In Development",
    horizon: "H1",
    badge: "in-dev" as const,
    items: [
      { name: "Unified Device Mesh (P2P)", desc: "Encrypted WebRTC cross-device clipboard, screen teleport, and remote task dispatch." },
      { name: "Android & iOS Companion Apps", desc: "Android AccessibilityService overlay and iOS ActivityKit Live Activities." },
      { name: "24/7 Background Agents", desc: "Durable Temporal workflows, inbox/calendar digests, and scheduled automations." },
    ],
  },
  {
    title: "Planned",
    horizon: "Later",
    badge: "planned" as const,
    items: [
      { name: "macOS Native Backend", desc: "AXUIElement, CGEvent, and ScreenCaptureKit implementation behind OsAutomation." },
      { name: "Team Knowledge Graph & Enterprise SSO", desc: "Shared workspace memory, SAML SSO, and centralized policy governance." },
      { name: "On-Device Fine-Tuned SLM (AIOS-Nano)", desc: "Offline-opt-in local planner for zero-cloud private workflows." },
    ],
  },
];

export default function RoadmapPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="max-w-3xl space-y-4">
        <p className="font-mono text-xs uppercase tracking-widest text-neon">Transparent Engineering</p>
        <h1 className="heading-display heading-hero font-bold">
          Product <span className="accent-serif">Roadmap</span>
        </h1>
        <p className="text-base text-ink-body">
          We separate shipped reality from active work. Windows Desktop + Local PC Control is
          available today; Mesh, mobile companions, and 24/7 agents are actively being built.
        </p>
      </div>

      <div className="mt-12 grid items-stretch gap-6 lg:grid-cols-3">
        {COLUMNS.map((col) => (
          <div key={col.title} className="glass-card flex h-full flex-col rounded-card p-6">
            <div className="mb-6 flex items-center justify-between border-b border-white/10 pb-4">
              <div className="flex items-center gap-2">
                <h2 className="heading-display text-lg font-bold">{col.title}</h2>
                <span className="rounded-full border border-white/15 px-2 py-0.5 font-mono text-xs text-ink-muted">
                  {col.horizon}
                </span>
              </div>
              <StatusBadge status={col.badge} />
            </div>
            <div className="flex-1 space-y-4">
              {col.items.map((item) => (
                <div key={item.name} className="rounded-inner border border-white/10 bg-black/70 p-4">
                  <h3 className="text-sm font-bold text-white">{item.name}</h3>
                  <p className="mt-1.5 text-sm text-ink-body">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
