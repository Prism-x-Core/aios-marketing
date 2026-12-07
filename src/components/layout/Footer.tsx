"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Github, Mail } from "lucide-react";
import { PrismxLogo } from "@/components/brand/PrismxLogo";
import { CircuitTraces } from "@/components/brand/CircuitMotifs";
import { StatusBadge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const FOOTER_COLUMNS = [
  {
    title: "Product",
    accent: "text-neon",
    dot: "bg-neon",
    links: [
      { label: "Product Overview", href: "/product" },
      { label: "How It Works", href: "/how-it-works" },
      { label: "Trust & Safety", href: "/trust" },
      { label: "Pricing", href: "/pricing" },
      { label: "Download Alpha", href: "/download" },
    ],
  },
  {
    title: "Company",
    accent: "text-sky-300",
    dot: "bg-sky-300",
    links: [
      { label: "About Prism", href: "/about" },
      { label: "Roadmap", href: "/roadmap" },
      { label: "Blog", href: "/blog" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Resources",
    accent: "text-amber-300",
    dot: "bg-amber-300",
    links: [
      { label: "FAQ", href: "/faq" },
      { label: "Changelog", href: "/changelog" },
      { label: "Early Access", href: "/download" },
      { label: "Log in / Sign up", href: "/login" },
    ],
  },
  {
    title: "Legal",
    accent: "text-emerald-300",
    dot: "bg-emerald-300",
    links: [
      { label: "Privacy Policy", href: "/legal/privacy" },
      { label: "Terms of Service", href: "/legal/terms" },
    ],
  },
];

export function Footer() {
  const pathname = usePathname();
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  if (pathname === "/login") return null;

  return (
    <footer className="relative overflow-hidden border-t border-neon/25 bg-[#030504] pb-10 pt-16">
      {/* Top gradient hairline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-neon/70 to-transparent"
      />
      <div className="pointer-events-none absolute inset-x-0 top-0 overflow-hidden opacity-35">
        <CircuitTraces />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-6">
          {/* Brand + Newsletter Glass Panel */}
          <div className="glass-card space-y-4 rounded-card border-l-2 border-l-neon p-6 lg:col-span-2">
            <PrismxLogo />
            <p className="max-w-xs text-sm text-ink-body">
              Instant, verified OS control — ambient by design.
            </p>
            <div className="flex flex-wrap gap-2">
              <StatusBadge status="available" />
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (email.trim()) {
                  setSubscribed(true);
                  setEmail("");
                }
              }}
              className="mt-4 space-y-2"
            >
              <label htmlFor="footer-newsletter" className="block font-mono text-xs text-ink-muted">
                RELEASE NOTES &amp; ALPHA DROPS
              </label>
              <div className="flex gap-2">
                <input
                  id="footer-newsletter"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@domain.com"
                  className="h-10 min-w-0 flex-1 rounded-full border border-neon/25 bg-black/80 px-4 text-xs text-white placeholder:text-ink-muted focus:border-neon focus:outline-none"
                />
                <Button type="submit" size="sm" variant="primary">
                  {subscribed ? "Joined ✓" : "Notify me"}
                </Button>
              </div>
              {subscribed && (
                <p aria-live="polite" className="text-xs text-neon">
                  Preview mode: release-note signups are local-only right now.
                </p>
              )}
            </form>
          </div>

          {FOOTER_COLUMNS.map((col) => (
            <div key={col.title} className="space-y-3.5 pt-1">
              <h3 className={`flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-widest ${col.accent}`}>
                <span className={`h-1.5 w-1.5 rounded-full ${col.dot}`} />
                {col.title}
              </h3>
              <ul className="space-y-2.5 text-sm text-ink-body">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <Link
                      href={l.href}
                      className="group inline-flex items-center gap-1 transition-colors hover:text-white"
                    >
                      <span>{l.label}</span>
                      <ArrowUpRight className="h-3 w-3 opacity-0 transition-all group-hover:translate-x-0.5 group-hover:text-neon group-hover:opacity-100" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 text-xs text-ink-muted sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} Prism-x-Inc. Windows Desktop + Local PC Control: Available Now (Alpha) · Android/iOS Mesh &amp; 24/7 Agents: In Active Development.
          </p>
          <div className="flex flex-wrap items-center gap-2.5 font-mono">
            <a
              href="https://github.com/Prism-x-Core"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.03] px-3 py-1.5 text-white transition hover:border-neon/50 hover:text-neon"
            >
              <Github className="h-3.5 w-3.5" />
              GitHub
            </a>
            <a
              href="mailto:hello@prismx.ai"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.03] px-3 py-1.5 text-white transition hover:border-sky-400/50 hover:text-sky-300"
            >
              <Mail className="h-3.5 w-3.5" />
              hello@prismx.ai
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
