"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Mail, MessageSquare } from "lucide-react";

export default function ContactPage() {
  const [sent, setSent] = useState(false);

  return (
    <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="max-w-2xl space-y-3">
        <p className="font-mono text-xs uppercase tracking-widest text-neon">Contact Prism</p>
        <h1 className="heading-display text-4xl font-extrabold sm:text-5xl">Get in Touch</h1>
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
          className="glass-card space-y-4 rounded-card p-6 sm:p-8 lg:col-span-2"
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="c-name" className="block text-xs font-medium text-white">Name</label>
              <input id="c-name" required className="mt-1.5 h-11 w-full rounded-inner border border-neon/25 bg-black/80 px-4 text-sm text-white focus:border-neon focus:outline-none" />
            </div>
            <div>
              <label htmlFor="c-email" className="block text-xs font-medium text-white">Email</label>
              <input id="c-email" type="email" required className="mt-1.5 h-11 w-full rounded-inner border border-neon/25 bg-black/80 px-4 text-sm text-white focus:border-neon focus:outline-none" />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="c-company" className="block text-xs font-medium text-white">Company</label>
              <input id="c-company" className="mt-1.5 h-11 w-full rounded-inner border border-neon/25 bg-black/80 px-4 text-sm text-white focus:border-neon focus:outline-none" />
            </div>
            <div>
              <label htmlFor="c-topic" className="block text-xs font-medium text-white">Topic</label>
              <select id="c-topic" className="mt-1.5 h-11 w-full rounded-inner border border-neon/25 bg-black/80 px-4 text-sm text-white focus:border-neon focus:outline-none">
                <option value="Sales">Sales / Team Workspace</option>
                <option value="Support">Alpha Support</option>
                <option value="Press">Press &amp; Media</option>
              </select>
            </div>
          </div>

          <div>
            <label htmlFor="c-msg" className="block text-xs font-medium text-white">Message</label>
            <textarea id="c-msg" rows={4} required className="mt-1.5 w-full rounded-inner border border-neon/25 bg-black/80 p-4 text-sm text-white focus:border-neon focus:outline-none" />
          </div>

          <Button type="submit" className="w-full sm:w-auto">
            {sent ? "Message Received ✓" : "Send Message"}
          </Button>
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
