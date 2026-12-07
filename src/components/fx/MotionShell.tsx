"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";

export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 220, damping: 28 });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed inset-x-0 top-0 z-[80] h-[2px] origin-left bg-gradient-to-r from-surface-deep via-neon to-neon-glow"
    />
  );
}

export function MotionShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced) return;
    if (window.innerWidth < 1024 || window.matchMedia("(pointer: coarse)").matches) return;

    let disposed = false;
    let cleanup: (() => void) | undefined;

    import("lenis").then(({ default: Lenis }) => {
      if (disposed) return;
      const lenis = new Lenis({
        duration: 0.9,
        smoothWheel: true,
      });

      let raf = 0;
      let cleanupGsap: (() => void) | undefined;

      if (pathname === "/product") {
        Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(
          ([{ default: gsap }, { ScrollTrigger }]) => {
            if (disposed) return;
            gsap.registerPlugin(ScrollTrigger);
            const onScroll = () => ScrollTrigger.update();
            const tick = (t: number) => lenis.raf(t * 1000);

            lenis.on("scroll", onScroll);
            gsap.ticker.add(tick);
            gsap.ticker.lagSmoothing(0);

            cleanupGsap = () => {
              lenis.off("scroll", onScroll);
              gsap.ticker.remove(tick);
            };
          }
        );
      } else {
        const loop = (time: number) => {
          lenis.raf(time);
          raf = requestAnimationFrame(loop);
        };
        raf = requestAnimationFrame(loop);
      }

      cleanup = () => {
        if (raf) cancelAnimationFrame(raf);
        cleanupGsap?.();
        lenis.destroy();
      };
    });

    return () => {
      disposed = true;
      cleanup?.();
    };
  }, [pathname, reduced]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <>
      <ScrollProgressBar />
      {children}
    </>
  );
}
