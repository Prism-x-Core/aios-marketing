"use client";

import { useState } from "react";
import Link from "next/link";
import { PrismxLogo } from "@/components/brand/PrismxLogo";
import { NeonRing } from "@/components/brand/CircuitMotifs";
import { DynamicIsland } from "@/components/DynamicIsland";
import { Button } from "@/components/ui/button";

export default function LoginPage() {
  const [mode, setMode] = useState<"login" | "signup">("login");
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [consent, setConsent] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submittedMessage, setSubmittedMessage] = useState<string | null>(null);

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
    <div className="mx-auto grid min-h-[calc(100vh-4rem)] max-w-6xl items-center gap-10 px-4 py-12 sm:px-6 lg:grid-cols-2 lg:px-8">
      {/* Left Art Panel */}
      <div className="glass-card relative hidden overflow-hidden rounded-card p-10 lg:flex lg:min-h-[520px] lg:flex-col lg:justify-between">
        <NeonRing className="-left-20 -top-20 h-96 w-96 opacity-55" />
        <div className="relative z-10">
          <PrismxLogo asLink={false} />
          <p className="mt-4 max-w-sm text-sm text-ink-body">
            Instant, verified OS control — ambient by design.
          </p>
        </div>
        <div className="relative z-10">
          <DynamicIsland
            state="verified"
            title="Local Brain Vault Ready"
            subtitle="Sign in to sync preferences & early-access builds"
          />
        </div>
      </div>

      {/* Right Auth Form */}
      <div className="glass-card mx-auto w-full max-w-md rounded-card p-6 sm:p-8">
        <div className="mb-6 flex rounded-full border border-neon/25 bg-black p-1">
          <button
            type="button"
            onClick={() => {
              setMode("login");
              setError(null);
              setSubmittedMessage(null);
            }}
            className={`flex-1 rounded-full py-2 text-xs font-semibold transition ${
              mode === "login" ? "bg-neon text-black" : "text-ink-body"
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
            className={`flex-1 rounded-full py-2 text-xs font-semibold transition ${
              mode === "signup" ? "bg-neon text-black" : "text-ink-body"
            }`}
          >
            Sign up
          </button>
        </div>

        <h1 className="heading-display text-2xl font-bold">
          {mode === "login" ? "Welcome Back" : "Create PRISMX Account"}
        </h1>

        <div className="mt-6 grid grid-cols-2 gap-3">
          <Button type="button" variant="secondary" size="sm" disabled title="Coming soon">
            Google (Soon)
          </Button>
          <Button type="button" variant="secondary" size="sm" disabled title="Coming soon">
            GitHub (Soon)
          </Button>
        </div>

        <div className="my-6 flex items-center gap-3 text-xs text-ink-muted">
          <span className="h-px flex-1 bg-white/10" />
          OR
          <span className="h-px flex-1 bg-white/10" />
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {mode === "signup" && (
            <div>
              <label htmlFor="auth-name" className="block text-xs font-medium text-white">Full Name</label>
              <input
                id="auth-name"
                name="name"
                type="text"
                autoComplete="name"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="mt-1.5 h-11 w-full rounded-inner border border-neon/25 bg-black/80 px-4 text-sm text-white focus:border-neon focus:outline-none"
              />
            </div>
          )}

          <div>
            <label htmlFor="auth-email" className="block text-xs font-medium text-white">Email</label>
            <input
              id="auth-email"
              name="email"
              type="email"
              autoComplete="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-1.5 h-11 w-full rounded-inner border border-neon/25 bg-black/80 px-4 text-sm text-white focus:border-neon focus:outline-none"
            />
          </div>

          <div>
            <div className="flex items-center justify-between">
              <label htmlFor="auth-pass" className="block text-xs font-medium text-white">Password</label>
              {mode === "login" && (
                <Link href="/contact" className="text-xs text-neon hover:underline">
                  Forgot password?
                </Link>
              )}
            </div>
            <input
              id="auth-pass"
              name="password"
              type="password"
              autoComplete={mode === "login" ? "current-password" : "new-password"}
              required
              minLength={8}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-1.5 h-11 w-full rounded-inner border border-neon/25 bg-black/80 px-4 text-sm text-white focus:border-neon focus:outline-none"
            />
          </div>

          {mode === "signup" && (
            <>
              <div>
                <label htmlFor="auth-pass-confirm" className="block text-xs font-medium text-white">
                  Confirm Password
                </label>
                <input
                  id="auth-pass-confirm"
                  name="confirmPassword"
                  type="password"
                  autoComplete="new-password"
                  required
                  minLength={8}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="mt-1.5 h-11 w-full rounded-inner border border-neon/25 bg-black/80 px-4 text-sm text-white focus:border-neon focus:outline-none"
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
      </div>
    </div>
  );
}
