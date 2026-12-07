"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { Menu, X, Download } from "lucide-react";
import { PrismxLogo } from "@/components/brand/PrismxLogo";
import { MagneticButton } from "@/components/fx/MagneticButton";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { href: "/product", label: "Product" },
  { href: "/how-it-works", label: "How It Works" },
  { href: "/trust", label: "Trust & Safety" },
  { href: "/pricing", label: "Pricing" },
  { href: "/roadmap", label: "Roadmap" },
  { href: "/blog", label: "Blog" },
];

export function Navbar() {
  const pathname = usePathname();
  const isAuth = pathname === "/login";
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => {
      const next = window.scrollY > 18;
      setScrolled((prev) => (prev === next ? prev : next));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileOpen(false);
        return;
      }
      if (e.key === "Tab" && menuRef.current) {
        const focusables = menuRef.current.querySelectorAll<HTMLElement>(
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

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-300",
          scrolled
            ? "border-b border-neon/25 bg-black/80 shadow-[0_8px_30px_rgba(0,0,0,0.7)] backdrop-blur-xl"
            : "border-b border-white/[0.06] bg-black/45 backdrop-blur-md"
        )}
      >
        {/* Top subtle neon accent hairline */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-neon/50 to-transparent"
        />

        <div
          className={cn(
            "mx-auto flex max-w-7xl items-center justify-between px-4 transition-[height] duration-300 sm:px-6 lg:px-8",
            scrolled ? "h-14" : "h-16"
          )}
        >
          <div className="flex items-center gap-3">
            <PrismxLogo />
            <span className="hidden items-center gap-1.5 rounded-full border border-neon/35 bg-surface-deep/60 px-2.5 py-0.5 font-mono text-xs text-neon xl:inline-flex">
              <span className="h-1.5 w-1.5 rounded-full bg-neon" />
              ALPHA
            </span>
          </div>

          {isAuth ? (
            <MagneticButton href="/" variant="secondary" size="sm">
              ← Back to home
            </MagneticButton>
          ) : (
            <>
              <nav
                aria-label="Main navigation"
                className="hidden items-center gap-1 rounded-full border border-white/10 bg-white/[0.03] px-1.5 py-1 lg:flex"
              >
                {NAV_LINKS.map((item) => {
                  const active =
                    pathname === item.href ||
                    (item.href !== "/" && pathname.startsWith(item.href));
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={cn(
                        "relative rounded-full px-3.5 py-1.5 text-sm transition-colors",
                        active ? "font-semibold text-black" : "text-ink-body hover:text-white"
                      )}
                    >
                      {active && (
                        <motion.span
                          layoutId="nav-active-pill"
                          transition={{ type: "spring", stiffness: 360, damping: 30 }}
                          className="absolute inset-0 rounded-full bg-neon shadow-[0_0_16px_rgba(0,255,106,0.45)]"
                        />
                      )}
                      <span className="relative z-10">{item.label}</span>
                    </Link>
                  );
                })}
              </nav>

              <div className="hidden items-center gap-2.5 lg:flex">
                <MagneticButton href="/login" variant="ghost" size="sm">
                  Log in
                </MagneticButton>
                <MagneticButton href="/download" variant="primary" size="sm">
                  <Download className="h-3.5 w-3.5" />
                  Download Windows Alpha
                </MagneticButton>
              </div>

              <button
                type="button"
                aria-label={mobileOpen ? "Close menu" : "Open menu"}
                aria-expanded={mobileOpen}
                aria-controls="mobile-nav-dialog"
                onClick={() => setMobileOpen((v) => !v)}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-neon/35 bg-black/75 text-white transition hover:border-neon lg:hidden"
              >
                {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </>
          )}
        </div>
      </header>

      {mobileOpen && (
        <div
          id="mobile-nav-dialog"
          ref={menuRef}
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
          className="fixed inset-0 z-40 flex flex-col justify-between bg-black/95 px-6 pb-10 pt-24 backdrop-blur-2xl lg:hidden"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-3">
            {NAV_LINKS.map((item) => {
              const active = pathname === item.href || pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    "rounded-inner border px-4 py-3 font-display text-xl font-medium tracking-tight transition",
                    active
                      ? "border-neon/60 bg-surface-deep/60 text-neon"
                      : "border-white/10 bg-white/[0.02] text-white hover:border-neon/35 hover:text-neon"
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
          <div className="flex flex-col gap-3">
            <MagneticButton href="/login" variant="secondary" className="w-full">
              Log in
            </MagneticButton>
            <MagneticButton href="/download" variant="primary" className="w-full">
              <Download className="h-4 w-4" />
              Download Windows Alpha
            </MagneticButton>
          </div>
        </div>
      )}
    </>
  );
}
