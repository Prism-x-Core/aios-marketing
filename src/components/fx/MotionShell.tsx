"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import Lenis from "lenis";

export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 220, damping: 28 });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed inset-x-0 top-0 z-[80] h-[2px] origin-left bg-gradient-to-r from-surface-deep via-neon to-neon-glow shadow-[0_0_12px_#00FF6A]"
    />
  );
}

export function MotionShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const reduced = useReducedMotion();
  const [booting, setBooting] = useState(false);

  // Smooth Lenis scrolling
  useEffect(() => {
    if (reduced) return;
    const lenis = new Lenis({
      duration: 1.05,
      smoothWheel: true,
    });
    let raf = 0;
    const loop = (time: number) => {
      lenis.raf(time);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      lenis.destroy();
    };
  }, [reduced]);

  // First-visit loader (< 1.2s)
  useEffect(() => {
    if (reduced) return;
    const seen = sessionStorage.getItem("prismx_boot_seen");
    if (!seen) {
      sessionStorage.setItem("prismx_boot_seen", "1");
      setBooting(true);
      const t = setTimeout(() => setBooting(false), 1150);
      return () => clearTimeout(t);
    }
  }, [reduced]);

  return (
    <>
      <ScrollProgressBar />

      {/* First-visit PRISMX circuit reveal */}
      <AnimatePresence>
        {booting && (
          <motion.div
            key="loader"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 1.04 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-black"
          >
            <motion.div
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.45 }}
              className="relative flex flex-col items-center gap-4"
            >
              <div className="relative flex h-24 w-24 items-center justify-center rounded-full border border-neon/60 shadow-neon-strong">
                <img src="/prismx-logo.jpg" alt="PRISMX" className="h-20 w-20 rounded-full object-cover" />
              </div>
              <p className="font-mono text-xs uppercase tracking-[0.25em] text-neon">
                Initializing Ambient Layer…
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Route transition curtain wipe with neon scan line */}
      <AnimatePresence mode="wait">
        <motion.div
          key={pathname}
          initial={reduced ? { opacity: 0 } : { opacity: 0, y: 12 }}
          animate={reduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
          exit={reduced ? { opacity: 0 } : { opacity: 0, y: -8 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        >
          {children}
        </motion.div>
      </AnimatePresence>
    </>
  );
}
