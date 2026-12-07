"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Eye, EyeOff, ShieldCheck, Cpu, Database, ArrowRight } from "lucide-react";
import { PrismxLogo } from "@/components/brand/PrismxLogo";
import { NeonRing, GlassXWatermark } from "@/components/brand/CircuitMotifs";
import { DynamicIsland } from "@/components/DynamicIsland";
import { Button } from "@/components/ui/button";
import { StatusBadge } from "@/components/ui/badge";

export default function LoginPage() {
  const [mode, setMode] = useState<"login" | "signup">("login");
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [useCase, setUseCase] = useState("windows-individual");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberDevice, setRememberDevice] = useState(true);
  const [consent, setConsent] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submittedMessage, setSubmittedMessage] = useState<string | null>(null);

  const passwordStrength = useMemo(() => {
    if (!password) return 0;
    let score = 0;
    if (password.length >= 8) score += 1;
    if (/[A-Z]/.test(password) && /[a-z]/.test(password)) score += 1;
    if (/\d/.test(password)) score += 1;
    if (/[^A-Za-z0-9]/.test(password)) score += 1;
    return score;
  }, [password]);

  const strengthLabel = ["", "Weak", "Fair", "Strong", "Very strong"][passwordStrength];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmittedMessage(null);

    if (mode === "signup") {
      if (password !== confirmPassword) {
        setError("Passwords do not match.");
        return;
      }
      if (!consent) {
        setError("Please accept the Terms of Service and Privacy Policy.");
        return;
      }
    }

    setSubmittedMessage(
      mode === "login"
        ? "Web Hub sign-in is rolling out alongside Alpha accounts. Launch the Windows Desktop app to sign in locally, or join the waitlist."
        : "Account registration is in preview. Download the Windows Alpha or request cohort access at hello@prismx.ai."
    );
  };

  return (
    <div className="relative mx-auto grid min-h-[calc(100vh-4rem)] max-w-6xl items-center gap-10 overflow-x-clip px-4 py-10 sm:px-6 lg:grid-cols-2 lg:px-8">
      {/* Left Ambient Showcase Panel */}
      <div className="glass-card relative hidden overflow-hidden rounded-card p-10 lg:flex lg:min-h-[600px] lg:flex-col lg:justify-between">
        <NeonRing className="-left-24 -top-24 h-96 w-96 opacity-55" />
        <GlassXWatermark className="-bottom-12 -right-12 h-72 w-72 opacity-20" />

        <div className="relative z-10 space-y-6">
          <div className="flex items-center justify-between">
            <PrismxLogo asLink={false} size="lg" />
            <StatusBadge status="available" />
          </div>

          <div className="space-y-3 pt-2">
            <p className="font-mono text-xs uppercase tracking-[0.15em] text-neon">
              AMBIENT PERSONAL OPERATING LAYER
            </p>
            <h2 className="heading-display text-3xl font-bold leading-tight text-white">
              Your desktop, unified under <span className="accent-serif">intent.</span>
            </h2>
            <p className="max-w-md text-sm text-ink-body">
              Sync your Local Brain Vault preferences, manage Windows Desktop Alpha keys, and
              join early access for cross-device mesh control.
            </p>
          </div>

          <div className="grid gap-3 pt-2">
            {[
              { icon: Cpu, title: "Tier-0 Deterministic Engine", sub: "< 5 ms local execution · 0 LLM calls" },
              { icon: ShieldCheck, title: "Zero-Trust Action Gates", sub: "Approve / Cancel before risky writes" },
              { icon: Database, title: "Local Brain Vault", sub: "SQLite WAL + FTS5 on your machine" },
            ].map((item) => (
              <div
                key={item.title}
                className="flex items-center gap-3 rounded-inner border border-white/10 bg-black/65 px-4 py-3"
              >
                <item.icon className="h-4 w-4 shrink-0 text-neon" />
                <div>
                  <p className="text-xs font-semibold text-white">{item.title}</p>
                  <p className="font-mono text-xs text-ink-muted">{item.sub}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="relative z-10 pt-6">
          <DynamicIsland
            state="verified"
            title="Local Brain Vault Ready"
            subtitle="Sign in to sync preferences & early-access builds"
          />
        </div>
      </div>

      {/* Right Auth Form */}
        <div className="glass-card relative flex w-full flex-col justify-center rounded-card p-6 sm:p-8 lg:min-h-[600px]">
          <div className="mb-5 flex items-center justify-center gap-2 lg:hidden">
            <Image
              src="/prismx-logo.jpg"
              alt="PRISMX Logo"
              width={40}
              height={40}
              unoptimized
              priority
              className="h-10 w-10 rounded-full border border-neon/50 object-cover"
            />
            <span className="font-display text-xl font-bold tracking-[0.18em] text-white">
              PRISM<span className="text-neon">X</span>
            </span>
          </div>

          <div className="mb-6 flex rounded-full border border-neon/25 bg-black p-1">
            <button
              type="button"
              onClick={() => {
                setMode("login");
                setError(null);
                setSubmittedMessage(null);
              }}
              className={`flex-1 rounded-full py-2 text-xs font-semibold transition ${mode === "login" ? "bg-neon text-black shadow-neon" : "text-ink-body hover:text-white"
                }`}
            >
              Log in
            </button>
            <button
              type="button"
              onClick={() => {
                setMode("signup");
                setError(null);
                setSubmittedMessage(null);
              }}
              className={`flex-1 rounded-full py-2 text-xs font-semibold transition ${mode === "signup" ? "bg-neon text-black shadow-neon" : "text-ink-body hover:text-white"
                }`}
            >
              Sign up
            </button>
          </div>

          <h1 className="heading-display text-2xl font-bold text-white">
            {mode === "login" ? "Welcome Back" : "Create PRISMX Account"}
          </h1>
          <p className="mt-1 text-xs text-ink-body">
            {mode === "login"
              ? "Access your Windows Alpha workstation profile."
              : "Set up your Prism account for Windows Alpha & waitlist access."}
          </p>

          <div className="mt-5 grid grid-cols-2 gap-3">
            <Button type="button" variant="secondary" size="sm" disabled title="Coming soon">
              Google (Soon)
            </Button>
            <Button type="button" variant="secondary" size="sm" disabled title="Coming soon">
              GitHub (Soon)
            </Button>
          </div>

          <div className="my-5 flex items-center gap-3 text-xs text-ink-muted">
            <span className="h-px flex-1 bg-white/10" />
            OR
            <span className="h-px flex-1 bg-white/10" />
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {mode === "signup" && (
              <>
                <div>
                  <label htmlFor="auth-name" className="block text-xs font-medium text-white">
                    Full Name
                  </label>
                  <input
                    id="auth-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    required
                    placeholder="Alex Rivera"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="mt-1.5 h-11 w-full rounded-inner border border-neon/25 bg-black/80 px-4 text-sm text-white placeholder:text-ink-muted focus:border-neon focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="auth-usecase" className="block text-xs font-medium text-white">
                    Primary Setup
                  </label>
                  <select
                    id="auth-usecase"
                    name="useCase"
                    value={useCase}
                    onChange={(e) => setUseCase(e.target.value)}
                    className="mt-1.5 h-11 w-full rounded-inner border border-neon/25 bg-black/80 px-4 text-sm text-white focus:border-neon focus:outline-none"
                  >
                    <option value="windows-individual">Windows 11 Workstation (Alpha)</option>
                    <option value="developer">Developer / Power User</option>
                    <option value="team">Team / Workspace</option>
                  </select>
                </div>
              </>
            )}

            <div>
              <label htmlFor="auth-email" className="block text-xs font-medium text-white">
                Email
              </label>
              <input
                id="auth-email"
                name="email"
                type="email"
                autoComplete="email"
                required
                placeholder="you@domain.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mt-1.5 h-11 w-full rounded-inner border border-neon/25 bg-black/80 px-4 text-sm text-white placeholder:text-ink-muted focus:border-neon focus:outline-none"
              />
            </div>

            <div>
              <div className="flex items-center justify-between">
                <label htmlFor="auth-pass" className="block text-xs font-medium text-white">
                  Password
                </label>
                {mode === "login" && (
                  <Link href="/contact" className="text-xs text-neon hover:underline">
                    Forgot password?
                  </Link>
                )}
              </div>
              <div className="relative mt-1.5">
                <input
                  id="auth-pass"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  autoComplete={mode === "login" ? "current-password" : "new-password"}
                  required
                  minLength={8}
                  placeholder="Min. 8 characters"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="h-11 w-full rounded-inner border border-neon/25 bg-black/80 pl-4 pr-11 text-sm text-white placeholder:text-ink-muted focus:border-neon focus:outline-none"
                />
                <button
                  type="button"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  onClick={() => setShowPassword((v) => !v)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-ink-muted hover:text-white"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>

              {mode === "signup" && password.length > 0 && (
                <div className="mt-2 space-y-1">
                  <div className="grid grid-cols-4 gap-1.5">
                    {[1, 2, 3, 4].map((lvl) => (
                      <span
                        key={lvl}
                        className={`h-1 rounded-full ${passwordStrength >= lvl ? "bg-neon" : "bg-white/10"
                          }`}
                      />
                    ))}
                  </div>
                  <p className="font-mono text-xs text-ink-muted">
                    Strength: <span className="text-neon">{strengthLabel}</span>
                  </p>
                </div>
              )}
            </div>

            {mode === "login" ? (
              <label className="flex items-center gap-2.5 text-xs text-ink-body">
                <input
                  type="checkbox"
                  checked={rememberDevice}
                  onChange={(e) => setRememberDevice(e.target.checked)}
                  className="h-4 w-4 rounded border-neon/40 bg-black accent-neon"
                />
                <span>Remember this workstation</span>
              </label>
            ) : (
              <>
                <div>
                  <label htmlFor="auth-pass-confirm" className="block text-xs font-medium text-white">
                    Confirm Password
                  </label>
                  <input
                    id="auth-pass-confirm"
                    name="confirmPassword"
                    type={showPassword ? "text" : "password"}
                    autoComplete="new-password"
                    required
                    minLength={8}
                    placeholder="Re-enter password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className="mt-1.5 h-11 w-full rounded-inner border border-neon/25 bg-black/80 px-4 text-sm text-white placeholder:text-ink-muted focus:border-neon focus:outline-none"
                  />
                </div>

                <label className="flex items-start gap-2.5 text-xs text-ink-body">
                  <input
                    type="checkbox"
                    checked={consent}
                    onChange={(e) => setConsent(e.target.checked)}
                    className="mt-0.5 h-4 w-4 rounded border-neon/40 bg-black accent-neon"
                  />
                  <span>
                    I agree to the{" "}
                    <Link href="/legal/terms" className="text-neon hover:underline">Terms of Service</Link>
                    {" "}and{" "}
                    <Link href="/legal/privacy" className="text-neon hover:underline">Privacy Policy</Link>.
                  </span>
                </label>
              </>
            )}

            {error && (
              <p role="alert" className="rounded-inner border border-red-500/40 bg-red-950/30 px-3 py-2 text-xs text-red-300">
                {error}
              </p>
            )}

            {submittedMessage && (
              <p aria-live="polite" className="rounded-inner border border-neon/40 bg-surface-deep/40 px-3 py-2 text-xs text-neon">
                {submittedMessage}
              </p>
            )}

            <Button type="submit" className="w-full">
              {mode === "login" ? "Log in" : "Create Account"}
            </Button>
          </form>

          <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4 text-xs text-ink-muted">
            <span>New to AIOS?</span>
            <Link href="/download" className="inline-flex items-center gap-1 font-mono text-neon hover:underline">
              Download Windows Alpha <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </div>
      );
}
