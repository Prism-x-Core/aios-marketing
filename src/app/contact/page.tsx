"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { MagneticButton } from "@/components/fx/MagneticButton";
import { SplitTextReveal } from "@/components/fx/SplitTextReveal";
import { ScrambleText } from "@/components/fx/ScrambleText";
import { Check, Mail, Github } from "lucide-react";

export default function ContactPage() {
  const [sent, setSent] = useState(false);

  return (
    <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="max-w-2xl space-y-3">
        <ScrambleText text="CONTACT PRISM" className="tech-label" />
        <SplitTextReveal as="h1" text="Get in Touch" accentWord="Touch" className="heading-hero" />
        <p className="text-base text-ink-body">
          Questions about Team / Workspace deployments, alpha support, or press inquiries?
        </p>
      </div>

      <div className="mt-12 grid gap-8 lg:grid-cols-3">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            setSent(true);
          }}
          className="glass-card space-y-5 rounded-card p-6 sm:p-8 lg:col-span-2"
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="relative">
              <input
                id="c-name"
                name="name"
                autoComplete="name"
                required
                placeholder=" "
                className="peer h-12 w-full rounded-inner border border-neon/25 bg-black/80 px-4 pt-5 text-sm text-white transition focus:border-neon focus:shadow-[0_0_16px_rgba(0,255,106,0.2)] focus:outline-none"
              />
              <label
                htmlFor="c-name"
                className="pointer-events-none absolute left-4 top-1.5 text-xs text-neon transition-all peer-placeholder-shown:top-1/2 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:text-sm peer-placeholder-shown:text-ink-muted peer-focus:top-1.5 peer-focus:translate-y-0 peer-focus:text-xs peer-focus:text-neon"
              >
                Name
              </label>
            </div>
            <div className="relative">
              <input
                id="c-email"
                name="email"
                type="email"
                autoComplete="email"
                required
                placeholder=" "
                className="peer h-12 w-full rounded-inner border border-neon/25 bg-black/80 px-4 pt-5 text-sm text-white transition focus:border-neon focus:shadow-[0_0_16px_rgba(0,255,106,0.2)] focus:outline-none"
              />
              <label
                htmlFor="c-email"
                className="pointer-events-none absolute left-4 top-1.5 text-xs text-neon transition-all peer-placeholder-shown:top-1/2 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:text-sm peer-placeholder-shown:text-ink-muted peer-focus:top-1.5 peer-focus:translate-y-0 peer-focus:text-xs peer-focus:text-neon"
              >
                Email
              </label>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="relative">
              <input
                id="c-company"
                name="organization"
                autoComplete="organization"
                placeholder=" "
                className="peer h-12 w-full rounded-inner border border-neon/25 bg-black/80 px-4 pt-5 text-sm text-white transition focus:border-neon focus:shadow-[0_0_16px_rgba(0,255,106,0.2)] focus:outline-none"
              />
              <label
                htmlFor="c-company"
                className="pointer-events-none absolute left-4 top-1.5 text-xs text-neon transition-all peer-placeholder-shown:top-1/2 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:text-sm peer-placeholder-shown:text-ink-muted peer-focus:top-1.5 peer-focus:translate-y-0 peer-focus:text-xs peer-focus:text-neon"
              >
                Company
              </label>
            </div>
            <div className="relative">
              <label
                htmlFor="c-topic"
                className="pointer-events-none absolute left-4 top-1.5 text-xs text-neon"
              >
                Topic
              </label>
              <select
                id="c-topic"
                name="topic"
                className="h-12 w-full rounded-inner border border-neon/25 bg-black/80 px-4 pt-5 text-sm text-white focus:border-neon focus:outline-none"
              >
                <option value="Sales">Sales / Team Workspace</option>
                <option value="Support">Alpha Support</option>
                <option value="Press">Press &amp; Media</option>
              </select>
            </div>
          </div>

          <div className="relative">
            <textarea
              id="c-msg"
              name="message"
              rows={4}
              required
              placeholder=" "
              className="peer w-full rounded-inner border border-neon/25 bg-black/80 px-4 pb-3 pt-6 text-sm text-white transition focus:border-neon focus:shadow-[0_0_16px_rgba(0,255,106,0.2)] focus:outline-none"
            />
            <label
              htmlFor="c-msg"
              className="pointer-events-none absolute left-4 top-2 text-xs text-neon transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-sm peer-placeholder-shown:text-ink-muted peer-focus:top-2 peer-focus:text-xs peer-focus:text-neon"
            >
              Message
            </label>
          </div>

          <div className="space-y-2">
            <MagneticButton type="submit" className="w-full sm:w-auto">
              {sent ? (
                <motion.span initial={{ scale: 0.85 }} animate={{ scale: 1 }} className="inline-flex items-center gap-1.5">
                  <Check className="h-4 w-4" /> Preview Recorded
                </motion.span>
              ) : (
                "Send Message"
              )}
            </MagneticButton>
            {sent && (
              <p aria-live="polite" className="text-xs text-neon">
                Preview mode: this form does not send email yet. Please email{" "}
                <a href="mailto:hello@prismx.ai" className="underline">hello@prismx.ai</a> directly.
              </p>
            )}
          </div>
        </form>

        <div className="space-y-4">
          <div className="glass-card rounded-card p-6">
            <Github className="h-5 w-5 text-neon" />
            <h2 className="mt-3 font-bold text-white">GitHub Engineering</h2>
            <p className="mt-1 text-xs text-ink-body">Issue tracking, release notes, and public architecture docs.</p>
            <a href="https://github.com/Prism-x-Core" target="_blank" rel="noreferrer" className="mt-3 inline-block font-mono text-xs text-neon hover:underline">
              github.com/Prism-x-Core →
            </a>
          </div>
          <div className="glass-card rounded-card p-6">
            <Mail className="h-5 w-5 text-neon" />
            <h2 className="mt-3 font-bold text-white">Direct Email</h2>
            <a href="mailto:hello@prismx.ai" className="mt-1 inline-block font-mono text-xs text-neon hover:underline">
              hello@prismx.ai
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
