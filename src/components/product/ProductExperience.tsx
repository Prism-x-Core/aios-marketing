"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { Check, Cpu, CalendarClock, Laptop, ScrollText, Network } from "lucide-react";
import { DynamicIsland, type IslandState } from "@/components/DynamicIsland";
import { StatusBadge } from "@/components/ui/badge";
import { SplitTextReveal } from "@/components/fx/SplitTextReveal";
import { SpotlightCard } from "@/components/fx/SpotlightCard";
import { GlowRing } from "@/components/fx/GlowRing";
import { ScrambleText } from "@/components/fx/ScrambleText";
import { SectionDivider } from "@/components/fx/CircuitLine";
import { staggerContainer, fadeUp, MOTION_EASE } from "@/lib/motion";

const KnowledgeGraph3D = dynamic(() => import("@/components/product/KnowledgeGraph3D"), {
  ssr: false,
  loading: () => (
    <div className="flex h-[340px] items-center justify-center rounded-inner border border-neon/25 bg-black/80 font-mono text-xs text-neon">
      Initializing 3D Knowledge Graph…
    </div>
  ),
});

const SCROLL_STATES: Array<{ state: IslandState; title: string; subtitle: string; progressPct?: number }> = [
  { state: "idle", title: "AIOS Ambient", subtitle: "Ctrl+Space" },
  { state: "listening", title: "Listening…", subtitle: "\"Save report.txt and mute audio\"" },
  { state: "progress", title: "Running ControlSession v2", subtitle: "Set-of-Mark UIA + CoreAudio WASAPI", progressPct: 74 },
  { state: "approval", title: "Approve: file_write → Documents/report.txt", subtitle: "Zero-Trust Action Gate" },
  { state: "verified", title: "Verified ✓", subtitle: "file_exists + CoreAudio readback OK" },
];

const GALLERY_CARDS = [
  { state: "idle" as const, label: "01 · Idle Pill", title: "AIOS Ambient", subtitle: "Click-through HWND" },
  { state: "listening" as const, label: "02 · Voice Waveform", title: "Listening…", subtitle: "Live amplitude bars" },
  { state: "progress" as const, label: "03 · Step Progress", title: "Executing UIA", subtitle: "HWND 0x001A0F · e17" },
  { state: "disambiguation" as const, label: "04 · Disambiguation", title: "2 Windows Match", subtitle: "Never guesses target" },
  { state: "approval" as const, label: "05 · Action Gate", title: "Confirm file_write", subtitle: "Approve / Cancel required" },
  { state: "verified" as const, label: "06 · Verified ✓", title: "Effect Confirmed", subtitle: "Two-phase oracle pass" },
];

const AUDIT_ROWS = [
  { time: "14:22:08", action: "volume(35)", tier: "TIER 0", oracle: "CoreAudio readback 35% (4 ms)" },
  { time: "14:23:14", action: "uia_invoke(Save)", tier: "TIER 2", oracle: "WinEvent settled · state delta OK" },
  { time: "14:24:01", action: "type_text(Bitwarden)", tier: "GUARD", oracle: "SENSITIVE_SURFACE_BLOCKED" },
  { time: "14:25:19", action: "window:snap(left)", tier: "TIER 1", oracle: "SetWindowPos bounds verified" },
];

export function ProductExperience() {
  const reduced = useReducedMotion();
  const heroPinRef = useRef<HTMLDivElement>(null);
  const galleryWrapRef = useRef<HTMLDivElement>(null);
  const galleryTrackRef = useRef<HTMLDivElement>(null);
  const hubSectionRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef(0);

  const [scrollStage, setScrollStage] = useState(0);
  const [selectedHubTab, setSelectedHubTab] = useState<"graph" | "threads" | "devices" | "audit">("graph");

  const { scrollYProgress: hubProgress } = useScroll({
    target: hubSectionRef,
    offset: ["start end", "center center"],
  });
  const hubScale = useTransform(hubProgress, [0, 1], reduced ? [1, 1] : [1.08, 1]);
  const hubOpacity = useTransform(hubProgress, [0, 0.35], [0.55, 1]);

  useEffect(() => {
    if (reduced) return;
    let disposed = false;
    let revertFn: (() => void) | undefined;

    Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(
      ([{ default: gsap }, { ScrollTrigger }]) => {
        if (disposed) return;
        gsap.registerPlugin(ScrollTrigger);

        const mm = gsap.matchMedia();

        mm.add("(min-width: 1024px)", () => {
          if (heroPinRef.current) {
            ScrollTrigger.create({
              trigger: heroPinRef.current,
              start: "top 16%",
              end: "+=700",
              pin: true,
              scrub: true,
              invalidateOnRefresh: true,
              onUpdate: (self) => {
                const idx = Math.min(4, Math.floor(self.progress * 5));
                if (idx !== stageRef.current) {
                  stageRef.current = idx;
                  setScrollStage(idx);
                }
              },
            });
          }

          if (galleryWrapRef.current && galleryTrackRef.current) {
            const track = galleryTrackRef.current;
            const wrap = galleryWrapRef.current;
            gsap.to(track, {
              x: () => -Math.max(0, track.scrollWidth - wrap.clientWidth),
              ease: "none",
              scrollTrigger: {
                trigger: wrap,
                start: "top 18%",
                end: () => `+=${Math.max(200, Math.min(900, track.scrollWidth - wrap.clientWidth))}`,
                pin: true,
                scrub: 1,
                invalidateOnRefresh: true,
              },
            });
          }
        });

        revertFn = () => mm.revert();
      }
    );

    return () => {
      disposed = true;
      revertFn?.();
    };
  }, [reduced]);

  const activeHero = SCROLL_STATES[scrollStage] || SCROLL_STATES[0];

  return (
    <div className="relative overflow-x-clip">
      {/* 1. PINNED SCROLL HERO (no backdrop-filter on pinned element) */}
      <section className="relative mx-auto max-w-7xl px-4 pb-12 pt-14 sm:px-6 lg:px-8">
        <GlowRing className="-top-44 right-[-10%] h-[560px] w-[560px] opacity-40" />

        <div ref={heroPinRef} className="glass-card relative z-10 rounded-card p-6 sm:p-10">
          <div className="mx-auto max-w-3xl text-center">
            <div className="mb-4 flex flex-wrap justify-center gap-2">
              <StatusBadge status="available" />
              <StatusBadge status="in-dev" />
            </div>

            <SplitTextReveal
              as="h1"
              text="Two Surfaces. One Ambient Layer."
              accentWord="Ambient"
              shimmerWord="Layer."
              className="heading-hero"
            />

            <p className="mx-auto mt-5 max-w-2xl text-base text-ink-body">
              Scroll to watch the Dynamic Island morph from resting pill to voice waveform,
              live step progress, Zero-Trust confirmation, and verified completion.
            </p>
          </div>

          <div className="mx-auto mt-10 max-w-xl">
            <div className="min-h-[112px]">
              <DynamicIsland
                state={activeHero.state}
                title={activeHero.title}
                subtitle={activeHero.subtitle}
                progressPct={activeHero.progressPct}
              />
            </div>
            <div className="mt-5 flex flex-wrap justify-center gap-1.5 sm:gap-2">
              {SCROLL_STATES.map((s, i) => (
                <button
                  key={s.state}
                  type="button"
                  onClick={() => {
                    stageRef.current = i;
                    setScrollStage(i);
                  }}
                  className={`rounded-full px-2.5 py-1 font-mono text-xs uppercase tracking-wider transition sm:px-3 ${
                    scrollStage === i
                      ? "bg-neon font-bold text-black shadow-neon"
                      : "border border-white/15 text-ink-muted hover:text-white"
                  }`}
                >
                  {s.state}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      <SectionDivider />

      {/* 2. DYNAMIC ISLAND STATES GALLERY */}
      <section ref={galleryWrapRef} className="mx-auto max-w-7xl overflow-x-clip px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col justify-between gap-3 md:flex-row md:items-end">
          <div>
            <ScrambleText text="SURFACE 01 // DYNAMIC ISLAND GALLERY" className="tech-label" />
            <SplitTextReveal text="Six Morphing States" accentWord="Morphing" className="heading-section mt-2" />
          </div>
          <p className="font-mono text-xs text-ink-muted">Hover any card for 3D tilt &amp; spotlight</p>
        </div>

        <div
          ref={galleryTrackRef}
          className="grid min-h-[210px] gap-6 md:grid-cols-2 lg:flex lg:w-max lg:flex-nowrap lg:gap-6"
        >
          {GALLERY_CARDS.map((card) => (
            <SpotlightCard
              key={card.label}
              tilt3d
              cursorLabel="View"
              className="flex min-h-[190px] w-full flex-col justify-between p-6 lg:w-[370px]"
            >
              <p className="mb-4 font-mono text-xs uppercase tracking-wider text-neon">{card.label}</p>
              <DynamicIsland state={card.state} title={card.title} subtitle={card.subtitle} />
            </SpotlightCard>
          ))}
        </div>
      </section>

      <SectionDivider />

      {/* 3. GENERATIVE MICRO-WIDGETS */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <ScrambleText text="GENERATIVE MICRO-WIDGETS" className="tech-label" />
        <SplitTextReveal text="Interfaces Assembled On Demand" accentWord="Assembled" className="heading-section mt-2" />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: "some" }}
          className="mt-10 grid gap-6 md:grid-cols-3"
        >
          {[
            { title: "Audio & Display Mixer", meta: "Core Audio WASAPI · Real-time", body: "Volume 35% · Mic Active · Snap Left/Right", ox: -32, oy: 24, rot: -3 },
            { title: "Disambiguation Picker", meta: "HWND Resolver · Zero Guessing", body: "Choose exact target window before input", ox: 0, oy: 36, rot: 2 },
            { title: "Trust Confirmation Card", meta: "EV-U01 Guard · Never Auto-Approves", body: "Inspect exact PowerShell or file target before execution", ox: 32, oy: 24, rot: 3 },
          ].map((w) => (
            <motion.div
              key={w.title}
              initial={reduced ? false : { opacity: 0, x: w.ox, y: w.oy, rotate: w.rot, scale: 0.94 }}
              whileInView={{ opacity: 1, x: 0, y: 0, rotate: 0, scale: 1 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.7, ease: MOTION_EASE }}
            >
              <SpotlightCard className="h-full p-6" cursorLabel="View">
                <p className="font-mono text-xs text-neon">{w.meta}</p>
                <h3 className="mt-2 text-lg font-bold text-white">{w.title}</h3>
                <p className="mt-2 text-sm text-ink-body">{w.body}</p>
              </SpotlightCard>
            </motion.div>
          ))}
        </motion.div>
      </section>

      <SectionDivider />

      {/* 4. MISSION CONTROL HUB */}
      <section ref={hubSectionRef} className="mx-auto max-w-7xl overflow-x-clip px-4 pb-24 pt-12 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <ScrambleText text="SURFACE 02 // MISSION CONTROL HUB" className="tech-label" />
            <SplitTextReveal text="Full Observability & 3D Memory" accentWord="Observability" className="heading-section mt-2" />
          </div>
          <div className="flex flex-wrap gap-2">
            {[
              { id: "graph", label: "3D Knowledge Graph", icon: Network },
              { id: "threads", label: "Threads & Schedules", icon: CalendarClock },
              { id: "devices", label: "Devices & Mesh", icon: Laptop },
              { id: "audit", label: "Audit Ledger", icon: ScrollText },
            ].map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setSelectedHubTab(t.id as "graph" | "threads" | "devices" | "audit")}
                className={`inline-flex items-center gap-1.5 rounded-full border px-4 py-1.5 text-xs font-medium transition ${
                  selectedHubTab === t.id
                    ? "border-neon bg-neon font-semibold text-black shadow-neon"
                    : "border-white/15 bg-black/60 text-ink-body hover:border-neon/40 hover:text-white"
                }`}
              >
                <t.icon className="h-3.5 w-3.5" />
                {t.label}
              </button>
            ))}
          </div>
        </div>

        <motion.div
          style={{ scale: hubScale, opacity: hubOpacity }}
          className="glass-card mt-8 overflow-hidden rounded-card p-6 sm:p-8 will-change-transform"
        >
          {selectedHubTab === "graph" && (
            <div className="grid gap-8 lg:grid-cols-5 lg:items-center">
              <div className="space-y-4 lg:col-span-2">
                <p className="tech-label">INTERACTIVE 3D KNOWLEDGE GRAPH</p>
                <h3 className="text-2xl font-bold text-white">Local SQLite + FTS5 Entities</h3>
                <p className="text-sm text-ink-body">
                  Drag to orbit your local memory graph. Hover any glowing node to inspect linked
                  apps, files, and workflows stored privately in <span className="font-mono text-white">AppData\Local\AIOS</span>.
                </p>
              </div>
              <div className="lg:col-span-3">
                <KnowledgeGraph3D />
              </div>
            </div>
          )}

          {selectedHubTab === "threads" && (
            <motion.div variants={staggerContainer} initial="hidden" animate="visible" className="grid gap-4 sm:grid-cols-2">
              <motion.div variants={fadeUp} className="rounded-inner border border-white/10 bg-black/70 p-5">
                <Cpu className="mb-2 h-5 w-5 text-neon" />
                <h3 className="font-bold text-white">Isolated Conversation Threads</h3>
                <p className="mt-1 text-sm text-ink-body">Chat and Island keep separate keys so voice micro-actions never clutter deep work.</p>
              </motion.div>
              <motion.div variants={fadeUp} className="rounded-inner border border-white/10 bg-black/70 p-5">
                <CalendarClock className="mb-2 h-5 w-5 text-neon" />
                <h3 className="font-bold text-white">Granular Permissions &amp; Schedules</h3>
                <p className="mt-1 text-sm text-ink-body">Configure Auto / Confirm / Deny per capability or freeze high-risk ops instantly.</p>
              </motion.div>
            </motion.div>
          )}

          {selectedHubTab === "devices" && (
            <div className="grid gap-4 sm:grid-cols-3">
              <div className="rounded-inner border border-neon/40 bg-black/70 p-5">
                <StatusBadge status="available" />
                <h3 className="mt-3 font-bold text-white">Windows 11 Workstation</h3>
                <p className="mt-1 font-mono text-xs text-ink-body">Rust Sidecar · Named Pipe 1.2.0</p>
              </div>
              <div className="rounded-inner border border-white/10 bg-black/70 p-5">
                <StatusBadge status="in-dev" />
                <h3 className="mt-3 font-bold text-white">Android Mesh Node</h3>
                <p className="mt-1 font-mono text-xs text-ink-body">Accessibility &amp; Live Overlay</p>
              </div>
              <div className="rounded-inner border border-white/10 bg-black/70 p-5">
                <StatusBadge status="in-dev" />
                <h3 className="mt-3 font-bold text-white">iOS Companion</h3>
                <p className="mt-1 font-mono text-xs text-ink-body">ActivityKit Live Activities</p>
              </div>
            </div>
          )}

          {selectedHubTab === "audit" && (
            <div className="overflow-x-auto">
              <table className="w-full text-left font-mono text-xs">
                <thead>
                  <tr className="border-b border-white/10 text-ink-muted">
                    <th className="py-2 pr-4">Time</th>
                    <th className="py-2 pr-4">Action</th>
                    <th className="py-2 pr-4">Tier</th>
                    <th className="py-2">Oracle Verification</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5 text-ink-body">
                  {AUDIT_ROWS.map((r, idx) => (
                    <motion.tr
                      key={r.time}
                      initial={{ opacity: 0, x: -12 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.1, duration: 0.35, ease: MOTION_EASE }}
                    >
                      <td className="py-3 pr-4">{r.time}</td>
                      <td className="py-3 pr-4 text-white">
                        <ScrambleText text={r.action} />
                      </td>
                      <td className="py-3 pr-4 text-neon">{r.tier}</td>
                      <td className="py-3">
                        <span className="inline-flex items-center gap-1.5 text-neon">
                          <Check className="h-3.5 w-3.5" />
                          {r.oracle}
                        </span>
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </motion.div>
      </section>
    </div>
  );
}

