"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { MagneticButton } from "@/components/fx/MagneticButton";
import { SplitTextReveal } from "@/components/fx/SplitTextReveal";
import { ScrambleText } from "@/components/fx/ScrambleText";
import { Check, Mail, MessageSquare } from "lucide-react";

export default function ContactPage() {
  const [sent, setSent] = useState(false);

  return (
    <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="max-w-2xl space-y-3">
        <ScrambleText text="CONTACT PRISM" className="tech-label" />
        <SplitTextReveal as="h1" text="Get in Touch" accentWord="Touch" className="heading-hero text-4xl sm:text-6xl" />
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
                required
                placeholder=" "
                className="peer h-12 w-full rounded-inner border border-neon/25 bg-black/80 px-4 pt-4 text-sm text-white transition focus:border-neon focus:shadow-[0_0_16px_rgba(0,255,106,0.2)] focus:outline-none"
              />
              <label
                htmlFor="c-name"
                className="pointer-events-none absolute left-4 top-3.5 text-xs text-ink-muted transition-all peer-placeholder-shown:top-3.5 peer-placeholder-shown:text-sm peer-focus:top-1.5 peer-focus:text-[10px] peer-focus:text-neon peer-[:not(:placeholder-shown)]:top-1.5 peer-[:not(:placeholder-shown)]:text-[10px]"
              >
                Name
              </label>
            </div>
            <div className="relative">
              <input
                id="c-email"
                type="email"
                required
                placeholder=" "
                className="peer h-12 w-full rounded-inner border border-neon/25 bg-black/80 px-4 pt-4 text-sm text-white transition focus:border-neon focus:shadow-[0_0_16px_rgba(0,255,106,0.2)] focus:outline-none"
              />
              <label
                htmlFor="c-email"
                className="pointer-events-none absolute left-4 top-3.5 text-xs text-ink-muted transition-all peer-placeholder-shown:top-3.5 peer-placeholder-shown:text-sm peer-focus:top-1.5 peer-focus:text-[10px] peer-focus:text-neon peer-[:not(:placeholder-shown)]:top-1.5 peer-[:not(:placeholder-shown)]:text-[10px]"
              >
                Email
              </label>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="relative">
              <input
                id="c-company"
                placeholder=" "
                className="peer h-12 w-full rounded-inner border border-neon/25 bg-black/80 px-4 pt-4 text-sm text-white transition focus:border-neon focus:shadow-[0_0_16px_rgba(0,255,106,0.2)] focus:outline-none"
              />
              <label
                htmlFor="c-company"
                className="pointer-events-none absolute left-4 top-3.5 text-xs text-ink-muted transition-all peer-placeholder-shown:top-3.5 peer-placeholder-shown:text-sm peer-focus:top-1.5 peer-focus:text-[10px] peer-focus:text-neon peer-[:not(:placeholder-shown)]:top-1.5 peer-[:not(:placeholder-shown)]:text-[10px]"
              >
                Company
              </label>
            </div>
            <div>
              <label htmlFor="c-topic" className="sr-only">Topic</label>
              <select
                id="c-topic"
                className="h-12 w-full rounded-inner border border-neon/25 bg-black/80 px-4 text-sm text-white focus:border-neon focus:outline-none"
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
              rows={4}
              required
              placeholder=" "
              className="peer w-full rounded-inner border border-neon/25 bg-black/80 px-4 pb-3 pt-6 text-sm text-white transition focus:border-neon focus:shadow-[0_0_16px_rgba(0,255,106,0.2)] focus:outline-none"
            />
            <label
              htmlFor="c-msg"
              className="pointer-events-none absolute left-4 top-3.5 text-xs text-ink-muted transition-all peer-placeholder-shown:top-3.5 peer-placeholder-shown:text-sm peer-focus:top-1.5 peer-focus:text-[10px] peer-focus:text-neon peer-[:not(:placeholder-shown)]:top-1.5 peer-[:not(:placeholder-shown)]:text-[10px]"
            >
              Message
            </label>
          </div>

          <MagneticButton type="submit" className="w-full sm:w-auto">
            {sent ? (
              <motion.span initial={{ scale: 0.8 }} animate={{ scale: 1 }} className="inline-flex items-center gap-1.5">
                <Check className="h-4 w-4" /> Message Received
              </motion.span>
            ) : (
              "Send Message"
            )}
          </MagneticButton>
        </form>

        <div className="space-y-4">
          <div className="glass-card rounded-card p-6">
            <MessageSquare className="h-5 w-5 text-neon" />
            <h2 className="mt-3 font-bold text-white">Discord Community</h2>
            <p className="mt-1 text-xs text-ink-body">Live alpha troubleshooting and nightly builds.</p>
            <a href="https://discord.com" target="_blank" rel="noreferrer" className="mt-3 inline-block font-mono text-xs text-neon hover:underline">
              Join PRISMX Discord →
            </a>
          </div>
          <div className="glass-card rounded-card p-6">
            <Mail className="h-5 w-5 text-neon" />
            <h2 className="mt-3 font-bold text-white">Direct Email</h2>
            <p className="mt-1 font-mono text-xs text-neon">hello@prismx.ai</p>
          </div>
        </div>
      </div>
    </div>
  );
}
