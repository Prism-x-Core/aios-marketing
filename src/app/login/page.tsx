"use client";

import { useState } from "react";
import { PrismxLogo } from "@/components/brand/PrismxLogo";
import { NeonRing } from "@/components/brand/CircuitMotifs";
import { DynamicIsland } from "@/components/DynamicIsland";
import { Button } from "@/components/ui/button";

export default function LoginPage() {
  const [mode, setMode] = useState<"login" | "signup">("login");
  const [done, setDone] = useState(false);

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
            onClick={() => { setMode("login"); setDone(false); }}
            className={`flex-1 rounded-full py-2 text-xs font-semibold transition ${
              mode === "login" ? "bg-neon text-black" : "text-ink-body"
            }`}
          >
            Log in
          </button>
          <button
            type="button"
            onClick={() => { setMode("signup"); setDone(false); }}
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
          <Button type="button" variant="secondary" size="sm" onClick={() => setDone(true)}>
            Google
          </Button>
          <Button type="button" variant="secondary" size="sm" onClick={() => setDone(true)}>
            GitHub
          </Button>
        </div>

        <div className="my-6 flex items-center gap-3 text-xs text-ink-muted">
          <span className="h-px flex-1 bg-white/10" />
          OR
          <span className="h-px flex-1 bg-white/10" />
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            setDone(true);
          }}
          className="space-y-4"
        >
          <div>
            <label htmlFor="auth-email" className="block text-xs font-medium text-white">Email</label>
            <input id="auth-email" type="email" required className="mt-1.5 h-11 w-full rounded-inner border border-neon/25 bg-black/80 px-4 text-sm text-white focus:border-neon focus:outline-none" />
          </div>
          <div>
            <label htmlFor="auth-pass" className="block text-xs font-medium text-white">Password</label>
            <input id="auth-pass" type="password" required className="mt-1.5 h-11 w-full rounded-inner border border-neon/25 bg-black/80 px-4 text-sm text-white focus:border-neon focus:outline-none" />
          </div>
          <Button type="submit" className="w-full">
            {done ? "Authenticated ✓" : mode === "login" ? "Log in" : "Create Account"}
          </Button>
        </form>
      </div>
    </div>
  );
}
