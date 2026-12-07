import { StatusBadge } from "@/components/ui/badge";

export const metadata = {
  title: "Roadmap",
  description: "Transparent Prism / AIOS roadmap: what is Available Now (Alpha), In Active Development, and Planned.",
};

const COLUMNS = [
  {
    title: "Available Now",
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
    badge: "in-dev" as const,
    items: [
      { name: "Unified Device Mesh (P2P)", desc: "Encrypted WebRTC cross-device clipboard, screen teleport, and remote task dispatch." },
      { name: "Android & iOS Companion Apps", desc: "Android AccessibilityService overlay and iOS ActivityKit Live Activities." },
      { name: "24/7 Background Agents", desc: "Durable Temporal workflows, inbox/calendar digests, and scheduled automations." },
    ],
  },
  {
    title: "Planned",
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
        <h1 className="heading-display text-4xl font-extrabold sm:text-5xl">
          Product <span className="text-neon">Roadmap</span>
        </h1>
        <p className="text-base text-ink-body">
          We separate shipped reality from active work. Windows Desktop + Local PC Control is
          available today; Mesh, mobile companions, and 24/7 agents are actively being built.
        </p>
      </div>

      <div className="mt-12 grid gap-6 lg:grid-cols-3">
        {COLUMNS.map((col) => (
          <div key={col.title} className="glass-card rounded-card p-6">
            <div className="mb-6 flex items-center justify-between border-b border-white/10 pb-4">
              <h2 className="heading-display text-lg font-bold">{col.title}</h2>
              <StatusBadge status={col.badge} />
            </div>
            <div className="space-y-4">
              {col.items.map((item) => (
                <div key={item.name} className="rounded-inner border border-white/10 bg-black/70 p-4">
                  <h3 className="text-sm font-bold text-white">{item.name}</h3>
                  <p className="mt-1.5 text-xs text-ink-body">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
