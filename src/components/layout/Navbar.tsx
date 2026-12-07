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
          "fixed inset-x-0 top-0 z-50 transition-colors duration-300",
          scrolled
            ? "border-b border-neon/20 bg-black/85 backdrop-blur-xl"
            : "bg-transparent"
        )}
      >
        <div
          className={cn(
            "mx-auto flex max-w-7xl items-center justify-between px-4 transition-[height] duration-300 sm:px-6 lg:px-8",
            scrolled ? "h-14" : "h-16"
          )}
        >
          <PrismxLogo />

          {isAuth ? (
            <Link href="/" className="font-mono text-xs text-neon hover:underline">
              ← Back to home
            </Link>
          ) : (
            <>
              <nav aria-label="Main navigation" className="hidden items-center gap-6 lg:flex">
                {NAV_LINKS.map((item) => {
                  const active = pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href));
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={cn(
                        "relative py-1 text-sm transition-colors hover:text-neon",
                        active ? "font-medium text-neon" : "text-ink-body"
                      )}
                    >
                      {item.label}
                      {active && (
                        <motion.span
                          layoutId="nav-active-underline"
                          transition={{ type: "spring", stiffness: 360, damping: 30 }}
                          className="absolute inset-x-0 -bottom-0.5 h-[2px] rounded-full bg-neon"
                        />
                      )}
                    </Link>
                  );
                })}
              </nav>

              <div className="hidden items-center gap-3 lg:flex">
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
                className="flex h-10 w-10 items-center justify-center rounded-full border border-neon/30 bg-black/60 text-white lg:hidden"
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
          <nav aria-label="Mobile navigation" className="flex flex-col gap-4">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="font-display text-2xl font-medium tracking-tight text-white hover:text-neon"
              >
                {item.label}
              </Link>
            ))}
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
