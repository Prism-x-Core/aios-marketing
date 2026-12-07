"use client";

import { useState } from "react";
import Link from "next/link";
import { PrismxLogo } from "@/components/brand/PrismxLogo";
import { CircuitTraces } from "@/components/brand/CircuitMotifs";
import { StatusBadge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const FOOTER_COLUMNS = [
  {
    title: "Product",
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
    links: [
      { label: "About Prism", href: "/about" },
      { label: "Roadmap", href: "/roadmap" },
      { label: "Blog", href: "/blog" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Changelog", href: "/changelog" },
      { label: "Early Access", href: "/download" },
      { label: "Log in / Sign up", href: "/login" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy Policy", href: "/legal/privacy" },
      { label: "Terms of Service", href: "/legal/terms" },
    ],
  },
];

export function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  return (
    <footer className="relative border-t border-neon/20 bg-black pt-14 pb-10">
      <div className="pointer-events-none absolute inset-x-0 top-0 overflow-hidden opacity-45">
        <CircuitTraces />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-6">
          <div className="space-y-4 lg:col-span-2">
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
              className="mt-4 flex max-w-sm gap-2"
            >
              <label htmlFor="footer-newsletter" className="sr-only">
                Email address for release notes
              </label>
              <input
                id="footer-newsletter"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@domain.com"
                className="h-10 flex-1 rounded-full border border-neon/25 bg-surface-elevated/80 px-4 text-xs text-white placeholder:text-ink-muted focus:border-neon focus:outline-none"
              />
              <Button type="submit" size="sm" variant="secondary">
                {subscribed ? "Joined ✓" : "Notify me"}
              </Button>
            </form>
          </div>

          {FOOTER_COLUMNS.map((col) => (
            <div key={col.title} className="space-y-3">
              <h3 className="font-display text-xs uppercase tracking-widest text-white">
                {col.title}
              </h3>
              <ul className="space-y-2 text-sm text-ink-body">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <Link href={l.href} className="transition-colors hover:text-neon">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 text-xs text-ink-muted sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} Prism-x-Inc. Windows Desktop + Local PC Control: Available Now (Alpha) · Android/iOS Mesh & 24/7 Agents: In Active Development.
          </p>
          <div className="flex items-center gap-4 font-mono">
            <a href="https://x.com" target="_blank" rel="noreferrer" className="hover:text-neon">X</a>
            <a href="https://github.com/Prism-x-Core" target="_blank" rel="noreferrer" className="hover:text-neon">GitHub</a>
            <a href="https://discord.com" target="_blank" rel="noreferrer" className="hover:text-neon">Discord</a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="hover:text-neon">LinkedIn</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
