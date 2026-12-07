export interface CascadeTierItem {
  tier: number;
  name: string;
  latency: string;
  cost: string;
  summary: string;
  details: string;
  examples: string[];
}

export const CASCADE_TIERS: CascadeTierItem[] = [
  {
    tier: 0,
    name: "Deterministic",
    latency: "< 5 ms",
    cost: "$0 · No LLM",
    summary: "Volume, media, window snap, lock, and app launch execute locally without a cloud round-trip.",
    details: "Pattern-matched in-memory against your installed app catalog and Core Audio / Win32 APIs.",
    examples: ["set volume to 35%", "snap left", "mute audio", "open Notepad"],
  },
  {
    tier: 1,
    name: "Direct API & Browser Bridge",
    latency: "15–60 ms",
    cost: "Local IPC",
    summary: "Scoped filesystem ops, clipboard get/set, and Chrome tab/DOM RPC over localhost WebSocket.",
    details: "Enforces user-configured directory roots, path-traversal blocks, and domain blacklists.",
    examples: ["tabs.create", "dom.click_selector", "clipboard:set", "file:scopedOp"],
  },
  {
    tier: 2,
    name: "UI Automation \"Ghost Fingers\"",
    latency: "45–120 ms",
    cost: "Native Rust",
    summary: "Reads Windows UIA accessibility trees (HWND, AutomationId) to invoke buttons and fields accurately.",
    details: "Filters cloaked windows, blocks elevated/blacklisted apps, and verifies foreground lease ownership.",
    examples: ["uia_windows", "uia_snapshot(fg)", "uia_invoke Save", "Set-of-Mark e17"],
  },
  {
    tier: 3,
    name: "Vision Fallback",
    latency: "800–1800 ms",
    cost: "Conditional",
    summary: "Set-of-Mark screen capture attached only when UIA is sparse or a custom canvas is targeted.",
    details: "Renders numbered element refs at native DPI and converts normalized targets in Rust.",
    examples: ["screen_observe", "Set-of-Mark crop", "canvas Play button"],
  },
  {
    tier: 4,
    name: "Two-Phase Verification",
    latency: "≤ 800 ms settle",
    cost: "Oracle Check",
    summary: "Never claims \"Done\" without checking the real OS effect via WinEvent settling and predicates.",
    details: "Validates expected_effects (window_foreground, volume_near, file_exists) before reporting success.",
    examples: ["window_foreground(Notepad)", "volume == 35±1%", "file_exists(note.txt)"],
  },
];

export interface PricingTier {
  id: string;
  name: string;
  monthlyPrice: string;
  yearlyPrice: string;
  description: string;
  popular?: boolean;
  badge?: "available" | "in-dev";
  cta: string;
  ctaHref: string;
  features: string[];
}

export const PRICING_TIERS: PricingTier[] = [
  {
    id: "free",
    name: "Free Explorer",
    monthlyPrice: "$0",
    yearlyPrice: "$0",
    description: "Try instant local OS control on a single Windows workstation.",
    badge: "available",
    cta: "Download Windows Alpha",
    ctaHref: "/download",
    features: [
      "1 Windows device",
      "Unlimited Tier-0 local OS controls",
      "50 cloud-planned actions / month",
      "Local Brain Vault (SQLite + FTS5)",
    ],
  },
  {
    id: "personal",
    name: "Personal Mesh",
    monthlyPrice: "$19",
    yearlyPrice: "$15",
    description: "Daily ambient Dynamic Island + Generative Widgets across two devices.",
    cta: "Join Early Access",
    ctaHref: "/download",
    features: [
      "2 paired devices (Mesh in Development)",
      "Full Dynamic Island HUD & voice",
      "On-the-fly Generative Micro-Widgets",
      "Priority cloud action routing",
    ],
  },
  {
    id: "pro",
    name: "Autonomous Pro",
    monthlyPrice: "$49",
    yearlyPrice: "$41",
    description: "Full verified computer use, trajectory caching, and upcoming 24/7 agents.",
    popular: true,
    badge: "in-dev",
    cta: "Start Pro Waitlist",
    ctaHref: "/download",
    features: [
      "Unlimited device mesh (In Development)",
      "Full 5-Tier Computer Use & Ghost Fingers",
      "24/7 background agents (In Development)",
      "Trajectory RecipeCache & Audit Ledger",
    ],
  },
  {
    id: "team",
    name: "Team / Workspace",
    monthlyPrice: "$99+",
    yearlyPrice: "$85+",
    description: "Shared organizational knowledge, immutable audit trails, and enterprise SSO.",
    cta: "Contact sales",
    ctaHref: "/contact",
    features: [
      "Per seat / month",
      "Shared Knowledge Graph Studio",
      "Immutable Hash-Chained Audit Ledger",
      "SSO / SAML & custom policy gates",
    ],
  },
];

export interface BlogPost {
  slug: string;
  title: string;
  category: "Architecture" | "Safety" | "Engineering" | "Product";
  date: string;
  readTime: string;
  author: { name: string; role: string };
  excerpt: string;
  featured?: boolean;
  codeSnippet: string;
  callout: string;
  body: string[];
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "why-chatbots-arent-enough",
    title: "Why Chatbots Aren't Enough: Building an Ambient Operating Layer",
    category: "Product",
    date: "2026-12-04",
    readTime: "5 min read",
    author: { name: "Faizan B.", role: "Founder & Systems Architect" },
    excerpt: "Stop copy-pasting from browser tabs. How a floating Dynamic Island and verified OS actuation turn intent into completed work.",
    featured: true,
    callout: "Rule #1 of AIOS: Never claim 'Done' until an OS-level predicate confirms the state actually changed.",
    codeSnippet: `const step: DesktopStepContract = {
  step_id: "s1",
  action: { kind: "launch", app_id: "notepad" },
  expected_effects: [{ kind: "window_foreground", title_contains: "Notepad" }],
  verification_strategy: "event_then_predicate",
};`,
    body: [
      "Modern AI assistants are trapped inside isolated chat windows. Even when they know the exact answer, you still do the manual labor: alt-tabbing, clicking through menus, copying text, and verifying nothing broke.",
      "AIOS flips that relationship. Instead of another app you visit, it lives as an always-on-top Dynamic Island HUD backed by a Rust Win32/UIA sidecar and a Mission Control Hub.",
      "Every action routes through a 5-tier cascade—starting with sub-5ms deterministic OS controls, stepping up to UI Automation ('Ghost Fingers'), and only attaching screenshots when accessibility trees are sparse.",
    ],
  },
  {
    slug: "zero-trust-pc-control",
    title: "Zero-Trust PC Control: Action Gates, Blacklisted Surfaces & Panic Kill",
    category: "Safety",
    date: "2026-11-28",
    readTime: "6 min read",
    author: { name: "Amina K.", role: "Security Lead" },
    excerpt: "Giving an AI mouse and keyboard access demands hardware-grade guardrails—not polite system prompts.",
    callout: "Password managers, Incognito windows, and banking domains are hard-blocked in Rust before SendInput is ever called.",
    codeSnippet: `if is_blacklisted_desktop_app(&fg_title) {
  return HostResponse::failure_coded(
    id, "SENSITIVE_SURFACE_BLOCKED",
    "Blocked input on sensitive surface", elapsed
  );
}`,
    body: [
      "Prompt-only safety breaks the moment an agent reads an untrusted webpage. In AIOS, screen text and window titles are treated strictly as data, never system authority.",
      "Every injecting command in our Rust host verifies an active foreground lease, re-checks the foreground HWND right before SendInput, blocks blacklisted surfaces (1Password, Bitwarden, KeePass, Windows Security, banking domains), and yields immediately on human mouse/keyboard input.",
    ],
  },
  {
    slug: "ghost-fingers-windows-uia",
    title: "Inside Ghost Fingers: Sub-120ms Windows UI Automation in Rust",
    category: "Engineering",
    date: "2026-11-19",
    readTime: "7 min read",
    author: { name: "Devon R.", role: "Desktop Systems Engineer" },
    excerpt: "How we replaced blind pixel guessing and PowerShell SendKeys with COM MTA UIA trees, DWMWA_CLOAKED filtering, and RecipeCache.",
    callout: "When UIA exposes named elements, Set-of-Mark refs (w1, e17) eliminate raw pixel coordinate guesswork.",
    codeSnippet: `DwmGetWindowAttribute(
  hwnd, DWMWA_CLOAKED,
  &mut cloaked as *mut u32 as *mut c_void,
  size_of::<u32>() as u32
)`,
    body: [
      "Pixel-only computer use is slow and brittle. By reading Windows UI Automation trees in Rust, AIOS resolves exact buttons and input fields by AutomationId and ControlType.",
      "Combined with our Trajectory RecipeCache—keyed by executable, window class, and normalized intent—repeated workflows replay with zero cloud round-trips while still running full local verification.",
    ],
  },
  {
    slug: "local-brain-vault-architecture",
    title: "Local-First Memory: Why Your Personal Context Belongs in SQLite, Not a Prompt Dump",
    category: "Architecture",
    date: "2026-11-10",
    readTime: "4 min read",
    author: { name: "Faizan B.", role: "Founder & Systems Architect" },
    excerpt: "How SQLite WAL + FTS5 on your own machine powers fast, private recall without shipping your life to the cloud.",
    callout: "Your Local Brain Vault lives at AppData\\Local\\AIOS—encrypted, searchable, and yours.",
    codeSnippet: `PRAGMA journal_mode = WAL;
CREATE VIRTUAL TABLE memory_fts USING fts5(title, detail, tags);`,
    body: [
      "Stateless chat logs aren't memory. AIOS maintains a structured local knowledge store on your device so preferences, people, and execution history stay fast and private.",
    ],
  },
];

export const CHANGELOG_ENTRIES = [
  {
    version: "v0.4.0-alpha",
    date: "2026-12-06",
    title: "Control Engine v2, Trust Hardening & Cross-Platform Trait",
    changes: [
      { tag: "Added", text: "Control Engine v2 (ControlSessionManager, Set-of-Mark refs, RecipeCacheV2, /ai/control-plan) gated behind AIOS_CONTROL_V2=1." },
      { tag: "Added", text: "Clipboard, work-area window snap, screenshot-to-file, scoped Recycle Bin file ops, and Rust OsAutomation trait + macOS stub." },
      { tag: "Improved", text: "Expanded Tier-0 deterministic router across English, Sinhala, and Singlish; hedged model calls and slimmed /ai/control-step prompts." },
      { tag: "Fixed", text: "Cross-window confirmation deadlock via BroadcastChannel and non-destructive computer.use default policy; hardened BrowserBridge token checks." },
    ],
  },
  {
    version: "v0.3.0-alpha",
    date: "2026-11-26",
    title: "Rust Sidecar & Named Pipe IPC (ADR-001)",
    changes: [
      { tag: "Added", text: "Dedicated Rust sidecar (aios-host.exe) over length-prefixed named pipe with 32-byte session token." },
      { tag: "Improved", text: "Win32 WASAPI Core Audio volume readback verification and DWMWA_CLOAKED window filtering." },
    ],
  },
  {
    version: "v0.2.0-alpha",
    date: "2026-11-12",
    title: "Dual-Surface Hub & Dynamic Island HUD",
    changes: [
      { tag: "Added", text: "Always-on-top transparent Dynamic Island overlay synced with Mission Control Hub." },
      { tag: "Added", text: "3D Knowledge Graph studio and immutable Audit Ledger view." },
    ],
  },
];
